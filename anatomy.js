// Stylised, illustrative motion only. Timing is independent of sample readings.
const anatomy=(()=>{
 const cellContext=document.querySelector('#cells').getContext('2d');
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
  detail(cellContext,t);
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
 return render;
})();
