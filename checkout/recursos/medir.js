// Píxel de Meta para las páginas de pago, en su versión de imagen.
// En /checkout/ la clienta escribe la tarjeta dentro de esta misma página: por eso aquí NO se carga
// fbevents.js ni ningún otro programa de terceros. Solo se avisa el evento, sin recibos ni números de pago.
// La COMPRA (Purchase) la manda el CRM al pasar el negocio a Pagado: no mandarla desde aquí, se contaría doble.
window.idaMedir = (evento, datos) => {
  try {
    if (!/(^|\.)(invitacionesdeamor|eleganciadeamor)\.com$/.test(location.hostname)) { console.info('[píxel en prueba] ' + evento + ' ' + JSON.stringify(datos || {})); return; }
    const p = new URLSearchParams({ id: '1828921578117744', ev: evento, dl: location.origin + location.pathname, ts: Date.now() });
    for (const c of ['fbp', 'fbc']) { const m = document.cookie.match(new RegExp('(?:^|; )_' + c + '=([^;]+)')); if (m) p.set(c, decodeURIComponent(m[1])); }
    for (const k in datos || {}) p.set('cd[' + k + ']', datos[k]);
    new Image().src = 'https://www.facebook.com/tr/?' + p;
  } catch (e) {}
};
