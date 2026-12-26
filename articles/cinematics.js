// All cuts are sampled from the soundtrack, including the hand-drawn corridor and punch-ins.
(() => {
  const screen = document.querySelector('#screen');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = n => Math.min(1, Math.max(0,n));
  const ease = t => 1-(1-clamp(t))**3;
  const box = document.createElement('div');
  box.id='storyboard';box.hidden=true;
  screen.append(box);
  const chrome = document.createElement('div');
  chrome.id='capture-frame';chrome.hidden=true;
  chrome.innerHTML=`<div class="tab"><i></i><span>ClassIslandInjector　/　功能演示</span><b>＋</b></div><div class="location"><span>←　→　↻</span><em>▣　bilibili.com</em><span>•••</span></div>`;
  screen.append(chrome);
  const beats=[
    [40.386,'desire','去年十一月　/　午托','404-2','班里编译要等 85 分钟。这儿却闲着一台十二代 i5。','我和 AbCd 要是能用它写代码就好了。'],
    [45.1,'sensor','17:40　/　隔壁就是年级组','灯，怎么亮了？','趁晚饭重装系统。AbCd 刚进去，监控的感应灯就亮了。','我叫他别慌，自己却一直往走廊两头看。'],
    [49.5,'install','重装完 Windows 11　/　离上课还有','26 分钟','Office 才下了一半。','快点啊。第一节培优课就在这里上。'],
    [53.7,'error','刚松了口气　/　老师插上 U 盘','没激活。','Word 打不开文档。','完了。'],
    [56.6,'reply','AbCd 一边处理，一边问我','“怎么突然变成 11 了？”','“不知道啊。”','脸上装得越平静，心里跳得越快。'],
    [61.41,'after','2026 年五、六月　/　五个账户，8GB 内存','视频一卡，全班回头。','用的人越来越多。老师说，上课的电脑变卡了。','他们是想让我去修，还是觉得又是我弄的？']
  ];
  const art={
    desire:`<div class="pc-shot"><img src="assets/thatisthebestcomputer.jpg" alt="404-2 希沃的任务管理器截图"><b>12 代 i5　 /　 8 GB　 /　 4K 60Hz</b></div>`,
    sensor:`<div class="door-sign">404-2</div><div class="split-label">门外　/　我　　　门里　/　AbCd</div>`,
    install:`<div class="setup"><b>Office</b><span>正在下载</span><div><i></i></div></div>`,
    error:`<div class="fault"><b>W</b><span>Microsoft 365<br>未激活</span></div>`,
    reply:`<div class="faces"><img src="../support/intro/avatars/AbCd.jpg" alt="AbCd"><img src="../support/intro/avatars/xxt8582753.jpg" alt="xxt8582753"></div>`,
    after:`<div class="users">${'<i></i>'.repeat(5)}</div>`
  };
  let beat;
  function corridor(c,t,light){
    const w=c.canvas.width,h=c.canvas.height;
    const x=w*(.48+.08*Math.sin(t*.42)),y=h*.44;
    const wall=c.createLinearGradient(0,0,w,h);
    wall.addColorStop(0,light?'#fba475':'#211b40');wall.addColorStop(.62,light?'#84547d':'#0d2046');wall.addColorStop(1,'#0c1736');
    c.fillStyle=wall;c.fillRect(0,0,w,h);
    function poly(fill,...pts){c.fillStyle=fill;c.beginPath();for(const [a,b] of pts)c.lineTo(a,b);c.closePath();c.fill()}
    poly('#131735c4',[0,h],[x,y],[w,h]);
    poly('#0f183584',[0,0],[w,0],[x,y]);
    const drift=(t*.16)%1;
    for(let k=0;k<8;k++){
      const z=((k+drift)/7)**2,f=z*.62;
      const side=(r,b)=>[x*(1-r),y+(b-y)*r];
      poly(light?'#fff1bd':'#6493b6',side(z,h*.12),side(f,h*.12),side(f,h*.73),side(z,h*.73));
      poly('#0b163a88',side(z,h*.38),side(f,h*.38),side(f,h*.4),side(z,h*.4));
      poly('#0c1635',[x+(w-x)*z,y*(1-z)+h*.09*z],[x+(w-x)*f,y*(1-f)+h*.09*f],[x+(w-x)*f,y+(h-y)*f],[x+(w-x)*z,y+(h-y)*z]);
      if(light)poly('#fff0b333',side(z,h*.89),side(f,h*.89),[x+w*f,h*1.1],[x+w*z,h*1.1]);
    }
    const glow=c.createRadialGradient(x,y,1,x,y,w*.61);glow.addColorStop(0,light?'#ffc990a8':'#608fe881');glow.addColorStop(1,'#11163300');c.fillStyle=glow;c.fillRect(0,0,w,h);
    if(light)for(let i=1;i<70;i++){c.fillStyle='#ffedb798';c.fillRect((i*139+t*14)%w,(i*71+Math.sin(i+t)*12)%h,2,2)}
  }
  function story(t,c){
    const row=beats.findLast(([start])=>start<=t);
    const [start,kind,stamp,headline,caption,thought]=row;
    const u=t-start,still=reduced.matches;
    if(row!==beat){
      beat=row;box.className=kind;
      box.innerHTML=`<div class="visual">${art[kind]}</div><div class="lines"><small>${stamp}</small><h2>${headline}</h2><p>${caption}</p><em>${thought}</em></div>`;
    }
    const w=c.canvas.width,h=c.canvas.height;
    c.save();
    corridor(c,still?2:t-40,kind==='desire'||(kind==='sensor'&&(still||u>.82)));
    if(kind==='error'){
      c.fillStyle='#680c31a1';c.fillRect(0,0,w,h);
      if(!still)for(let i=0;i<18;i++){
        const y=h*((i*.073+u*.23)%1);
        c.fillStyle=i%2?'#ec598233':'#41205144';c.fillRect(0,y,w,1+(i%5)*2);
      }
    }
    if(kind==='sensor' && !still && u>.82){
      c.fillStyle=`rgba(255,235,187,${.75*(1-ease((u-.82)/1.25))})`;c.fillRect(0,0,w,h);
    }
    if(kind==='reply'){
      c.beginPath();c.lineWidth=2;c.strokeStyle='#ffadbd';
      for(let i=0;i<w;i+=2){const n=((i/w*5-(still?0:t*1.6))%1+1)%1;c.lineTo(i,h*.72+Math.sin(n*44)*Math.exp(-((n-.5)**2)*220)*h*.08)}c.stroke();
    }
    c.restore();
    box.style.setProperty('--enter',still?1:ease(u/.45));
    box.style.setProperty('--mind',still?1:ease((u-(kind==='reply'?1.7:.87))/.55));
    box.style.setProperty('--reply',still?1:ease((u-1.1)/.4));
    box.style.setProperty('--zoom',still?1:1.02+.08*clamp(u/4));
    if(kind==='install'){
      const done=u>3.48;
      box.querySelector('.setup span').textContent=done?'安装完成':u>2.85?'正在安装':'正在下载';
      box.querySelector('.setup i').style.width=(still?50:50+50*clamp((u-1.4)/1.45))+'%';
      if(done){box.querySelector('em').textContent="还好，赶上了。";box.querySelector('h2').textContent='总算装好了。';box.querySelector('p').textContent='图标都亮了。'}
      else{box.querySelector('em').textContent=thought;box.querySelector('h2').textContent=headline;box.querySelector('p').textContent=caption}
    }
    if(kind==='after')box.querySelectorAll('.users i').forEach((el,i)=>el.style.scale=still?1:ease((u-.17*i)/.45));
  }
  function graphic(t,c){
    if(reduced.matches)return;
    const w=c.canvas.width,h=c.canvas.height;
    c.save();
    // A sprint through the wet courtyard, with a moving clear centre around the runners.
    if(t>=142.222 && t<146.332){
      c.translate(w*.42,h*.5);
      for(let i=0;i<80;i++){
        const angle=i*2.401,phase=(i*.37+t*1.35)%1;
        const r=.29+phase*.47;c.beginPath();c.moveTo(Math.cos(angle)*r*w,Math.sin(angle)*r*h);
        c.lineTo(Math.cos(angle)*(r+.04+(i%6)*.02)*w,Math.sin(angle)*(r+.04+(i%6)*.02)*h);
        c.strokeStyle=`rgba(213,250,255,${(1-phase)*.64})`;c.lineWidth=1+i%3;c.stroke();
      }
    }
    // Rings travel out from the cut, then resolve into the confetti already in the shot.
    if(t>=175.839 && t<178){
      for(let i=0;i<3;i++){
        const q=clamp((t-175.839-i*.14)/1.25);if(!q||q===1)continue;
        c.strokeStyle=['#fff9df','#87ffe6','#ffbaac'][i];c.globalAlpha=(1-q)*.85;c.lineWidth=1+(1-q)*6;
        c.beginPath();c.arc(w*.5,h*(w<h?.36:.57),ease(q)*w*.64,0,Math.PI*2);c.stroke();
      }
    }
    c.restore();
  }
  function close(){
    beat=null;box.hidden=chrome.hidden=true;screen.classList.remove('flashback','captured','dash');
  }
  window.cinema={close,draw(t,c){
    const flash=t>=40.386&&t<65.037,capture=t>=114.245&&t<120.667;
    screen.classList.toggle('flashback',flash);box.hidden=!flash;
    screen.classList.toggle('captured',capture);chrome.hidden=!capture;
    screen.classList.toggle('dash',!reduced.matches&&t>=142.222&&t<146.332);
    if(capture){
      const f=reduced.matches?1:ease((t-114.245)/.64);
      screen.style.setProperty('--pop',f);
    }
    if(flash)story(t,c);else{beat=null;graphic(t,c)}
    return flash;
  }};
})();
