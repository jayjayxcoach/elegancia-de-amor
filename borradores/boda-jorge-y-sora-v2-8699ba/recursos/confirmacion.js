/* Confirmación con formulario dentro de la invitación · Invitaciones de Amor · 30-dic-2026
   Regla de Jay: es la opción por defecto de todo diseño nuevo, y cada invitación se confirma UNA sola vez.
   Se copia tal cual a recursos/confirmacion.js y se carga al final de la página. Todo se llena en el CONFIG
   (confirmacion, invitado, familias, sobreFamilia). Pasos: agente/confirmaciones/LEEME.md en el cerebro.
   El enlace de la lista de invitados NUNCA va aquí ni en el CONFIG: esta página es pública. */
(() => {
  const C = CONFIG, co = C.confirmacion || {}, caja = document.getElementById('confirmacion-form');
  if (!caja || co.whatsapp !== undefined) return;      // el cliente pidió WhatsApp: queda el botón de siempre
  const EN = co.envio || {}, lugar = new URLSearchParams(location.search);
  const T = Object.assign({
    nombre: 'Tu nombre completo', ayudaNombre: 'Nombre y apellido', asiste: '¿Asistirás?', si: 'Confirmo asistencia', no: 'No podré asistir',
    cuantos: 'Número de asistentes', persona: 'persona', personas: 'personas', invitado: 'Nombre del invitado', mensaje: 'Mensaje (opcional)',
    ayudaMensaje: 'Escribe aquí tus felicitaciones', faltaNombre: 'Escribe tu nombre completo, por favor.',
    faltaInvitado: 'Escribe el nombre de cada invitado, por favor.', sinInternet: 'No se pudo enviar. Revisa tu internet e intenta otra vez.',
    enviando: 'Enviando…', yaConfirmo: 'Ya recibimos la confirmación de', tuInvitacion: 'tu invitación',
    sinGuardar: 'Así confirman tus invitados. Se activa en la versión final ✨'
  }, co.textos);
  const D = Object.assign({ boton: 'Confirmar asistencia', gracias: '¡Gracias!', graciasSi: 'Tu confirmación quedó registrada.\n¡Te espero!',
    graciasNo: 'Gracias por avisarme.\nTu respuesta quedó registrada.', paraCambiar: 'Si necesitas cambiar algo, escríbele a quien te invitó.' }, co);
  const S = Object.assign({ varios: 'están cordialmente invitados', uno: 'recibe con cariño esta invitación', valida: 'Válida para' }, C.sobreFamilia);

  /* ---------- familia del enlace: …/?f=<código>. Sin código sale la general ---------- */
  const f = lugar.get('f'), L = C.familias || {}, conCodigo = f && Object.prototype.hasOwnProperty.call(L, f);
  const fam = Object.assign({ nombre: '', cupos: 6 }, C.invitado, conCodigo ? L[f] : null), cupos = Math.max(1, Math.floor(+fam.cupos) || 1);
  const gente = n => n + ' ' + (n === 1 ? T.persona : T.personas), valida = S.valida + ' ' + gente(cupos);

  /* ---------- estilos: usan las letras y colores de la invitación; se ajustan con confirmacion.colores ---------- */
  const estilo = document.createElement('style');
  estilo.textContent = `
#confirmacion-form { --cf-letra: var(--serif, Georgia, serif); --cf-cursiva: var(--script, cursive); --cf-titulo: var(--rosa-texto, var(--rosa-titulo, #7a2a47)); --cf-texto: var(--texto, #4d2229); --cf-oro: var(--oro, #b8873a); --cf-campo: rgba(255, 252, 250, .96); --cf-letras: #4d2229; --cf-error: #a3314f; display: block; width: 100%; margin-top: 6cqw; text-align: left; font-variant-numeric: lining-nums; }
#confirmacion-form [hidden] { display: none !important; }
#confirmacion-form .cf-pase { padding: 3.6cqw 2cqw 3.4cqw; border-top: 1px solid var(--cf-oro); border-bottom: 1px solid var(--cf-oro); text-align: center; }
#confirmacion-form .cf-pase b { display: block; font: 600 6cqw/1.2 var(--cf-letra); font-variant-numeric: lining-nums; color: var(--cf-titulo); text-wrap: balance; overflow-wrap: anywhere; }
#confirmacion-form .cf-pase span { display: block; margin-top: .8cqw; font: 600 4.5cqw/1.2 var(--cf-letra); font-variant-numeric: lining-nums; color: var(--cf-texto); }
#confirmacion-form .cf-campo { display: block; margin-top: 4.4cqw; }
#confirmacion-form .cf-campo > span { display: block; margin: 0 0 1.6cqw 1cqw; font: 600 3.4cqw/1.25 var(--cf-letra); font-variant-numeric: lining-nums; letter-spacing: .1em; text-transform: uppercase; color: var(--cf-titulo); }
#confirmacion-form :is(input, select, textarea) { display: block; box-sizing: border-box; width: 100%; margin: 0; padding: 3.2cqw 4.4cqw; border: 1px solid var(--cf-oro); border-radius: 99px; background: var(--cf-campo); font: 600 max(16px, 4.3cqw)/1.3 var(--cf-letra); font-variant-numeric: lining-nums; color: var(--cf-letras); -webkit-appearance: none; appearance: none; outline: none; -webkit-user-select: text; user-select: text; }
#confirmacion-form textarea { border-radius: 4.5cqw; resize: none; min-height: 22cqw; }
#confirmacion-form select { padding-right: 11cqw; background-image: linear-gradient(45deg, transparent 50%, var(--cf-letras) 50%), linear-gradient(-45deg, transparent 50%, var(--cf-letras) 50%); background-size: 1.6cqw 1.6cqw; background-position: calc(100% - 6.4cqw) 52%, calc(100% - 4.8cqw) 52%; background-repeat: no-repeat; }
#confirmacion-form :is(input, textarea)::placeholder { color: var(--cf-letras); opacity: .5; font-weight: 500; }
#confirmacion-form :is(input, select, textarea):focus { box-shadow: 0 0 0 3px color-mix(in srgb, var(--cf-oro) 38%, transparent); }
#confirmacion-form input.cf-falta { border-color: var(--cf-error); box-shadow: 0 0 0 3px color-mix(in srgb, var(--cf-error) 25%, transparent); }
#confirmacion-form .cf-aviso { min-height: 1.3em; margin: 3cqw 0 0; text-align: center; font: 600 4.2cqw/1.3 var(--cf-letra); color: var(--cf-error); }
#confirmacion-form .cf-aviso.cf-nota { color: var(--cf-titulo); }
#confirmacion-form .cf-boton { display: flex; justify-content: center; align-items: center; box-sizing: border-box; width: 100%; margin-top: 3cqw; padding: 4.2cqw 2cqw; border: 0; cursor: pointer; font-size: 3.7cqw; letter-spacing: .05em; }
#confirmacion-form .cf-boton[disabled] { opacity: .6; }
#confirmacion-form .cf-gracias { padding: 2cqw 0 4cqw; text-align: center; }
#confirmacion-form .cf-gracias b { display: block; font: 400 13cqw/1.2 var(--cf-cursiva); color: var(--cf-titulo); }
#confirmacion-form .cf-gracias p { margin: 1cqw 0 0; font: 600 5cqw/1.4 var(--cf-letra); font-variant-numeric: lining-nums; color: var(--cf-texto); white-space: pre-line; overflow-wrap: anywhere; }
.cf-sobre { container-type: inline-size; position: absolute; z-index: 7; left: 0; right: 0; top: var(--cf-alto, 13.4%); pointer-events: none; text-align: center; transition: opacity .4s ease; font-variant-numeric: lining-nums; }
.cf-sobre > div { padding: 7cqw 14cqw 8cqw; background: radial-gradient(ellipse 47% 50% at 50% 50%, var(--cf-halo, rgba(255, 246, 240, .95)) 45%, color-mix(in srgb, var(--cf-halo, rgba(255, 246, 240, .95)) 75%, transparent) 68%, transparent 100%); }
.cf-sobre b { display: block; margin: 0 -4cqw; font: 400 calc(12.4cqw * var(--e, 1))/1.14 var(--script, cursive); color: var(--cf-st, #7a2a47); text-wrap: balance; }
.cf-sobre em { display: block; margin-top: 1.2cqw; font: 600 4.5cqw/1.28 var(--serif, Georgia, serif); font-variant-numeric: lining-nums; color: var(--cf-sx, #4d2229); white-space: pre-line; }
.cf-sobre span { display: inline-block; margin-top: 2.2cqw; padding-top: 1.8cqw; border-top: 1px solid var(--oro, #b8873a); font: 600 4.7cqw/1.2 var(--serif, Georgia, serif); font-variant-numeric: lining-nums; color: var(--cf-st, #7a2a47); }
#sobre.abierto .cf-sobre, #apertura.tocado .cf-sobre, #apertura.abriendo .cf-sobre { opacity: 0; }`;
  document.head.appendChild(estilo);
  Object.entries(co.colores || {}).forEach(([k, v]) => caja.style.setProperty('--cf-' + k, v));   // titulo, texto, oro, campo, letras, error

  /* ---------- formulario ---------- */
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x) e.textContent = x; return e; };
  const campo = (titulo, control) => { const l = el('label', 'cf-campo'); l.append(el('span', '', titulo), control); return l; };
  const texto = (ayuda, auto) => { const i = el('input'); i.type = 'text'; i.maxLength = 60; i.placeholder = ayuda; i.autocomplete = auto; return i; };
  const lista = op => { const s = el('select'); op.forEach(([v, t]) => { const o = el('option', '', t); o.value = v; s.append(o); }); return s; };
  caja.noValidate = true; caja.textContent = '';
  const pase = el('div', 'cf-pase'), quien = texto(T.ayudaNombre, 'name'), asiste = lista([['si', T.si], ['no', T.no]]);
  const cuantos = lista(Array.from({ length: cupos }, (_, i) => [i + 1, gente(i + 1)])), invitados = el('div'), mensaje = el('textarea');
  const aviso = el('p', 'cf-aviso'), boton = el('button', 'boton-oro cf-boton', D.boton), gracias = el('div', 'cf-gracias'), cuantosCaja = campo(T.cuantos, cuantos);
  quien.name = 'nombre'; asiste.name = 'asiste'; cuantos.name = 'personas'; mensaje.name = 'mensaje'; mensaje.rows = 3; mensaje.maxLength = 400; mensaje.placeholder = T.ayudaMensaje;
  boton.type = 'submit'; aviso.setAttribute('role', 'alert'); gracias.setAttribute('role', 'status'); gracias.hidden = true; gracias.append(el('b'), el('p'));
  pase.append(el('b', '', fam.nombre), el('span', '', valida)); pase.hidden = !fam.nombre;
  caja.append(pase, campo(T.nombre + ' *', quien), campo(T.asiste + ' *', asiste), cuantosCaja, invitados, campo(T.mensaje, mensaje), aviso, boton, gracias);
  cuantos.value = fam.nombre ? cupos : 1;
  function pintar() {      // un renglón por cada acompañante, para saber quiénes asisten
    const va = asiste.value === 'si', faltan = va ? +cuantos.value - 1 : 0;
    cuantosCaja.hidden = !va || cupos < 2;
    while (invitados.children.length > faltan) invitados.lastChild.remove();
    while (invitados.children.length < faltan) invitados.append(campo(T.invitado + ' ' + (invitados.children.length + 2) + ' *', texto(T.ayudaNombre, 'off')));
  }
  asiste.addEventListener('change', pintar); cuantos.addEventListener('change', pintar); pintar();
  caja.addEventListener('input', e => { e.target.classList.remove('cf-falta'); aviso.textContent = ''; });

  /* ---------- una sola confirmación: este celular lo recuerda y, con ?f=, se mira la lista de familias que ya respondieron ---------- */
  const clave = conCodigo && fam.nombre ? fam.nombre + ' (' + cupos + ')' : '', memoria = 'confirmado:' + location.pathname + ':' + (clave ? f : 'general');
  const guarda = !!EN.url && (!(C.muestra || {}).activa || lugar.has('probar'));      // ?probar: el equipo hace un envío real antes de entregar
  const cerrar = (t, x) => { [...caja.children].forEach(h => { h.hidden = h !== gracias; }); gracias.children[0].textContent = t; gracias.children[1].textContent = x; };
  const yaEsta = () => cerrar(D.gracias, T.yaConfirmo + '\n' + (fam.nombre || T.tuInvitacion) + '.\n\n' + D.paraCambiar);
  async function yaRespondio() {
    try { if (localStorage.getItem(memoria)) return true; } catch (e) {}
    if (!clave || !co.respondieron) return false;
    try {
      const corte = new AbortController(); setTimeout(() => corte.abort(), 6000);
      const r = await fetch(co.respondieron + '&t=' + Date.now(), { cache: 'no-store', signal: corte.signal }); if (!r.ok) return false;
      return (await r.text()).split(/\r?\n/).some(l => l.replace(/^"|"$/g, '').replace(/""/g, '"').trim() === clave);
    } catch (e) { return false; }      // si la lista no contesta, no se le cierra el paso a nadie
  }
  let ocupado = false, listo = false;
  if (guarda) yaRespondio().then(si => { if (si && !listo) { listo = true; yaEsta(); } });
  caja.addEventListener('submit', async e => {
    e.preventDefault(); if (ocupado || listo) return;
    const campos = [quien, ...invitados.querySelectorAll('input')], vacio = campos.find(c => !c.value.trim()), va = asiste.value === 'si';
    aviso.classList.remove('cf-nota');
    if (vacio) { aviso.textContent = vacio === quien ? T.faltaNombre : T.faltaInvitado; vacio.classList.add('cf-falta'); vacio.focus(); return; }
    if (!guarda) { aviso.classList.add('cf-nota'); aviso.textContent = T.sinGuardar; return; }
    const todos = campos.map(c => c.value.trim()), d = new URLSearchParams();
    d.append(EN.nombre, todos[0]); d.append(EN.familia, clave || todos[0]); d.append(EN.asiste, va ? EN.si : EN.no); d.append(EN.cuantos, va ? todos.length : 0);
    if (va) d.append(EN.quienes, todos.join(', '));
    if (mensaje.value.trim() && EN.mensaje) d.append(EN.mensaje, mensaje.value.trim());
    ocupado = true; boton.disabled = true; boton.textContent = T.enviando; aviso.textContent = '';
    try {
      if (await yaRespondio()) { listo = true; yaEsta(); return; }
      await fetch(EN.url, { method: 'POST', mode: 'no-cors', body: d });
      listo = true; try { localStorage.setItem(memoria, '1'); } catch (e2) {}
      cerrar(D.gracias, va ? D.graciasSi : D.graciasNo);
    } catch (e3) { aviso.textContent = T.sinInternet; }
    finally { ocupado = false; boton.disabled = false; boton.textContent = D.boton; }
  });

  /* ---------- el nombre de la familia en el sobre ---------- */
  const sobre = document.querySelector(S.donde || '#sobre .sobre-caja, #apertura .escena');
  if (sobre && conCodigo && fam.nombre && !document.querySelector('#sobre .para')) {
    const p = el('div', 'cf-sobre'), d = el('div'), b = el('b', '', fam.nombre);
    b.style.setProperty('--e', Math.min(1, 17 / fam.nombre.length).toFixed(2));
    d.append(b, el('em', '', cupos === 1 ? S.uno : S.varios), el('span', '', valida)); p.append(d);
    [['alto', S.alto], ['halo', S.fondo], ['st', S.colorNombre], ['sx', S.colorTexto]].forEach(([k, v]) => { if (v) p.style.setProperty('--cf-' + k, v); });
    sobre.append(p);
    // apellido largo: la letra se achica hasta que «Válida para…» no choque con «Toca el sello para abrir»
    const caber = () => {
      const toca = document.querySelector('#sobre .toca, #apertura .toca'); if (!toca) return;
      let e = Math.min(1, 17 / fam.nombre.length); b.style.setProperty('--e', e.toFixed(2));
      const choca = () => { const x = d.lastChild.getBoundingClientRect(), y = toca.getBoundingClientRect(); return x.height && y.height && x.top < y.bottom && x.bottom + 6 > y.top; };
      while (choca() && e > .42) { e -= .04; b.style.setProperty('--e', e.toFixed(2)); }
    };
    caber(); addEventListener('load', caber); addEventListener('resize', caber);
    if (document.fonts) document.fonts.ready.then(caber);
  }
})();
