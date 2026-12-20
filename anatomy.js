// Stylised, illustrative motion only. Timing is independent of sample readings.
const anatomy=(()=>{

 const paths=[];
 for(const side of [-1,1]){
  for(const branch of [
   [[0,292],[13,211],[23,186],[18,153],[32,110]],
   [[0,300],[31,228],[81,220],[119,395],[158,539],[167,597]],
   [[0,320],[6,447],[31,554],[32,738],[46,967],[58,1003]]
  ]){
   for(const dir of [1,-1]){
    const p=branch.map(([x,y])=>[240+side*(x+dir*4),y]);
    const dots=[];
    for(let k=0;k<p.length-1;k++){
     const [x,y]=p[k],[u,v]=p[k+1],len=Math.hypot(x-u,y-v);
     for(let j=0;j<len;j+=2)dots.push([x+(u-x)*j/len,y+(v-y)*j/len]);
    }
    paths.push([dir,dir===1?dots:dots.reverse()]);
   }
  }
 }
 function detail(c,t){
  c.save();c.fillStyle='#220d26';c.fillRect(0,0,320,320);
  const r=c.createRadialGradient(166,142,22,155,150,190);
  r.addColorStop(0,'#2b0b2c');r.addColorStop(.75,'#852036');r.addColorStop(1,'#e46850');
  c.fillStyle=r;c.fillRect(0,0,320,320);
  for(let i=0;i<44;i++){
   const z=.22+.8*i/44;
   const x=((i*173+t*.052*z)%438)-59,y=156+Math.sin(i*3.71)*132+27*Math.sin(x/95+i);
   c.save();c.translate(x,y);c.rotate(i+t*.00039);c.scale(z,z*(.66+.29*Math.sin(i+t*.001)));
   const g=c.createRadialGradient(-5,-5,1,0,0,34);
   ['#80182d','#c22b37','#ff8770','#d83239','#711329'].forEach((a,j)=>g.addColorStop([0,.36,.72,.91,1][j],a));
   c.fillStyle=g;c.beginPath();c.arc(0,0,34,0,Math.PI*2);c.fill();c.restore();
  }
  c.restore();
 }
 function pipe(c,path,color,width){
   c.strokeStyle=color;c.lineWidth=width;c.stroke(new Path2D(path));
 }
 function render(c,t,selected){

  const beat=Math.pow((1+Math.cos(t*.0075))/2,9),air=.5-.5*Math.cos(t*.00136);
  c.save();c.lineCap='round';c.lineJoin='round';
  for(const [direction,line] of paths){
   c.beginPath();line.forEach(([x,y])=>c.lineTo(x,y));
   c.strokeStyle=direction>0?'#ff65568c':'#4ebeff95';c.lineWidth=2+beat;c.stroke();
   const off=Math.floor(t*.062)%line.length;
   for(let i=0;i<line.length;i+=31){
    const [x,y]=line[(off+i)%line.length];
    c.fillStyle=direction>0?'#ffa695':'#8df4ff';c.beginPath();c.arc(x,y,2+beat,0,Math.PI*2);c.fill();
   }
  }
  pipe(c,'M240 185V254','#8ddeec',7);
  for(const side of [-1,1]){
   c.save();c.translate(240,234);c.scale(side*(.92+air*.12),.91+air*.14);
   const lung=new Path2D('M9 24 C10 -12 37 -24 51 1 C67 30 82 102 63 112 C45 113 10 94 9 73Z');
   const g=c.createLinearGradient(0,0,75,110);
   g.addColorStop(0,'#b8ffffdf');g.addColorStop(.55,'#27beceaa');g.addColorStop(1,'#005ca689');
   c.shadowColor='#23d9ff';c.shadowBlur=selected===4?24:7;c.fillStyle=g;c.fill(lung);
   c.strokeStyle='#9ef7f5';c.lineWidth=1.6;c.stroke(lung);c.shadowBlur=0;
   pipe(c,'M0 18 Q30 26 42 74 M25 35 L30 10 M29 43 L52 28 M36 57 L59 49 M42 74 L52 91 M39 65 L26 82','#caefff',2.4);
   for(let i=0;i<45;i++){c.fillStyle='rgba(227,255,255,'+(.25+.55*air)+')';c.beginPath();c.arc(41+Math.cos(i*3.8)*22,5+(i*17)%89,air+1,0,7);c.fill()}
   c.restore();
  }
  c.translate(253,317);c.scale(1-.14*beat,1-.08*beat);
  pipe(c,'M3 -13 C-12 -50 20 -49 18 -28 L17 -10 M4 -35 L2 -49 M11 -36 L15 -48','#ff7666',7);
  pipe(c,'M-5 -6 Q-12 -29 14 -26 L29 -30 M-14 -6 L-22 -31','#59bada',7);
  const heart=new Path2D('M-19 -20 C-37 -5 -8 25 19 33 C34 32 33 -11 18 -20 C8 -25 2 -20 -4 -16 Q-11 -26 -19 -20');
  const h=c.createRadialGradient(-7,-12,1,7,2,36);
  h.addColorStop(0,'#ffb397');h.addColorStop(.55,'#ec4546');h.addColorStop(1,'#9c132f');
  c.shadowColor='#ff4026';c.shadowBlur=10+beat*22;c.fillStyle=h;c.fill(heart);c.shadowBlur=0;
  pipe(c,'M-19 -6 Q12 -15 19 30 M5 -6 L21 -10 M12 5 L4 12 M-6 -9 L-6 1','#ffc6ae',1.6);
  c.restore();
 }
 render.cells=detail;return render;
})();
// Magnified educational illustrations, in a 320-unit circular viewport.
function lens(c,i,t){
 c.save();c.scale(c.canvas.width/320,c.canvas.width/320);
 const beat=Math.pow(.5+.5*Math.cos(t*.0075),6),air=.5-.5*Math.cos(t*.00136);
 const cyan='#88f4ff',coral='#ff8f77',gold='#ffe298';
 function path(d,col,w=4,fill){
  const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}
  c.lineWidth=w;c.strokeStyle=col;c.stroke(p)
 }
 function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
 const grad=c.createRadialGradient(130,114,0,160,160,180);
 grad.addColorStop(0,'#155479');grad.addColorStop(1,'#02132c');c.fillStyle=grad;c.fillRect(0,0,320,320);
 c.lineCap='round';c.lineJoin='round';
 if(i===0){
  c.translate(160,153);c.rotate(-.19);
  for(let s of [-1,1]){
   c.save();c.scale(s,1);let color=s<0?cyan:coral;
   path('M10 -18 Q-4 -90 37 -91 Q100 -93 76 -15',color,9,color+'45');
   c.scale(1-.24*beat,1-.17*beat);
   path('M10 -13 Q0 100 34 121 Q123 54 77 -13',color,13,color+'35');
   let k=35*(1-beat);path('M10 -14 L'+(41-k*.6)+' '+k+' M76 -14 L'+(43+k*.6)+' '+k,'#fff',6);
   for(let j=0;j<9;j++)dot(40+13*Math.sin(j*4),-63+(t*.105+j*19)%138,3,color);
   c.restore()
  }
 }else if(i===1){
  for(let j=0;j<8;j++)dot(160,160,142-j*8+beat*3,['#611e36','#d36659','#983647','#b24c51','#f49178','#ae4248','#792439','#330d29'][j]);
  for(let j=0;j<42;j++){
   let a=j*.073-1.46,r=102+Math.sin(j*42)*9;
   if(j>15&&j<32)continue;
   dot(160+Math.cos(a)*r,160+Math.sin(a)*r,7+j%6,j%3?'#fff4dc':'#eab993')
  }
  c.rotate(0);c.strokeStyle='#ffffff85';c.lineWidth=2;c.beginPath();c.arc(160,160,128,t*.002,t*.002+1);c.stroke();
 }else if(i===2){
  for(let j=0;j<320;j+=24)path('M0 '+j+'h320 M'+j+' 0v320','#7bddff24',1);
  const d='M-10 166H68q14 -31 28 0h20l12 21 19 -127 18 186 17 -80h18q22 -63 45 0H330';
  path(d,'#52a5b7',5);c.shadowColor=cyan;c.shadowBlur=12;
  c.setLineDash([135,515]);c.lineDashOffset=135-(t%1600)*.46;path(d,cyan,8)
 }else if(i===3){
  path('M40 102 C50 230 247 240 284 100 M59 110 C69 198 235 224 265 103',cyan,8);
  for(let j=0;j<5;j++)path('M60 97 Q'+(85+j*35)+' '+(255-j*10)+' 217 79 Q'+(104+j*39)+' 28 70 151',j%2?coral:'#ec5f5f',9);
  for(let j=0;j<18;j++)dot(104+j*6,175+(t*.044+j*18)%120,4,cyan);
  for(let j=0;j<6;j++)dot(80+(t*.06+j*36)%150,115+22*Math.sin(j+t*.003),9,gold)
 }else if(i===4){
  c.translate(160,60);
  for(let s of [-1,1]){
   c.save();c.scale(s*(.86+.13*air),.81+.19*air);
   path('M12 43 C35 -7 84 -9 113 135 Q144 252 14 193Z',cyan,5,'#29c0cf66');
   path('M0 -22V54L65 128M36 95L74 73M64 126L48 163M64 126L91 157',cyan,9);
   for(let j=0;j<6;j++)dot(12+j*10,44+j*12+air*30,4,'white');c.restore()
  }
 }else if(i===5){
  const gap=40+beat*33;
  for(let s of [-1,1]){
   c.save();c.translate(160,160);c.scale(1,s);
   const d='M-165 39 Q-16 '+(2*gap-39)+' 165 39';
   path(d,'#a83a4e',45);path(d,coral,15);
   path('M0 10V'+(gap-11)+'m-10 -11 10 11 10 -11',cyan,5);c.restore()
  }
  for(let j=0;j<10;j++)dot((j*41+t*.09)%370-24,160+Math.sin(j*5)*11,6,coral)
 }else if(i>=8){
  const drawings=[
  ['M104 38Q86 104 117 164L141 258H222Q241 251 203 232L176 213Q234 82 194 40','M154 55Q187 140 163 217',164,148],
  ['M99 39L123 103Q83 141 135 149Q201 166 190 118L164 40 M115 268L135 204Q93 151 186 173Q222 186 176 218L179 269','M202 118Q229 156 195 182',159,159],
  ['M110 43Q200 91 145 170T181 278','M164 40Q250 96 199 182T226 250',153,189],
  ['M116 41Q149 91 88 182Q42 245 122 254Q168 262 184 219L225 137Q244 82 182 51Z','M110 199Q163 121 149 84M151 155L188 116',174,108],
  ['M126 253V206Q44 138 114 70Q174 10 238 96L264 162H237L227 209H185V257','M123 145C56 96 151 43 165 89C190 41 253 120 195 144Q143 174 123 145Z',159,105],
  ['M82 159H238M160 159V242M111 243H209','M42 112Q160 13 278 112 M42 205Q160 304 278 205',160,159],
  ['M88 240Q124 159 86 114Q97 28 195 62L243 125H220L210 179H179V246','M152 228V149Q146 109 197 114',148,152],
  ['M72 96Q86 180 159 211Q246 178 245 96Q174 146 72 96ZM159 212V261','M89 55L115 115M229 55L203 115',159,163],
  ['M82 64H237V257H82ZM129 53H191V86H129Z','M106 153L145 192L213 116',146,193],
  ['M76 179L179 76C239 18 302 103 250 149L148 251C91 306 17 232 76 179Z','M123 133L190 201',207,113]
  ];
  const [outer,inner,x,y]=drawings[i-8];
  c.shadowBlur=10;c.shadowColor='#3cc7fa';path(outer,cyan,10,'#57d5e82a');c.shadowBlur=0;
  path(inner,gold,8);
  if(i===10)for(let j=0;j<8;j++)path('M'+(128+26*Math.sin(j*.8))+' '+(61+j*24)+'l44 9',cyan,9);
  for(let k=0;k<3;k++){
   const f=(t/2200+k/3)%1;c.globalAlpha=1-f;
   dot(x,y,10+56*f,'#ff745734');c.beginPath();c.arc(x,y,10+56*f,0,7);c.lineWidth=4;c.strokeStyle=coral;c.stroke();
  }
  c.globalAlpha=1;dot(x,y,10+beat*3,coral)
 }else{
  anatomy.cells(c,t);
  if(i===6)for(let j=27;j<44;j++){
   const z=.22+.8*j/44,x=((j*173+t*.052*z)%438)-59,y=156+Math.sin(j*3.71)*132+27*Math.sin(x/95+j);
   dot(x+12*z,y,6*z,gold);
  }
 }
 c.restore()
}
