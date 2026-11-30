/* ===== V27.45 · Estética Vincular Business (capa de presentación) =====
   Barra lateral en secciones con íconos de color y «¿Qué querés hacer?» con botones grandes arriba del Dashboard.
   Configuración en window.VBC (secciones, íconos y botones). Sólo presentación: no cambia datos ni cálculos. */
(function(){
const C=window.VBC||{};if(typeof renderNav!=='function'||typeof VISTAS!=='object')return;
const st=document.createElement('style');st.textContent=`
.nav .vbsec{font-size:.72rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--mut);opacity:.8;padding:14px 11px 4px}
.nav .vbsec:first-child{padding-top:4px}
.nav a .ic.vbe{font-size:1.15rem;line-height:1;width:22px}
#qa-box{margin:0 0 16px}#qa-box h2{font-size:1.02rem;margin:0 0 10px}
#qa-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px}
#qa-grid button{display:flex;align-items:center;gap:10px;min-height:74px;padding:12px 14px;border-radius:16px;border:1px solid var(--line);background:var(--card,var(--panel,#fff));color:var(--tx,var(--ink,inherit));font:700 1rem/1.2 inherit;text-align:left;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.06);transition:transform .08s,border-color .15s}
#qa-grid button:hover,#qa-grid button:focus-visible{border-color:var(--accent,var(--acc,#2f6fed))}#qa-grid button:active{transform:scale(.97)}
#qa-grid button .qi{font-size:1.85rem;line-height:1;flex:none}#qa-grid button small{display:block;font-weight:500;font-size:.78rem;color:var(--mut);margin-top:2px}
#qa-grid button.pri{background:linear-gradient(135deg,var(--accent,var(--acc,#2f6fed)),color-mix(in srgb,var(--accent,var(--acc,#2f6fed)) 70%,#fff));color:var(--vbc-ink,#fff);border-color:transparent}
#qa-grid button.pri small{color:var(--vbc-ink,#fff);opacity:.9}
@media(max-width:600px){#qa-grid{grid-template-columns:repeat(2,minmax(0,1fr))}#qa-grid button{min-width:0;padding:10px;font-size:.96rem}#qa-grid button>span:last-child{min-width:0;overflow-wrap:anywhere}#qa-grid button.pri{grid-column:1/-1;min-height:80px;font-size:1.12rem}}`;
document.head.appendChild(st);if(C.priInk)document.documentElement.style.setProperty('--vbc-ink',C.priInk);
const esc2=s=>String(s==null?'':s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const _rn=renderNav;
renderNav=function(){_rn.apply(this,arguments);try{const nav=document.getElementById('nav');if(!nav||!C.sec)return;
 const A={};nav.querySelectorAll('a[data-v]').forEach(a=>{A[a.dataset.v]=a;const ic=a.querySelector('.ic');const e=C.emo&&C.emo[a.dataset.v];if(ic&&e){ic.classList.add('vbe');ic.textContent=e;}});
 const frag=document.createDocumentFragment();const used=new Set();
 C.sec.forEach(([t,ids])=>{const L=ids.filter(k=>A[k]);if(!L.length)return;if(t){const h=document.createElement('div');h.className='vbsec';h.textContent=t;frag.appendChild(h);}L.forEach(k=>{frag.appendChild(A[k]);used.add(k);});});
 Object.keys(A).filter(k=>!used.has(k)).forEach(k=>frag.appendChild(A[k]));
 nav.innerHTML='';nav.appendChild(frag);}catch(e){console.warn(e);}};
const _d=VISTAS.dashboard;
VISTAS.dashboard=function(){const h=_d.apply(this,arguments);try{const L=(C.qa?C.qa():[]).filter(Boolean);if(!L.length)return h;
 return '<section id="qa-box" aria-label="Accesos rápidos"><h2>¿Qué querés hacer?</h2><div id="qa-grid">'+L.map(([act,v,ic,t,d,c])=>'<button type="button" class="'+(c||'')+'" data-a="'+act+'"'+(v?' data-v="'+v+'"':'')+'><span class="qi" aria-hidden="true">'+ic+'</span><span>'+esc2(t)+'<small>'+esc2(d)+'</small></span></button>').join('')+'</div></section>'+h;}catch(e){return h;}};
try{if(typeof render==='function'&&typeof S!=='undefined'&&S)render();}catch(e){}
})();
