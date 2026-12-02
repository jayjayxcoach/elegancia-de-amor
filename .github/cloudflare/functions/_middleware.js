// Entrega videos y música "por partes" (HTTP 206), como lo pide Safari en iPhone (2-dic-2026).
// Cloudflare Pages devuelve siempre el archivo completo (200) aunque el navegador pida un pedazo,
// y Safari no reproduce un <video> así. Solo corre para archivos de video/audio (ver _routes.json).
// El robot de publicación escribe ../tamanos.js (ruta → bytes de cada video/audio), porque la respuesta
// interna de Pages no trae el tamaño del archivo y sin él no se puede responder "bytes X-Y/total".
import TAMANOS from "../tamanos.js";

const MEDIOS = /\.(mp4|m4v|mov|webm|mp3|m4a|aac|ogg|wav)$/i;

export async function onRequest({ request, env, next }) {
  const url = new URL(request.url);
  if (!MEDIOS.test(url.pathname) || (request.method !== "GET" && request.method !== "HEAD")) {
    return next();
  }
  const limpia = new Request(url.toString(), { method: "GET" });
  let completo = await env.ASSETS.fetch(limpia);
  if (completo.status !== 200 || !completo.body) return completo;

  let ruta = url.pathname;
  try { ruta = decodeURIComponent(ruta); } catch (e) { /* se queda como vino */ }
  let total = TAMANOS[ruta] || Number(completo.headers.get("Content-Length") || 0);
  if (!total) { // archivo nuevo que no está en la lista: se mide leyéndolo
    const datos = await completo.arrayBuffer();
    total = datos.byteLength;
    completo = new Response(datos, completo);
  }
  const cab = new Headers(completo.headers);
  cab.set("Accept-Ranges", "bytes");
  cab.delete("Content-Encoding");
  cab.set("Content-Length", String(total));

  const rango = request.headers.get("Range");
  const m = rango && total ? /^bytes=(\d*)-(\d*)$/.exec(rango.trim()) : null;
  if (!m || (m[1] === "" && m[2] === "")) {
    if (request.method === "HEAD") { completo.body.cancel(); return new Response(null, { status: 200, headers: cab }); }
    return new Response(conLargo(completo.body, total), { status: 200, headers: cab });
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
  return new Response(conLargo(salida, fin - inicio + 1), { status: 206, headers: cab });
}

// Con largo fijo el navegador recibe "Content-Length" (Safari lo usa para saber cuánto falta).
function conLargo(cuerpo, n) {
  if (typeof FixedLengthStream === "undefined") return cuerpo;
  const { readable, writable } = new FixedLengthStream(n);
  cuerpo.pipeTo(writable).catch(() => {});
  return readable;
}
