(function(){
const N=window.NEGOCIO,E=N.efectos||{},$=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,cop=n=>'$'+new Intl.NumberFormat('es-CO').format(n),F=f=>f?(/^(https?:|\/|img\/)/.test(f)?f:'img/'+f):'';
const wa=t=>`https://wa.me/${N.whatsapp}?text=${encodeURIComponent(t)}`,hi=wa(`Hola ${N.nombre} 🌭 Quiero hacer un pedido. ¿Me ayudas?`);
const hm=h=>{h%=24;return `${h%12||12}:00 ${h<12?'a. m.':'p. m.'}`},p2=n=>String(n%24).padStart(2,'0');
const Hh=N.horario,t0=new Date(),x0=t0.getHours()+t0.getMinutes()/60,ab=Hh.abre<Hh.cierra?x0>=Hh.abre&&x0<Hh.cierra:x0>=Hh.abre||x0<Hh.cierra;
const st=ab?`<span class="ok">● Abierto ahora · hasta las ${hm(Hh.cierra)}</span>`:`<span class="no">● Cerrado ahora · abrimos a las ${hm(Hh.abre)}</span>`;
const ic={Instagram:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".6" fill="currentColor"/></svg>',
Facebook:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.900V12h2.500V9.800c0-2.500 1.500-3.900 3.800-3.900 1.100 0 2.200.2 2.200.2v2.500h-1.300c-1.200 0-1.600.8-1.600 1.600V12h2.800l-.4 2.900h-2.300v7A10 10 0 0 0 22 12z"/></svg>',
TikTok:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M16.500 2h-3.200v13.200a2.800 2.800 0 1 1-2.800-2.800c.3 0 .6 0 .8.100V9.200a6 6 0 1 0 5.200 6V8.700a7.300 7.300 0 0 0 4.200 1.300V6.800A4.300 4.300 0 0 1 16.500 2z"/></svg>',
wa:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.600 15L2 22l5.200-1.400A10 10 0 1 0 12 2zm5.200 14.100c-.2.600-1.300 1.200-1.800 1.200-.5.100-1 .2-3.300-.7-2.800-1.100-4.600-3.900-4.700-4.100-.1-.2-1.100-1.500-1.100-2.800s.7-2 .9-2.300c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .6l-.4.6c-.1.2-.3.3-.1.6.2.3.8 1.300 1.700 2.100 1.200 1 2.100 1.300 2.400 1.500.3.1.5.1.6-.1l.9-1.100c.2-.3.4-.2.6-.1l1.900.9c.3.1.5.2.5.3 0 .2 0 .8-.2 1.300z"/></svg>'};
const R=N.redes||{},soc=['Instagram','Facebook','TikTok'].map(n=>{const u=R[n.toLowerCase()];return `<a href="${u||'#'}"${u?' target="_blank" rel="noopener"':''} aria-label="${n}" title="${n}">${ic[n]}</a>`}).join('');
const [n1,...n2]=N.nombre.split(' '),logo=N.logo?`<img src="${F(N.logo)}" alt="${N.nombre}">`:`<span class="lgt">${n1} <b>${n2.join(' ')}</b></span>`;
const S=N.secciones.map(s=>({...s,items:s.items.map(p=>({op:s.op||[],ex:s.ex||[],e:s.e,...p}))})),P=[];S.forEach(s=>s.items.forEach(p=>P.push(p)));
const im=(f,a)=>f?`<img src="${F(f)}" alt="${a}" loading="lazy" onerror="this.remove()">`:'';
const row=p=>`<div class="rw"><div class="th">${p.e}${im(p.foto,p.n)}</div><div class="in"><h4>${p.n}${p.t?`<em>${p.t}</em>`:''}</h4><p>${p.d||''}</p><b>${cop(p.p)}</b></div><button class="btn y sm" data-i="${P.indexOf(p)}">Elegir</button></div>`;
const mapa=N.mapaEmbed||'https://maps.google.com/maps?q='+encodeURIComponent(N.nombre+' '+N.direccion+' '+N.ciudad)+'&output=embed',Nn=N.nosotros,Hr=N.hero;
const m=t0.getMonth(),nav=E.navidad===true||(E.navidad==='auto'&&(m===11||(m===0&&t0.getDate()<=6)));
const dog=h=>`<svg viewBox="0 0 120 112" aria-hidden="true"><ellipse cx="20" cy="50" rx="13" ry="26" fill="#fff" stroke="#111" stroke-width="5" transform="rotate(14 20 50)"/><ellipse cx="100" cy="50" rx="13" ry="26" fill="#fff" stroke="#111" stroke-width="5" transform="rotate(-14 100 50)"/><ellipse cx="60" cy="64" rx="40" ry="38" fill="#fff" stroke="#111" stroke-width="5"/><circle cx="44" cy="58" r="10" fill="#2aa7e8" stroke="#111" stroke-width="3"/><circle cx="76" cy="58" r="10" fill="#2aa7e8" stroke="#111" stroke-width="3"/><circle cx="46" cy="60" r="4" fill="#111"/><circle cx="78" cy="60" r="4" fill="#111"/><ellipse cx="60" cy="76" rx="7" ry="5" fill="#111"/><path d="M48 86q12 12 24 0" fill="none" stroke="#111" stroke-width="4" stroke-linecap="round"/><path d="M56 90q4 12 8 0z" fill="#ff6a7a"/>${h?'<path d="M28 34q32-48 64 0z" fill="#d11" stroke="#111" stroke-width="4"/><rect x="24" y="30" width="72" height="12" rx="6" fill="#fff" stroke="#111" stroke-width="3"/><circle cx="62" cy="6" r="9" fill="#fff" stroke="#111" stroke-width="3"/>':''}</svg>`;
$('#app').innerHTML=`<video id="bg" muted loop playsinline preload="auto"${N.poster?` poster="${F(N.poster)}"`:''}></video><div class="vo"></div>
<header class="hd"><div class="w nv"><a class="lg" href="#inicio">${logo}</a><nav class="mn"><a href="#menu">Menú</a><a href="#nosotros">Nosotros</a><a href="#ubicacion">Ubicación</a><a href="#contacto">Contacto</a></nav><a class="btn sm pd" target="_blank" rel="noopener" href="${hi}">Pedir online</a><button class="bg" aria-label="Abrir menú">☰</button></div></header>
<h1 class="sr">${N.nombre}: ${N.lema} en ${N.ciudad}</h1>
<main><section id="inicio" class="hero a"><div class="w hc"><div class="hl">${logo}</div><p class="hh">${Hr.titulo} <em>${Hr.acento}</em></p><p class="ht">${Hr.texto}</p><div class="cta"><a class="btn" target="_blank" rel="noopener" href="${hi}">Pedir online</a><a class="btn y" href="#menu">Ver el menú</a></div>${st}</div></section>
<section id="menu" class="b"><div class="w"><h2 class="h">Nuestro menú</h2><p class="nt0">${ab?'Elige tu categoría, personaliza y envía el pedido por WhatsApp.':'Ahora estamos cerrados: puedes armar tu pedido y lo atendemos al abrir.'}</p><div class="cg">${S.map((s,i)=>`<button class="ct" data-s="${i}"><div class="cf"><span>${s.e}</span>${im(s.foto,s.n)}</div><b>${s.n}</b><small>Ver más →</small></button>`).join('')}</div><div id="pn" class="pn" hidden></div></div></section>
<section id="nosotros" class="a"><div class="w nos"><div><h2 class="h">${Nn.titulo}</h2><p>${Nn.texto}</p></div><div class="pts">${Nn.puntos.map(p=>`<span>${p}</span>`).join('')}</div></div></section>
${N.promos?`<section class="b"><div class="w tc"><h2 class="h">Promos por WhatsApp</h2><p>Escríbenos y te avisamos de ofertas y novedades.</p><a class="btn" target="_blank" rel="noopener" href="${wa('Hola '+N.nombre+', quiero recibir promociones por WhatsApp 🌭')}">Quiero las promos</a></div></section>`:''}
<section id="ubicacion" class="b"><div class="w"><h2 class="h">Ubicación</h2><div class="mp"><div class="mc"><h3>Dónde estamos</h3><p>${N.direccion}</p><h3>Horario</h3><p>${Hh.texto}</p>${st}<a class="btn y" target="_blank" rel="noopener" href="https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(N.nombre+' '+N.direccion+' '+N.ciudad)}">Cómo llegar</a></div><iframe title="Mapa de ${N.nombre}" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="${mapa}"></iframe></div></div></section>
<section id="contacto" class="a"><div class="w tc"><h2 class="h">¿Antojo? Escríbenos</h2><p>Domicilios y pedidos por WhatsApp${N.telefono?` · Fijo: <a href="tel:${N.telefono}">${N.telefono}</a>`:''}</p><div class="cta jc"><a class="btn" target="_blank" rel="noopener" href="${hi}">Pedir online</a></div><div class="ics">${soc}</div></div></section></main>
<footer class="ft"><div class="w"><div class="fl">${logo}<div class="ics">${soc}</div></div><p>© ${t0.getFullYear()} ${N.nombre}. Todos los derechos reservados.</p></div></footer>
<div id="bar" class="bar" hidden></div><a class="fab" target="_blank" rel="noopener" href="${hi}" aria-label="Escribir por WhatsApp">${ic.wa}</a>
<div id="md" class="md" hidden></div><aside id="cr" class="cr" hidden></aside><div id="ts" class="ts"></div>
${E.mascota&&!RM?`<div class="ms">${dog(nav)}</div>`:''}`;
const cart=[],tot=()=>cart.reduce((a,l)=>a+l.u*l.q,0);let cur;
const msg=()=>`Hola ${N.nombre} 🌭 Quiero hacer este pedido:\n`+cart.map(l=>{const o=[...l.o,...l.e];return `• ${l.q} x ${l.p.n}${o.length?' ('+o.join(', ')+')':''} — ${cop(l.u*l.q)}${l.nt?'\n   Nota: '+l.nt:''}${N.enviarFoto&&l.p.foto?'\n   Foto: '+new URL(F(l.p.foto),location.href).href:''}`}).join('\n')+`\nTotal: ${cop(tot())}\n\nNombre: ___\n¿Recoger o domicilio? ___\nDirección: ___`;
const drawer=()=>{$('#cr').innerHTML=`<div class="ch"><h3>Tu pedido</h3><button class="x" data-x="cr" aria-label="Cerrar">✕</button></div><div class="cl">${cart.map((l,i)=>`<div class="ci"><div><b>${l.p.n}</b><small>${[...l.o,...l.e].join(', ')}${l.nt?' · '+l.nt:''}</small></div><div class="cq"><button data-c="${i}:-1" aria-label="Menos">−</button><b>${l.q}</b><button data-c="${i}:1" aria-label="Más">+</button></div><strong>${cop(l.u*l.q)}</strong><button class="rm" data-r="${i}" aria-label="Quitar">🗑</button></div>`).join('')}</div><div class="cf2"><p>Total <b>${cop(tot())}</b></p><a class="btn" target="_blank" rel="noopener" href="${wa(msg())}">Enviar pedido por WhatsApp</a></div>`};
const bar=()=>{const n=cart.reduce((a,l)=>a+l.q,0),b=$('#bar');b.hidden=!n;b.innerHTML=n?`<span>🛒 ${n} producto${n>1?'s':''} · <b>${cop(tot())}</b></span><button class="btn y sm" data-x="cro">Ver pedido</button>`:'';if(n)drawer();else $('#cr').hidden=true};
const toast=t=>{const e=$('#ts');e.textContent=t;e.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('on'),1800)};
const sel=()=>{const p=cur,o=p.op.map((g,gi)=>g.o[+$(`#md input[name=g${gi}]:checked`).value]),e=$$('#md input[type=checkbox]:checked').map(c=>p.ex[+c.value]);return{o,e,u:p.p+o.reduce((a,v)=>a+v[1],0)+e.reduce((a,v)=>a+v[1],0)}};
const calc=()=>{$('#add').textContent=`Agregar al pedido · ${cop(sel().u*+$('#qn').textContent)}`};
const modal=i=>{cur=P[i];const p=cur;$('#md').innerHTML=`<div class="mb" data-x="md"></div><div class="mx" role="dialog" aria-label="${p.n}"><button class="x" data-x="md" aria-label="Cerrar">✕</button><div class="mp"><span>${p.e}</span>${im(p.foto,p.n)}</div><div class="mi"><h3>${p.n}</h3><p>${p.d||''}</p>${p.op.map((g,gi)=>`<fieldset><legend>${g.g}</legend>${g.o.map(([l,d],oi)=>`<label class="pl"><input type="radio" name="g${gi}" value="${oi}"${oi?'':' checked'}><span>${l}${d?` <small>+${cop(d)}</small>`:''}</span></label>`).join('')}</fieldset>`).join('')}${p.ex.length?`<fieldset><legend>Adicionales</legend>${p.ex.map(([l,d],ei)=>`<label class="pl"><input type="checkbox" value="${ei}"><span>${l} <small>+${cop(d)}</small></span></label>`).join('')}</fieldset>`:''}<label class="nt">Nota (opcional)<textarea id="nt" rows="2" placeholder="Ej: sin cebolla, salsa aparte"></textarea></label><div class="mf"><div class="qt"><button data-q="-1" aria-label="Menos">−</button><b id="qn">1</b><button data-q="1" aria-label="Más">+</button></div><button class="btn y" data-x="add" id="add"></button></div></div></div>`;$('#md').hidden=false;document.body.classList.add('lk');calc()};
const X={md:()=>{$('#md').hidden=true;document.body.classList.remove('lk')},pn:()=>{$('#pn').hidden=true;$$('.ct').forEach(c=>c.classList.remove('on'))},cr:()=>{$('#cr').hidden=true},cro:()=>{if(cart.length){drawer();$('#cr').hidden=false}},
add:()=>{const{o,e,u}=sel();cart.push({p:cur,o:o.map(v=>v[0]),e:e.map(v=>v[0]),u,q:+$('#qn').textContent,nt:$('#nt').value.trim()});X.md();bar();toast('Agregado al pedido ✓')}};
const sec=i=>{const s=S[i],pn=$('#pn');$$('.ct').forEach((c,j)=>c.classList.toggle('on',j===i));pn.hidden=false;pn.innerHTML=`<div class="ph"><h3>${s.e} ${s.n}</h3><button class="x" data-x="pn">✕ Cerrar</button></div>${s.items.map(row).join('')}`;pn.scrollIntoView({behavior:'smooth',block:'nearest'})};
document.addEventListener('click',e=>{const b=e.target.closest('[data-s],[data-i],[data-x],[data-q],[data-c],[data-r]');if(!b){if(e.target.closest('.mn a'))$('.hd').classList.remove('open');return}const d=b.dataset;
if(d.s!==undefined)sec(+d.s);else if(d.i!==undefined)modal(+d.i);else if(d.x)X[d.x]();
else if(d.q){$('#qn').textContent=Math.max(1,+$('#qn').textContent+ +d.q);calc()}
else if(d.c){const[i,k]=d.c.split(':').map(Number);cart[i].q+=k;if(cart[i].q<1)cart.splice(i,1);bar()}
else if(d.r!==undefined){cart.splice(+d.r,1);bar()}});
$('#md').addEventListener('change',calc);addEventListener('keydown',e=>{if(e.key==='Escape'){X.md();X.cr()}});
$('.bg').onclick=()=>$('.hd').classList.toggle('open');
if(E.brasas&&!RM){const h=$('.hero');for(let i=0;i<18;i++){const s=document.createElement('i');s.className='br';s.style.cssText=`left:${Math.random()*100}%;--s:${4+Math.random()*7}px;--t:${5+Math.random()*7}s;--d:${-Math.random()*10}s`;h.appendChild(s)}}
const v=$('#bg'),src=matchMedia('(max-width:700px)').matches?N.videoMovil:N.video;
if(src&&!RM&&!(navigator.connection&&navigator.connection.saveData)){
  const lista=Array.isArray(src)?src:[src];
  let idx=0;
  v.muted=true;
  if(lista.length>1)v.loop=false;
  const cargarVideo=()=>{
    v.src=F(lista[idx]);
    v.load();
    v.play&&v.play().catch(()=>{});
    idx=(idx+1)%lista.length;
  };
  v.onended=cargarVideo;
  cargarVideo();
}
const s0=document.createElement('script');s0.type='application/ld+json';s0.textContent=JSON.stringify({"@context":"https://schema.org","@type":"FastFoodRestaurant",name:N.nombre,address:N.direccion,telephone:'+'+N.whatsapp,servesCuisine:'Comidas rápidas',openingHours:`Mo-Su ${p2(Hh.abre)}:00-${p2(Hh.cierra)}:00`,sameAs:Object.values(R).filter(Boolean)});document.head.appendChild(s0);
})();
