'use strict';
let starHover=0,showTime=-40,showAge=()=>t-showTime,activeShow=()=>smooth(showAge()/.6)*smooth((14-showAge())/2),
  drift={x:0,y:0},cursor={x:0,y:0,dx:0,dy:0},paused=matchMedia('(prefers-reduced-motion: reduce)').matches,
  snowMode=1,now=0,lastInput=0,initialized=false,dirty=true;
function resizeScene(){
  let w=innerWidth,h=innerHeight;
  if(!w||!h)return;
  res=min(2.5,h*devicePixelRatio/1000,sqrt(4350000*h/w)/1000);
  W=w/h*1000;X=W*.5;narrow=W<985;
  canvas.width=round(W*res);canvas.height=round(1000*res);
  c.setTransform(res,0,0,res,canvas.width*.5,0);
  c.lineCap=c.lineJoin='round';
  seed=500;lamps=[];chimneys=[];stars=[];cabins=[];
  tree={s:min(1,max(.5,W/695)),y:245};
  tree.sy=tree.s*(1+.14*smooth((800-W)/310));
  if(narrow)tree.y=868-tree.sy*623;
  moon={x:-X*.65,y:236,r:min(65,W*.079)};
  man={x:min(395,X*(narrow?.81:max(.59,800/W))),y:858,s:min(1.04,W/1150)};
  fox={x:-min(386,X*(narrow?.78:max(.57,760/W))),y:857,s:clamp(W/1370,.33,1.08)};
  makePaper();makeGreeting();
  function layer(y,h,fn,scale=res){return surface(-X-70,y,W+140,h,fn,scale)}
  sky=layer(-25,790,skyPaint);seed=779;
  hills=layer(167,668,hillsPaint);seed=645;
  town=layer(34,825,townPaint);seed=531;
  ground=layer(482,560,groundPaint);foreground=layer(401,655,foregroundPaint);
  seed=449;bigFir();packages();
  makeActors();makeEffects();
  initialized=dirty=true
}
function plane(d){at(drift.x*d,drift.y*d)}
function draw(){
  plane(.125);stamp(sky);skyEffects();moonPaint();mistPaint();fireworks();sleighPaint();reset();
  plane(.3);stamp(hills);reset();
  plane(.54);stamp(town);smokePaint();reset();
  plane(.7);stamp(ground);windowsPaint();reset();
  plane(.87);firPaint();manPaint();foxPaint();reset();
  plane(.7);trainPaint();reset();
  plane(1);stamp(foreground);reset();
  fireworks(true);greeting();magicPaint();snowPaint();cornersPaint();
}

// Snow, the northern lights and the short-lived effects all use the same clock.
let flakes=[],snowBitmaps=[],particles=[],meteors=[],bursts=[],comets=[],nextMeteor=0,
    gust=0,stardust=[],showCue=0,aurora,moonGlow=-10;
const showSchedule=[
  [1,.41,291,0],[1.6,-.54,322,1],[2.65,.71,199,2],[3.6,-.32,218,3],
  [4.6,-.79,311,0],[4.85,.56,285,1],[6.3,.28,207,3],[6.6,-.48,280,2],
  [8.4,-.79,218,1],[8.65,.73,264,3],[9.55,-.4,331,0],[10.45,.42,282,2],
  [11.4,.74,178,0],[11.52,-.72,215,0],[11.9,0,290,3]
];
function crystal(r){
  for(let i=0;i<6;i++){
    c.rotate(PI/3);
    line(0,0,0,-r,'#e1f7ff',r*.098);
    for(let d of [-1,1]){
      line(0,-r*.56,d*r*.23,-r*.76,'#e1f7ff',r*.087);
      line(0,-r*.27,d*r*.18,-r*.45,'#e1f7ff',r*.072)
    }
  }
}
function makeEffects(){
  flakes=[];seed=421;
  for(let j=0;j<min(1750,W*.83);j++){
    let z=rng()**2;
    flakes.push({x:range(-X-60,X+60),y:range(-70,1090),z,
      r:(.68+3.1*z)*range(.57,1.34),v:range(13,41)+z*66,
      phase:range(0,TAU),alpha:range(.43,.92),kind:z>.84&&rng()<.22?2:rng()<.36?1:0})
  }
  snowBitmaps=[0,1,2].map(n=>surface(-20,-20,40,40,()=>{
    if(n===0)dot(0,0,19,radial(-1,-2,21,'#ffffff','#f6fcffee','#d8ebff00'));
    if(n===1)dot(0,0,13,'#e7f6ff');
    if(n===2)crystal(18)
  },1).el);
  nextMeteor=t+3;
  particles=[];meteors=[];bursts=[];comets=[];stardust=[];
  aurora=surface(-X,0,W,550,()=>{},min(.44,res*.65));
  drawAurora()
}
let lastCurtain=-4;
function drawAurora(){
  const old=c;c=aurora.el.getContext('2d');c.clearRect(-X,0,W,550);
  for(let j=0;j<2;j++){
    for(let x=-X-155;x<X+160;x+=6){
      let a=x*.006+t*.15+j*6.35;
      let y=335+51*sin(a)+31*cos(a*1.6+.7)+22*sin(a*.6+t*.43)+j*22,
      d=148+50*sin(x*.023+t*.41)+33*cos(x*.045+t*.5),
      dx=-31+60*sin(a*.57);
      let col=j?'#58ffde':'#7b9bff';
      c.globalAlpha=(.46+.37*sin(x*.013+t*.36+j*3)+.09*sin(x*.38+t))*.86;
      let g=vgrad(y-d,y+33,col+'00',[.46,col+'48'],[.82,col+'c1'],col+'00');
      poly([x+dx,y-d,x+dx+8,y-d,x+8,y+30,x,y+30],g)
    }
  }
  c=old;lastCurtain=t
}
function skyEffects(){
  let power=activeShow();
  c.globalCompositeOperation='lighter';
  if(t-lastCurtain>.07)drawAurora();
  c.globalAlpha=.16+.08*sin(t*.23)+power*.69;stamp(aurora);c.globalAlpha=1;
  for(let s of stars){
    let a=.5+.5*cos(s.p+t*(1.55+.33*sin(s.x)));
    if(a<.23)continue;
    c.globalAlpha=a*.84;
    if(s.r>5.6){
      halo(s.x,s.y,s.r*2.7,s.gold?'#ffcf55':'#a0d4ff',.45*a);
      shine(s.x,s.y,s.r*a,s.gold?'#ffe9b2':'#c6f4ff',-.16)
    }else dot(s.x,s.y,s.r*.32,s.gold?'#ffe492':'#cff1ff');
  }
  c.globalAlpha=1;
  for(let m of meteors){
    let a=(t-m.at)/m.life;
    if(a<0||a>=1)continue;
    let x=m.x+m.vx*a,y=m.y+m.vy*a;
    c.globalAlpha=sin(PI*a);
    line(x,y,x-m.vx*.48,y-m.vy*.48,grad(x,y,x-m.vx*.48,y-m.vy*.48,'#fff7c5','#f5e1bb00'),1.8);
    sparkle(x,y,7+2*sin(12*t),.55)
  }
  c.globalAlpha=1;
  if(t-moonGlow<3)halo(moon.x,moon.y,moon.r*4,'#ffec9f',.55*(1-(t-moonGlow)/3));
  c.globalCompositeOperation='source-over'
}
function snowTick(){
  let air=sin(.53*t)*9+cos(t*1.53)*6+gust;
  gust*=exp(-1.3*step);
  for(let f of flakes){
    let speed=snowMode===2?1.55:1;
    let wind=air+18*sin(f.phase+t*.87)+speed*6;
    if(cursor.active){
      let x=f.x-cursor.x,y=f.y-cursor.y,r=1/(1+(x*x+y*y)/4200);
      wind+=r*(cursor.dx*5+55*x/(abs(x)+7));f.y+=r*cursor.dy*step*4
    }
    f.y+=f.v*step*speed;
    f.x+=step*wind*(.26+f.z);
    if(f.x>X+50)f.x=-X-45;if(f.x<-X-50)f.x=X+45;
    if(f.y>1040)f.y=-25;
    if(f.y<-130)f.y=1025
  }
  cursor.dx*=exp(-7*step);cursor.dy*=exp(-7*step)
}
function snowPaint(){
  if(!snowMode)return;
  let amount=floor(flakes.length*(snowMode===2?1:.39));
  for(let i=0;i<amount;i++){
    let f=flakes[i],x=f.x+drift.x*f.z*1.48,y=f.y+drift.y*f.z,r=f.r;
    c.globalAlpha=f.alpha*(.87+.13*sin(t+f.phase));
    if(f.kind===2){
      at(x,y,1,t*.74+f.phase);
      c.drawImage(snowBitmaps[2],-r*2.3,-r*2.3,r*4.6,r*4.6);
      reset()
    }else{
      c.drawImage(snowBitmaps[f.kind],x-r,y-r,2*r,2*r)
    }
  }c.globalAlpha=1
}
function meteor(x,y,d=-1){
  let vx=d*min(W*.45,range(300,650));
  meteors.push({x,y,vx,vy:range(98,180),at:t,life:range(.85,1.33)})
}
const sparks=[['#ffae39','#fff3b1'],['#ff5276','#ffbaa0'],['#60dcff','#acfbff'],['#df97ff','#ffe2fc']];
function scatter(x,y,n,type=0,boost=1,shape=''){
  for(let i=0;i<n;i++){
    let a=range(0,TAU),speed=boost*range(33,166),life=range(.57,1.74);
    particles.push({x,y,at:t,vx:sin(a)*speed,vy:cos(a)*speed-62*boost,g:range(80,190),life,angle:a,r:range(1.3,4),color:sparks[type%4],shape:i%7===0?shape:''})
  }
}
function burst(x,y,type,size=1,shape='',front=false){
  bursts.push({x,y,type,at:t,r:138*size,shape,phase:range(0,6),front});
  if(bursts.length>11)bursts.shift()
}
function giftOpen(g){
  g.open=t;
  let x=g.x*tree.s,y=tree.y+(g.y-g.h-10)*tree.sy;
  scatter(x,y,43,g.k,.86,'star');
  let kind=['crystal','heart','star','candy'][g.k];
  for(let i=0;i<5;i++){
    let vx=range(-65,65),vy=-range(112,180);
    particles.push({x,y,at:t+i*.085,vx,vy,g:34,life:2.2,angle:range(-1,1),r:range(11,19),color:sparks[g.k],shape:kind})
  }
}
function symbol(kind,x,y,r,a){
  at(x,y,r,a);
  if(kind==='star')star(0,0,1,.46,5,'#ffcb48',0,'#fff4c4',.09);
  if(kind==='heart')path('M0 .89 C-2.2 -.59 -.6 -1.5 0 -.58 C.8 -1.5 1.94 -.46 0 .89','#ff5063','#ffe8d9',.095);
  if(kind==='crystal')crystal(1);
  if(kind==='candy'){
    path('M-.3 .94 L-.3 -.5 C-.3 -1.2 .6 -1 .6 -.51',null,'#fff6ee',.41);
    for(let h of [-.56,-.1,.36,.78])line(-.43,h,-.16,h-.16,'#e52d38',.18);
    line(.12,-.97,.14,-.69,'#e52d38',.17)
  }
  reset()
}
function startShow(){
  showTime=t;showCue=0;treePulse=t;nextSurprise=t+30;
  scatter(0,tree.y,85,0,1.34,'star');
  waveTime=t+.36;foxTime=t+1.5;trainBoost=t;gust=63;nextMeteor=t+1.5;
  if(sleighPoint.x>W||sleighPoint.x<-X+90)sleighStart=t;
  $('wish').classList.add('away');$('wish').blur()
}
let nextSurprise=18,sceneBeat=0;
function surprise(){
  if(t<nextSurprise||activeShow()>.01)return;
  switch(sceneBeat++%5){
    case 0:{
      let g=pick(gifts);giftOpen(g);foxTime=t+.5;break
    }
    case 1:waveTime=t;treePulse=t;gust=-82;break;
    case 2:startShow();break;
    case 3:treePulse=t;foxTime=t;gust=92;break;
    case 4:waveTime=t;giftOpen(pick(gifts));break;
  }
  nextSurprise=t+range(14,22)+(activeShow()>0?11:0)
}
function effectsTick(){
  surprise();
  if(t>nextMeteor){
    meteor(range(-X*.12,X),range(50,180),-1);nextMeteor=t+range(5,11)
  }
  meteors=meteors.filter(m=>t-m.at<m.life);
  while(showCue<showSchedule.length&&showAge()>showSchedule[showCue][0]){
    let [a,x,y,k]=showSchedule[showCue++];
    comets.push({x:x*X,y:y+(narrow?55:0),at:t,k})
  }
  for(let p of comets)if(t-p.at>.56&&!p.hit){
    p.hit=true;
    burst(p.x,p.y,p.k,min(1.12,W/930)*range(.84,1.19),pick(['','star','','flake']))
  }
  if(showAge()>15&&showAge()<17)$('wish').classList.remove('away');
  comets=comets.filter(p=>!p.hit);
  bursts=bursts.filter(b=>t-b.at<2.45);
  particles=particles.filter(p=>t-p.at<p.life).slice(-600);
  stardust=stardust.filter(p=>t-p.at<.85).slice(-75)
}
function fireworks(front=false){
  c.globalCompositeOperation='lighter';
  if(!front)for(let p of comets){
    let u=clamp((t-p.at)/.56);
    for(let j=0;j<16;j++){
      let v=max(0,u-j*.018),x=p.x*v,y=mix(tree.y,p.y,v)-106*sin(v*PI);
      halo(x,y,17*(1-j/17),sparks[p.k][0],.99-j/17);dot(x,y,3.8-j*.2,'#fff5b4')
    }
  }
  for(let b of bursts){
    if(b.front!==front)continue;
    let age=t-b.at,f=age/2.45,col=sparks[b.type],s=b.r;
    c.globalAlpha=1-smooth(f);halo(b.x,b.y,1.8*s,col[0],.35*(1-f));halo(b.x,b.y,s,col[1],exp(-8*age));
    let n=84;
    for(let i=0;i<n;i++){
      let a=i*2.39996+b.phase,dt=age*(.85+.22*cos(i*7)),factor=.61+.37*sin(i*84.5),vx,vy;
      if(b.shape==='star'){
        let ax=i*10/n,h=floor(ax),z=h*PI*.2,d=h%2?.47:1,k=h%2?1:.47;
        vx=mix(d*sin(z),k*sin(z+.6283),ax-h);vy=-mix(d*cos(z),k*cos(z+.6283),ax-h)
      }else if(b.shape==='flake'){
        let th=i*PI/3,rr=i/n;
        vx=rr*sin(th);vy=rr*cos(th)
      }else{vx=sin(a)*factor;vy=cos(a)*factor}
      let l=s*(1-exp(-dt*2.95)),r=s*(1-exp(-max(0,dt-.12)*2.95));
      let x=b.x+l*vx,y=b.y+l*vy+dt*dt*s*.136;
      c.globalAlpha=clamp((1-f)*1.27)*(.72+.28*cos(i+age*11));
      line(x,y,b.x+r*vx,b.y+r*vy+(dt-.12)**2*s*.136,col[0],1.7);
      dot(x,y,1.65,col[1]);
      if(i%3===0){halo(x,y,10,col[0],.65);shine(x,y,5,col[1])}
    }
    c.globalAlpha=1
  }
  c.globalCompositeOperation='source-over'
}
function magicPaint(){
  let power=activeShow();
  if(power>0){
    c.globalCompositeOperation='lighter';
    for(let i=0;i<180;i++){
      let v=mod(showAge()*.25-i*.0021,1),a=v*22;
      let y=tree.y+tree.sy*((1-v)*574)+8*sin(i*1.1),x=tree.s*(44+290*(1-v))*sin(a)+9*cos(i);
      if(cos(a)<0&&abs(sin(a))<.82)continue;
      let r=.8+(1-i/180)*2.65;
      c.globalAlpha=power*(1-i/180);
      halo(x,y,4.3*r,'#ffb128',.61);
      dot(x,y,r,'#fff6bb');
      if(i%7===0)shine(x,y,r*3.3,'#fff7c0',a*.7)
    }
    c.globalAlpha=1;c.globalCompositeOperation='source-over'
  }
  for(let p of particles){
    let u=t-p.at;if(u<0)continue;
    let x=p.x+p.vx*u,y=p.y+p.vy*u+p.g*.5*u*u,alpha=smooth((p.life-u)/(.55*p.life)),r=p.r;
    c.globalAlpha=alpha;
    if(p.shape)symbol(p.shape,x,y,r*min(1,u*7),.48*sin(p.angle+u*4));
    else{halo(x,y,r*4,p.color[0],.78);shine(x,y,r*1.6,p.color[1],u+p.angle)}
  }
  for(let p of stardust){
    let a=(t-p.at)/.85,r=p.r*(1-a);
    let x=p.x+sin(p.p)*28*a,y=p.y+48*a*a-cos(p.p)*18*a;
    c.globalAlpha=1-a;
    shine(x,y,r,'#fff3b5',t*.31+p.p);halo(x,y,r*2.35,'#ffc056',.47)
  }
  c.globalAlpha=1
}
function spot(x,y){
  let xx=(x-drift.x*.87)/tree.s,yy=(y-tree.y-drift.y*.87)/tree.sy;
  if(hypot(xx,yy)<67)return 'star';
  if(hypot(x-moon.x,y-moon.y)<moon.r*1.22)return 'moon';
  if(abs(x-sleighPoint.x)<170*sleighPoint.s&&abs(y-sleighPoint.y)<62*sleighPoint.s)return 'sleigh';
  if(abs(y-trackY(x)+40*trainScale)<54*trainScale&&x>=trainHead-490*trainScale&&x<=trainHead+100*trainScale&&y>764)return 'train';
  if(abs(x-fox.x+10*fox.s)<64*fox.s&&abs(y-fox.y+51*fox.s)<66*fox.s)return 'fox';
  if(hypot((x-man.x)/man.s,(y-man.y)/man.s+86)<105)return 'snowman';

  for(let i=gifts.length-1;i>=0;i--){
    let g=gifts[i];
    if(abs(xx-g.x)<.61*g.w&&yy<g.y+10&&yy>g.y-g.h-24)return g
  }
  if(yy>0&&yy<603&&abs(xx)<yy*.5+44)return 'tree';
  for(let a of cabins)if(abs(x-a.x)<110*a.s&&abs(y-a.y)<88*a.s)return a;
  return 'sky'
}
function action(hit,x,y){
  if(paused)setPause(false);
  nextSurprise=t+22;
  if(hit==='star')startShow();
  else if(hit==='tree'){
    palette=(palette+1)%garlands.length;treePulse=t;scatter(x,y,25,palette,.68,'star')
  }else if(hit==='moon'||hit==='sleigh'){
    if(hit==='moon'){sleighStart=t-1.4;moonGlow=t}
    meteor(x+20,y+50,1);scatter(x,y,46,0,.8,'star')
  }else if(hit==='snowman'){
    waveTime=t;scatter(man.x,man.y-145*man.s,22,2,.75,'crystal')
  }else if(hit==='fox'){
    foxTime=t;scatter(fox.x,fox.y-90*fox.s,24,1,.61,'heart')
  }else if(hit==='train'){
    if(trainHead<-X||trainHead>X+150)trainHead=-X+22;
    trainBoost=t;
    for(let j=0;j<7;j++)enginePuffs.push({x:trainHead+(47+j*6)*trainScale,y:trackY(trainHead)-(91+j*2)*trainScale,s:trainScale*1.32,time:t-j*.083});
    scatter(trainHead,trackY(trainHead)-52*trainScale,14,0,.6,'star')
  }else if(hit==='gift')giftOpen(pick(gifts));
  else if(typeof hit==='object'){
    if(hit.body)giftOpen(hit);
    else{hit.at=t;scatter(x,y,33,0,.67,'star')}
  }else if(y<555)burst(x,y,floor(rng()*4),min(.93,W/795),pick(['','star','','flake']),true);
  else{gust=pick([-93,93]);scatter(x,y,42,2,.86,'crystal')}
}
function wake(){lastInput=performance.now();$('scene').classList.remove('idle')}
function pointer(e){
  let rect=canvas.getBoundingClientRect();
  let x=(e.clientX-rect.left)/rect.width*W-X,y=(e.clientY-rect.top)/rect.height*1000;
  if(cursor.active){
    cursor.dx=clamp(x-cursor.x,-70,70);cursor.dy=clamp(y-cursor.y,-70,70);
    if(!paused&&hypot(cursor.dx,cursor.dy)>4&&t-(stardust.at(-1)?.at??-10)>.015)stardust.push({x,y,at:t,p:range(0,TAU),r:range(3,10)})
  }
  cursor.active=true;cursor.x=x;cursor.y=y;
  const target=spot(x,y);
  canvas.style.cursor=target==='sky'?'crosshair':'pointer';
  return target
}
function label(id,str,key,pressed){
  let el=$(id);
  el.setAttribute('aria-label',str);el.title=str+' ('+key+')';
  if(pressed!==undefined)el.setAttribute('aria-pressed',String(pressed))
}
function setPause(v){
  paused=v;wake();now=0;label('pause',paused?'Wznów animację':'Wstrzymaj animację','spacja',paused);
  if(!paused)schedule()
}
function snowButton(){
  snowMode=(snowMode+1)%3;
  $('snow').dataset.rate=snowMode;
  $('snow').style.opacity=snowMode===0?'.66':'';
  label('snow',['Włącz śnieg','Zwiększ opady','Wyłącz śnieg'][snowMode],'S');
  gust=snowMode===2?65:0;dirty=true;schedule()
}
async function toggleFull(){
  try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else await document.documentElement.requestFullscreen()
  }catch{
    $('status').textContent='Pełny ekran jest niedostępny w tym widoku.';
    setTimeout(()=>$('status').textContent='',3200)
  }
}
let raf=0,resizeJob;
function schedule(){if(!raf&&!document.hidden)raf=requestAnimationFrame(loop)}
function loop(ts){
  raf=0;
  if(document.hidden)return;
  // On high-refresh displays leave budget for compositing the translucent layers.
  if(!paused&&now&&ts-now<10.7){schedule();return}
  step=now?min(.1,(ts-now)/1000):0;now=ts;
  if(!paused){
    t+=step;
    const dx=cursor.active?cursor.x/X:0,dy=cursor.active?cursor.y/500-1:0;
    drift.x+=(-dx*min(W/130,14)+2*sin(t*.27)-drift.x)*(1-exp(-step*3.3));
    drift.y+=(-dy*7+1.4*sin(t*.34)-drift.y)*(1-exp(-step*3.3));
    starHover+=((cursor.active&&spot(cursor.x,cursor.y)==='star'?1:0)-starHover)*(1-exp(-step*6));
    if(snowMode)snowTick();
    trainTick();effectsTick();
    if(ts-lastInput>(document.fullscreenElement?2800:12000)&&!$('scene').classList.contains('idle'))$('scene').classList.add('idle');
    dirty=true
  }
  if(dirty){draw();dirty=false}
  if(!paused)schedule()
}
showCue=showSchedule.length;
window.addEventListener('resize',()=>{clearTimeout(resizeJob);resizeJob=setTimeout(()=>{resizeScene();schedule()},135)});
document.addEventListener('visibilitychange',()=>{now=0;if(!document.hidden)schedule()});
document.addEventListener('fullscreenchange',()=>label('full',document.fullscreenElement?'Zakończ pełny ekran':'Pełny ekran','F',!!document.fullscreenElement));
document.addEventListener('pointermove',wake,{passive:true});
document.addEventListener('pointerdown',wake,{passive:true});
canvas.addEventListener('pointermove',pointer,{passive:true});
canvas.addEventListener('pointerleave',()=>cursor.active=false);
canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0)return;
  wake();let target=pointer(e);action(target,cursor.x,cursor.y)
});
canvas.addEventListener('pointerup',e=>{if(e.pointerType!=='mouse')cursor.active=false});
$('wish').onclick=()=>action('star',0,tree.y);
$('snow').onclick=snowButton;
$('pause').onclick=()=>setPause(!paused);
$('full').onclick=toggleFull;
if(!document.fullscreenEnabled)$('full').hidden=true;
$('spots').addEventListener('click',e=>{if(e.target.dataset.spot)action(e.target.dataset.spot,-X*.44,300)});
document.addEventListener('keydown',e=>{
  if(e.repeat||e.ctrlKey||e.altKey||e.metaKey)return;
  wake();
  if(e.key===' '||e.key==='Enter'){
    if(document.activeElement.tagName==='BUTTON')return;
    e.preventDefault();
    if(e.key===' ')setPause(!paused);else action('star',0,tree.y)
  }else if(e.key.toLowerCase()==='s')snowButton();
  else if(e.key.toLowerCase()==='f'&&document.fullscreenEnabled)toggleFull()
});
resizeScene();lastInput=performance.now();setPause(paused);draw();dirty=false;
