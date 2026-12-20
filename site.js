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

const topics=[
 [255,313,31,31,'2D echocardiogram','How well does my heart pump?','Watch the lower chambers fill, then squeeze. Blue shows blood heading to the lungs. Red shows oxygen-rich blood heading to the body. An echo shows how the walls and valves move.','Your doctor checks valve movement and the fraction of blood the left ventricle pumps out with each beat, then compares earlier scans if available.','Heart pump'],
 [271,303,19,22,'Coronary calcium CT','Is there calcium in my heart arteries?','The bright flecks represent calcium in plaque in the artery wall. A CT scan measures this build-up. The score alone cannot tell you how blocked an artery is.','When a prevention decision is uncertain, your doctor may use the score alongside cholesterol, blood pressure and family history.','Calcium'],
 [248,295,31,29,'Electrocardiogram · ECG','Is my heartbeat regular?','Each cluster of waves records electrical activity during a heartbeat. The spacing between beats helps reveal rhythm changes.','Your doctor compares the tracing with symptoms. If episodes come and go, they may suggest monitoring for longer.','Rhythm'],
 [302,403,22,25,'Blood and urine tests','How well are my kidneys filtering?','The filter lets waste pass while keeping most proteins in the blood. Blood creatinine helps estimate filtration (eGFR). A urine test checks for leaking albumin.','Your doctor reviews both results over time and may repeat a test to see if a change persists.','Kidneys'],
 [202,283,31,50,'Spirometry','How easily can I breathe out?','Watch the lungs fill and empty. Spirometry measures how much air you can blow out and how much comes out in the first second.','Your doctor checks the quality of each breath and compares the results with expected values and your symptoms.','Lungs'],
 [152,263,22,30,'Blood pressure cuff','What do the two numbers mean?','The artery expands with each pulse. The first number measures pressure when your heart beats. The second measures pressure between beats.','Your care team can check cuff fit and compare repeated readings taken at rest before your doctor reviews the pattern.','Pressure'],
 [117,421,20,28,'HbA1c blood test','How has my blood sugar changed?','The gold dots represent glucose attached to haemoglobin in red blood cells. HbA1c reflects average blood sugar over roughly three months.','Your doctor compares the result with your personal target and reviews medicines, meals and activity with you.','Blood sugar'],
 [180,225,23,24,'Haemoglobin · Blood count','How does my blood carry oxygen?','Red cells carry oxygen from the lungs to your tissues using a protein called haemoglobin. A blood count measures how much of this protein is in your blood.','If haemoglobin is low, your doctor looks at other blood counts and symptoms to decide what could be causing it.','Oxygen']
];
const measures=['Echo reports reviewed and indicated cardiology visits completed.','Follow-up discussions after a calcium score and agreed prevention plans.','Time to ECG review and follow-up for intermittent symptoms.','Completion of indicated kidney tests and follow-up of abnormal results.','Lung function reviews and emergency visits for breathing problems.','Members with repeat readings and clinician-reviewed plans.','Repeat HbA1c when due and progress toward individual targets.','Low haemoglobin results reviewed and follow-up completed.'];
topics.forEach((v,i)=>v.push(measures[i],i));
const extras=[
[200,843,8,'Leg pain','Why do my calves hurt when I walk?','Notice how far you walk before pain starts and whether rest helps. Muscles, nerves and circulation can all play a role.','A doctor can check pulses and may compare ankle and arm pressures. New pain with swelling in one leg needs urgent assessment.','Walking distance and completion of indicated vascular referrals.'],
[275,785,9,'Knee pain','Why do stairs hurt my knees?','Describe any stiffness, swelling or recent injury and which steps hurt most.','A clinician can assess movement and strength. A hot, swollen joint with fever needs urgent care.','Change in stair use, pain scores and physiotherapy follow-up.'],
[240,466,10,'Back pain','Why does my back hurt when I sit?','New loss of bladder or bowel control or numbness around the groin with back pain needs emergency care.','For ongoing pain, a clinician can check movement, strength and whether pain travels down a leg.','Return to daily activity and repeat urgent visits.'],
[282,950,8,'Swelling','Why is one leg suddenly swollen?','Seek urgent medical assessment for new swelling and pain in one leg. If you also have chest pain or trouble breathing, call 112 immediately.','A doctor may order an ultrasound to check for a clot. Do not wait for a home visit.','Time to urgent assessment and completion of recommended imaging.'],
[194,988,11,'Numb feet','Why do my feet tingle?','Note where sensation changes, whether both feet are affected and any skin breaks.','A clinician may check feeling, circulation and blood sugar. With diabetes, seek urgent care for a new foot wound.','Foot checks completed and time to wound assessment.'],
[320,225,9,'Shoulder','Why is reaching overhead painful?','Think about reaching a shelf or getting dressed. Note which movements feel restricted.','Your clinician can examine your shoulder and discuss a plan for restoring movement.','Shoulder function and completion of rehabilitation visits.'],
[240,105,12,'Headache','When should a headache worry me?','Call 112 for a sudden, extremely painful headache, or one with new weakness, confusion or trouble speaking.','For recurring headaches, a diary of timing, triggers and medicine use can help your doctor assess the pattern.','Headache days and follow-up after urgent visits.'],
[210,785,13,'Falls','Why am I less steady on my feet?','Tell your team about near falls, dizziness, changes in vision and any recent medicine changes.','A clinician can assess balance, review medicines and discuss trip hazards at home.','Falls with injury and completion of a home safety review.'],
[210,275,4,'Breathless','Why am I breathless climbing stairs?','Call 112 for severe trouble breathing, chest tightness or difficulty speaking because you cannot get enough air.','New or worsening breathlessness needs prompt assessment. Your doctor may check oxygen levels, heart and lungs.','Timely assessment and repeat emergency visits.'],
[253,314,0,'Chest pain','Could chest pressure be urgent?','Call 112 immediately for sudden chest pressure that persists, spreads to the arm or jaw, or comes with sweating or breathlessness.','Do not wait for a callback. Emergency clinicians can check the heart with an ECG and blood tests.','Time to emergency evaluation and follow-up after discharge.'],
[252,305,2,'Fast pulse','Why is my heart racing?','Call 112 if palpitations persist or come with chest pain, breathlessness or fainting.','For brief episodes that have passed, note the timing and triggers. Your doctor may review medicines and recommend an ECG.','Rhythm evaluations completed and recurring symptoms.'],
[239,117,13,'Dizziness','Why do I feel dizzy standing up?','Call 112 for sudden facial droop, arm weakness or trouble speaking, even if symptoms pass.','For recurring light-headedness, a clinician can check blood pressure lying down and standing and review medicines.','Blood pressure reviews and fall-related visits.'],
[239,180,14,'Snoring','Why am I sleepy after a full night?','Loud snoring, pauses in breathing during sleep and daytime sleepiness are worth discussing together.','Your doctor may suggest a sleep study. Ask someone who has noticed breathing pauses what they saw.','Indicated sleep studies completed and daytime symptom changes.'],
[280,385,7,'Fatigue','Why do I feel tired all the time?','Describe how long it has lasted and whether it affects work or daily tasks. Sleep, mood and physical health can all contribute.','A doctor may review sleep and medicines and consider blood counts, thyroid or glucose tests.','Symptom improvement and completion of indicated tests.'],
[240,412,6,'Thirst','Why am I thirsty and urinating often?','Mention changes in weight, energy and how often you wake to use the bathroom.','A doctor can check glucose levels and consider other causes. Arrange an assessment promptly.','Time to glucose testing and follow-up of abnormal results.'],
[240,536,15,'Urine pain','Why does it burn when I pass urine?','Seek urgent care if you also have fever, shivering, pain in your side or back, or blood in the urine.','A clinician can check for infection and decide whether a urine sample is needed.','Repeat urinary symptoms and unplanned visits after treatment.'],
[240,302,16,'Discharge','I’m home from hospital. What now?','Start with your discharge papers. Which medicines changed, what results are pending and when is your next visit?','Your team can reconcile the plan and arrange follow-up. Follow the hospital’s urgent return instructions.','Seven-day follow-up and unplanned readmissions within 30 days.'],
[85,537,17,'Medicines','Which tablets should I still take?','Gather prescriptions, supplements and the medicines you actually use, including any recent changes.','Ask your doctor or pharmacist to check for duplicates and clarify instructions before changing doses.','Medication reviews completed and discrepancies resolved.'],
[151,269,5,'Home BP','My readings vary. Which ones matter?','Bring dated readings and your monitor. Include the time of day and how you felt.','Your team can check technique and cuff size and help your doctor review the pattern.','Repeat readings and blood pressure follow-up.'],
[190,987,11,'Foot care','I have diabetes. What about my feet?','A new blister, wound or colour change needs urgent clinical review, even if your foot does not hurt.','A clinician can check the skin, circulation and sensation and arrange wound care when needed.','Time to wound review and follow-up until healing.'],
[205,286,4,'Inhalers','Am I using my inhaler correctly?','Bring your inhaler and describe how often symptoms interrupt sleep or activities. Severe breathing difficulty is an emergency.','A clinician can watch your technique and review the plan for worsening symptoms.','Technique checks and urgent visits for breathing flare-ups.'],
[275,411,3,'Kidneys','My kidney report changed. What next?','Bring previous results and your current list of medicines. One result gives only part of the picture.','Your doctor can compare blood and urine results and decide when to repeat them.','Repeat tests when due and kidney referrals completed.'],
[239,116,14,'Sleep','Why do I keep waking up?','Keep a short record of waking times, discomfort, snoring and daytime tiredness.','A doctor can review sleep habits, medicines and symptoms that may interrupt rest.','Sleep quality and daytime functioning at follow-up.'],
[250,316,16,'Follow-up','Who checks my pending reports?','Keep a list of outstanding tests, expected dates and the clinician responsible for each result.','Agree how the team will contact you and what to do if you have not heard back.','Time to review, patient notification and overdue follow-ups.']
];
const allTopics=topics.concat(extras.map(([x,y,icon,label,q,s,r,m])=>[x,y,28,30,label,q,s,r,label,m,icon]));
const groupButtons=[...document.querySelectorAll('.groups button')];
let group=0;
function choose(n){
 group=Math.floor(n/8);
 groupButtons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===group)));
 for(let j=0;j<8;j++){
  const v=topics[j]=allTopics[group*8+j],b=lenses[j].button;
  b.querySelector('span').textContent=v[8];b.setAttribute('aria-label',v[8]+' — '+v[5]);
 }
 selectTest(n%8);
}
groupButtons.forEach((b,i)=>b.onclick=()=>choose(i*8));

const compactView=matchMedia('(max-width:900px)');
const sheet=$('#topicSheet'), panel=$('.focus');
const spacer=document.createElement('div');
spacer.setAttribute('aria-hidden','true');
function showTopic(i){
 selectTest(i);
 if(!compactView.matches || !sheet.showModal) return;
 spacer.style.height=panel.offsetHeight+'px';
 panel.replaceWith(spacer);
 sheet.append(panel);
 sheet.showModal();
 sheet.scrollTop=0;
}
sheet.addEventListener('close',()=>{
 spacer.replaceWith(panel);
});
sheet.addEventListener('click',event=>{
 if(event.target===sheet && event.clientY<sheet.getBoundingClientRect().top) sheet.close();
});
compactView.addEventListener('change',()=>{if(sheet.open)sheet.close()});
const lenses=topics.map((topic,i)=>{
 const a=(i-2)*Math.PI/4,button=document.createElement('button');
 button.style.left=(50+40*Math.cos(a))+'%';
 button.style.top=(48+40*Math.sin(a))+'%';
 button.innerHTML='<canvas width="144" height="144" aria-hidden="true"></canvas><span>'+topic[8]+'</span>';
 button.setAttribute('aria-label',topic[8]+' — '+topic[4]);
 button.onclick=()=>showTopic(i);
 $('#orbit').append(button);
 return {button,c:button.firstChild.getContext('2d')};
});
const zoom=$('#zoom').getContext('2d');
function paintLenses(t){
 lenses.forEach(({c},i)=>lens(c,topics[i][10],t));
 lens(zoom,topics[selected][10],t);
 if(topics[selected][10]===0)$('#phases').classList.toggle('pumping',cardiacPhase(t).p>=.5);
}
let selected=0,playing=!reduced,visible=false,frame;
const canvas=$('#human'),ctx=canvas.getContext('2d');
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
 anatomy(ctx,t,topics[selected][10]);
 paintLenses(t);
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

function selectTest(i){
 selected=i;
 if(sheet.open)sheet.scrollTop=0;
 const [, , , ,title,question,shows,review]=topics[i];
 $('#measure').textContent=topics[i][9];
 $('#shows').classList.toggle('urgent',/112|emergency|urgent/i.test(shows));
 $('#phases').hidden=topics[i][10]!==0;
 $('#zoom').classList.toggle('heartZoom',topics[i][10]===0);
 $('#test').textContent=title;
 $('#question').textContent=question;
 $('#shows').textContent=shows;
 $('#review').textContent=review;
 lenses.forEach(({button},k)=>button.setAttribute('aria-pressed',String(i===k)));
 if(playing)$('#zoom').animate([{transform:'scale(.74)',opacity:.3},{transform:'scale(1)',opacity:1}],{duration:350});
 refresh();
}
$('#advance').onclick=()=>choose((group*8+selected+1)%allTopics.length);
choose(0);

// Scroll-linked point illustrations. The plain document remains readable without motion.
(()=>{
 const root=$('#people'),stage=$('.storyStage'),art=$('#careArt'),pen=art.getContext('2d');
 const articles=Array.from(root.querySelectorAll('article'));
 const prev=$('#backCare'),next=$('#nextCare');
 const shapes=[
 ['M128 231L237 130Q250 118 263 130L372 231M151 216V350H349V216','M250 309C124 221 235 204 250 241C266 204 376 221 250 309Z'],
 ['M162 335L131 370L138 303C49 148 326 80 365 218C395 315 270 363 162 335Z','M180 246h1M247 246h1M314 246h1'],
 ['M250 367C202 333 106 261 128 187Q162 103 250 177Q333 103 372 187C394 261 298 333 250 367Z','M97 253H201L224 219 245 296 272 191 292 253H403'],
 ['M143 234C155 92 357 91 360 236Q365 301 313 350M152 290Q166 277 167 228C177 129 325 118 334 230Q338 311 273 367M154 330Q190 295 192 225C202 159 305 158 309 231Q312 309 243 364M184 354Q224 298 218 232C225 187 283 193 283 235Q284 308 220 359','M220 301Q251 279 251 229'],
 ['M193 147H165Q151 147 151 161V350Q151 366 167 366H331Q347 366 347 350V161Q347 147 331 147H305M201 127H298V167H201ZM233 215H309M233 268H309M233 321H309','M178 211l12 12 24-26M178 264l12 12 24-26M178 317l12 12 24-26'],
 ['M112 260L181 332Q203 354 238 354M388 260L319 332Q297 354 262 354M146 292L122 212Q117 167 143 190L182 261Q202 240 225 280L250 315L276 280Q298 240 318 261L357 190Q383 167 378 212L354 292','M250 245C103 139 227 102 250 164C273 102 397 139 250 245Z']
 ];
 const points=shapes.map(pair=>pair.flatMap((d,k)=>{
  const path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('d',d);
  const len=path.getTotalLength();
  return Array.from({length:k?650:1750},(_,i)=>path.getPointAtLength(len*(i*.618033989%1)));
 }));
 const seeds=points[0].map(()=>[Math.random()*6.283,Math.random(),Math.random()*2-1]);
 let active=-1,shown=0,frame=0,visible=false,stamp=0;
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const nav=articles.map((el,i)=>{
  const b=document.createElement('button');b.setAttribute('aria-label',el.querySelector('h3').textContent);b.onclick=()=>go(i);$('#steps').append(b);return b;
 });
 const distance=()=>root.offsetHeight-stage.offsetHeight;
 function go(i){
  if(i<0||i>=nav.length)return;
  window.scrollTo({top:root.getBoundingClientRect().top+scrollY+distance()*i/5,behavior:'instant'});
  update()
 }
 prev.onclick=()=>go(active-1);next.onclick=()=>go(active+1);
 function update(){
  if(!root.classList.contains('sliding'))return;
  const i=Math.min(5,Math.max(0,Math.round(-root.getBoundingClientRect().top*5/distance())));
  if(i===active)return;
  active=i;prev.disabled=i===0;next.disabled=i===5;
  articles.forEach((el,j)=>{el.classList.toggle('active',i===j);nav[j].setAttribute('aria-pressed',String(i===j))});
 }
 function paint(t){
  if(!visible||!root.classList.contains('sliding'))return;
  frame=requestAnimationFrame(paint);
  if(t-stamp<32)return;
  stamp=t;update();
  shown+=(active-shown)*.19;
  if(Math.abs(active-shown)<.003)shown=active;
  const a=Math.floor(shown),b=Math.ceil(shown),f=shown-a,spin=t*.00032;
  const c=pen;c.setTransform(2,0,0,2,500,500);c.clearRect(-250,-250,500,500);
  const aura=c.createRadialGradient(0,0,25,0,0,248);
  aura.addColorStop(0,'#c1f1ed88');aura.addColorStop(.64,'#99dedf57');aura.addColorStop(1,'#8bdfe100');
  c.fillStyle=aura;c.fillRect(-250,-250,500,500);
  for(let j=0;j<180;j++){
   const theta=j*Math.PI/90,L=j%15?4:11;c.strokeStyle='rgba(0,77,110,'+(.25+.18*Math.cos(theta*3-spin))+')';
   c.beginPath();c.moveTo(201*Math.cos(theta),201*Math.sin(theta));c.lineTo((201+L)*Math.cos(theta),(201+L)*Math.sin(theta));c.stroke();
  }
  for(let j=0;j<3;j++){
   c.save();c.rotate(j*1.05+spin*.35);c.strokeStyle='#00899036';c.beginPath();c.ellipse(0,0,236,175,0,0,Math.PI*2);c.stroke();
   const p=spin*(j+1)+j*2;c.fillStyle=j===0?'#f06437':'#039a9c';c.beginPath();c.arc(236*Math.cos(p),175*Math.sin(p),4,0,7);c.fill();c.restore();
  }
  const pulse=Math.pow((1+Math.cos(t*.004))/2,6);
  for(let i=0;i<seeds.length;i++){
   const [u,r,z]=seeds[i],hot=i>=1750,pa=points[a][i],pb=points[b][i];
   const w=1+z*.045+(hot?pulse*.056:Math.sin(spin*4)*.012),jitter=(r**4*13+2+55*f*(1-f));
   const x=(pa.x+(pb.x-pa.x)*f-250)*w+jitter*Math.cos(u+spin)+z*9*Math.sin(spin);
   const y=(pa.y+(pb.y-pa.y)*f-250)*w+jitter*Math.sin(u+spin)+z*5*Math.cos(spin);
   c.fillStyle=hot?(z>.35?'#ff9654':'#e94e1b'):(z>.32?'#028e99':'#002d59');c.globalAlpha=.95-r*.48;
   c.beginPath();c.arc(x,y,1.1+(z+1)*.58,0,7);c.fill();
  }
  c.globalAlpha=1;
 }
 function sync(){
  cancelAnimationFrame(frame);
  root.classList.toggle('sliding',!motion.matches&&innerHeight>=540);
  if(stage.scrollHeight>stage.clientHeight+2)root.classList.remove('sliding');
  update();if(visible)frame=requestAnimationFrame(paint)
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(root);
 window.addEventListener('resize',sync);motion.addEventListener('change',sync);document.fonts.ready.then(sync);sync();
})();

// Keep FAQ and care links pointed at the same section, including on back/forward.
(()=>{
 const root=document.querySelector('#services'),switcher=root.querySelector('.helpSwitch');
 const buttons=[...switcher.querySelectorAll('button')];
 function show(index){
   root.querySelectorAll("details[open]").forEach(item=>item.open=false);
   buttons.forEach((button,i)=>{
     button.setAttribute('aria-pressed',String(index===i));
     document.getElementById(button.getAttribute('aria-controls')).hidden=index!==i;
   });
   switcher.classList.toggle('questions',index===1);
 }
 function route(){
   if(location.hash==='#faq'||location.hash==='#services'){
     show(Number(location.hash==='#faq'));
     root.scrollIntoView({block:'start'});
   }
 }
 buttons.forEach((button,i)=>button.addEventListener('click',()=>{
   show(i);
   history.replaceState(null,'',i?'#faq':'#services');
 }));
 document.querySelectorAll('a[href="#faq"],a[href="#services"]').forEach(link=>{
   link.addEventListener('click',()=>{if(location.hash===link.hash)route()});
 });
 switcher.hidden=false;
 addEventListener('hashchange',route);
 route();
})();
