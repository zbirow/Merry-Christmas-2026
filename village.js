'use strict';
let sky, hills, town, ground, foreground, corners, stars=[],lamps=[],chimneys=[],cabins=[],sprites=[];
function skyPaint(){
  rect(-X-50,-30,W+100,1040,vgrad(-10,710,'#030e25',[.18,'#092148'],[.47,'#104877'],[.71,'#3185a5'],[.90,'#a4ced2'],'#ffe5bd'));
  for(let i=0;i<60;i++){
    let x=range(-X,X),y=range(110,540);
    shadow(x,y,range(90,600),range(28,255),pick(['#3f6ebe27','#4f9ae51c','#11265840','#13748250']))
  }
  for(let i=0;i<W*1.6;i++){
    let x=range(-X-30,X+30),y=range(0,600),r=range(.22,1.34);
    if(abs(x)<390&&y<180&&rng()<.65)continue;
    c.globalAlpha=range(.18,.93);
    dot(x,y,r,pick(['#fff9e6','#8bc2ef','#d1edff','#b3dcf9']));
    if(r>1.17)stars.push({x,y,r:range(2,7),p:range(0,TAU),gold:rng()<.36})
  }c.globalAlpha=1;
  for(let i=0;i<170;i++){
    let x=range(-X-40,X+40),y=range(305,550)+30*sin(x*.016);
    shadow(x,y,range(35,230),range(4,30),'#a6edf015')
  }
  grain(-X-50,-20,W+100,700);
}
function moonPaint(){
  let {x,y,r}=moon;
  at(x,y,r/65);
  halo(0,0,320,'#78cbff',.52);halo(0,0,182,'#ffdea2',.4);
  dot(0,0,65,radial(-19,-24,95,'#fffef1','#fff7cb','#ffdf94'));
  dot(0,0,65.8,null);oval(0,0,65,65,null,0,'#fffdea',2);
  save();c.beginPath();c.arc(0,0,64,0,TAU);c.clip();
  let old=seed;seed=373;
  for(let i=0;i<95;i++)dot(range(-62,62),range(-66,65),range(1,13),pick(['#eac17f1b','#fffdf236','#e9b17915']));
  for(let i=0;i<150;i++)dot(range(-62,62),range(-66,65),range(.4,2),'#e7bf7e32');
  seed=old;reset();reset()
}
function mountains(x0,y0,height,b,color,light,shade){
  let x=x0;while(x<X+400){
    const base=range(135,305)*b,topX=x+base*range(.6,1.45),topY=y0-range(.45,1.1)*height+max(0,130-abs(x)*.25);
    let L=fractal(topX,topY,x-base*.6,y0+80,31,6),R=fractal(topX,topY,topX+base*1.27,y0+60,37,6);
    let ridge=fractal(topX,topY,topX+base*.16,y0+80,40,5);
    poly([...L,...[...Array(R.length/2)].flatMap((_,i)=>R.slice(R.length-2-i*2,R.length-i*2))],vgrad(topY,y0+60,color,shade));
    for(let i=0;i<ridge.length;i+=2){
      let side=i%4?L:R,j=min(side.length-2,i*2);
      let v=fractal(ridge[i],ridge[i+1],side[j],side[j+1]+range(12,65),15,4);
      poly([...v,side[max(j-12,0)],side[max(j-12,0)+1]],i%4?light:shade)
    }
    let sun=topX<0?R:L, snow=[];
    for(let i=0;i<22;i+=2)snow.unshift(sun[i]+range(0,35),sun[i+1]+range(10,38));
    poly([...sun.slice(0,22),...snow],light);
    x+=base*1.24
  }
}
function pine(x,y,h,v=1,snow=true,light=0){
  // Lateral whorls, in progressively lighter layers facing the sky.
  at(x,y,h/200);
  const dark=['#183860','#102e51','#092642','#041730'][v],mid=['#28527c','#1a446b','#0b3651','#0a2941'][v];
  const hi=['#6197be','#5684ad','#4d7da7','#345d8c'][v],tip=['#9fcbdf','#93bcd6','#90bddd','#779eca'][v];
  rect(-2,-175,4,175,dark);
  let rows=h<130?8:13;
  for(let i=rows;i>=0;i--){
    let d=i/rows,Y=-198+d*166,w=6+d*43;
    for(let k of [-1,1]){
      let m=w*range(.7,1.15),p=Y+range(16,30),a=[];
      for(let j=0;j<=8;j++){
        let f=j/8;
        a.push(k*(m*f+range(-1.6,1.6)),mix(Y,p,sin(f*1.72))+range(-2,1.5));
      }
      let edge=[];
      for(let j=8;j>=0;j--)edge.push(k*(m*j/8-range(0,5)),p+range(3,14)-j%2*5);
      poly([0,Y-9,...a,...edge],i%2?dark:mid);
      if(snow){
        let e=[];
        for(let j=16;j>=0;j-=2)e.push(a[j]+k*1,a[j+1]+range(4,10));
        poly([...a,...e],hi);poly(a,null,tip,range(1,3.8),false)
      }
      if(light&&rng()<.6){
        let u=k*m*range(.35,.8);halo(u,p,13,'#ffad43',.82);dot(u,p,1.5,'#fff6b8')
      }
    }
  }reset()
}
function hillsPaint(){
  mountains(-X-500,529,213,1.34,'#31598b','#86bdd9a9','#254c7994');
  mountains(-X-350,568,170,1,'#184372','#6395bfaa','#173c6899');
  rect(-X-60,370,W+120,320,vgrad(370,655,'#84add900','#83b5dd40','#93c6dc'));
  for(let j=0;j<3;j++){
    let pts=[],offset=range(0,10),yOf=x=>501+j*45+35*sin(x*.007+offset)+32*cos(x*.004+offset*2)+range(-3,3);
    for(let x=-X-60;x<X+100;x+=10)pts.push(x,yOf(x));
    poly([...pts,X+80,860,-X-80,860],['#306091','#204976','#13355b'][j]);
    for(let i=0;i<pts.length;i+=2)pine(pts[i],pts[i+1]+23,range(27,65)+j*12,0,false);
    for(let i=0;i<90;i++){
      let m=floor(range(0,pts.length*.5))*2,x=pts[m],y=pts[m+1]+range(5,32);
      rect(x,y,range(9,24),11,'#1d3d65');poly([x-3,y,x+8,y-7,x+21,y],'#83aecb');
      for(let u=0;u<3;u++){if(rng()>.57)continue;dot(x+u*5+3,y+4,1.8,'#ffdd8f');halo(x+u*5+3,y+4,10,'#ffc056',.6)}
    }
    rect(-X-60,320,W+120,440,vgrad(320,743,'#6392c200','#6799c632','#568cbaac'))
  }
  grain(-X-55,300,W+110,450,.35)
}
function snowEdge(x1,y1,x2,y2,w){
  line(x1,y1+4,x2,y2+4,'#7593bc',w+3);line(x1,y1,x2,y2,vgrad(min(y1,y2),max(y1,y2)+5,'#e1f4ff','#a2c6e2'),w);
  let num=hypot(x1-x2,y1-y2)/7;
  for(let i=0;i<num;i++){
    let k=i/num,x=mix(x1,x2,k),y=mix(y1,y2,k);
    dot(x,y,w*range(.41,.69),'#c4ddf0');
    if(rng()<.14)poly([x-2,y+5,x+2,y+5,x-1,y+range(8,19)],'#c0d8eba9')
  }
  line(x1,y1-w*.28,x2,y2-w*.28,'#edfaffaf',w*.32)
}
function pane(x,y,w,h,rose=false){
  halo(x,y,w*2.35,'#ff7924',.43);
  let glass=vgrad(y-h*.5,y+h*.5,'#ffa52c','#fff2af','#ffc644');
  if(rose){
    dot(x,y,w*.55,'#1c1524');dot(x,y,w*.47,glass);
  }else{
    box(x-w/2-3,y-h/2-3,w+6,h+6,2,'#241421','#bc7250',1.8);
    rect(x-w/2,y-h/2,w,h,glass);
    poly([x-w*.5,y-h*.5,x-w*.21,y-h*.5,x-w*.41,y+h*.16,x-w*.5,y+h*.3],'#bf4f20a5');
    rect(x-w/2-5,y+h/2+4,w+10,4,'#a8c3dc')
  }
  line(x,y-h*.5,x,y+h*.5,'#71351a',2.2);line(x-w/2,y,x+w/2,y,'#773c1e',2.2)
}
function wreath(x,y,r){
  for(let i=0;i<26;i++){let a=TAU*i/26;dot(x+r*cos(a),y+r*sin(a),r*.32,pick(['#094133','#256049','#10382b']))}
  for(let i=0;i<7;i++){let a=i*TAU/7;dot(x+r*cos(a),y+r*sin(a),r*.13,'#ff5241')}
  poly([x-6,y-r-4,x+6,y-r+3,x+6,y-r-4,x-6,y-r+3],'#e24236')
}
function cottage(cx,cy,s,dir,style,main=false){
  const front=['#703132','#653322','#523451','#935333'][style],side=['#341e30','#392230','#272139','#442738'][style];
  at(cx,cy,s);c.scale(dir,1);
  const remember=(x,y,r,k)=>lamps.push({x:cx+dir*x*s,y:cy+y*s,r:r*s,phase:range(0,TAU),k});
  if(main)cabins.push({x:cx+dir*27*s,y:cy-62*s,s});
  shadow(30,0,210,29);
  // Chimney and snow-covered cedar shingles
  rect(63,-187,23,84,'#512537');rect(62,-182,6,56,'#90534c');
  for(let j=0;j<6;j++)rect(63,-177+j*8,23,1.3,'#301927');
  box(59,-191,31,10,2,'#391e30');snowEdge(59,-192,88,-192,8);
  if(s>.5)chimneys.push({x:cx+dir*74*s,y:cy-199*s,s});
  rect(65,-90,83,90,grad(65,-45,148,-45,side,'#482635',side));
  poly([-70,0,-70,-91,0,-162,70,-91,70,0],vgrad(-150,0,side,front,side));
  for(let i=0;i<18;i++){
    let y=-7-i*8,ww=min(69,(y+162)*.95);
    line(-ww,y,ww,y,'#170f2499',2);line(-ww,y+1.5,ww,y+1.5,'#d7895638',1.5);
    if(i<11)line(70,y,148,y,'#170f2499',2)
  }
  rect(-6,-146,12,70,side);rect(-70,-86,140,6,side);
  for(let x of [-66,66,144])rect(x,-89,7,90,'#261728');
  for(let x of [-45,45,91,124]){pane(x,-47,21,32);remember(x,-47,37,.3)}
  box(-17,-62,34,62,3,'#21152a','#9d5a35',2);
  rect(-14,-60,28,58,style%2?'#14433d':'#812733');
  pane(0,-46,17,18);wreath(0,-26,7);dot(10,-16,1.7,'#f8cb70');
  pane(0,-110,28,28,true);remember(0,-110,44,.28);
  poly([-7,-167,75,-167,163,-80,70,-80],vgrad(-171,-80,'#cee7f7','#759dca','#4b6c9b'));
  for(let i=0;i<40;i++){let y=range(-163,-80);line(y+167+range(1,27),y,y+167+range(29,70),y,'#e9faff26',range(1,5))}
  line(-81,-79,0,-166,'#331a24',16);line(0,-166,80,-79,'#341d27',16);line(79,-78,158,-78,'#301f2a',11);
  for(let i=0;i<3;i++)snowEdge(...[[-81,-85,0,-172,13],[0,-172,80,-85,14],[80,-85,158,-85,13]][i]);
  snowEdge(0,-172,75,-172,10);
  if(main){
    let bulbs=[];
    for(let j=-10;j<=20;j++){
      let x=j*7.7,y=j<11?-150+abs(x)*1.03:-72+sin((j-10)*.314)*8;
      bulbs.push(x,y)
    }
    poly(bulbs,null,'#17292d',2.4,false);
    for(let k=0;k<bulbs.length;k+=2){
      let x=bulbs[k],y=bulbs[k+1]+2;
      halo(x,y,11,'#ff9b24',.86);dot(x,y,2,'#fff19c');
      if(k%4===0)remember(x,y,14,.62)
    }
    if(dir===-1&&style===0){
      // A tiny dormer looking out over the snowy lane
      poly([70,-113,70,-137,90,-156,113,-133,113,-113],'#663036','#351929',3);
      pane(91,-131,18,21);
      snowEdge(65,-133,90,-158,6);snowEdge(90,-158,116,-133,6);snowEdge(66,-112,117,-112,5);
      remember(91,-132,34,.5)
    }
    for(let x of [-46,46]){
      line(x-14,-26,x+15,-26,'#1e4535',6);for(let z=-10;z<15;z+=7)dot(x+z,-26+sin(z),2.3,'#dc3443');
    }
    snowEdge(-71,-2,148,-2,8)
  }
  reset()
}
function church(x,y,s){
  at(x,y,s);
  rect(-32,-172,64,170,vgrad(-172,0,'#3d3f61','#98655a','#48314a'));
  rect(17,-172,15,164,'#262445');
  for(let x of [-17,3]){box(x-5,-148,10,30,5,'#311f32');box(x-3,-145,6,24,3,'#ffda80');halo(x,-130,21,'#fd8c33',.43)}
  dot(-5,-87,18,'#402538');dot(-5,-87,14,'#ffe49e');halo(-5,-87,30,'#ff9c2b',.5);
  line(-5,-87,-5,-99,'#5e3d33',2);line(-5,-87,-15,-87,'#5e3d33',2);
  poly([-45,-162,-19,-224,-5,-280,15,-212,43,-162],'#0c2543');
  poly([-44,-164,-20,-221,-5,-277,-8,-205,-24,-176],'#7e9fc3');
  line(-5,-272,-5,-300,'#ffd57f',2.5);line(-12,-292,2,-292,'#ffd57f',2.5);
  snowEdge(-43,-163,42,-163,8);
  poly([20,-68,100,-68,100,0,20,0],'#603646');
  poly([16,-72,45,-112,82,-112,116,-72],'#98b9d1');
  for(let i=0;i<3;i++)pane(41+22*i,-40,12,30);
  reset()
}
function bank(y,amplitude,phase,stops){
  let a=[];
  for(let i=-X-100;i<=X+125;i+=14)a.push(i,y+sin(i*.006+phase)*amplitude+sin(.019*i+phase)*amplitude*.17);
  poly([...a,X+100,1040,-X-100,1040],vgrad(y-amplitude,y+120,...stops))
}
function townPaint(){
  for(let x=-X-40;x<X+80;x+=range(14,32))pine(x,621+sin(x*.01)*18,range(70,170),1);
  bank(594,23,1.3,['#779cc5','#315180']);
  let u=max(.54,min(1,W/1480));
  for(let sign of [1,-1]){
    for(let i=0;i<5;i++){
      let x=sign*(.39*X+i*.18*X),y=range(590,625);
      cottage(x,y,range(.29,.54)*u,sign,pick([0,2,3]));
    }
  }
  church(.53*X,621,min(.92,u*.88));
  bank(626,22,-1.7,['#98c4df','#456aa8','#1f3b73']);
  for(let i=0;i<W/36;i++){
    let x=range(-X-60,X+60);
    if(abs(x-.53*X)>101)pine(x,672+range(0,51),range(87,225)*u,1,true,rng()<.13)
  }
  for(let sign of [1,-1]){
    cottage(sign*.39*X,682,.73*u,-sign,pick([0,1,2]),true);
    cottage(sign*.88*X,663,.77*u,-sign,1,true);
    pine(sign*.53*X,695,184*u,2,true,true)
  }
  rect(-X-60,395,W+120,335,vgrad(395,730,'#8ebdf000','#88baff15','#72abe158'));
  bank(693,26,.1,['#badfed','#6b9ecf','#426495']);
  for(let sign of [1,-1]){
    pine(sign*.922*X,761,361*u,2,true,true);
    let scale=min(sign<0?1.57:1.28,W/1150),x=X*(sign<0?.71:.79);
    cottage(sign*x,756,scale,-1,sign<0?1:0,true);
    shadow(sign*x,754,152*scale,24*scale,'#ffd56c87');
    pine(sign*(x+185*scale),772,436*scale,3);
    pine(sign*(x+133*scale),774,260*scale,2,true,true);
    pine(sign*(x-145*scale),773,(sign>0?212:256)*scale,2,true,true)
  }
  grain(-X-65,310,W+130,580)
}
function fence(x,y,width,s){
  at(x,y,s);
  shadow(0,0,width*.6,21);
  for(let i=0;i<2;i++){
    let h=-38+i*22;
    line(-width/2,h,width/2,h,'#33243c',8);
    snowEdge(-width/2,h-5,width/2,h-5,5)
  }
  for(let u=-width/2;u<=width/2;u+=55){
    box(u-6,-54,12,56,2,grad(u-6,0,u+6,0,'#805049','#422438','#201e37'));snowEdge(u-6,-54,u+6,-54,8)
  }
  reset()
}
function lantern(x,y,s){
  at(x,y,s);
  shadow(11,0,66,8);shadow(0,0,109,20,'#ffb74a66');
  box(-9,-25,18,26,4,'#101e33');
  const brass=grad(-6,0,6,0,'#0e1930','#ac7b4e','#36293a','#0d1828');
  box(-5,-130,10,120,2,brass);
  for(let i of [-125,-106,-33,-25,-10])box(-8,i,16,5,2,brass);
  poly([-12,-120,12,-120,23,-168,-23,-168],'#132336');
  poly([-10,-125,10,-125,18,-164,-18,-164],vgrad(-164,-125,'#ffa52d','#fffbd0','#ffb331'));
  for(let i of [-1,1])line(i*4,-125,i*8,-164,'#433126',2.4);
  poly([-29,-167,29,-167,0,-187],'#132137');dot(0,-188,5,'#132137');
  snowEdge(-26,-170,0,-185,5);snowEdge(0,-185,26,-170,5);
  halo(0,-145,119,'#ff9630',.72);halo(0,-145,37,'#fff78b',.64);
  wreath(0,-93,15);
  reset();lamps.push({x,y:y-145*s,r:113*s,phase:range(0,5),k:.6})
}
function trackDip(){return min(95,W*.061)}
function trackY(x){return 919-min(1.23,(x/(X+50))**2)*trackDip()}
function trackAngle(x){return Math.atan(-2*trackDip()*x/((X+50)**2))}
function tracks(){
  for(let x=-X-80;x<X+80;x+=22){
    at(x,trackY(x),1,trackAngle(x));box(-5,-9,10,25,2,'#416397','#6892b4',1);rect(-4,7,8,2,'#2e4976');reset()
  }
  for(let i of [-6,9]){
    let a=[];for(let x=-X-100;x<X+120;x+=16)a.push(x,trackY(x)+i);
    poly(a,null,'#34466a',6,false);
    poly(a.map((n,j)=>j%2?n-2:n),null,'#b3cbe1',2,false)
  }
}
function groundPaint(){
  bank(770,14,1.4,['#b7ddef','#7099ce','#5d84be','#2d5289']);
  rect(-X-65,789,W+130,270,vgrad(789,1010,'#9cc0e000','#7095cc','#244475'));
  let s=min(1,W/1280);
  for(let k of [-1,1]){
    shadow(k*X*.72,787,190*s,42,'#ffcf708c');
    fence(k*X*.815,801,X*.42/s,s);
    lantern(k*X*(k<0?.56:.668),815,s*1.02)
  }
  for(let i=0;i<240;i++){
    let x=range(-X-60,X+60),y=range(786,957);
    oval(x,y,range(1,14),range(.4,1.45),pick(['#cfeaff42','#e2ffff65','#466da440']),range(-.16,.16))
  }
  for(let j=0;j<7;j++){
    let f=j/7,z=min(1,W/1360),x=mix(-X*.64,-min(385,X*.63),f)+sin(j*3)*11*z,y=763+f*72;
    oval(x,y,5*z,2.4*z,'#badaec',.28);oval(x,y-1.6,4.7*z,2.1*z,'#577ab2',.28)
  }
  shadow(0,858,460,69,'#385994b8');shadow(0,864,340,66,'#ffbd4d65');
  tracks();
  grain(-X-60,734,W+120,320,.8)
}
function foregroundPaint(){
  let a=[];for(let x=-X-120;x<X+132;x+=10){
    let h=970-trackDip()*(abs(x)/X)**2+15*sin(x*.016)+8*sin(x*.025+.3);
    a.push(x,h)
  }
  poly([...a,X+130,1120,-X-120,1120],vgrad(876,1030,'#9bbce1','#5474ad','#183560'));
  poly(a,null,'#c2e0fa66',4,false);
  for(let side of [-1,1]){
    let s=min(1,W/1260);
    pine((X-8*s)*side,981,495*s,3);
    pine((X-115*s)*side,1048,222*s,3);
    pine((X-56*s)*side,990,327*s,3,true,true);
    for(let i=0;i<25;i++){
      let x=side*(X-range(-20,240)*s),y=1020-105*(abs(x)/X)**3+range(-20,70);
      shadow(x,y+15,81,20,'#021d49aa');oval(x,y,range(30,99),range(8,28),vgrad(y-19,y+12,'#86aadb','#294878'))
    }
  }
  grain(-X-60,730,W+120,370);
  rect(-X-70,-50,W+140,1120,vgrad(850,1035,'#07193900','#081a3855','#03132bde'))
}
