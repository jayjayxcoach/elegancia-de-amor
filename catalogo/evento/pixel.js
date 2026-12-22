// Píxel de Meta de los catálogos: visita (PageView), modelo que abre (ViewContent) y WhatsApp (Contact).
(() => {
  if (/(^|\.)(invitacionesdeamor|eleganciadeamor)\.com$/.test(location.hostname)) {
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
  } else {
    window.fbq = (...a) => console.info('[píxel en prueba] ' + JSON.stringify(a));
  }
  fbq('init', '1828921578117744');
  fbq('track', 'PageView');
  const categoria = 'catalogo-' + (location.pathname.split('/catalogo/')[1] || '').split('/')[0].replace(/^$|index\.html/, 'general');
  const nombre = el => {
    const caja = el.closest('.modelo, .destacada, .tarjeta, .ref, #visor');
    const t = caja && caja.querySelector('h3, .nombre strong, strong, #visor-titulo');
    return (t ? t.textContent : '').trim().replace(/^(Portada|Sobre) \d+ · /, '') || 'sin nombre';
  };
  document.addEventListener('click', e => {
    const wa = e.target.closest('a[href^="https://wa.me/"]');
    if (wa) { fbq('track', 'Contact', { content_category: categoria, content_name: nombre(wa), canal: 'whatsapp' }); return; }
    const ver = e.target.closest('a.foto, a.ver, a.ref, button.tarjeta, #visor-ver');
    if (ver) fbq('track', 'ViewContent', { content_name: nombre(ver), content_type: 'product', content_category: categoria });
  }, true);
})();
