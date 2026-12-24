'use strict';
// A camera looking towards (0, 500). One thousand world units fill the height.
const $=id=>document.getElementById(id), canvas=$('world'), screenCtx=canvas.getContext('2d',{alpha:false});
let c=screenCtx, W, X, res, t=0, step=0, seed=72012, moon, tree, man, narrow;
const {sin,cos,pow,sqrt,exp,abs,PI,max,min,floor,round,hypot}=Math, TAU=2*PI;
function rng(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
const range=(a,b)=>a+rng()*(b-a), pick=a=>a[floor(rng()*a.length)], mix=(a,b,x)=>a+(b-a)*x,
clamp=(n,a=0,b=1)=>max(a,min(n,b)), smooth=x=>(x=clamp(x),x*x*(3-2*x)), mod=(x,n)=>(x%n+n)%n;
const save=()=>c.save(), reset=()=>c.restore();
function at(x,y,s=1,angle=0){save();c.translate(x,y);if(angle)c.rotate(angle);if(s!==1)c.scale(s,s)}
function stops(g,colors){colors.forEach((v,i)=>Array.isArray(v)?g.addColorStop(...v):g.addColorStop(i/(colors.length-1),v));return g}
function grad(x,y,u,v,...colors){return stops(c.createLinearGradient(x,y,u,v),colors)}
function vgrad(y,v,...colors){return grad(0,y,0,v,...colors)}
function radial(x,y,r,...colors){return stops(c.createRadialGradient(x,y,0,x,y,r),colors)}
function paint(p,f,s,w=1){if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w;c.stroke(p)}}
function path(d,f,s,w){paint(new Path2D(d),f,s,w)}
function line(x,y,a,b,color,width=1){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=color;c.lineWidth=width;c.stroke()}
function rect(x,y,w,h,f){c.fillStyle=f;c.fillRect(x,y,w,h)}
function box(x,y,w,h,r,f,s,k){let p=new Path2D();p.roundRect(x,y,w,h,r);paint(p,f,s,k)}
function oval(x,y,r,h,f,ang=0,s,k){c.beginPath();c.ellipse(x,y,r,h,ang,0,TAU);if(f){c.fillStyle=f;c.fill()}if(s){c.strokeStyle=s;c.lineWidth=k||1;c.stroke()}}
function dot(x,y,r,f){oval(x,y,r,r,f)}
function poly(points,f,s,w=1,close=true){let p=new Path2D();p.moveTo(points[0],points[1]);for(let i=2;i<points.length;i+=2)p.lineTo(points[i],points[i+1]);if(close)p.closePath();paint(p,f,s,w)}
function star(x,y,r,k,n,f,a=0,s,w){const v=[];for(let i=0;i<2*n;i++){let b=i*PI/n+a,d=i%2?r*k:r;v.push(x+sin(b)*d,y-cos(b)*d)}poly(v,f,s,w)}
function shine(x,y,r,col='#fff6d8',angle=0){
  at(x,y,r,angle);path('M0-1Q.05-.08 .72 0Q.06 .08 0 1Q-.06 .07-.72 0Q-.05-.08 0-1',col);reset()
}
function shadow(x,y,r,h,col='#0d2f6d8a'){at(x,y);c.scale(1,h/r);dot(0,0,r,radial(0,0,r,col,col.slice(0,7)+'00'));reset()}
function surface(x,y,w,h,fn,scale=res){
  const el=document.createElement('canvas'), old=c;
  el.width=Math.ceil(w*scale);el.height=Math.ceil(h*scale);
  c=el.getContext('2d');c.scale(scale,scale);c.translate(-x,-y);
  c.lineCap=c.lineJoin='round';fn();c=old;
  return {el,x,y,w:el.width/scale,h:el.height/scale};
}
function stamp(s,x=0,y=0){c.drawImage(s.el,x+s.x,y+s.y,s.w,s.h)}
const halos=new Map();
function halo(x,y,r,color='#ffae3c',alpha=1){
  if(alpha<.005||r<=0)return;
  if(!halos.has(color)){
    let b=surface(-96,-96,192,192,()=>{
      let g=radial(0,0,96,color+'ff',[.07,color+'dd'],[.18,color+'90'],[.36,color+'48'],[.65,color+'13'],color+'00');
      rect(-96,-96,192,192,g)
    },1);halos.set(color,b.el)
  }
  let a=c.globalAlpha;c.globalAlpha=a*min(1,alpha);c.drawImage(halos.get(color),x-r,y-r,2*r,2*r);c.globalAlpha=a
}
function sparkle(x,y,r,angle=0){
  halo(x,y,r*3.3,'#ffb345',.65);shine(x,y,r,'#fffada',angle);shine(x,y,r*.54,'#ffe79d',angle+.78);dot(x,y,r*.105,'white')
}
// Slightly broken ink lines and a fine paper tooth on the illustration.
let paper;
function makePaper(){
  paper=surface(0,0,256,256,()=>{
    const pixels=c.createImageData(256,256);
    for(let i=0;i<pixels.data.length;i+=4){let l=rng()>.5?0:255;
      pixels.data[i]=pixels.data[i+1]=pixels.data[i+2]=l;pixels.data[i+3]=rng()*15}
    c.putImageData(pixels,0,0)
  },1);
  paper=c.createPattern(paper.el,'repeat')
}
function grain(x,y,w,h,strength=1){save();c.globalAlpha=strength*.53;c.globalCompositeOperation='overlay';rect(x,y,w,h,paper);reset()}
function fractal(x,y,u,v,rough,count,out=[x,y]){
  if(count<1){out.push(u,v);return out}
  const a=(x+u)*.5,b=(y+v)*.5+range(-rough,rough);
  fractal(x,y,a,b,rough*.56,count-1,out);fractal(a,b,u,v,rough*.56,count-1,out);return out
}
// Hand-lettered greeting. Each contour is its own copperplate stroke.
let lettering;
function makeGreeting(){
  lettering=surface(-436,-110,872,186,()=>{
    const ink=vgrad(-90,36,'#ffe4a0','#fffbed','#fff7db','#ffdd92');
    c.shadowColor='#fca94d99';c.shadowBlur=6*res;
    function quill(x,y,d,bold=false){at(x,y);path(d,bold?ink:null,ink,bold?1:2.6);reset()}
    const fill=(x,d)=>quill(x,0,d,true),draw=(x,d)=>quill(x,0,d);
    // W
    fill(-357,'M22 -36 C-15 -19 -22 -74 40 -78 C86 -81 19 29 44 29 C56 29 92 -58 95 -61 Q99 -65 107 -62 C102 -49 67 34 85 29 C103 25 153 -58 139 -74 C134 -81 117 -71 120 -59 C119 -45 139 -43 156 -54 C137 -37 118 -44 117 -58 C115 -77 139 -86 144 -74 C158 -48 102 35 81 34 C61 33 75 -13 86 -35 C66 -1 56 34 39 34 C7 32 71 -78 38 -75 C-3 -72 -17 -28 19 -40 C27 -45 33 -52 34 -58 Q37 -43 22 -36Z');
    function e(x){fill(x,'M13 17 C41 11 42 -10 32 -10 C10 -11 -14 34 10 34 Q25 35 43 12 Q22 34 14 30 C9 29 11 22 13 17 M14 14 C19 3 32 -13 34 -5 Q35 5 14 14Z')}
    function a(x){fill(x,'M37 -4 C29 -22 -3 4 0 26 Q3 45 26 23 Q23 50 58 11 C41 27 30 39 39 17 L51 -9 L40 -8 L27 17 C0 52 11 10 26 -3 Q33 -10 37 -4Z')}
    function w(x){fill(x,'M0 -7 L12 -10 C-17 46 8 37 25 -4 Q27 -10 37 -9 C5 53 44 32 54 -4 C50 -19 40 6 72 0 Q58 6 55 2 C49 25 15 52 15 22 C-1 44 -24 42 0 -7Z')}
    e(-234);
    draw(-195,'M-2 16 Q15 -2 23 -18 M1 26 Q13 32 43 11');
    fill(-195,'M25 -18 C3 -3 18 2 15 16 C13 31 1 36 -4 24 Q-11 20 -10 29 C-3 43 33 31 26 9 Q20 -7 25 -18');
    fill(-161,'M39 -6 C24 -23 -10 12 1 30 Q12 44 33 20 C48 0 36 -11 31 0 Q30 12 54 4 Q40 9 39 3 C36 19 8 47 11 22 Q14 3 32 -6Z');
    // ł y c h
    fill(-116,'M18 1 C83 -70 60 -103 26 -40 C16 -23 -11 27 3 33 Q16 39 40 12 C-2 50 12 13 18 1 M21 -8 C22 -14 53 -82 54 -64 Q56 -48 21 -8Z');
    draw(-116,'M2 -9 L40 -27');
    fill(-78,'M2 -8 L13 -9 C-19 54 10 34 30 -1 L33 -8 L45 -9 L19 43 C-21 112 -54 54 18 28 L22 19 C-10 56 -24 29 2 -8 M16 32 C-39 57 -17 87 16 32');
    draw(-78,'M19 30 Q42 20 51 9');
    fill(-33,'M31 0 C50 -18 13 -15 2 14 C-8 39 15 42 42 12 Q13 41 11 25 C10 6 35 -17 28 -3 Q22 6 31 0Z');
    fill(5,'M-4 33 Q39 -76 59 -75 C81 -74 32 -20 20 -5 L10 17 C37 -19 58 -19 39 13 Q24 44 59 12 C19 60 17 22 33 2 Q39 -12 12 20 L6 32Z M24 -15 C57 -51 75 -88 54 -67 Q40 -49 24 -15Z');
    // Ś
    fill(94,'M91 -39 C132 -84 50 -75 39 -44 C31 -22 89 -14 77 13 C62 53 -35 47 0 7 Q17 -11 46 -15 C18 -8 -9 9 2 27 C16 46 79 27 62 4 C50 -12 19 -21 29 -44 C45 -81 142 -89 95 -36 Q77 -19 69 -32 Q67 -41 74 -44 Q71 -27 91 -39Z');
    fill(94,'M67 -78 Q83 -106 91 -99 Q95 -95 67 -78');
    w(202);
    fill(256,'M6 -8 L17 -10 C-10 45 6 31 28 11 C-5 53 -19 32 6 -8');
    oval(277,-24,5.3,7,ink,.57);
    a(281);
    fill(312,'M13 26 C-26 57 8 68 20 48 Q-9 59 17 26Z');
    fill(333,'M-1 -8 L11 -9 L31 -47 L42 -48 L22 -10 L46 -11 L44 -8 L20 -6 C-6 44 18 37 46 9 C10 49 -16 42 9 -5 L-3 -5Z');
    c.shadowBlur=0;
    draw(335,'M8 32 Q19 26 45 34 C97 48 94 -5 58 7 C43 13 47 27 62 21');
    draw(-327,'M10 28 C-63 63 -77 1 -29 3 C-10 4 -14 20 -27 20');
  },min(res*1.6,3))
}
function greeting(){
  let s=min(.93,W/1090),y=117;
  if(narrow){s=W/978;y=121}
  at(0,y,s);stamp(lettering);
  for(let sign of [-1,1]){
    let x=sign*425;
    sparkle(x,-25,14+sin(t*2+sign)*3,.1*sin(t));
    shine(x+sign*31,-9,6,'#ffdd9c');
    dot(x+sign*28,-46,2,'#ffda8d')
  }
  reset()
}
