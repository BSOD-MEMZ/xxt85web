// Scene for 下课以后. Draw directly at pixel-art resolution, only on resize or at dusk.
(() => {
  const canvas = document.querySelector('.cover canvas');
  const ctx = canvas.getContext('2d');
  const toggle = document.querySelector('.switch');
  const sky = document.querySelector('.sky');
  let night = false;

  function paint() {
    let seed = 2705;
    const random = n => Math.floor(((seed = seed * 16807 % 2147483647) / 2147483647) * n);
    const w = canvas.width = Math.max(164, Math.round(300 * canvas.clientWidth / canvas.clientHeight));
    const h = canvas.height = 300;
    const color = (a,b) => night ? b : a;
    function box(x,y,width,height,fill) {
      ctx.fillStyle = fill;
      ctx.fillRect(Math.round(x),Math.round(y),Math.round(width),Math.round(height));
    }
    function line(x,y,X,Y,c,sag=0) {
      const n = Math.max(Math.abs(X-x), Math.abs(Y-y), 1);
      for(let i=0;i<=n;i++) {
        const t = i/n;
        box(x+(X-x)*t,y+(Y-y)*t+4*sag*t*(1-t),1,1,c);
      }
    }
    function oval(x,y,r,ry,c) {
      for(let j=-ry;j<=ry;j++) {
        const dx = Math.round(r*Math.sqrt(1-j*j/(ry*ry)));
        box(x-dx,y+j,2*dx+1,1,c);
      }
    }
    const bg = ctx.createLinearGradient(0,0,0,237);
    const stops = night ? ['#0c0e30','#202460','#414599','#777ac4','#ed96b1'] : ['#302361','#714a9f','#cd699e','#ff9978','#ffe69b'];
    stops.forEach((c,i)=>bg.addColorStop(i/4,c));
    box(0,0,w,h,bg);
    const sun = Math.round(w*.67), sy = night ? 58 : 200;
    const glow = ctx.createRadialGradient(sun,sy,10,sun,sy,100);
    glow.addColorStop(0,color('#ffec88cc','#74baff77'));
    glow.addColorStop(1,'#ffb57400');
    box(0,0,w,246,glow);
    for(let i=0;i<w*.5;i++) {
      const x=random(w),y=random(night?190:122);
      box(x,y,1,1,random(2)?'#fffbd999':'#ffffff55');
      if(!random(16)) {box(x-1,y,3,1,'#ffebbc99');box(x,y-2,1,5,'#fff2db99');}
    }
    oval(sun,sy,night?11:22,night?11:22,night?'#fffbea':'#fff9bf');
    if(night) oval(sun+4,sy-4,9,9,'#394582');
    // Scalloped cloud banks, lit from below.
    function cloud(x,y,size,c,lit) {
      const parts=[];
      for(let j=0;j<22;j++) {
        const dx=random(size*2)-size;
        const r=Math.floor((.1+random(17)/100)*size*(1-Math.abs(dx)/size))+2;
        parts.push([x+dx,y-random(r),r,Math.ceil(.68*r)]);
      }
      for(const [u,v,r,t] of parts) oval(u,v+2,r+1,t,lit);
      for(const [u,v,r,t] of parts) oval(u,v,r,t,c);
      for(let j=0;j<14;j++) box(x+random(size*2)-size,y+random(10),random(size/2)+3,1,lit);
    }
    const pink=color('#ed8092','#464486'),rim=color('#ffb080','#8472ac');
    cloud(0,146,Math.min(80,w*.26),pink,rim);
    cloud(w,128,Math.min(70,w*.25),color('#ad5997','#34316d'),color('#ee8295','#6964a3'));
    cloud(w*.19,181,Math.min(88,w*.32),pink,rim);
    cloud(w*.94,178,Math.min(72,w*.23),pink,rim);
    for(let j=0;j<60;j++) box(random(w),174+random(41),random(24)+3,1,color('#ffbc8b99','#c09cdf55'));
    // Three ridges and distant apartment blocks.
    for(let layer=0;layer<3;layer++) {
      let drift=0;
      for(let x=0;x<w;x++) {
        drift=drift*.95+random(3)-1;
        const y=221+layer*10+6*Math.sin(x*.039+layer*3)+drift-20*Math.abs(x/w-.58);
        box(x,y,1,80,['#b45981','#794772','#4e3769'][layer]);
      }
    }
    const dark='#191630', purple=color('#382555','#252048'), edge=color('#98517b','#534887');
    for(let x=0;x<w;) {
      const width=6+random(16),y=205+random(34);
      box(x,y,width,60,purple);box(x+1,y-2,width/2,3,purple);
      if(!random(3)) box(x+3,y-8,1,9,purple);
      for(let a=2;a<width-1;a+=4) for(let b=3;b<46;b+=5)
        box(x+a,y+b,2,2,random(4)?edge:'#ffb27e');
      x+=width+1;
    }
    // School wing and rooftop clock tower.
    const tower=Math.floor(w*.225),roof=197;
    box(0,roof,tower+45,76,purple);
    box(0,roof,tower+47,3,dark);
    for(let j=0;j<3;j++) {
      const y=roof+5+j*16;
      for(let x=0;x<tower+39;x+=13) {
        const light=random(3)?color('#e07a85','#ffb76e'):edge;
        box(x,y,10,9,light);box(x,y,10,2,'#35285177');box(x+4,y,1,9,purple);
        box(x,y+4,10,1,purple);
      }
      box(0,y+10,tower+45,2,dark);
    }
    box(tower-12,171,25,86,dark);box(tower-11,172,21,70,purple);
    box(tower+12,171,2,72,edge);box(tower-14,169,30,3,dark);box(tower-9,166,18,4,dark);
    box(tower-1,148,1,18,dark);
    for(let x=0;x<13;x++) box(tower+x,148+Math.sin(x/3)*2,1,7,'#cf5274');
    oval(tower,183,9,9,dark);oval(tower,183,7,7,'#ffdf9e');
    line(tower,183,tower-3,186,dark);line(tower,183,tower+4,186,dark);
    for(let x=-7;x<=6;x+=6) box(tower+x,198,3,19,edge);
    // Overhead wires frame the sky without crossing the title.
    const pole=Math.floor(w*.91);
    box(pole,103,4,155,dark);box(pole-9,110,22,2,dark);box(pole-6,123,16,2,dark);
    for(const i of [-8,0,10]) {
      box(pole+i,106,2,5,dark);
      line(pole+i,106,w,76+i,dark,4);
      line(pole+i,106,pole-Math.round(w*.22),-1,dark,18+i/2);
    }
    line(0,54,tower-21,207,dark,24);line(0,65,tower-19,207,dark,21);
    for(let j=0;j<5;j++) {
      const x=Math.floor(w*.38)+random(40),y=166+random(24);
      line(x-3,y-1,x,y+1,purple);line(x,y+1,x+3,y-2,purple);
    }
    // Backlit treetops, roof fence and a cat watching the sun.
    for(let x=-8;x<w+12;x+=4) {
      const y=250-30*Math.pow(Math.abs(x/w-.5)*2,3)-random(9);
      for(let j=0;j<16;j++) {
        const u=x+random(18)-9,v=y+random(15);
        oval(u,v,random(5)+2,random(4)+2,j<5?purple:dark);
      }
      box(x,y+12,6,80,dark);
    }
    box(0,251,w,49,dark);box(0,251,w,1,edge);
    for(let x=0;x<w;x+=27) box(x,224,2,27,dark);
    box(0,224,w,2,dark);box(0,230,w,1,dark);
    const cat=Math.round(w*.72);
    oval(cat,244,6,9,dark);oval(cat-1,234,6,5,dark);
    for(let i=0;i<4;i++) {box(cat-6,226+i,i+1,5,dark);box(cat+4-i,226+i,i+1,5,dark);}
    for(let i=0;i<19;i++) box(cat+i,247+Math.sin(i/4)*2,2,3,dark);
    box(cat-6,233,1,3,'#ffaf79');box(cat-5,238,1,3,'#ffaf79');
    for(let i=0;i<55;i++) box(random(w),253+random(15),random(17),1,'#302044');
  }
  for(let i=0;i<32;i++) {
    const star=document.createElement('i');
    star.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*41}%;animation-delay:${-Math.random()*3}s`;
    sky.append(star);
  }
  toggle.onclick=()=>{
    night=!night;
    toggle.setAttribute('aria-pressed',String(night));
    toggle.querySelector('span').textContent=night?'黄昏':'夜景';
    paint();
  };
  new ResizeObserver(paint).observe(canvas);
  paint();
})();
