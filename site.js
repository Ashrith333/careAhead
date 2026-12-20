const $ = s => document.querySelector(s);
const menu = $('#menu'), links = $('#links');
function toggleMenu(open) {
  links.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
  menu.textContent = open ? 'Close' : 'Menu';
}
menu.onclick = () => toggleMenu(!links.classList.contains('open'));
links.onclick = () => toggleMenu(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape')toggleMenu(false)});
document.querySelectorAll('dialog').forEach(d=>{
  const close=document.createElement('button');
  close.className='close'; close.textContent='×'; close.setAttribute('aria-label','Close');
  close.onclick=()=>d.close(); d.prepend(close);
});
document.querySelectorAll('[data-open]').forEach(b=>b.onclick=()=>{
 if(b.dataset.open==='contact'){
  if(b.dataset.purpose)$('#reason').value=b.dataset.purpose;
  else if($('#reason').value==='Partnership')$('#reason').selectedIndex=0;
  $('#feedback').textContent='';$('#manual').hidden=true;
 }
 $('#'+b.dataset.open).showModal();
});
const mail='contact@careahead.in';
function draft(){
 const reason=$('#reason').value;
 const city=$('#city').value.trim();
 return {subject:'careAhead enquiry — '+reason,body:['Hello careAhead,','',reason,city?'Location: '+city:'',$('#message').value.trim(),'','Thank you,',$('#sender').value.trim()].join('\n')};
}
$('#enquiry').onsubmit=e=>{
 e.preventDefault();
 const {subject,body}=draft();
 $('#feedback').textContent='Send the draft in your email app. If it does not open, copy your enquiry and email us directly.';
 window.location.href='mailto:'+mail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body);
};
$('#copy').onclick=async()=>{
 const {subject,body}=draft();
 const txt=subject+'\n\n'+body;
 try{await navigator.clipboard.writeText(txt);$('#feedback').textContent='Copied. Paste into an email to '+mail+'.';}
 catch{const t=$('#manual');t.hidden=false;t.value=txt;t.select();$('#feedback').textContent='Select and copy the text below.'}
};
$('#enquiry').oninput=()=>{$('#manual').hidden=true;$('#feedback').textContent=''};
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches;
const video=$('video'),play=$('#play');
function videoState(){
 play.classList.toggle('paused',video.paused);video.style.animationPlayState=video.paused?'paused':'running';
 play.setAttribute('aria-label',video.paused?'Play video':'Pause video');
}
video.addEventListener('play',videoState);
video.addEventListener('pause',videoState);
const start=()=>video.play().catch(videoState);
play.onclick=()=>video.paused?start():video.pause();
videoState();if(!reduced)start();

const photos=[['visit','A home visit'],['check','A blood pressure check'],['visit','A conversation at home'],['family','Family keeping in touch']];
document.querySelectorAll('#people details').forEach((d,i)=>d.ontoggle=()=>{
 if(d.open){$('#portrait').src=photos[i][0]+'.webp';$('#portrait').alt=photos[i][1]}
});

const number=x=>Math.round(x).toLocaleString('en-IN');
const money=x=>(x<0?'−':'')+'₹'+(Math.abs(x)>=1e7?(Math.abs(x)/1e7).toFixed(2)+' Cr':Math.abs(x)>=1e5?(Math.abs(x)/1e5).toFixed(2)+' lakh':number(Math.abs(x)));
let period=1;
const effects=[[3,0],[12,3],[20,5]];
const defaults=[100000,120,12,85000,6,3];
const inputs=[
 ['Covered members',10000,500000,10000,number],
 ['Annual admissions per 1,000',30,300,5,number],
 ['Relative drop in admissions',0,35,1,x=>x+'%'],
 ['Average paid claim',20000,200000,5000,x=>'₹'+number(x)],
 ['Annual programme cost',.5,30,.5,x=>'₹'+x+' Cr'],
 ['Renewal uplift',-5,15,1,x=>x+' pp']
];
const range=inputs.map(([name,min,max,step],i)=>{
 const row=document.createElement('label');
 row.innerHTML='<span>'+name+'</span><output></output><input aria-label="'+name+'" type="range" min="'+min+'" max="'+max+'" step="'+step+'">';
 $('#ranges').append(row);
 const el=row.querySelector('input');
 el.oninput=calculate;
 return el;
});
const presets=[...document.querySelectorAll('#presets button')];
function calculate(){
 const fraction=period===0?90/365:1;
 const vals=range.map((e,i)=>{
  const v=+e.value,s=inputs[i][4](v);
  e.previousElementSibling.value=s;e.setAttribute('aria-valuetext',s);return v
 });
 presets.forEach((p,i)=>p.setAttribute('aria-pressed',String(i===period)));
 const [n,rate,drop,claim,budget,renewal]=vals;
 const before=n*rate/1000*fraction, avoided=before*drop/100,cost=budget*1e7*fraction,gross=avoided*claim,net=gross-cost,ratio=gross/cost;
 const set=(id,x)=>$(id).textContent=x;
 set('#net',money(net));set('#gross',money(gross));set('#cost',money(cost));
 set('#multiple',ratio.toFixed(2)+'×');set('#roi',((ratio-1)*100).toFixed(1)+'% net ROI');
 $('#net').style.color=net<0?'#ffad94':'#92eddf';
 $('#dial').style.setProperty('--fill',100*gross/(gross+cost)+'%');
 $('#saved').style.width=100*gross/Math.max(gross,cost)+'%';
 $('#spend').style.width=100*cost/Math.max(gross,cost)+'%';
 const stats=[['Admissions avoided',number(avoided)],['Hospital days avoided',number(avoided*5)],['Stays to break even',number(Math.ceil(cost/claim))],['Net per member / month',money(net/n/12/fraction)],['Annual admissions per 1,000',rate+' → '+(rate*(1-drop/100)).toFixed(1)],['Gross saving per member',money(gross/n)]];
 $('#outcomes').innerHTML=stats.map(([s,v])=>'<div><b>'+v+'</b>'+s+'</div>').join('');
 effects[period]=[drop,renewal];
 const baseline=before*claim;
 $('#contrast').innerHTML=[['Current care',before,baseline],['With careAhead',before-avoided,baseline-gross+cost]].map(([label,count,total])=>'<div><span>'+label+'</span><b>'+money(total)+'</b>'+number(count)+' admissions</div>').join('');
 set('#renew','75% → '+(75+renewal)+'%');
 set('#kept',number(Math.abs(n*renewal/100))+(renewal<0?' fewer':' additional')+' renewals');
}
function applyCase(i){
 period=i;range[2].value=effects[i][0];range[5].value=effects[i][1];
 range[5].parentElement.hidden=$('.retention').hidden=i===0;
 $('#horizon').textContent='Illustrative only · '+['First 90 days, prorated','First year','Third year alone'][i]+' · Hospital claims plus programme costs. No measured outcomes.';
 calculate();
}
range.forEach((e,j)=>e.value=defaults[j]);
presets.forEach((p,i)=>p.onclick=()=>applyCase(i));applyCase(1);
const trends=[['Systolic BP · mmHg',121,125,123,132,131,138],['Fasting glucose · mg/dL',106,111,107,121,125,130],['Sleep · hours',7.5,7.1,7.3,6.8,6.2,5.9],['Walking · minutes / day',35,32,34,29,23,21],['Breaths per minute at rest',15,14,16,16,17,18]];
function trend(i){
 const [unit,...v]=trends[i];
 $('#unit').textContent=unit;
 const low=Math.min(...v),high=Math.max(...v);
 const pts=v.map((y,k)=>[16+k*65,84-55*(y-low)/(high-low)]);
 $('#line').setAttribute('d','M'+pts.join(' L'));
 $('#area').setAttribute('d','M'+pts.join(' L')+'V96 H16Z');
 $('#nodes').innerHTML=pts.map(([x,y],j)=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="'+(j===5?'#ff855d':'#8bf2df')+'"/><text x="'+x+'" y="'+(y-10)+'" text-anchor="middle" fill="white" font-size="12">'+v[j]+'</text>').join('');
 if(!reduced)$('#line').animate([{strokeDasharray:'0 1'},{strokeDasharray:'1 1'}],{duration:850});
}
trend(0);
const topics=[
 [258,314,31,31,$('#signal').textContent,$('#next').textContent],
 [234,436,48,21,'A pattern across lab reports','Your team compares blood sugar results over time. A doctor reviews any change alongside your medicines, meals and routine.'],
 [240,117,37,28,'A change in sleep','You mention waking more often. The team brings your sleep notes and medicine history together for your next consultation.'],
 [275,785,23,27,'A shorter morning walk','You report that walking to the shops has become harder. Your doctor asks what changed and considers whether you need an assessment.'],
 [197,292,28,45,'A shift in breathing','Your care team checks how you felt during each reading. Your doctor can then decide whether a change needs further assessment.']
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
 ctx.globalAlpha=1;
 anatomy(ctx,t,selected);
 const sweep=55+(t%4500)/4500*970;
 const scan=ctx.createLinearGradient(0,sweep-110,0,sweep);
 scan.addColorStop(0,'#77efe500');scan.addColorStop(1,'#77efe53b');
 ctx.fillStyle=scan;ctx.fillRect(55,sweep-110,370,110);
 ctx.fillStyle='#77efe599';ctx.fillRect(55,sweep,370,1.6);
 for(let j=0;j<3;j++){
   const phase=(t/2300+j/3)%1;
   ctx.strokeStyle='rgba(255,154,102,'+(1-phase)+')';ctx.lineWidth=2;
   ctx.beginPath();ctx.arc(x,y,21+67*phase,0,2*Math.PI);ctx.stroke();
 }
 if(selected!==0&&selected!==4){ctx.fillStyle='#fff3dc';ctx.beginPath();ctx.arc(x,y,6+pulse*2,0,2*Math.PI);ctx.fill()}
 ctx.restore();
}
let last=-100;
function run(t){if(t-last>32){draw(t);last=t}if(visible&&playing)frame=requestAnimationFrame(run)}
function refresh(){cancelAnimationFrame(frame);draw(performance.now());if(visible&&playing)frame=requestAnimationFrame(run);$('#motion').textContent=playing?'Pause animation':'Play animation'}
new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;refresh()}).observe(canvas);
$('#motion').onclick=()=>{playing=!playing;refresh()};
const buttons=[...document.querySelectorAll('.topics button')];
buttons.forEach((btn,i)=>btn.onclick=()=>{
 selected=i;trend(i);buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 $('#signal').textContent=topics[i][4];$('#next').textContent=topics[i][5];
 $('#tag').textContent=btn.textContent;$('#tag').style.top=(topics[i][1]/11)+'%';refresh();
});
refresh();
