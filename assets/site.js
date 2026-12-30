const h=document.querySelector('header'),b=h.querySelector('.burger');
b.onclick=()=>b.setAttribute('aria-expanded',h.classList.toggle('open'));
document.querySelectorAll('.show').forEach(s=>{
  const f=[...s.querySelectorAll('figure')],c=s.querySelector('.count');let i=0;
  const load=n=>{const m=f[(n+f.length)%f.length].querySelector('img');const u=m.dataset.src;if(u){delete m.dataset.src;window.resolveImg?resolveImg(u).then(d=>m.src=d):m.src=u}};
  const go=n=>{f[i].classList.remove('on');i=(n+f.length)%f.length;load(i);load(i+1);f[i].classList.add('on');c.textContent=`${i+1} / ${f.length}`};
  s.querySelector('.prev').onclick=()=>go(i-1);s.querySelector('.next').onclick=()=>go(i+1);
  addEventListener('keydown',e=>{if(document.querySelector('dialog[open]'))return;if(e.key=='ArrowLeft')go(i-1);if(e.key=='ArrowRight')go(i+1)});
  let x=null;s.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});
  s.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>50)go(i+(d<0?1:-1))});
  const d=document.createElement('dialog');d.setAttribute('aria-label','Enlarged image');
  const big=new Image(),cl=document.createElement('button');cl.textContent='×';cl.setAttribute('aria-label','Close');d.append(big,cl);document.body.append(d);
  d.onclick=()=>d.close();f.forEach(g=>{const m=g.querySelector('img');m.onclick=()=>{big.src=m.src;big.alt=m.alt;d.showModal()}});
  go(0);
});
