// Entrega videos y música "por partes" (HTTP 206), como lo pide Safari en iPhone (2-dic-2026).
// Cloudflare Pages devuelve siempre el archivo completo (200) aunque el navegador pida un pedazo,
// y Safari no reproduce un <video> así. Solo corre para archivos de video/audio (ver _routes.json).
const MEDIOS = /\.(mp4|m4v|mov|webm|mp3|m4a|aac|ogg|wav)$/i;

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  if (!MEDIOS.test(url.pathname) || (request.method !== "GET" && request.method !== "HEAD")) {
    const r = await next(); const h = new Response(r.body, r); h.headers.set("x-medios", "0"); return h; // PRUEBA de rutas
  }
  const limpia = new Request(url.toString(), { method: "GET" });
  const completo = await env.ASSETS.fetch(limpia);
  if (completo.status !== 200 || !completo.body) return completo;

  const total = Number(completo.headers.get("Content-Length") || 0);
  const cab = new Headers(completo.headers);
  cab.set("Accept-Ranges", "bytes");
  cab.delete("Content-Encoding");
  cab.set("x-medios", "1");
  cab.set("x-rango-recibido", String(request.headers.get("Range")) + " total=" + total);

  const rango = request.headers.get("Range");
  const m = rango && total ? /^bytes=(\d*)-(\d*)$/.exec(rango.trim()) : null;
  if (!m || (m[1] === "" && m[2] === "")) {
    if (request.method === "HEAD") { completo.body.cancel(); return new Response(null, { status: 200, headers: cab }); }
    return new Response(completo.body, { status: 200, headers: cab });
  }
  let inicio, fin;
  if (m[1] === "") { // los últimos N bytes
    inicio = Math.max(0, total - Number(m[2]));
    fin = total - 1;
  } else {
    inicio = Number(m[1]);
    fin = m[2] === "" ? total - 1 : Math.min(Number(m[2]), total - 1);
  }
  if (inicio >= total || inicio > fin) {
    completo.body.cancel();
    return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${total}`, "Accept-Ranges": "bytes" } });
  }
  cab.set("Content-Range", `bytes ${inicio}-${fin}/${total}`);
  cab.set("Content-Length", String(fin - inicio + 1));
  if (request.method === "HEAD") { completo.body.cancel(); return new Response(null, { status: 206, headers: cab }); }

  // recorta el archivo sin cargarlo entero en memoria
  const lector = completo.body.getReader();
  let pos = 0;
  const salida = new ReadableStream({
    async pull(control) {
      while (true) {
        const { done, value } = await lector.read();
        if (done) { control.close(); return; }
        const desde = pos, hasta = pos + value.byteLength - 1;
        pos += value.byteLength;
        if (hasta < inicio) continue;
        const a = Math.max(inicio - desde, 0);
        const b = Math.min(fin - desde, value.byteLength - 1);
        control.enqueue(value.subarray(a, b + 1));
        if (hasta >= fin) { control.close(); lector.cancel(); }
        return;
      }
    },
    cancel() { lector.cancel(); },
  });
  return new Response(salida, { status: 206, headers: cab });
}
