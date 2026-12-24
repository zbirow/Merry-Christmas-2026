'use strict';
let waveTime=-12,trainHead,trainScale,trainArt,trainWheels,enginePuffs=[],smokeBall,sleighArt,deerArt,
    sleighStart=-4.65,trainBoost=-5,nextWhistle=0,trainMeters=0,trainLength=0,framePines;
function snowBody(x,y,r,h){
  let col=radial(x-r*.42,y-h*.51,r*1.53,'#fffdf2','#eef9ff','#a2c2e0','#5577a6');
  oval(x,y,r,h,col,0,'#c7e4f6',1)
}
function twig(x,y,d,b){
  at(x,y,1,b);c.scale(d,1);
  path('M0 0 L28 -16 L39 -42 M28 -16 L49 -22 M32 -25 L23 -40',null,'#492535',5);
  path('M0 -1 L27 -18 L38 -42 M33 -26 L24 -40',null,'#a8714e',1.7);
  reset()
}
function manPaint(){
  let age=t-waveTime,wave=smooth(age/.25)*smooth((3-age)/.65),hop=wave*abs(sin(age*4));
  let blink=mod(t,5.25)>5.09,hatHop=age>0&&age<1.6?sin(PI*age/1.6):0;
  at(man.x,man.y,man.s);
  shadow(3,0,90,17,'#14346bbf');
  c.translate(0,-hop*9);c.rotate(.018*sin(t*2)+wave*.04*sin(8*t));
  snowBody(0,-41,52,48);
  twig(-31,-69,-1,-sin(t*1.4)*.1-.27);twig(31,-72,1,-.28+.09*sin(t*2)-wave*(.51+.51*sin(age*12)));
  snowBody(-2,-83,41,38);
  for(let i=0;i<3;i++){let x=-13+i*i*.6,y=-77+i*22;dot(x,y,4.7,'#10203a');dot(x-1,y-1.6,1.3,'#7192a6')}
  at(-3,-102,1,.04*sin(t*2.7)+wave*.12*sin(t*6));
  const red=grad(-36,0,35,0,'#b41829','#ff4844','#da1029','#8f1429');
  snowBody(-3,-29,36,33);
  at(12,5,1,-.18+.16*sin(2*t));
  path('M0 0 Q16 18 2 50 L16 55 Q33 20 12 0',red);
  path('M5 43 L19 48 M7 39 L21 44',null,'#ffb865',2.4);
  for(let i=0;i<6;i++)line(3+i*2.5,50+i*.9,i*2.5,56+i*.9,'#b3122d',2.2);reset();
  path('M-34 -11 Q-6 2 30 -9 Q41 -6 33 4 Q10 15 -31 5 Q-40 -1 -34 -11',red);
  path('M-34 -9 Q-7 3 30 -7',null,'#ff7562',2);
  for(let u of [-21,2]){
    if(blink||wave>.65)path('M'+(u-4)+' -32 q4 -6 8 0',null,'#1b2537',2.8);
    else{oval(u,-34,3.8,4.5,'#182238');dot(u-.8,-35.3,1.25,'white')}
  }
  for(let i=0;i<7;i++)dot(-22+4.9*i,-20+4.2*sin(PI*i/6),1.7,'#2c303f');
  for(let u of [-29,13])halo(u,-23,10,'#ff7755',.67);
  path('M-9 -29 Q-6 -26 -12 -22 L-39 -25 Q-18 -32 -9 -29',vgrad(-30,-22,'#ffad31','#ff7620','#b53219'));
  at(0,-55-42*hatHop,1,.15+.17*hatHop*sin(t*11));
  box(-41,-5,80,10,5,'#101830');
  box(-27,-41,52,39,5,grad(-27,0,22,0,'#09162e','#34415d','#0b1528'));
  rect(-27,-16,52,11,red);
  snowEdgeHat();oval(21,-15,11,4,'#186445',-.7);oval(29,-13,9,4,'#1e7750',.18);
  for(let j=0;j<3;j++)dot(17+4*cos(j*2.1),-13+4*sin(j*2.1),3.2,'#ee2639');
  reset();reset();reset()
}
function snowEdgeHat(){
  path('M-28 -38 Q-29 -44 -21 -44 C-10 -52 -3 -46 1 -47 Q18 -48 25 -40 Q26 -35 19 -38 Q11 -40 9 -36 Q6 -30 2 -36 Q-5 -41 -13 -37 Q-27 -34 -28 -38',vgrad(-47,-33,'white','#bbd6e8'))
}
function wagonArt(type){
  let engine=type===0;
  return surface(-83,-119,191,148,()=>{
    const red=vgrad(-66,-10,'#ff5e30','#c62324','#80152a'),
    brass=vgrad(-46,-17,'#ffe085','#c37020','#f5bd4a'),
    green=vgrad(-63,-14,'#28755a','#0d574a','#042d35');
    if(engine){
      box(-65,-80,57,62,4,red,'#501528',3);
      box(-71,-86,68,11,4,'#0c2231','#344154',1.9);snowEdge(-69,-87,-5,-87,4);
      for(let x of [-53,-30]){
        box(x-6,-72,18,26,4,'#ffda80','#702820',3);rect(x,-72,2,25,'#934b1c');
        halo(x,-58,30,'#ff8b22',.52)
      }
      rect(-63,-39,52,2,'#ffb84c');
      box(-12,-54,74,37,8,green,'#0b2431',2);
      for(let x of [-12,11,36,55])box(x,-55,5,37,2,brass);
      box(5,-69,20,16,6,'#b66b23');box(9,-73,12,5,2,'#f1bb5c');
      poly([41,-56,37,-75,31,-87,62,-87,58,-73,54,-55],'#0b1c32');
      rect(30,-89,34,6,'#c83726');rect(38,-74,19,4,'#ce872f');
      box(62,-55,10,41,4,'#171c31','#c68431',2);
      dot(70,-40,9,'#9b4e17');dot(70,-40,6,'#fff4a8');
      poly([61,-14,75,-14,90,-1,56,-1],'#ac1d25','#4c1528',2);
      for(let x=0;x<3;x++)line(63+x*5,-13,66+x*8,-3,'#ef7542',2)
    }else if(type===3){
      for(let i=0;i<4;i++){
        let x=-47+i*29;
        at(x,-30,.85,range(-.17,.17));
        if(i===2)pine(0,6,63,2,true,true);
        else{let col=i%2?'#f13336':'#ffd052',r=i%2?'#ffcd57':'#dc1d2b';
          rect(-16,-32,32,31,col);rect(-3,-32,6,31,r);rect(-16,-23,32,5,r);
          for(let d of [-1,1])oval(d*6,-36,8,4,null,d*-.5,r,3)
        }reset()
      }
      box(-64,-39,129,25,4,green,'#c6904a',2);
      for(let x=-54;x<64;x+=17)rect(x,-38,3,22,'#153338');
      wreath(0,-26,9)
    }else{
      box(-58,-69,116,53,4,type===1?red:green,'#24192b',2);
      for(let i=0;i<6;i++){
        let x=i*18-52;
        box(x,-61,13,22,3,vgrad(-61,-39,'#ff9b23','#fff4a1'),'#7d3718',2);line(x,-55,x+13,-55,'#ac5529',1.7);
        halo(x+7,-47,21,'#ff9a20',.4)
      }
      box(-64,-77,128,10,4,'#12243c');snowEdge(-62,-77,62,-77,5);
      rect(-58,-32,116,3,'#e1a348');rect(-58,-22,116,2,'#edb445');
      wreath(0,-31,10)
    }
    rect(-81,-15,151,7,'#111f32');box(-68,-20,140,9,3,'#871929','#ffc857',2);
    for(let i=-60;i<=64;i+=12)dot(i,-16,1.55,'#ffb550')
  },max(1.45,res))
}
function wheelArt(){
  return surface(-20,-20,40,40,()=>{
    dot(0,0,16,'#111b30');dot(0,0,13,'#dc9c4a');dot(0,0,11,'#62162a');
    for(let i=0;i<10;i++)line(0,0,11*cos(i*PI/5),11*sin(i*PI/5),'#d95034',2);
    dot(0,0,5,'#ffd77c');dot(0,0,3,'#292438')
  },2.3)
}
function trainPaint(){
  let s=trainScale;
  for(let j=3;j>=0;j--){
    let x=trainHead-s*141*j;
    if(abs(x)>X+150)continue;
    let y=trackY(x),rot=trackAngle(x);
    at(x,y,s,rot);
    shadow(0,2,90,18,'#071c3ac9');
    if(j===0){
      poly([69,-37,237,-65,246,13],grad(70,0,238,0,'#ffe38ea1','#ffcd5e00'));
      halo(128,0,60,'#ffcf68',.56)
    }
    stamp(trainArt[j],0,-6+.95*sin(t*9+j*2));
    if(j===0)halo(70,-46,43,'#ffbc27',.91);
    let angle=trainMeters/16;
    let axles=j===0?[-46,-11,24,55]:[-46,-22,22,46];
    for(let x of axles){
      let r=j===0&&x!==55?1:.73;
      at(x,-16*r,r,angle/r);stamp(trainWheels);reset()
    }
    if(!j){
      let dx=7*cos(angle),dy=7*sin(angle)-16;
      line(-46+dx,dy,24+dx,dy,'#4e2837',5);line(-46+dx,dy,24+dx,dy,'#e9b270',2.4)
    }
    reset()
  }
  for(let p of enginePuffs){
    let u=(t-p.time)/2.2,r=(6+26*u)*p.s;
    save();c.globalAlpha=.6*(1-u)**1.4;
    c.drawImage(smokeBall.el,p.x-r-29*u,p.y-r-85*u*p.s,r*2,r*2);reset()
  }
}
function trainTick(){
  let s=trainScale,speed=132+108*smooth((t-trainBoost)/.32)*smooth((trainBoost+4-t)/1.8);
  trainHead+=speed*step*s;trainMeters+=speed*step;
  if(trainHead>X+600*s)trainHead=-X-155*s;
  if(t>nextWhistle&&trainHead>-X-105&&trainHead<X+80){
    nextWhistle=t+.089;
    let a=trackAngle(trainHead);
    enginePuffs.push({x:trainHead+(47*cos(a)+94*sin(a))*s,y:trackY(trainHead)+(-94*cos(a)+47*sin(a))*s,s,time:t})
  }
  enginePuffs=enginePuffs.filter(p=>t-p.time<2.2)
}
function windowsPaint(){
  c.globalCompositeOperation='lighter';
  for(let b of lamps){
    let glow=.43+.19*sin(t*2+b.phase)+.09*sin(t*7+b.phase*7);
    for(let a of cabins)if(t-a.at<3&&abs(a.x-b.x)<90*a.s)glow+=.81*(1-(t-a.at)/3);
    halo(b.x,b.y,b.r,'#ff9530',glow*b.k)
  }
  c.globalCompositeOperation='source-over'
}
function smokePaint(){
  for(let b of chimneys)for(let j=0;j<13;j++){
    let u=mod(j/13+t*.145+.35*b.x,1),r=(10+42*u)*b.s;
    c.globalAlpha=.19*(1-u);
    let x=b.x+(65*u*u+sin(u*8+t*.9)*13*u)*b.s,y=b.y-u*137*b.s;
    c.drawImage(smokeBall.el,x-r,y-r,2*r,2*r);
  }
  c.globalAlpha=1
}
function paintSleigh(){
  const ink='#0b162c',gilt='#f4bf62';
  // The sleigh faces left. Its curved runners glint in the moonlight.
  path('M-42 -12 Q-58 -9 -43 4 C-29 12 23 10 54 7 L61 0 M-19 -5L-20 8 M32 -4 L38 8',null,gilt,3);
  path('M14 -27 Q8 -49 22 -52 L16 -61 Q27 -65 33 -59 L32 -54 C54 -53 56 -36 47 -22Z','#9a382b',ink,2);
  path('M19 -52 L35 -54',null,gilt,3);
  rect(38,-41,18,14,'#14634e');rect(45,-42,3,14,gilt);
  path('M-3 -46 Q15 -47 16 -18 L-13 -18 L-12 -30 L-23 -29 L-26 -34Z','#da2f2c',ink,1.8);
  dot(-23,-35,4,ink);dot(-8,-50,10,'#edac71');
  path('M-17 -54 Q-24 -44 -15 -33 Q-3 -38 -3 -48 Q-12 -41 -17 -54','#fff5dc');
  dot(-13,-52,1.3,ink);
  path('M-18 -56 Q-9 -78 11 -58 Q4 -61 1 -53','#e52f26',ink,1);
  line(-18,-56,0,-53,'#fff5de',4);dot(11,-58,3.8,'#fff5dc');
  path('M-29 -29 Q-38 4 41 -4 Q53 -4 57 -23 L59 -36 Q36 -19 20 -24 Q-20 -17 -31 -34Z',vgrad(-36,0,'#ef4e2a','#9d1625','#410f21'),ink,2.4);
  path('M-28 -27 Q-13 -12 23 -20 Q49 -23 58 -33 M-38 -35 Q-40 -41 -32 -37 Q-27 -25 -17 -25',null,gilt,2);
  star(28,-13,6,.45,5,'#ffec92')
}
function paintDeer(){
  let brown='#2d1f24';
  path('M17 -8 Q24 -12 28 -21 Q20 -19 12 -15L-7 -16 L-12 -32 L-20 -32 L-23 -15 Q-22 3 -6 -2 Q4 -6 15 -1Z',brown,'#0d1523',1.8);
  oval(10,-10,11,8,brown,-.25);
  path('M-14 -34 Q-12 -39 -25 -36 L-36 -30 Q-32 -22 -23 -25 L-15 -27Z',brown);
  path('M-15 -35 L-7 -40 Q-6 -31 -16 -30Z',brown);
  path('M-19 -35 Q-32 -50 -17 -54 M-22 -41 L-31 -46 L-33 -52 M-23 -44L-15 -48L-13 -53 M-29 -44 L-37 -45 M-22 -36Q-12 -47 -3 -45 L-2 -51M-10 -44 L-9 -51',null,'#261e29',2.2);
  dot(-26,-32,1,'#ffeca4');
  line(-22,-21,-10,-24,'#cf2b27',3.3);dot(-20,-20,2.4,'#ffcc6a');
  path('M-1 -16 L-5 -3 M-9 -9 L10 -10',null,'#b67332',1.9);
  line(19,-13,25,-20,'#ffe7c2',2)
}
function deer(x,y,a,lead){
  at(x,y,.94,.06*sin(a));
  for(let k of [-1,1]){
    for(let d of [-1,1]){
      let h=sin(a+.83*d+k*.63),u=k===1?11:-13,b=u+12*k*h,
      z=9+4*cos(a+d*.83),f=b+11*k-4*h,v=z+4+4*h;
      poly([u,-8,b,z,f,v],null,d===1?'#39242a':'#171a25',d===1?3.9:3.2,false);
      line(f,v,f+2*k,v+1,'#0b1423',3.6)
    }
  }
  stamp(deerArt);
  if(lead){halo(-35,-29,16,'#ff3623',.96);dot(-35,-29,3.3,'#ff3a27');dot(-36,-30,1.3,'#fff7c0')}
  reset()
}
let sleighPoint={x:0,y:0};
function sleighPaint(){
  let s=min(1.05,max(.52,W/1380)),a=t-sleighStart,period=38;
  let u=mod(a,period)/25;
  if(u>1){sleighPoint.x=3*W;return}
  let x=X+348*s-u*(W+920*s),ys=narrow?70:0;
  let y=253+ys+sin(u*PI*3+.4)*35+sin(t*1.35)*5;
  sleighPoint={x:x-108*s,y:y-19*s,s};
  at(x,y,s,-.08*cos(u*PI*3));
  for(let i=0;i<164;i++){
    let f=mod(t*.28+i*.38196,1),v=38+f*360;
    let h=-4+sin(f*8-t*2)*f*19+sin(i*13.1)*f*49;
    c.globalAlpha=(1-f)*(.54+.45*sin(i*8+t*4));dot(v,h,1.8+1.2*sin(31*i),'#ffe696');
    if(i%11===1)shine(v,h,8,'#fff9cf')
  }
  c.globalAlpha=1;
  let px=-23,py=-34;
  for(let j=0;j<3;j++){
    let phase=t*5.4+j*1.4;
    let nx=-101-j*83,ny=-9-8*j+sin(phase)*4;
    path('M'+px+' '+py+' Q'+((px+nx)*.5)+' '+(ny+21)+' '+nx+' '+(ny-10),null,'#edb75c',1.8);
    deer(nx,ny,phase,j===2);
    px=nx-18;py=ny-21
  }
  stamp(sleighArt);reset()
}
function pineTip(x,y,length,angle,depth){
  at(x,y,length/130,angle);
  let dark='#041927';
  line(0,0,130,0,'#16232b',4);
  for(let j=0;j<56;j++){
    let x=j*2.15;
    for(let d of [-1,1]){
      let a=range(.28,1.2)*d,l=range(16,46)*(1-x/188);
      poly([x,0,x+6,1,x+l*cos(a),l*sin(a)],pick([dark,'#0b3139','#0d3a3b','#1b504a']))
    }
  }
  if(depth>0)for(let k=0;k<8;k++)pineTip(range(1,90),0,range(40,84),(k%2?1:-1)*range(.2,1.12),depth-1);
  reset()
}
let festive=[];
function boughPaint(){
  let s=min(1.08,W/1640);
  for(let d of [-1,1]){
    at(X*d,-8,s);c.scale(-d,1);
    for(let j=0;j<16;j++)pineTip(range(-70,4),range(-70,0),range(125,261),range(.06,1.69),1);
    for(let i=0;i<11;i++)pineTip(range(50,300),range(-40,0),range(56,130),range(-.28,.6),1);
    for(let i=0;i<4;i++)pineTip(-18,range(100,233),range(49,92),range(.18,1.78),1);
    let bulbs=[];
    for(let i=0;i<=54;i++){
      let f=i/54,x=f*380,y=(1-f)*159+19*sin(f*PI*1.4)-31;
      bulbs.push(x,y);
      if(i%4===0){
        dot(x,y+5,4,'#ffeb99');halo(x,y+5,27,'#ffad29',.95);
        festive.push({x:d*(X-x*s),y:(y+5)*s-8,s,phase:i*.4+d})
      }
    }
    poly(bulbs,null,'#765627',1.65,false);
    for(let item of [[66,158,24,0],[137,100,16,1],[217,76,15,0]]){
      const [x,y,r,k]=item;
      line(x,3,x,y-r,'#b4873d',1.6);bauble(x,y,r,k,true)
    }
    reset()
  }
}
function cornersPaint(){
  plane(1.48);stamp(framePines);
  for(let g of festive)halo(g.x,g.y,40*g.s,'#ffbc36',.36+.29*sin(t*2+g.phase));
  reset()
}
function makeActors(){
  trainScale=clamp(W/1400,.48,1);
  if(!initialized||abs(trainHead)>X+150)trainHead=-X*.45;
  enginePuffs=[];
  trainArt=[0,1,2,3].map(wagonArt);trainWheels=wheelArt();
  smokeBall=surface(-50,-50,100,100,()=>dot(0,0,50,radial(0,0,50,'#ffffff','#deeefa99','#aaceee00')),1);
  sleighArt=surface(-65,-80,142,100,paintSleigh,2);
  deerArt=surface(-45,-60,85,70,paintDeer,2.4);
  festive=[];
  framePines=surface(-X-60,-50,W+120,400,boughPaint,min(2,res*1.15))
}

// A little red fox. The tail, head, ears and front paws each have their own pivot.
function foxPaint(){
  const {x,y,s}=fox;
  let u=t-foxTime,z=clamp(u/2.1),awake=smooth(u/.15)*smooth((2.2-u)/.2);
  let jump=awake*max(0,sin(PI*z*3))**1.5;
  let headTilt=(cursor.active?.19*clamp((cursor.y-y+84*s)/180,-1,1):0)+.07*sin(t*1.76)-awake*.19;
  at(x,y,s);
  shadow(-10,1,86,13,'#152c65ba');
  c.translate(0,-29*jump);
  const fur=grad(-36,0,10,0,'#812633','#d9431b','#ff8123');
  const white=vgrad(-60,0,'#fffada','#efebde','#acc5dd');
  // Tail
  at(-15,-11,1,.10*sin(t*2.7)+.07+awake*.25*sin(t*7.2));
  path('M7 2 C-28 25 -92 4 -80 -59 Q-62 -28 -42 -30 Q-15 -32 7 2Z',vgrad(-44,11,'#ffb32f','#ed5318','#a02929'));
  path('M-80 -59 Q-71 -38 -57 -34 L-59 -23 L-48 -25 L-55 -15 L-43 -13 L-53 -7 Q-82 -14 -80 -59Z',vgrad(-56,-10,'#fffce7','#c8d8e6'));
  path('M-74 -51 Q-61 -32 -44 -33 L-49 -30 L-37 -29 L-46 -25Z','#ffb240');
  reset();
  path('M-39 -10 C-43 -37 -13 -50 2 -68 Q28 -57 24 -22 Q16 3 -16 2 Q-32 4 -39 -10Z',fur);
  path('M-9 -63 Q4 -77 23 -56 Q32 -33 17 -16 L14 -9 L8 -14 L4 -8 L-2 -18 L-7 -16 L-14 -34 L-16 -32Z',white);
  oval(-25,-8,17,11,'#c64321');
  for(let d of [-1,1]){
    at(5+11*d,-22,1,-d*.13+jump*d*.59);
    box(-4,-7,8,28,4,vgrad(-5,18,'#d6481c','#8f3120','#38212c'));
    oval(1,21,6,3.8,'#2a1c2a');reset()
  }
  at(7,-66+1.6*sin(t*2.45),1,headTilt);
  for(let d of [-1,1]){
    at(18*d,-17,1,d*(.15+.17*max(0,sin(t*3+d))**18));
    c.scale(d,1);
    path('M-17 1 Q-8 -21 11 -29 Q18 -13 10 6Z',vgrad(-26,-6,'#412032','#d13d18','#fc791e'));
    path('M-9 0 Q-6 -12 7 -19 Q10 -8 6 1','#6b2730');
    path('M-7 0 L-4 -9 L-1 -5 L6 -12 L3 1','#ffe2a8');
    reset()
  }
  path('M-33 0 C-28 -37 23 -36 32 -1 L36 3 L29 6 L35 7 Q19 24 6 24 Q-23 23 -36 7 L-29 5 L-37 3Z',radial(4,-11,37,'#ff9930','#eb5519','#a62720'));
  path('M-35 7 Q-15 -3 8 9 Q25 -4 35 7 Q24 22 9 23 Q-21 22 -35 7Z',white);
  for(let i of [-9,20]){
    if(awake>.6||mod(t,4.7)<.19)path('M'+(i-4)+' 0 q4 -4 8 0',null,'#281928',2.6);
    else{oval(i,-1,3.2,4.6,'#291c2b');dot(i+1,-2.5,1.3,'#fffbe6')}
  }
  path('M5 10 Q10 15 14 10 Q12 18 5 10','#703332');
  path('M3 8 Q3 5 10 5 Q20 5 11 12 Q9 14 3 8','#211929');
  dot(7,7,1.3,'#e1ebff');
  reset();reset()
}
let fox={x:0,y:0,s:1},foxTime=-20;
function mistPaint(){
  for(let j=0;j<4;j++){
    let f=mod(t*.0085+j*.368,1);
    let x=mix(-X-231,X+231,f),y=moon.y+moon.r*(.45+.22*j);
    shadow(x,y,172,8+j*2,'#b2d8fa1a');shadow(x-32,y-8,112,11,'#c7e9fd17')
  }
}
