// A backlit summer sky. Render the cloud density field once per viewport, not per frame.
(() => {
  const canvas=document.querySelector('.cover canvas'),ctx=canvas.getContext('2d');
  const toggle=document.querySelector('.switch');
  let dusk=false, timer;
  const clamp=x=>Math.min(1,Math.max(0,x));
  const mix=(a,b,t)=>a+(b-a)*t;
  const smooth=x=>x*x*(3-2*x);
  let seed=912;
  const rand=()=>((seed=seed*16807%2147483647)/2147483647);
  const field=Float32Array.from({length:65536},rand);
  function noise(x,y){
    const i=Math.floor(x),j=Math.floor(y),u=smooth(x-i),v=smooth(y-j),k=(i+256*j)&65535;
    return mix(mix(field[k],field[(k+1)&65535],u),mix(field[(k+256)&65535],field[(k+257)&65535],u),v);
  }
  function paint(){
    const ratio=canvas.clientWidth/canvas.clientHeight;
    const w=canvas.width=Math.round(Math.min(1900,canvas.clientWidth*devicePixelRatio,1280*ratio));
    const h=canvas.height=Math.round(w/ratio), image=ctx.createImageData(w,h),pixels=image.data;
    const top=dusk?[43,51,127]:[14,113,200],bottom=dusk?[255,175,153]:[211,251,255];
    const shade=dusk?[137,112,184]:[114,181,235],light=dusk?[255,231,194]:[255,255,255];
    const sx=ratio<1?.77:.73;
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
      const x=i/w,y=j/h,a=x*ratio,edge=Math.abs(x-.5)*2;
      const dist=(x-sx)**2*ratio*ratio+(y-.23)**2;
      const glare=.5/(1+dist*23)+.72/(1+dist*240);
      const veil=Math.exp(-((x-.5)**2*6+(y-.46)**2*16));
      const sky=clamp(y*1.05+.42*veil+glare+.055*noise(a*4,y*15));
      let sum=0,f=3.9,amp=.51;
      for(let n=0;n<8;n++){
        sum+=amp*noise(a*f+71,y*f*1.19+29);amp*=.53;f*=2.04;
      }
      const base=y-.9+edge**3*.42+.13*Math.sin(8*x+1)+.44*(sum-.5);
      const billow=base+.23*(sum-.5)+.06*Math.cos(a*18+y*7);
      const density=smooth(clamp(billow*30));
      const streak=clamp((noise(a*3+20,y*45+a*8)+sum*.65-1.03)*2.5);
      const bright=clamp(1.1-billow*2.5+(sum-.52)*2+.18*noise(a*20,y*30)+glare);
      const speck=(rand()-.5)*3;
      for(let k=0;k<3;k++){
        const skyC=mix(mix(top[k],bottom[k],sky),light[k],clamp(streak*.76+glare*.45));
        pixels[(j*w+i)*4+k]=mix(skyC,mix(shade[k],light[k],bright),density)+speck;
      }
      pixels[(j*w+i)*4+3]=255;
    }
    ctx.putImageData(image,0,0);
    ctx.save();ctx.scale(w,h);ctx.strokeStyle='#ffffffbd';ctx.lineWidth=1.2/h;ctx.setLineDash([.006,.006]);
    ctx.beginPath();ctx.moveTo(-.04,.77);ctx.bezierCurveTo(.25,.53,.25,1.16,.69,.78);ctx.bezierCurveTo(.93,.57,.7,.54,.76,.72);ctx.bezierCurveTo(.87,.94,1.08,.43,.83,.25);ctx.stroke();ctx.restore();
    for(let i=0;i<100;i++){
      const X=rand()*w,Y=rand()*h,R=(.4+rand()**4*3)*h/900;
      ctx.beginPath();ctx.fillStyle='#ffffffbc';ctx.arc(X,Y,R,0,Math.PI*2);ctx.fill();
    }
  }
  const sky=document.querySelector('.sky');
  sky.innerHTML=`<svg viewBox="0 0 200 140" style="position:absolute;width:min(18vw,28vh);left:82%;top:24%;translate:-50% -50%;filter:drop-shadow(0 14px 10px #216e992f)"><path fill="#fff" d="M4 10 192 46 122 73 99 127 78 68Z"/><path fill="#6da9da" d="M4 10 93 65 99 127 76 68Z"/><path fill="#bde7fa" d="M4 10 122 73 99 127 93 65Z"/><path fill="#f4fcff" d="M4 10 176 92 93 65Z"/><path fill="#83bce4" d="M93 65 176 92 100 85Z"/></svg>`;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)sky.firstChild.animate([{transform:'translateY(-5px) rotate(-4deg)'},{transform:'translateY(7px) rotate(3deg)'}],{duration:3600,direction:'alternate',iterations:Infinity,easing:'ease-in-out'});
  toggle.onclick=()=>{dusk=!dusk;document.querySelector('.cover').classList.toggle('dusk',dusk);toggle.ariaPressed=String(dusk);toggle.querySelector('span').textContent=dusk?'晴空':'暮色';paint()};
  paint();
  let size=canvas.clientWidth+':'+canvas.clientHeight;
  new ResizeObserver(()=>{
    const next=canvas.clientWidth+':'+canvas.clientHeight;
    if(next===size) return;
    size=next;
    clearTimeout(timer);timer=setTimeout(paint,100);
  }).observe(canvas);
})();
