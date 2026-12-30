(()=>{
const $=id=>document.getElementById(id), still=matchMedia('(prefers-reduced-motion: reduce)').matches;
// heat field
const h=$('heat');
if(h){const c=h.getContext('2d');let x=.72,y=.45,tx=x,ty=y;
 const draw=()=>{const w=h.width=h.clientWidth,H=h.height=h.clientHeight;x+=(tx-x)*(still?1:.08);y+=(ty-y)*(still?1:.08);
  for(let i=12;i<w;i+=24)for(let j=12;j<H;j+=24){const t=Math.max(0,1-Math.hypot(i-x*w,j-y*H)/260);
   c.fillStyle=`hsla(${225-213*t},85%,60%,${.14+.4*t})`;c.beginPath();c.arc(i,j,1.5+5*t,0,7);c.fill()}
  if(!still&&Math.abs(tx-x)+Math.abs(ty-y)>.002)requestAnimationFrame(draw);else busy=0};
 let busy=0;const go=()=>{if(!busy){busy=1;requestAnimationFrame(draw)}};
 h.parentElement.addEventListener('pointermove',e=>{const r=h.getBoundingClientRect();tx=(e.clientX-r.left)/r.width;ty=(e.clientY-r.top)/r.height;go()});
 addEventListener('resize',go);go()}
// booking
if($('fire')){const s=$('slots');s.innerHTML='<i></i>'.repeat(20);const cells=[...s.children];
 $('fire').onclick=()=>{const b=$('fire'),win=Math.random()*20|0;b.disabled=true;cells.forEach(e=>e.className='');$('bookOut').textContent='';
  cells.forEach((e,i)=>setTimeout(()=>{e.className=i===win?'win':'no';if(i===19){b.disabled=false;$('bookOut').textContent='1 booked, 19 rejected. No double booking.'}},still?0:i*60))}}
// forecast band
if($('cov')){const cv=$('band'),c=cv.getContext('2d'),d=i=>75+28*Math.sin(i/4)+9*Math.sin(i*1.7);
 const draw=()=>{const p=+$('cov').value,k=8+((p-50)/49)**2*34;c.clearRect(0,0,320,140);c.beginPath();
  for(let i=0;i<=32;i++)c.lineTo(i*10,d(i)-k);for(let i=32;i>=0;i--)c.lineTo(i*10,d(i)+k);
  c.fillStyle='#0fa3a344';c.fill();c.beginPath();for(let i=0;i<=32;i++)c.lineTo(i*10,d(i));c.strokeStyle='#ff6b4a';c.lineWidth=2;c.stroke();
  $('covOut').textContent=p+'% coverage: more certainty needs a wider band.'};$('cov').oninput=draw;draw()}
// tutor
const A=['Deadlock: processes wait on each other in a cycle, so none can proceed.','An index lets the database find rows without scanning the whole table.','TCP delivers bytes reliably and in order between two programs.'];
document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>$('ansOut').textContent='Retrieved: '+A[b.dataset.q]);
// command palette
const d=document.createElement('dialog');d.className='cmd';d.setAttribute('aria-label','Quick menu');
d.innerHTML='<input placeholder="Type to filter" aria-label="Filter commands"><div></div>';
const open=document.createElement('button');open.className='cmd-open';open.textContent='Menu (Ctrl+K)';document.body.append(open,d);
const go=u=>()=>location.href=u;
[['Home',go('index.html')],['Work',go('work.html')],['Lab',go('lab.html')],['Now',go('now.html')],['About',go('about.html')],
['Switch theme',()=>$('themeSwitch')?.click()],['Copy email',()=>navigator.clipboard?.writeText('powromita07@gmail.com')],['Open GitHub',()=>window.open('https://github.com/Powromita','_blank','noopener')]]
.forEach(([n,f])=>{const b=document.createElement('button');b.textContent=n;b.onclick=()=>{d.close();f()};d.lastChild.append(b)});
const inp=d.querySelector('input'),items=()=>[...d.lastChild.children];
const show=()=>{if(d.open)return d.close();inp.value='';items().forEach(b=>b.hidden=false);d.showModal()};
inp.oninput=()=>items().forEach(b=>b.hidden=!b.textContent.toLowerCase().includes(inp.value.toLowerCase()));
inp.onkeydown=e=>{if(e.key==='Enter')items().find(b=>!b.hidden)?.click()};
open.onclick=show;addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();show()}});
// github
if($('gh'))fetch('https://api.github.com/users/Powromita/repos?sort=pushed&per_page=5').then(r=>r.ok?r.json():Promise.reject()).then(rs=>{
 $('gh').replaceChildren(...rs.map(r=>{const li=document.createElement('li'),a=document.createElement('a');a.href=r.html_url;a.textContent=r.name;li.append(a,' updated '+new Date(r.pushed_at).toLocaleDateString('en-IN'));return li}))
}).catch(()=>$('gh').textContent='GitHub activity is unavailable right now.');
})();
