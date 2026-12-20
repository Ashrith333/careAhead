const $ = s => document.querySelector(s);
const menu = $('#menu'), links = $('#links');
function toggleMenu(open) {
  links.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.textContent = open ? 'Close ×' : 'Menu ☰';
}
menu.onclick = () => toggleMenu(!links.classList.contains('open'));
links.onclick = () => toggleMenu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
document.querySelectorAll('dialog').forEach(d=>{
  const close=document.createElement('button');
  close.className='close'; close.textContent='×'; close.setAttribute('aria-label','Close');
  close.onclick=()=>d.close(); d.prepend(close);
});
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>$('#'+b.dataset.open).showModal());
const slides = [...document.querySelectorAll('.slide')], play=$('#play');
const captions=['A familiar face at home','Regular health checks','Keeping family connected'];
let current=0, timer, running=!matchMedia('(prefers-reduced-motion: reduce)').matches;
const steps=captions.map((s,i)=>{
  const btn=document.createElement('button');
  btn.setAttribute('aria-label',s);
  btn.onclick=()=>{running=false;show(i)};
  $('#steps').append(btn);return btn;
});
function show(i){
  current=i;
  slides.forEach((s,j)=>{
    s.classList.toggle('active',i===j);
    s.setAttribute('aria-hidden',String(i!==j));
    steps[j].setAttribute('aria-pressed',String(i===j));
  });
  $('#caption').textContent=captions[i];
  play.textContent=running?'Ⅱ':'▶';
  play.setAttribute('aria-label',running?'Pause slideshow':'Play slideshow');
  clearTimeout(timer);
  if(running)timer=setTimeout(()=>show((current+1)%slides.length),i===0?8500:5500);
}
play.onclick=()=>{running=!running;show(current)};
show(0);
