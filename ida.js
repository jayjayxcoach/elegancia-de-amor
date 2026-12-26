{
const $=x=>document.getElementById(x),url=t=>'https://wa.me/593939097369?text='+encodeURIComponent(t),B=document.body.dataset.r,DE=document.body.dataset.de;
const D=[
['jardin-sagrado','Jardín Sagrado','boda'],
['xv-cuento-vestido-azul','Cuento con Vestido Azul','xv'],
['cumple-princesa-cuento','Princesa del Primer Añito','cumple'],
['diseno-realista','Rosas y Rubí','xv'],
['flor-de-oriente','Flor de Oriente','boda'],
['cumple-safari','Safari','cumple'],
['xv-invierno-azul','Castillo de Hielo','xv'],
['elegancia-atemporal','Elegancia Atemporal','boda'],
['xv-esmeralda','Jardín Esmeralda','xv'],
['cumple-principe-real','Príncipe Real','cumple'],
['amor-vibrante','Amor Vibrante','boda'],
['xv-noche-de-plata','Noche de Plata','xv'],
['xv-atardecer-rosa','Atardecer Rosa','xv'],
['cumple-kpop-lila','K-pop Lila','cumple'],
['oro-real','Oro Real','boda'],
['xv-gatsby','Gatsby','xv'],
['xv-lirios-verde','Lirios de Agua','xv'],
['dulce-vida','Dulce Vida','boda'],
['xv-celeste-dorado','Bella Durmiente Celeste','xv'],
['xv-princesa-sapo-cuento','La Princesa y el Sapo','xv'],
['cumple-valiente','Bosque Valiente','cumple'],
['xv-alicia-maravillas','Alicia en el País de las Maravillas','xv'],
['romance-eterno','Romance Eterno','boda'],
['xv-castillo-nubes','Castillo en las Nubes','xv'],
['xv-princesa-encantada','Princesa Encantada','xv'],
['xv-cristal-azul','Castillo de Cristal','xv'],
['cumple-guerreras-kpop','Guerreras K-pop','cumple'],
['xv-bella-durmiente','Bella Durmiente','xv'],
['minimalista','Minimalista','boda'],
['xv-princesita-lila','Princesita Lila','xv'],
['xv-lago-encantado','Lago Encantado','xv'],
['xv-princesa-rosa','Princesa Rosa','xv'],
['muestra-xv','Noche de Gala','xv'],
['amor-sin-fronteras','Amor sin Fronteras','boda'],
['xv-farol-rosa','Farol Rosa','xv'],
['xv-princesa-sapo','Princesa del Pantano','xv'],
['xv-cuento-rosa','Cuento Rosa al Atardecer','xv'],
['xv-pantano-encantado','Pantano Encantado','xv'],
['xv-rapunzel','La Torre de Rosas','xv'],
['xv-muneca-vino','Rosas Vino y Muñeca','xv']];
// sobres sin repetir; cada uno abre la invitación que lo lleva
const S=[
['jardin-sagrado','Marfil con sello vino','boda'],
['xv-cuento-vestido-azul','Puerta azul del castillo','xv'],
['cumple-princesa-cuento','Regalo celeste','cumple'],
['diseno-realista','Vino con mariposas','xv'],
['xv-esmeralda','Verde con esmeralda','xv'],
['cumple-safari','Safari con animalitos','cumple'],
['elegancia-atemporal','Marfil con flores en relieve','boda'],
['xv-atardecer-rosa','Regalo rosa al atardecer','xv'],
['xv-gatsby','Negro con sello dorado','xv'],
['cumple-principe-real','Regalo azul rey','cumple'],
['xv-noche-de-plata','Lila con corona de plata','xv'],
['xv-princesa-rosa','Puerta de rosas','xv'],
['flor-de-oriente','Arabescos y sello dorado','boda'],
['muestra-xv','Regalo con lazo rojo','xv'],
['cumple-guerreras-kpop','Corazón con alas','cumple'],
['xv-celeste-dorado','Azul en relieve','xv'],
['xv-farol-rosa','Rosa con corona y perlas','xv'],
['xv-alicia-maravillas','Cartas y llave de Alicia','xv'],
['amor-vibrante','Blanco con sello dorado','boda'],
['xv-invierno-azul','Regalo del castillo de hielo','xv'],
['cumple-kpop-lila','Regalo de concierto','cumple'],
['xv-lirios-verde','Crema entre lirios','xv'],
['xv-castillo-nubes','Puerta rosa con lazo lila','xv'],
['xv-bella-durmiente','Rosa viejo en relieve','xv'],
['dulce-vida','Blanco con sello de corazón','boda'],
['xv-princesa-sapo-cuento','Terciopelo verde','xv'],
['xv-princesita-lila','Regalo con lazo morado','xv'],
['cumple-valiente','Libro con corona','cumple'],
['xv-cristal-azul','Celeste con rosas','xv'],
['xv-lago-encantado','Verde con ranita','xv']];
const T={boda:'Boda',xv:'XV años',cumple:'Primer añito y cumpleaños'},visor=$('visor');
// Visor: nada de la invitación se descarga hasta que la tocan, y al cerrar se quita (se apaga la música y se libera memoria)
const marco=$('v-m');
const abrir=(i,n,t,sobre)=>{marco.innerHTML=`<img src="${B}m/${sobre?'s':'d'}/${i}.webp" alt="${n}"><span class="carga" role="status">Abriendo la invitación…</span>`;
const f=document.createElement('iframe');f.title='Invitación '+n;f.allow='autoplay; fullscreen';f.onload=()=>marco.querySelector('.carga')?.remove();f.src=`${B}demos/${i}/index.html`;marco.insertBefore(f,marco.lastChild);
$('v-n').textContent=n;$('v-t').textContent=sobre?'Tócalo para abrirlo y mira la invitación que lleva dentro.':'Toca para abrirla y desliza hacia abajo, igual que tus invitados.';$('v-b').textContent=sobre?'Quiero este sobre':'Quiero esta';
const w=$('v-w');w.dataset.wa=sobre?`Hola Vale 💕 Me gustó el sobre «${n}» (${T[t]}). ${DE}`:`Hola Vale 💕 Me gustó el diseño ${n} (${T[t]}). ${DE}`;w.href=url(w.dataset.wa);
document.documentElement.style.overflow='hidden';visor.showModal();try{history.pushState({visor:1},'')}catch(e){}window.fbq&&fbq('track','ViewContent',{content_name:n})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-d],[data-s]');if(!b)return;const s=b.dataset.s;abrir(...(s?S:D).find(d=>d[0]===(s||b.dataset.d)),!!s)});
let volviendo=false; // al cerrar con la × el aviso de «atrás» llega un instante después: no debe cerrar otra que ya se abrió
const limpiar=()=>{marco.replaceChildren();document.documentElement.style.overflow=''},cerrar=()=>{limpiar();visor.close();if(history.state?.visor&&!volviendo){volviendo=true;history.back()}};
visor.addEventListener('cancel',e=>{e.preventDefault();cerrar()});
addEventListener('popstate',()=>{if(volviendo){volviendo=false;if(visor.open){if(!history.state?.visor)history.pushState({visor:1},'')}else if(history.state?.visor){volviendo=true;history.back()}return}
if(visor.open){limpiar();visor.close()}}); // el botón «atrás» del celular cierra la invitación, no la página
visor.addEventListener('click',e=>{if(e.target===visor||e.target.closest('.x'))cerrar()});
for(const a of document.querySelectorAll('[data-wa]')){if(a.id!=='v-w')a.href=url(a.dataset.wa);a.target='_blank';a.rel='noopener';a.addEventListener('click',()=>window.fbq&&fbq('track','Contact',{canal:'whatsapp',content_name:a.dataset.wa}))}
$('v-w').target='_blank';$('v-w').rel='noopener';$('v-w').addEventListener('click',e=>window.fbq&&fbq('track','Contact',{canal:'whatsapp',content_name:e.currentTarget.dataset.wa}));
for(const e of document.querySelectorAll('.ej')){const t=e.textContent.trim().replace(/ /g,' '),b=document.createElement('button');b.type='button';b.textContent='Copiar texto';b.onclick=async()=>{try{await navigator.clipboard.writeText(t);b.textContent='Copiado'}catch{const r=document.createRange();r.selectNodeContents(e.firstChild);getSelection().removeAllRanges();getSelection().addRange(r);b.textContent='Ya está marcado: cópialo'}setTimeout(()=>b.textContent='Copiar texto',2200)};e.append(b)}
const q=document.querySelector('[data-lista]');if(q)q.onclick=async()=>{const t=[...document.querySelectorAll('#t-lista tbody tr')].map(r=>r.className==='gr'?'\n'+r.innerText.trim():'• '+r.cells[0].textContent+': ').join('\n').trim();try{await navigator.clipboard.writeText('Padrinos de mis XV años\n\n'+t);q.textContent='Lista copiada'}catch{q.textContent='No se pudo copiar'}setTimeout(()=>q.textContent='Copiar la lista',2200)};
const im=document.querySelector('[data-imprime]');if(im)im.onclick=()=>print();
const vis=new Set(),ob=new IntersectionObserver(es=>{es.forEach(e=>e.isIntersecting?vis.add(e.target):vis.delete(e.target));$('barra').classList.toggle('v',!vis.size)},{rootMargin:'-70px 0px 0px'});
document.querySelectorAll('main .wa').forEach(x=>ob.observe(x));
}
