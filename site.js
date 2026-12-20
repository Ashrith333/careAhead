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
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const video=$('video'),play=$('#play');
function videoState(){
 play.textContent=video.paused?'▶':'Ⅱ';
 play.setAttribute('aria-label',video.paused?'Play video':'Pause video');
}
video.addEventListener('play',videoState);
video.addEventListener('pause',videoState);
const start=()=>video.play().catch(videoState);
play.onclick=()=>video.paused?start():video.pause();
if(!reduced)start();

const photos=[['visit','A home visit'],['check','A blood pressure check'],['visit','A conversation at home'],['family','Family keeping in touch']];
document.querySelectorAll('#people details').forEach((d,i)=>d.ontoggle=()=>{
 if(d.open){$('#portrait').src=photos[i][0]+'.webp';$('#portrait').alt=photos[i][1]}
});

let shown=0,anim;
function estimate(){
 const n=+$('#stays').value,d=+$('#length').value;
 $('#count').value=n;$('#duration').value=d;
 $('#amount').textContent='₹'+(40000*n).toLocaleString('en-IN');
 const from=shown,start=performance.now();
 cancelAnimationFrame(anim);
 function tick(t){
  const k=reduced?1:Math.min(1,(t-start)/540);
  shown=from+(n*d-from)*(1-(1-k)**3);
  $('#days').textContent=Math.round(shown);
  $('#dial').style.setProperty('--fill',shown/2+'%');
  if(k<1)anim=requestAnimationFrame(tick);
 }
 tick(start);
}
$('#stays').oninput=$('#length').oninput=estimate;
estimate();

const topics=[
 [258,314,31,31,$('#signal').textContent,$('#next').textContent],
 [234,436,48,21,'A pattern across lab reports','Your team compares blood sugar results over time. A doctor reviews any change alongside your medicines, meals and routine.'],
 [240,117,37,28,'A change in sleep','You mention waking more often. The team brings your sleep notes and medicine history together for your next consultation.'],
 [275,785,23,27,'A shorter morning walk','You report that walking to the shops has become harder. Your doctor asks what changed and considers whether you need an assessment.']
];
let selected=0,playing=!reduced,visible=false,frame;
const canvas=$('canvas'),ctx=canvas.getContext('2d');
ctx.scale(2,2);
const points=[];
function segment(x,y,x2,y2,a,b,n){
 const theta=Math.atan2(y2-y,x2-x);
 for(let i=0;i<n;i++){
  let k=Math.random(),angle=Math.random()*Math.PI*2,r=(a+(b-a)*k)*Math.sin(angle)*(Math.random()>.3?1:Math.random());
  points.push([x+(x2-x)*k-r*Math.sin(theta),y+(y2-y)*k+r*Math.cos(theta),Math.cos(angle),Math.random()]);
 }
}
for(let s of [-1,1]){
 const limb=(a,b,c,d,r,u,n)=>segment(240+s*a,b,240+s*c,d,r,u,n);
 limb(0,193,82,223,23,22,950);
 limb(80,220,116,387,24,15,1100);
 limb(116,387,158,536,16,9,800);
 limb(158,535,168,609,11,5,390);
 limb(32,549,35,785,36,19,1700);
 limb(35,785,39,846,19,23,490);
 limb(39,846,43,983,23,10,800);
 limb(43,983,62,1010,12,15,220);
}
segment(240,155,240,218,16,23,470);
segment(240,210,240,307,80,75,1800);
segment(240,307,240,430,75,51,1900);
segment(240,430,240,544,51,72,1800);
for(let i=0;i<1450;i++){
 let t=Math.random()*Math.PI*2,k=2*Math.random()-1;
 points.push([240+46*Math.cos(t)*Math.sqrt(1-k*k),119+61*k,Math.sin(t),Math.random()]);
}
function draw(t){
 ctx.clearRect(0,0,480,550);
 let [x,y,a,b]=topics[selected],pulse=Math.sin(t/410);
 ctx.save();ctx.scale(1,.505);
 ctx.translate(120,27);ctx.scale(.5,1);
 for(let i=0;i<120;i++){
  ctx.save();ctx.translate(240,510);ctx.rotate(i*Math.PI/60);
  ctx.fillStyle='rgba(149,199,235,'+(.25+.17*Math.cos(i*.05236-t/1250))+')';
  ctx.fillRect(0,449,1.6,i%5?11:23);ctx.restore();
 }
 const light=ctx.createRadialGradient(x,y,0,x,y,84+10*pulse);
 light.addColorStop(0,'#ff7747ba');light.addColorStop(1,'#ff774700');ctx.fillStyle=light;ctx.fillRect(x-100,y-100,200,200);
 for(const [px,py,z,r] of points){
  const highlight=((px-x)/a)**2+((py-y)/b)**2<1;
  ctx.fillStyle=highlight?'#ffb395':z>.3?'#e8f7ff':'#79b2ed';
  ctx.globalAlpha=highlight?.93:.14+r*.57;
  const size=highlight?3.6:1+2*r;
  ctx.fillRect(px+z*5*Math.sin(t/1300)+r*2,py+Math.sin(t/900+px*.01)*2,size,size);
 }
 ctx.restore();
}
let last=-100;
function run(t){if(t-last>48){draw(t);last=t}if(visible&&playing)frame=requestAnimationFrame(run)}
function refresh(){cancelAnimationFrame(frame);draw(performance.now());if(visible&&playing)frame=requestAnimationFrame(run);$('#motion').textContent=playing?'Pause animation':'Play animation'}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()}).observe(canvas);
$('#motion').onclick=()=>{playing=!playing;refresh()};
const buttons=[...document.querySelectorAll('.topics button')];
buttons.forEach((btn,i)=>btn.onclick=()=>{
 selected=i;buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 $('#signal').textContent=topics[i][4];$('#next').textContent=topics[i][5];
 $('#tag').textContent=btn.textContent;$('#tag').style.top=(topics[i][1]/11)+'%';refresh();
});
refresh();
