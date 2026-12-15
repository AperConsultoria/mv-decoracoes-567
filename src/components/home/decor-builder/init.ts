// @ts-nocheck
/* Comportamento do "Monte a sua decoração" (vindo da prévia aprovada).
   Limitado ao elemento raiz; ouvintes são desfeitos na limpeza. */
export type BuilderItem = { n: number; nome: string; cat: string; img: string; t: string };
export function initDecorBuilder(root: HTMLElement, opts: { items: BuilderItem[]; phone: string }): () => void {
  const ac = new AbortController();
  const origAdd = EventTarget.prototype.addEventListener;
  EventTarget.prototype.addEventListener = function (t, f, o) {
    const opt = o && typeof o === "object" ? { ...o, signal: ac.signal } : { capture: !!o, signal: ac.signal };
    return origAdd.call(this, t, f, opt);
  };
  try {
    const WA = opts.phone;
    const $ = (s) => root.querySelector(s), $$ = (s) => [...root.querySelectorAll(s)];
    const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
    const pad = (n) => String(n).padStart(2, "0");
    const IT = opts.items;
/* ---------- Monte sua decoração ---------- */
const hex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
const mix=(a,b,t)=>'#'+hex(a).map((v,i)=>Math.round(v+(hex(b)[i]-v)*t).toString(16).padStart(2,'0')).join('');
const lum=h=>{const[r,g,b]=hex(h);return(.299*r+.587*g+.114*b)/255};
const FMT=[{id:'mesa',n:'Festa na Mesa',p:60,img:'/mv-imagens/t/foto-05.jpg'},{id:'kit',n:'Kit Pegue e Monte',p:100,img:'/mv-imagens/t/foto-12.jpg'},{id:'pronta',n:'Decoração Pronta',p:300,img:'/mv-imagens/t/foto-40.jpg'}];
const PAN=[['redondo','Redondo'],['arco','Arco romano'],['trio','Trio de painéis'],['quadrado','Quadro com moldura']];
const PANC=[['Rosa','#f3b7c6'],['Rosé','#e8bcae'],['Branco','#f8f4ef'],['Azul bebê','#b9d6f2'],['Azul royal','#3f6fd8'],['Lilás','#cdb8ec'],['Verde menta','#bfe6d8'],['Amarelo','#f6e19a'],['Vinho','#7a2338'],['Preto','#2a2326'],['Dourado','#d9b465']];
const ARC=[['lateral','Arco lateral'],['completo','Arco completo'],['duplo','Dois lados'],['nenhum','Sem arco']];
const BAL=[['Rosa','#f29bb8'],['Rosé gold','#d8a39b'],['Pink','#e0487f'],['Lilás','#b99be6'],['Azul bebê','#9cc8f2'],['Azul royal','#3f6fd8'],['Verde menta','#8fd6c2'],['Verde','#3aa05a'],['Amarelo','#f6d36b'],['Laranja','#f39a4a'],['Vermelho','#d8323c'],['Dourado','#c79a3e'],['Prata','#c4c8cf'],['Branco','#f7f3f0'],['Preto','#2a2326'],['Marrom','#8a5a44']];
const MESA=[['cavalete','Cavalete provençal'],['dourada','Mesa dourada'],['cilindros','Trio de cilindros']];
const CILC=[['Branco','#f7f3ef'],['Dourado','#d2aa5a'],['Rosa','#f0b3c3'],['Azul','#a9c9ec'],['Verde menta','#bfe6d8'],['Preto','#2b2427']];
const ENF=[['bolo','Bolo fake'],['doces','Bandeja de doces'],['flores','Vaso de flores'],['neon','Número neon'],['tapete','Tapete']];
const DEF=()=>({fmt:'kit',pan:'redondo',panC:'Azul bebê',nome:'Helena',tema:null,temaTxt:'',arc:'lateral',bal:['Azul royal','Pink','Branco'],bub:true,chao:false,mesa:'cavalete',cil:2,cilC:'Branco',enf:['bolo','flores','doces'],idade:'1',ent:'Quero entrega'});
let S=DEF(),tab=0;
const colOf=(L,n)=>(L.find(x=>x[0]===n)||L[0])[1];

/* ícones das opções */
const icoP={redondo:'<circle cx="27" cy="22" r="17" fill="#f3b7c6"/>',arco:'<path d="M15 42V20a12 12 0 0 1 24 0v22z" fill="#f3b7c6"/>',trio:'<path d="M20 42V14a7 7 0 0 1 14 0v28zM7 42V24a5 5 0 0 1 10 0v18zM37 42V24a5 5 0 0 1 10 0v18z" fill="#f3b7c6"/>',quadrado:'<rect x="11" y="5" width="32" height="36" rx="3" fill="#f3b7c6" stroke="#c9a04f" stroke-width="2.5"/>'};
const bb=(x,y,r,c)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const icoA={lateral:'<circle cx="27" cy="24" r="13" fill="#f3e8dc"/>'+[[12,36],[11,28],[13,20],[18,13],[25,9]].map(([x,y],i)=>bb(x,y,5,['#f29bb8','#c9a04f','#e0487f'][i%3])).join(''),completo:'<circle cx="27" cy="24" r="13" fill="#f3e8dc"/>'+[[12,34],[12,24],[16,15],[24,10],[32,10],[39,15],[42,24],[42,34]].map(([x,y],i)=>bb(x,y,4.6,['#f29bb8','#c9a04f','#e0487f'][i%3])).join(''),duplo:'<circle cx="27" cy="24" r="13" fill="#f3e8dc"/>'+[[12,36],[11,28],[14,20],[42,36],[43,28],[40,20]].map(([x,y],i)=>bb(x,y,5,['#f29bb8','#c9a04f','#e0487f'][i%3])).join(''),nenhum:'<circle cx="27" cy="24" r="13" fill="#f3e8dc"/>'};
const icoM={cavalete:'<rect x="8" y="16" width="38" height="4" rx="1" fill="#e6dcd2"/><rect x="11" y="20" width="32" height="18" fill="#f6f1ea" stroke="#ddd0c3"/>',dourada:'<rect x="8" y="16" width="38" height="3" fill="#c9a04f"/><path d="M12 19l9 20M42 19l-9 20M14 30h26" stroke="#c9a04f" stroke-width="2"/>',cilindros:'<rect x="6" y="20" width="12" height="20" fill="#f1e9e1" stroke="#ddd0c3"/><rect x="21" y="12" width="12" height="28" fill="#f1e9e1" stroke="#ddd0c3"/><rect x="36" y="24" width="12" height="16" fill="#f1e9e1" stroke="#ddd0c3"/>'};
const optBtns=(L,ico,key)=>L.map(([id,n])=>`<button class="op" data-k="${key}" data-v="${id}"><svg viewBox="0 0 54 44">${ico[id]}</svg>${n}</button>`).join('');
const swBtns=(L,key)=>L.map(([n,c])=>`<button data-k="${key}" data-v="${n}" style="--c:${c}" aria-label="${n}" title="${n}"></button>`).join('');
$('#oFmt').innerHTML=FMT.map(f=>`<button class="op" data-k="fmt" data-v="${f.id}"><img src="${f.img}" alt=""><div><b style="display:block;font-size:.85rem">${f.n}</b><small>a partir de R$ ${f.p}</small></div></button>`).join('');
$('#oPan').innerHTML=optBtns(PAN,icoP,'pan');$('#oArc').innerHTML=optBtns(ARC,icoA,'arc');$('#oMesa').innerHTML=optBtns(MESA,icoM,'mesa');
$('#oPanC').innerHTML=swBtns(PANC,'panC');$('#oBal').innerHTML=swBtns(BAL,'bal');$('#oCilC').innerHTML=swBtns(CILC,'cilC');
$('#oEnf').innerHTML=ENF.map(([id,n])=>`<label><input type="checkbox" data-e="${id}">${n}</label>`).join('');
$('#oTema').innerHTML=IT.map(i=>`<button data-tema="${i.n}"><img src="${i.t}" alt="" loading="lazy"><span>${esc(i.nome)}</span></button>`).join('');

/* cena */
const svg=$('#scene');
const CX=400,FLOOR=535;
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const PG={redondo:{c:[400,250],rx:180,ry:180},arco:{c:[400,300],rx:140,ry:190},trio:{c:[400,295],rx:200,ry:195},quadrado:{c:[400,280],rx:180,ry:200}};
const gradB=(id,c)=>`<radialGradient id="${id}" cx="38%" cy="32%" r="70%"><stop offset="0" stop-color="${mix(c,'#ffffff',.6)}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${mix(c,'#000000',.28)}"/></radialGradient>`;
function L_wall(){return`<defs><linearGradient id="wl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbf5f0"/><stop offset="1" stop-color="#efe1d6"/></linearGradient><linearGradient id="fl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6d2bf"/><stop offset="1" stop-color="#cfb294"/></linearGradient><filter id="glw" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="6" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter><filter id="sh"><feDropShadow dx="0" dy="8" stdDeviation="8" flood-color="#3a1420" flood-opacity=".22"/></filter></defs>
<rect width="800" height="600" fill="url(#wl)"/>${[...Array(9)].map((_,i)=>`<rect x="${i*92-10}" y="0" width="1" height="${FLOOR-60}" fill="#e7d7ca"/>`).join('')}
<rect y="${FLOOR-60}" width="800" height="${600-FLOOR+60}" fill="url(#fl)"/>${[...Array(6)].map((_,i)=>`<line x1="0" x2="800" y1="${FLOOR-60+i*22+8}" y2="${FLOOR-60+i*22+8}" stroke="#c9a98a" stroke-opacity=".35"/>`).join('')}<rect y="${FLOOR-62}" width="800" height="4" fill="#d8c3ae"/>`}
function L_panel(){const c=colOf(PANC,S.panC),c1=mix(c,'#ffffff',.35),dk=lum(c)<.45,tx=dk?'#F6D36B':'#1B3A8A';
  const g=`<defs><linearGradient id="pg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c1}"/><stop offset="1" stop-color="${c}"/></linearGradient><pattern id="pd" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="4" cy="4" r="1.4" fill="#fff" opacity=".35"/></pattern></defs>`;
  let sh='',ty=250,w=300;
  if(S.pan==='redondo'){sh=`<circle cx="400" cy="250" r="170" fill="url(#pg)"/><circle cx="400" cy="250" r="170" fill="url(#pd)"/><circle cx="400" cy="250" r="158" fill="none" stroke="#c9a04f" stroke-width="2" opacity=".7"/><rect x="352" y="418" width="96" height="58" fill="#c9a04f" opacity=".0"/>`;ty=205;w=250}
  if(S.pan==='arco'){const p='M265 476V280a135 135 0 0 1 270 0v196z';sh=`<path d="${p}" fill="url(#pg)"/><path d="${p}" fill="url(#pd)"/><path d="M279 476V282a121 121 0 0 1 242 0v194" fill="none" stroke="#c9a04f" stroke-width="2" opacity=".7"/>`;ty=245;w=220}
  if(S.pan==='trio'){const a='M325 476V185a75 75 0 0 1 150 0v291z',b='M218 476V290a48 48 0 0 1 96 0v186z',d='M486 476V290a48 48 0 0 1 96 0v186z';const c2=mix(c,'#ffffff',.55);sh=`<path d="${b}" fill="${c2}"/><path d="${d}" fill="${c2}"/><path d="${b}" fill="url(#pd)"/><path d="${d}" fill="url(#pd)"/><path d="${a}" fill="url(#pg)" filter="url(#sh)"/><path d="${a}" fill="url(#pd)"/>`;ty=215;w=135}
  if(S.pan==='quadrado'){sh=`<rect x="250" y="95" width="300" height="381" rx="10" fill="url(#pg)" stroke="#c9a04f" stroke-width="9"/><rect x="250" y="95" width="300" height="381" rx="10" fill="url(#pd)"/><rect x="266" y="111" width="268" height="349" rx="4" fill="none" stroke="#f0d68f" stroke-width="1.5"/>`;ty=215;w=250}
  const nm=S.nome.trim(),fs=Math.min(78,w*1.9/Math.max(nm.length,3));
  const tema=S.tema?IT.find(i=>i.n===S.tema).nome:S.temaTxt;
  return g+`<g class="pop sway" filter="url(#sh)">${sh}</g>`+(nm?`<text class="pop" style="--dl:.15s" x="400" y="${ty}" text-anchor="middle" font-family="Great Vibes,cursive" font-size="${fs}" fill="${tx}">${esc(nm)}</text>`:'')+(tema?`<text class="pop" style="--dl:.25s" x="400" y="${ty+(nm?36:0)}" text-anchor="middle" font-family="Poppins,sans-serif" font-size="13" letter-spacing="3" fill="${tx}" opacity=".85">${esc(tema.toUpperCase().slice(0,28))}</text>`:'')}
function balloons(){const g=PG[S.pan],cols=S.bal.length?S.bal:['Branco'];const R=rng(7+S.pan.length*13);
  const segs={lateral:[[148,288]],completo:[[150,390]],duplo:[[146,218],[322,394]],nenhum:[]}[S.arc];
  const out=[];segs.forEach(([a0,a1])=>{for(let a=a0;a<=a1;a+=6.5){for(let k=0;k<3;k++){const r=11+R()*21,off=(R()-.5)*52,ang=(a+(R()-.5)*5)*Math.PI/180;const ci=Math.floor(R()*cols.length);const bub=S.bub&&R()<.1;out.push({x:g.c[0]+(g.rx+off)*Math.cos(ang),y:g.c[1]+(g.ry+off)*Math.sin(ang),r:bub?24+R()*8:r,ci,bub})}}});
  return out.sort((p,q)=>q.r-p.r)}
function L_bal(){const cols=S.bal.length?S.bal:['Branco'];const d=cols.map((n,i)=>gradB('b'+i,colOf(BAL,n))).join('');if(S.arc==='nenhum')return`<defs>${d}</defs>`;
  const bs=balloons();return`<defs>${d}<radialGradient id="bub" cx="35%" cy="30%" r="70%"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".3" stop-color="#fff" stop-opacity=".15"/><stop offset="1" stop-color="#fff" stop-opacity=".35"/></radialGradient></defs><g>`+bs.map((b,i)=>b.bub?`<circle class="bb" style="--dl:${(i*.006).toFixed(3)}s" cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="${b.r.toFixed(1)}" fill="url(#bub)" stroke="#fff" stroke-opacity=".8"/>`:`<circle class="bb" style="--dl:${(i*.006).toFixed(3)}s" cx="${b.x.toFixed(1)}" cy="${b.y.toFixed(1)}" r="${b.r.toFixed(1)}" fill="url(#b${b.ci})"/>`).join('')+'</g>'}
const cyl=(x,w,h,c,dl=0)=>{const top=FLOOR-h,c2=mix(c,'#000000',.12),c3=mix(c,'#ffffff',.45);return`<g class="pop" style="--dl:${dl}s" filter="url(#sh)"><rect x="${x-w/2}" y="${top}" width="${w}" height="${h}" fill="url(#cg${c.slice(1)})"/><ellipse cx="${x}" cy="${FLOOR}" rx="${w/2}" ry="${w*.13}" fill="${c2}"/><ellipse cx="${x}" cy="${top}" rx="${w/2}" ry="${w*.13}" fill="${c3}"/></g>`};
const cylDef=c=>`<linearGradient id="cg${c.slice(1)}"><stop offset="0" stop-color="${mix(c,'#ffffff',.3)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${mix(c,'#000000',.2)}"/></linearGradient>`;
function L_cyl(){if(!S.cil)return'';const c=colOf(CILC,S.cilC);return`<defs>${cylDef(c)}</defs>`+cyl(150,92,165,c)+cyl(650,92,120,c,.08)+(S.arc!=='nenhum'?(()=>{const cols=S.bal.length?S.bal:['Branco'];return[[150,FLOOR-165],[650,FLOOR-120]].map(([x,y],j)=>[...Array(5)].map((_,i)=>`<circle class="bb" style="--dl:${.2+i*.05}s" cx="${x-22+i*11}" cy="${y-14-(i%2)*14}" r="${14-(i%2)*3}" fill="url(#b${(i+j)%cols.length})"/>`).join('')).join('')})():'')}
function L_rug(){if(!S.enf.includes('tapete'))return'';const c=colOf(PANC,S.panC);return`<ellipse class="pop" cx="400" cy="${FLOOR+22}" rx="270" ry="36" fill="${mix(c,'#ffffff',.3)}" stroke="#c9a04f" stroke-width="3" stroke-dasharray="2 8" stroke-linecap="round"/>`}
let SLOT={};
function L_mesa(){const c=colOf(CILC,S.cilC);
  if(S.mesa==='cavalete'){SLOT={L:[322,388],C:[400,388],R:[478,388]};return`<g class="pop" filter="url(#sh)"><rect x="276" y="402" width="8" height="${FLOOR-402}" fill="#efe7de"/><rect x="516" y="402" width="8" height="${FLOOR-402}" fill="#efe7de"/><rect x="270" y="400" width="260" height="112" rx="3" fill="#f8f3ec" stroke="#e3d6c9"/>${[0,1,2].map(i=>`<rect x="${284+i*80}" y="414" width="72" height="84" rx="3" fill="none" stroke="#e0d1c3" stroke-width="2"/>`).join('')}<rect x="250" y="386" width="300" height="16" rx="4" fill="#fdfaf6" stroke="#e3d6c9"/></g>`}
  if(S.mesa==='dourada'){SLOT={L:[322,390],C:[400,390],R:[478,390]};return`<defs><linearGradient id="gd" x1="0" x2="1"><stop offset="0" stop-color="#a77a2c"/><stop offset=".5" stop-color="#f0d68f"/><stop offset="1" stop-color="#a77a2c"/></linearGradient></defs><g class="pop" filter="url(#sh)" stroke="url(#gd)" stroke-width="6" stroke-linecap="round" fill="none"><path d="M280 398L336 ${FLOOR}M520 398L464 ${FLOOR}M280 ${FLOOR}L336 398M520 ${FLOOR}L464 398M300 470H500"/></g><rect class="pop" x="252" y="388" width="296" height="10" rx="3" fill="url(#gd)"/><rect class="pop" x="262" y="382" width="276" height="6" rx="3" fill="#fff" opacity=".7"/>`}
  const cc=mix(c,'#ffffff',.25);SLOT={L:[308,FLOOR-125],C:[400,FLOOR-158],R:[492,FLOOR-104]};return`<defs>${cylDef(cc)}</defs>`+cyl(308,86,125,cc)+cyl(400,92,158,cc,.06)+cyl(492,86,104,cc,.12)}
function L_items(){const b1=colOf(BAL,S.bal[0]||'Rosa'),b2=colOf(BAL,S.bal[1]||S.bal[0]||'Branco'),o=[];
  if(S.enf.includes('bolo')){const[x,y]=SLOT.C,ck=mix(b1,'#ffffff',.55);o.push(`<g class="pop" style="--dl:.1s"><ellipse cx="${x}" cy="${y-2}" rx="44" ry="6" fill="#d9b465"/><rect x="${x-4}" y="${y-14}" width="8" height="12" fill="#d9b465"/><ellipse cx="${x}" cy="${y-14}" rx="40" ry="5" fill="#f0d68f"/><rect x="${x-36}" y="${y-60}" width="72" height="46" rx="5" fill="${ck}"/><path d="M${x-36} ${y-56}q6 12 12 0t12 0t12 0t12 0t12 0t12 0v-4h-72z" fill="#fff"/><rect x="${x-25}" y="${y-94}" width="50" height="35" rx="5" fill="${mix(b2,'#ffffff',.6)}"/><path d="M${x-25} ${y-90}q6 10 12 0t13 0t12 0t13 0v-4h-50z" fill="#fff"/><path d="M${x} ${y-118}l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z" fill="#d9b465"/></g>`)}
  if(S.enf.includes('doces')){const[x,y]=SLOT.L,dc=['#6b3a2a','#d9b465',b1,'#fff'];o.push(`<g class="pop" style="--dl:.18s"><rect x="${x-2}" y="${y-58}" width="4" height="56" fill="#d9b465"/><ellipse cx="${x}" cy="${y-3}" rx="34" ry="6" fill="#e9d29a"/><ellipse cx="${x}" cy="${y-50}" rx="24" ry="5" fill="#e9d29a"/>${[-24,-14,-4,6,16,26].map((d,i)=>`<circle cx="${x+d-1}" cy="${y-11}" r="5.5" fill="${dc[i%4]}"/>`).join('')}${[-14,-4,6,16].map((d,i)=>`<circle cx="${x+d-1}" cy="${y-57}" r="5" fill="${dc[(i+1)%4]}"/>`).join('')}</g>`)}
  if(S.enf.includes('flores')){const[x,y]=SLOT.R,f=['#ffffff',mix(b1,'#ffffff',.4),'#f6e7ea',b2];o.push(`<g class="pop" style="--dl:.26s"><path d="M${x-14} ${y}l-4-34h36l-4 34z" fill="#d9b465"/><g>${[[-20,-44],[-8,-50],[6,-48],[18,-42],[-14,-60],[2,-64],[14,-58],[-4,-38]].map(([dx,dy],i)=>`<ellipse cx="${x+dx+8}" cy="${y+dy+4}" rx="${i%2?7:5}" ry="3.5" fill="#7fae7a" transform="rotate(${i*40} ${x+dx+8} ${y+dy+4})"/>`).join('')}${[[-16,-46,12],[0,-54,14],[16,-46,12],[-8,-66,10],[10,-68,11],[0,-40,9]].map(([dx,dy,r],i)=>`<circle cx="${x+dx}" cy="${y+dy}" r="${r}" fill="${f[i%4]}" stroke="${mix(f[i%4],'#000000',.08)}"/>`).join('')}</g></g>`)}
  if(S.enf.includes('neon')){const n=(S.idade||'1').replace(/\D/g,'').slice(0,2)||'1',c=colOf(BAL,S.bal.find(b=>!['Branco','Prata','Preto'].includes(b))||'Pink');o.push(`<g class="pop" style="--dl:.34s"><text x="${S.cil?236:190}" y="${FLOOR+38}" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="600" font-size="140" fill="none" stroke="${c}" stroke-width="9" filter="url(#glw)" class="glow">${n}</text><text x="${S.cil?236:190}" y="${FLOOR+38}" text-anchor="middle" font-family="Poppins,sans-serif" font-weight="600" font-size="140" fill="none" stroke="#fff" stroke-width="3">${n}</text></g>`)}
  return o.join('')}
function L_chao(){if(!S.chao)return'';const cols=S.bal.length?S.bal:['Branco'];return[[70,FLOOR-10],[730,FLOOR-10]].map(([x,y],j)=>[[0,0,30],[-30,-10,22],[28,-14,24],[-12,-40,26],[16,-46,20],[-4,-72,22],[24,-6,16]].map(([dx,dy,r],i)=>`<circle class="bb" style="--dl:${(.1+i*.05+j*.1).toFixed(2)}s" cx="${x+dx}" cy="${y+dy-r}" r="${r}" fill="url(#b${(i+j)%cols.length})"/>`).join('')).join('')}
const LAY=['wall','panel','bal','cyl','rug','mesa','items','chao'];
const FN={wall:L_wall,panel:L_panel,bal:L_bal,cyl:L_cyl,rug:L_rug,mesa:L_mesa,items:L_items,chao:L_chao};
svg.innerHTML=LAY.map(l=>`<g id="ly-${l}"></g>`).join('');
const draw=(...ls)=>{if(ls.includes('mesa')&&!ls.includes('items'))ls.push('items');if(ls.includes('bal')){['cyl','chao'].forEach(x=>{if(!ls.includes(x))ls.push(x)})}LAY.forEach(l=>{if(ls.includes(l)){if(l==='items')L_mesaSlots();$('#ly-'+l).innerHTML=FN[l]()}})};
function L_mesaSlots(){if(!SLOT.C)L_mesa()}
/* desenhar a mesa antes dos enfeites para conhecer as posições */
const drawAll=()=>draw(...LAY);

/* estado → interface */
function sync(){
  $$('[data-k]').forEach(b=>{const k=b.dataset.k,v=b.dataset.v;const on=k==='bal'?S.bal.includes(v):S[k]===v;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);if(k==='bal')b.dataset.n=on?S.bal.indexOf(v)+1:''});
  $('#nPanC').textContent=S.panC;$('#nCilC').textContent=S.cilC;$('#nBal').textContent=S.bal.length?S.bal.join(' · '):'Escolha pelo menos uma cor';
  $$('#oCil .chip').forEach(b=>b.classList.toggle('on',+b.dataset.v===S.cil));
  $$('#oEnt .chip').forEach(b=>b.classList.toggle('on',b.dataset.v===S.ent));
  $$('#oEnf input').forEach(i=>i.checked=S.enf.includes(i.dataset.e));
  $$('#oTema button').forEach(b=>b.classList.toggle('on',+b.dataset.tema===S.tema));
  $('#iNome').value=S.nome;$('#iIdade').value=S.idade;$('#cBub').checked=S.bub;$('#cChao').checked=S.chao;$('#iTema').value=S.temaTxt;
  upd();
}
function upd(){
  const f=FMT.find(x=>x.id===S.fmt);$('#sbadge').textContent=f.n;
  const pz='a partir de R$ '+f.p;$('#price').textContent=pz;$('#price2').textContent=pz;
  const tema=S.tema?IT.find(i=>i.n===S.tema).nome:S.temaTxt;const v=id=>$(id).value.trim();
  const fd=v('#iData')?v('#iData').split('-').reverse().join('/'):'';
  const L=['Olá, MV Decorações! Montei minha decoração pelo site:',''];
  if(v('#iCli'))L.push('Nome: '+v('#iCli'));
  L.push('Formato: '+f.n+' ('+pz+')');
  if(tema)L.push('Tema: '+tema);
  L.push('Painel: '+PAN.find(p=>p[0]===S.pan)[1]+', cor '+S.panC+(S.nome.trim()?', com o nome "'+S.nome.trim()+'"':''));
  L.push('Balões: '+(S.arc==='nenhum'?'sem arco':ARC.find(a=>a[0]===S.arc)[1]+' nas cores '+(S.bal.join(', ')||'a definir'))+(S.bub&&S.arc!=='nenhum'?', com bubbles':'')+(S.chao?', com buquês no chão':''));
  L.push('Mesa: '+MESA.find(m=>m[0]===S.mesa)[1]+(S.cil?', com 2 cilindros '+S.cilC.toLowerCase():''));
  if(S.enf.length)L.push('Enfeites: '+S.enf.map(e=>ENF.find(x=>x[0]===e)[1]+(e==='neon'&&S.idade?' ('+S.idade+')':'')).join(', '));
  if(fd)L.push('Data da festa: '+fd);if(v('#iLocal'))L.push('Local: '+v('#iLocal'));
  L.push(S.ent);if(v('#iObs'))L.push('Observações: '+v('#iObs'));
  L.push('','Essa data está disponível?');
  const href='https://wa.me/'+WA+'?text='+encodeURIComponent(L.join('\n'));$$('.sendwa').forEach(a=>a.href=href);
}
/* abas */
const TN=['Formato','Painel','Balões','Mesa','Enfeites','Festa'];
const tabs=$('#tabs');
const goTab=i=>{tab=Math.max(0,Math.min(5,i));tabs.innerHTML=TN.map((n,j)=>`<button class="${j===tab?'on':''}" data-tab="${j}"><b>${j+1}</b>${n}</button>`).join('');$$('.tp').forEach(p=>p.classList.toggle('on',+p.dataset.t===tab));$('#prev').style.visibility=tab?'visible':'hidden';$('#next').hidden=tab===5;const a=tabs.querySelector('.on');if(a)tabs.scrollTo({left:a.offsetLeft-tabs.clientWidth/2+a.clientWidth/2,behavior:'smooth'})};
tabs.addEventListener('click',e=>{const b=e.target.closest('[data-tab]');if(b)goTab(+b.dataset.tab)});
$('#prev').onclick=()=>goTab(tab-1);$('#next').onclick=()=>goTab(tab+1);
/* escolhas */
$('.ctl').addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(!b)return;const k=b.dataset.k,v=b.dataset.v;
  if(k==='bal'){const i=S.bal.indexOf(v);if(i>-1)S.bal.splice(i,1);else{if(S.bal.length>=4)S.bal.shift();S.bal.push(v)}sync();draw('bal','items');return}
  S[k]=v;sync();
  ({fmt:()=>{},pan:()=>draw('panel','bal'),panC:()=>draw('panel','rug'),arc:()=>draw('bal'),mesa:()=>draw('mesa'),cilC:()=>draw('cyl','mesa')})[k]?.();
  if(k==='fmt'&&e.isTrusted)setTimeout(()=>goTab(1),300)});
$('#oCil').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;S.cil=+b.dataset.v;sync();draw('cyl','items')});
$('#oEnt').addEventListener('click',e=>{const b=e.target.closest('[data-v]');if(!b)return;S.ent=b.dataset.v;sync()});
$('#oEnf').addEventListener('change',()=>{S.enf=$$('#oEnf input:checked').map(i=>i.dataset.e);upd();draw('rug','items')});
$('#oTema').addEventListener('click',e=>{const b=e.target.closest('[data-tema]');if(!b)return;const n=+b.dataset.tema;S.tema=S.tema===n?null:n;S.temaTxt='';sync();draw('panel')});
$('#iTema').addEventListener('input',e=>{S.temaTxt=e.target.value;if(S.temaTxt)S.tema=null;$$('#oTema button').forEach(b=>b.classList.remove('on'));upd();draw('panel')});
$('#iNome').addEventListener('input',e=>{S.nome=e.target.value;upd();$('#ly-panel').innerHTML=L_panel().replace(/class="pop[^"]*"/g,'')});
$('#iIdade').addEventListener('input',e=>{S.idade=e.target.value;upd();draw('items')});
$('#cBub').addEventListener('change',e=>{S.bub=e.target.checked;upd();draw('bal')});
$('#cChao').addEventListener('change',e=>{S.chao=e.target.checked;upd();draw('chao')});
['#iCli','#iData','#iLocal','#iObs'].forEach(s=>$(s).addEventListener('input',upd));
const td=new Date();$('#iData').min=`${td.getFullYear()}-${pad(td.getMonth()+1)}-${pad(td.getDate())}`;
const any=L=>L[Math.floor(Math.random()*L.length)][0];
$('#rnd').onclick=()=>{const pool=BAL.map(b=>b[0]).sort(()=>Math.random()-.5);Object.assign(S,{pan:any(PAN),panC:any(PANC),arc:any(ARC.slice(0,3)),bal:pool.slice(0,2+Math.floor(Math.random()*2)),mesa:any(MESA),cil:Math.random()<.6?2:0,cilC:any(CILC),bub:Math.random()<.6,chao:Math.random()<.4,enf:ENF.map(e=>e[0]).filter(()=>Math.random()<.6)});sync();drawAll()};
$('#rst').onclick=()=>{S=DEF();sync();drawAll();goTab(0)};
$$('[data-fmt]').forEach(b=>b.onclick=()=>{S.fmt=b.dataset.fmt;sync();goTab(1);root.scrollIntoView({behavior:'smooth'})});
L_mesa();drawAll();sync();goTab(0);


    // Botões "Montar" dos serviços (fora deste bloco) escolhem o formato
    window.addEventListener("mv:fmt", (e) => {
      if (!FMT.some((f) => f.id === e.detail)) return;
      S.fmt = e.detail;
      sync();
      goTab(1);
    });
  } catch (err) {
    console.error("[MV] erro ao iniciar o Monte a sua", err);
  } finally {
    EventTarget.prototype.addEventListener = origAdd;
  }
  return () => ac.abort();
}
