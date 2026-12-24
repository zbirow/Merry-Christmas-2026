'use strict';
let firBase, baubles, lights, globes, topper, gifts, palette=0, treePulse=-20;
const garlands=[
  ['#ffa530','#ffc04b','#ffd050','#ff9820'],
  ['#fe395a','#47d7ff','#ffc942','#6dffb1','#ff8247'],
  ['#72cbff','#ab97ff','#86efff','#e5fbff'],
  ['#f63b38','#ffbd5b','#ffd469','#ff6048']
];
function needles(){
  let list=[];
  for(let n=0;n<12;n++){
    let dark=['#021d25','#062328','#051827','#06222a'][n%4],
    mid=['#014640','#0b503f','#0d3a38','#0c4c48'][n%4],
    tip=['#347963','#41856b','#276254','#297868'][n%4];
    list.push(surface(-10,-52,128,104,()=>{
      let v=n>=8?'#061d2b':dark;
      poly([0,-11,52,-19,102,0,45,20,0,9],v);
      for(let j=0;j<20;j++){
        let f=j/20,u=75*f,y=9*(sin(PI*f)-.15),w=range(22,40)*(1-f*.35);
        for(let d of [-1,1]){
          let U=u+w,V=y+d*w*range(.28,.92);
          poly([u,y-5,u+6,y+5,U,V],v);
          for(let k=0;k<17;k++){
            let a=k/17,b=mix(u,U,a),z=mix(y,V,a),dy=range(-.45,1.3)*d;
            let col=pick([dark,mid,mid,n>=8?mid:tip,n<5?'#5c9470':mid]);
            poly([b,z,b+1,z+d*3,b+(1-abs(dy)*.36)*range(9,18),z+dy*range(4,15)],col)
          }
        }
      }
      for(let i=0;i<42;i++){
        let x=range(0,89);
        line(x,3,x+range(5,14),range(-10,11),pick([mid,tip,dark]),range(.9,2))
      }
    },min(1.7,res*1.1)))
  }
  return list
}
function frosting(x,y,len,thick,a,cold=false){
  at(x,y,1,a);
  c.scale(len/100,thick/24);
  let p='M0 5 Q6 -2 14 -1 Q21 -12 37 -9 C50 -19 61 -6 70 -7 Q88 -7 100 0 Q98 7 87 7 Q81 15 73 10 Q68 16 60 9 Q51 8 46 12 Q34 17 26 10 Q4 15 0 5Z';
  path(p,vgrad(-12,14,cold?'#91b7d9':'#e6f4f9',cold?'#678cb5':'#accbe3',cold?'#315380':'#5f81ab'));
  path('M7 3 Q14 -2 16 0 Q26 -11 37 -7 Q48 -15 64 -6 Q52 -9 38 -3 Q18 -4 7 3',cold?'#b4d1e4':'#f4fcff');
  reset()
}
function bigFir(){
  let tufts=needles();
  const levels=[[531,279],[455,240],[373,209],[302,169],[231,137],[169,101],[112,73],[64,43]];
  firBase=surface(-364,-32,728,682,()=>{
    rect(-19,380,38,235,grad(-19,0,19,0,'#1b1120','#522b24','#1b1120'));
    poly([0,5,-252,529,-148,570,155,576,251,526],'#041e24');
    for(let id=0;id<levels.length;id++){
      let [y,w]=levels[id],h=49+w*.43;
      const count=9+floor(w/18);
      // Distribute spray tips around the front half of each bough.
      for(let j=0;j<=count;j++){
        let f=(j%2?1:-1)*cos(j/count*PI*.5),d=sqrt(1-f*f),
        tx=f*w*range(.91,1.07),ty=y+(d*.27-.13)*h+range(-10,11),
        bx=range(-9,9),by=y-h+range(-13,10);
        let N=4+floor(w/48);
        function point(u){return [mix(bx,tx,u),mix(by,ty,u)+sin(PI*u)*h*(.14+.09*abs(f))]}
        let p=point(0),v=[...p];
        for(let q=1;q<=N;q++)v.push(...point(q/N));
        poly(v,null,'#07212a',max(9,w*.12),false);
        for(let k=0;k<=N;k++){
          let u=k/N,[x,Y]=point(u),[nx,ny]=point(u+.1),a=Math.atan2(ny-Y,nx-x);
          let size=(.32+.41*(w/280))*range(.65,1.1)*(1-.19*u);
          for(let dir of [-1,1]){
            at(x,Y,size,a+dir*range(.18,.95));
            stamp(tufts[floor(range(k/N>.75?0:4,12))]);reset()
          }
          if(k===N){
            at(x,Y,size*.88,a-.06);
            stamp(pick(tufts));reset();
          }
        }
        let sign=f<0?-1:1;
        if((j<4||rng()<.35)&&id!==7){
          let [x,Y]=point(range(.67,.92));
          at(x,Y-7);
          c.scale(sign,1);
          frosting(-7,-6,range(.12,.27)*w+16,range(10,21),range(-.15,.42),rng()<.47);
          reset()
        }
      }
    }
    for(let i=0;i<1750;i++){
      let y=range(34,575),x=range(-1,1)*(.5*y+12);
      dot(x,y,range(.35,1.8),pick(['#83b1af70','#e9ffff73','#0f291fc9','#ffdd7c86']))
    }
    grain(-350,0,700,608)
  },min(res*1.12,2.4));
  lights=[];globes=[];
  baubles=surface(-355,0,710,640,()=>{
    // Gold bead strings and suspended lamps take different curves.
    const rows=[[81,57,1],[142,93,1],[207,131,2],[282,163,2],[357,202,2],[438,235,3],[519,273,3]];
    rows.forEach(([y,w,n],i)=>{
      for(let kind of [0,1]){
        let points=[],len=0,dx=kind?range(11,16):5;
        for(let x=-w;x<=w;x+=2){
          let u=(x+w)/w*.5,ang=n*PI*u;
          let b=y+(kind?1:-17)+abs(sin(ang+.24*i))*(kind?30+i*1.75:24+i*2)+11*sin(i*1.7+u*5)+6*cos(ang*1.3);
          if(points.length)len+=hypot(2,points.at(-1)-b);
          points.push(x,b);
          if(len>=dx||x===-w){
            len=0;
            if(kind){
              lights.push({x,y:b,r:range(2.2,4.1),a:range(0,TAU),id:lights.length});
              dx=range(11,17)
            }else{
              dot(x,b,1.95,'#ad6527');dot(x-.5,b-.6,1.32,'#ffe898')
            }
          }
        }
        poly(points,null,kind?'#645127':'#e9b7539e',kind?1.8:1,false)
      }
    });
    let count=0;
    for(let j=0;j<rows.length;j++){
      let [yy,w]=rows[j];
      let n=floor(w/32)+1;
      for(let k=0;k<n;k++){
        let x=w*((k+range(.23,.77))/n*2-1),y=yy+range(27,65);
        if(k%2===1)y-=range(28,57);
        let r=range(10,16)+j*.66;
        if(j<2)r*=.76;
        if(globes.some(b=>hypot(b.x-x,b.y-y)<b.r+r+9))continue;
        let kind=[0,1,0,2,1,0,3][count++%7];
        globes.push({x,y,r,kind,a:range(0,TAU)});
        bauble(x,y,r,kind,count%4===0)
      }
    }
    for(let i=0;i<64;i++){
      let y=range(60,553),x=range(-1,1)*(y*.43+17);
      if(globes.every(b=>hypot(b.x-x,b.y-y)>b.r+5))bauble(x,y,range(4,7),pick([0,1,1,2]),false)
    }
  },min(2.6,res*1.24));
  topper=surface(-60,-62,120,125,()=>{
    star(0,0,51,.495,5,'#ffb537',0,'#fff6b8',2.4);
    for(let i=0;i<10;i++){
      let a=i*PI/5,b=(i+1)*PI/5,r=i%2?24:49,v=i%2?49:24;
      poly([0,0,r*sin(a),-r*cos(a),v*sin(b),-v*cos(b)],grad(0,0,r*sin(a),-r*cos(a),...(i%2?['#ffac24','#fff98d']:['#fffabd','#ffdb52'])))
    }
    star(0,0,42,.49,5,null,0,'#fffbc4',1.25);
    star(0,0,22,.48,5,'#fff6ab')
  },max(2,res))
}
function bauble(x,y,r,k,stripes){
  at(x,y,r/16);
  line(0,-39,0,-12,'#d7a043',1);
  box(-4,-21,8,7,1,grad(-4,0,4,0,'#986125','#fffbbb','#cb7d29'));
  let shades=[['#ff6953','#ed1a20','#9f061b','#4d0916'],['#fff6a1','#ffbb2a','#bc5d08','#753309'],
    ['#fff8dd','#ffe5ab','#e8a040','#8b4203'],['#ff5238','#ca0b2c','#880928','#470917']][k];
  shadow(3,5,21,21,'#041222ad');
  dot(0,0,16,radial(-5,-7,26,...shades));
  oval(0,0,15.8,15.8,null,0,'#ffbd777a',.9);
  if(stripes){
    path('M-15 -4 Q-4 3 15 -4 M-15 1 Q0 8 15 1',null,'#ffe9a8ce',1.4);
    for(let i=-1;i<=1;i++)star(i*8,1-i*i*1.6,2.1,.42,4,'#fff2c2')
  }
  path('M-13 5 Q-8 15 8 11 Q-6 18 -13 5','#ffe79563');
  oval(-6,-8,4.7,2.1,'#fff9d6ec',-.72);dot(6,-6,1.6,'#fffcd6');reset()
}
function packages(){
  gifts=[[-218,605,69,55,0,-.08],[-155,612,66,88,2,.08],[-100,630,85,58,1,-.07],[-173,642,59,48,3,.03],
    [-41,633,56,46,2,.03],[44,620,72,65,0,-.05],[107,607,67,86,3,.06],[170,617,85,65,1,-.06],
    [211,640,65,54,2,.08],[100,648,82,52,2,-.01],[20,650,47,38,1,.04]].map(([x,y,w,h,k,a])=>({x,y,w,h,k,a,open:-10,tilt:pick([-1,1])}));
  for(let g of gifts){
    let {w,h,k}=g;
    let [base,side,rib,edge]=[
      ['#168481','#064456','#ffcc54','#cc7c25'],['#ffce69','#cb6728','#d92b39','#8b1628'],
      ['#e72a32','#850e23','#ffdc6b','#e38d20'],['#fff0c1','#cf9a76','#de2d36','#931425']][k];
    g.body=surface(-w,-h-10,2*w,h+18,()=>{
      at(-w/2,-h);
      rect(0,0,w,h,grad(0,0,w,h,base,base,side));
      poly([w*.78,0,w,0,w,h-4,w*.78,h],side);
      for(let x=6;x<w*.75;x+=10){
        for(let y=14;y<h;y+=11)if(k%2)star(x,y,2.4,.4,4,'#fff3ce94');else dot(x,y,1.45,'#fff4d690')
      }
      rect(.31*w,0,w*.16,h,grad(w*.31,0,w*.47,0,edge,rib,rib,edge));
      rect(0,0,w,16,'#3c112548');
      line(1,h-1,w*.77,h-1,'#ffc69799',2);
      reset()
    },max(res,1.5));
    g.lid=surface(-w,-h-49,w*2,76,()=>{
      rect(-w*.54,-h,w*1.08,12,grad(-w/2,0,w*.52,0,base,base,side));
      rect(-w*.2,-h,w*.17,12,rib);line(-w*.53,-h,w*.53,-h,'#fff5b9a1',2);
      at(-w*.11,-h,w/72);
      for(let d of [-1,1]){
        save();c.scale(d,1);
        path('M0 0 C0 -22 30 -28 24 -13 Q21 -4 0 0Z',side,rib,4);
        path('M0 0 Q8 -15 23 -19 Q8 -15 6 0 L21 6 L13 7 L16 14Z',rib);
        reset()
      }
      dot(0,-2,6,rib);reset()
    },max(res,1.5))
  }
}
function firPaint(){
  at(0,tree.y,tree.s);c.scale(1,tree.sy/tree.s);
  let u=t-treePulse, power=activeShow();
  shadow(0,591,333,52,'#061a37cc');shadow(0,604,230,54,'#ffc154bb');
  let sway=.006*sin(t*.71)+.011*power*sin(t*2.7);
  at(0,580,1,sway);c.translate(0,-580);
  stamp(firBase);
  let pal=garlands[palette];
  c.globalCompositeOperation='lighter';
  for(let b of lights){
    let wave=exp(-(((u*590-b.y)/78)**2)),chase=cos(4*t-b.id*.24)*power;
    let bright=.58+sin(t*1.9+b.a)*.095+.26*(sin(t*4.2+b.x)*.5+.5)**6+.36*wave+.2*chase;
    halo(b.x,b.y,b.r*14,pal[b.id%pal.length],bright*.63)
  }
  c.globalCompositeOperation='source-over';stamp(baubles);
  for(let g of globes){
    if(sin(t*1.6+g.a+g.x)>.94)sparkle(g.x-g.r*.32,g.y-g.r*.54,g.r*.69*(sin(t*1.6+g.a+g.x)-.94)/.06,t*.16)
  }
  for(let b of lights){
    let color=pal[b.id%pal.length],bright=.83+.17*sin(t*2+b.a)+max(0,cos(5*t-b.id*.24))*.36*power;
    let r=b.r*bright;
    halo(b.x,b.y,r*5.4,color,.9);dot(b.x,b.y,r*1.16,color);dot(b.x,b.y,r*.78,'#fffada');
    if(b.id%9===1)shine(b.x,b.y,r*(2.5+sin(t*3+b.a)),'#fff6bb',.4*sin(t))
  }
  for(let j=0;j<9;j++){
    let f=mod(t*.085+j*.357,1),y=554*f,a=j*7+t*.96,r=(.36*y+17)*(j%3===0?1:.82);
    sparkle(r*sin(a),y,3+6*(.5+.5*cos(t*2+j)),t*.28)
  }
  let sc=1+.035*sin(t*2)+.18*power*(.5+.5*sin(t*4))+.09*starHover;
  halo(0,0,191*sc,'#ffb438',.88);halo(0,0,112*sc,'#ffc849',.95);
  for(let i=0;i<10;i++){
    at(0,0,sc,t*.09+PI*i/5);
    poly([-5,0,0,-124-41*sin(i*48+t),5,0],vgrad(-109,0,'#ffcc6c00','#fff7a854'));reset()
  }
  c.scale(1,tree.s/tree.sy);at(0,0,sc,.025*sin(t*2)+smooth((showAge()-.3)/1.4)*TAU);stamp(topper);
  halo(0,0,53,'#fff689',.83);shine(0,0,23,'#fffce0');
  sparkle(0,-49,7+3*sin(4*t),.2*t);
  reset();reset();
  for(let g of gifts){
    let elapsed=t-g.open, lift=smooth(elapsed/.4)*(1-smooth((elapsed-1.6)/.48));
    at(g.x,g.y,1,g.a+lift*.03*sin(t*15));
    shadow(0,1,g.w,.15*g.w,'#051b4dc9');stamp(g.body);
    if(lift>0)halo(0,-g.h,g.w*1.48,'#ffc253',lift);
    at(0,-g.h);at(g.tilt*lift*g.w*.33,-lift*(63+sin(t*6)*4),1,g.tilt*lift*.42);
    stamp(g.lid,0,g.h);reset();reset();reset()
  }
  reset()
}
