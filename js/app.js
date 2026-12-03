const $=s=>document.querySelector(s);
const now=new Date(),Y=CONFIG.year||now.getFullYear();
const preview=CONFIG.unlockAll||new URLSearchParams(location.search).has('preview');
const open=d=>preview||now>=new Date(Y,11,d);
const seen={get(){try{return JSON.parse(localStorage.adv||'[]')}catch{return[]}},add(d){const a=this.get();if(!a.includes(d)){a.push(d);try{localStorage.adv=JSON.stringify(a)}catch{}}}};
$('#welcome').textContent=CONFIG.welcome;$('#title').textContent=CONFIG.title;$('#intro').textContent=CONFIG.intro;
const left=Math.ceil((new Date(Y,11,25)-now)/864e5);
$('#count').textContent=left>1?`Faltan ${left} días para Navidad`:left===1?'Mañana es Navidad':left===0?'Hoy es Navidad':'Que la Navidad siga con vos';

function art(d){let s=d*9301+49297;const r=()=>(s=(s*9301+49297)%233280)/233280,n=4+d%4,p=[];
  for(let i=0;i<n;i++)p.push([14+r()*72,14+r()*60]);
  return `<svg viewBox="0 0 100 80" aria-hidden="true"><polyline points="${p.join(' ')}" fill="none" stroke="currentColor" stroke-width=".7" opacity=".55"/>${p.map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="${1+r()*1.8}" fill="currentColor"/>`).join('')}</svg>`}

const grid=$('#grid');
for(let d=1;d<=24;d++){const b=document.createElement('button');b.className='door';b.style.setProperty('--h',(d*47)%70+15);
  b.innerHTML=art(d)+`<b>${d}</b>`;b.disabled=!open(d);b.setAttribute('aria-label',`Día ${d}`);
  if(seen.get().includes(d))b.classList.add('seen');
  b.onclick=()=>{b.classList.add('swing');setTimeout(()=>{show(d);b.classList.remove('swing');b.classList.add('seen')},650)};
  grid.append(b)}

const P=a=>[].concat(a||[]).map(t=>`<p>${t}</p>`).join('');
const T={
 letter:c=>`<div class="paper">${P(c.text)}<p class="sign">${c.signature||''}</p></div>`,
 gallery:c=>`<div class="gal">${(c.images||[]).map(i=>`<figure><img src="${i.src}" alt="${i.caption||''}" loading="lazy"><figcaption>${i.caption||''}</figcaption></figure>`).join('')}</div>`,
 music:c=>`<p class="big">${c.song}<small>${c.artist||''}</small></p>${c.embed?`<iframe src="${c.embed}" allow="autoplay;encrypted-media"></iframe>`:`<audio controls autoplay preload="auto" src="${c.src}"></audio>`}${P(c.note)}`,
 video:c=>(c.youtube?`<iframe src="https://www.youtube.com/embed/${c.youtube}" allowfullscreen></iframe>`:`<video controls playsinline src="${c.src}"></video>`)+P(c.note),
 memory:c=>`<p class="date">${c.date||''}</p>${P(c.text)}${(c.images||[]).map(s=>`<img src="${s}" alt="" style="width:100%;border-radius:4px">`).join('')}`,
 quote:c=>`<p class="big">“${c.text}”<small>${c.author||''}</small></p>`,
 list:c=>`<ul class="love">${(c.items||[]).map(i=>`<li>${i}</li>`).join('')}</ul>`,
 challenge:c=>P(c.text)+`<ul class="love">${(c.steps||[]).map(i=>`<li>${i}</li>`).join('')}</ul>`,
 message:c=>`<p class="big secret" id="sec">${c.text}</p><button class="reveal" onclick="sec.classList.add('on');this.remove()">${c.button||'Tocá para descubrir'}</button>`
};
let burst=0;
function show(d){const c=DAYS.find(x=>x.day===d)||{type:'quote',title:`Día ${d}`,text:'Esta sorpresa todavía se está preparando…'};
  let h=`<h2>${c.title||''}</h2>`+(T[c.type]||T.quote)(c);
  if(d===24)h+=`<div class="finale"><h3>${CONFIG.finale.title}</h3>${P(CONFIG.finale.text)}<p class="sign">${CONFIG.finale.signature}</p></div>`;
  $('#content').innerHTML=h;$('#modal').hidden=false;$('#modal').scrollTop=0;document.body.style.overflow='hidden';seen.add(d);if(d===24)burst=160;
  const audio=$('#content audio');
  if(audio)audio.play().catch(()=>{})}
$('#back').onclick=()=>{$('#modal').hidden=true;document.body.style.overflow='';document.querySelectorAll('audio,video').forEach(m=>m.pause())};
addEventListener('keydown',e=>e.key==='Escape'&&$('#back').click());

/* Partículas: polvo de luz que cae despacio */
const cv=$('#sky'),x=cv.getContext('2d');let W,H,ps=[];
const rs=()=>{W=cv.width=innerWidth;H=cv.height=innerHeight};rs();addEventListener('resize',rs);
const mk=()=>({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.6+.3,v:Math.random()*.25+.08,t:Math.random()*6});
ps=Array.from({length:Math.min(90,Math.round(W/10))},mk);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches)(function f(){x.clearRect(0,0,W,H);
  if(burst>0){burst--;ps.push({...mk(),y:-5,v:1+Math.random()*1.5})}
  ps.forEach(p=>{p.y+=p.v;p.t+=.02;p.x+=Math.sin(p.t)*.3;if(p.y>H){p.y=-5;p.v=Math.random()*.25+.08}
   x.globalAlpha=.35+.35*Math.sin(p.t*2);x.fillStyle='#f0bf72';x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()});
  if(ps.length>240)ps.splice(0,ps.length-240);requestAnimationFrame(f)})();

/* Música ambiental opcional */
if(CONFIG.ambientMusic){const a=new Audio(CONFIG.ambientMusic),b=$('#sound');a.loop=true;a.volume=.4;b.hidden=false;b.classList.add('off');
  b.onclick=()=>{if(a.paused){a.play();b.classList.remove('off')}else{a.pause();b.classList.add('off')}}}
