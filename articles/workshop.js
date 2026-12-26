// Miniature scenes, driven by the same clock as the footage. No timer gates the film.
(() => {
  const host = document.getElementById('workshop');
  const stage = document.getElementById('screen');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = n => Math.max(0, Math.min(1,n));
  const ease = n => 1-(1-clamp(n))**3;
  const find = s => host.querySelector(s);
  const all = s => [...host.querySelectorAll(s)];
  const people = [
    ['Cookie','信息拓展社社长 · OIer','一月，跑到教室找我拆电脑的人。'],
    ['AbCd','小学同学 · 信息拓展社副社长','一起惦记 404-2，也一起做过 ClassBoard。'],
    ['kingstar','超魔丸バスターズ创始人','八月，在机房门前拿起剪刀的人。'],
    ['xxt8582753','站长 · 信息拓展社副社长','我负责拍，也负责把这些事写下来。']
  ];
  let active, update, last=0, api;
  const unlocks=new Set();
  function mark(label){ unlocks.add(label); }
  function cast(){
    host.innerHTML=`<div class="cast"><small>出场人物　 /　点一下照片</small><div>${people.map(([name])=>`<button><img src="../support/intro/avatars/${name}.jpg" alt=""><b>${name}</b></button>`).join('')}</div><h2></h2><p></p></div>`;
    const cards=all('.cast button');let choice=-1,shown=-1;
    function show(i){
      if(shown===i)return;
      shown=i;cards.forEach((b,n)=>b.ariaPressed=String(i===n));
      find('h2').textContent=people[i][1];find('p').textContent=people[i][2];
    }
    cards.forEach((b,i)=>b.onclick=()=>{choice=i;show(i);mark('合照')});
    return u=>{
      show(choice>=0?choice:[3,1,2,0][Math.min(3,Math.floor(u/1.45))]);
      cards.forEach((b,i)=>b.style.setProperty('--lift',reduced.matches?0:1-ease((u-i*.13)/.62)));
    };
  }
  function project(isEditor){
    const name=isEditor?'ClassIslandInjector':'EntertainingIsland';
    const image=isEditor?'Photoshop.png':'EntertainingIsland.jpg';
    const title=isEditor?'像做 PPT 一样，摆放课表。':'如果课表也能提醒下课？';
    const label=isEditor?'七月的图层草稿':'五月的倒计时草稿';
    host.innerHTML=`<div class="desk ${isEditor?'layers':'timer'}">
      <div class="notebook"><img src="../support/drafts/assets/${name.toLowerCase()}.jpg" alt="${label}">
        <button class="ink" aria-label="从手稿运行${name}"><svg viewBox="0 0 300 76" preserveAspectRatio="none"><path pathLength="1" d="M249 9C207 0 34 -1 11 26S47 74 155 70 319 43 285 24 166 0 95 10"/></svg><span>点这里，运行 ↗</span></button>
        <i>${isEditor?'约 2026.07':'约 2026.05'}　原稿</i>
      </div>
      <div class="proof"><small>${isEditor?'08.13　样式注入器':'06.06　我的第一个 C# 课表插件'}</small><h2>${name}</h2><p>${title}</p>
        <div class="preview"><img class="release" src="assets/${image}" alt="${name} 发布画面">
          <div class="sandbox">${isEditor?`<button class="widget" aria-label="拖动底图，或用方向键移动"><i></i><img src="assets/review26/room.webp" alt=""></button><div class="island">正在上课<strong>数学 · 08:00 – 08:45</strong></div>`:`<div class="countdown"><div class="notice"></div></div><button class="bell">预览下课后的提醒</button>`}</div>
        </div>
        <div class="proofbar"><button class="test">${isEditor?'拖动图层':'试用倒计时'}</button><button class="original">${isEditor?'编辑器截图':'发布原图'}</button></div>
        <output></output>
      </div></div>`;
    const desk=find('.desk'),ink=find('.ink'),test=find('.test'),real=find('.original');
    const trace=document.createElement('div');
    trace.className='transfer';trace.setAttribute('aria-hidden','true');
    trace.textContent=isEditor?'11:45　☁　37°　 /　 午间自由':'距下课还有 100 秒　　 下节课是：语文';
    desk.append(trace);
    let manual='',remind,position=0,x=50,y=55,chosen=false;
    function mode(next){
      if(desk.dataset.mode===next)return;
      desk.dataset.mode=next;
      test.ariaPressed=String(next==='demo');real.ariaPressed=String(next==='real');
      find('.sandbox').inert=next!=='demo';
      find('output').textContent=next==='real'?'已实现　✓　'+(isEditor?'下一镜，看看它怎么动。':'那条手写的提醒，真的出现在课表上了。'):next==='demo'?(isEditor?'交互复现　/　拖动底图，课表保持居中。':'交互复现　/　插件默认提前 60 秒，课次为示例。'):'从圈出的手迹开始。';
    }
    function choose(next){manual=next;mode(next);mark(name)}
    ink.onclick=test.onclick=()=>choose('demo');real.onclick=()=>choose('real');
    if(isEditor){
      const widget=find('.widget'),box=find('.sandbox');
      function move(a,b){
        x=Math.max(26,Math.min(74,a));y=Math.max(24,Math.min(76,b));
        widget.style.left=x+'%';widget.style.top=y+'%';
        if(chosen)find('output').textContent=`图层位置　X ${Math.round(x)}%　Y ${Math.round(y)}%　✓ 已放置`;
      }
      function point(e){const rect=box.getBoundingClientRect();move((e.clientX-rect.left)/rect.width*100,(e.clientY-rect.top)/rect.height*100)}
      widget.onpointerdown=e=>{choose('demo');chosen=true;widget.setPointerCapture(e.pointerId);point(e)};
      widget.onpointermove=e=>{if(widget.hasPointerCapture(e.pointerId))point(e)};
      widget.onkeydown=e=>{
        const step={ArrowLeft:[-4,0],ArrowRight:[4,0],ArrowUp:[0,-4],ArrowDown:[0,4]}[e.key];
        if(step){e.preventDefault();choose('demo');chosen=true;move(x+step[0],y+step[1])}
      };
      position=u=>{if(!chosen&&!reduced.matches)move(33+31*ease((u-2.6)/3),65-26*ease((u-3.5)/2.6))};
    }else{
      // ClassEndingReminderService: 3 s mask, then the plugin countdown.
      // ClassNotificationProvider: a separate 2 s break mask when another lesson follows.
      const btn=find('.bell'), notice=find('.notice'), status=find('output');
      const info='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.5"/></svg>';
      const clock='<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 6v6h5"/></svg>';
      const subject='<span>下节课是：<strong>化学</strong><em>11:30-12:10</em></span>';
      let breakAt=null,phase='',timer;
      function show(phaseName,content){
        if(phaseName===phase)return;
        phase=phaseName;
        notice.className='notice '+phase;
        notice.innerHTML=content;
        if(!reduced.matches)notice.animate([{opacity:.1,transform:'translateY(75%)'},{opacity:1,transform:'none'}],{duration:300,easing:'cubic-bezier(.2,.8,.2,1)'});
      }
      remind=u=>{
        if(breakAt!==null){
          const elapsed=(performance.now()-breakAt)/1000;
          if(elapsed<2)show('mask',info+'课间休息'+clock);
          else show('break','<span>本节课间休息长 <b>10 分钟</b></span>'+subject);
          status.textContent='ClassIsland 内置下课提醒 · 课间及课次为示例';
          return;
        }
        if(u<5.4)show('mask',info+'即将下课'+clock);
        else{
          show('remaining','<span>距下课还剩 <b></b> 秒</span>'+subject);
          notice.querySelector('b').textContent=Math.ceil(60-(u-2.4));
        }
        find('.countdown').style.setProperty('--left',Math.min(100,(62.4-u)/.6)+'%');
      };
      btn.onclick=()=>{
        choose('demo');clearTimeout(timer);
        breakAt=breakAt===null?performance.now():null;
        btn.textContent=breakAt===null?'预览下课后的提醒':'返回下课前';
        status.textContent='EntertainingIsland · 默认提前 60 秒，课次为示例。';
        remind(last-active);
        if(breakAt!==null)timer=setTimeout(()=>{if(btn.isConnected)remind(last-active)},2010);
      };
    }
    return u=>{
      desk.style.setProperty('--open',reduced.matches?1:ease(u/.72));
      ink.style.setProperty('--outline',reduced.matches?0:1-clamp(u/1.65));
      mode(manual||(u<2.4?'sketch':u<(isEditor?7.2:9)?'demo':'real'));
      const flight=clamp((u-1.42)/1.4);
      trace.hidden=!!manual || reduced.matches || flight===0 || flight===1;
      if(!trace.hidden){
        const a=ink.getBoundingClientRect(),b=find(isEditor?'.widget':'.countdown').getBoundingClientRect();
        const f=flight*flight*(3-2*flight);
        const x=a.left+(b.left-a.left)*f, y=a.top+(b.top-a.top)*f-Math.sin(f*Math.PI)*innerHeight*.08;
        trace.style.cssText='left:'+x+'px;top:'+y+'px;width:'+(a.width+(b.width-a.width)*f)+'px;height:'+(a.height+(b.height-a.height)*f)+'px;rotate:'+(-5+5*f)+'deg;opacity:'+Math.min(1,flight*8,(1-flight)*6)+';border-radius:'+(6+10*f)+'px';
      }
      if(isEditor)position(u);
      else if(desk.dataset.mode==='demo')remind(u);
    };
  }
  function debug(){
    host.innerHTML=`<div class="diagnosis"><div class="evidence"><img src="assets/windbg4.jpg" alt="启动 VMware 蓝屏记录"><div class="bugcode">0x3B<small>SYSTEM_SERVICE_EXCEPTION</small></div></div>
      <div class="investigate"><small>07.19　／　故障重演</small><h2>一开虚拟机，<br>就蓝屏。</h2><p>先查哪一项？</p><div><button>VT-x</button><button>Hyper-V</button><button>VMware 版本</button></div><output aria-live="polite"></output><button class="boot">升级到 16.2.2，再启动一次</button></div></div>`;
    const clue=all('.investigate div button'),shot=find('.evidence img'),feedback=find('output'),boot=find('.boot');
    const facts=['BIOS 里已经打开了 VT-x。','Hyper-V 已经关闭。再看看安装包？','重装系统后换成了 16.0.0。先前用的却是 16.2.1。'];
    let current=-1,selected=-1,at=0;
    function inspect(n){
      if(n===current)return;current=n;
      const solved=n===3;
      find('.diagnosis').classList.toggle('fixed',solved);
      find('.bugcode').hidden=n!==-1;
      shot.src='assets/'+(solved?'windbg3.jpg':n===-1?'windbg4.jpg':n===2?'windbg2.jpg':'windbg.jpg');
      shot.alt=solved?'升级后成功启动':n===-1?'蓝屏现场':'WinDbg 排查记录';
      find('.investigate h2').textContent=solved?'没蓝屏！':'一开虚拟机，就蓝屏。';
      find('.investigate p').textContent=solved?'这次，虚拟机正常启动了。':'先查哪一项？';
      clue.forEach((b,i)=>b.ariaPressed=String(i===n));
      feedback.textContent=solved?'换一个版本验证猜想，先别给硬件判死刑。':facts[n]||'WinDbg 没有直接指出是哪一个驱动。';
      boot.textContent=solved?'重新排查 ↺':'升级到 16.2.2，再启动一次';
    }
    clue.forEach((b,i)=>b.onclick=()=>{selected=i;at=last;inspect(i);mark('排障')});
    boot.onclick=()=>{selected=current===3?0:3;at=last;inspect(selected);mark('排障')};
    current=-2;
    return u=>inspect(selected>=0 && (selected===3||last-at<2.75)?selected:u<1.5?-1:u<3.3?0:u<5?1:u<8?2:3);
  }
  function ending(){
    const paper=unlocks.has('ClassIslandInjector')?'classislandinjector':'entertainingisland';
    host.innerHTML=`<div class="fold"><div class="air"><img src="../support/drafts/assets/${paper}.jpg" alt="作业本原稿"><svg viewBox="0 0 200 120"><path fill="#fff" d="M1 1 199 37 109 62 87 115 73 60Z"/><path fill="#83b9db" d="M1 1 109 62 87 115 73 60Z"/><path fill="#e8fbff" d="M1 1 189 88 73 60Z"/></svg></div><h2>下一个课间。</h2><p>把今年画过的那页，折给明年的自己。</p><button>折好，放飞 ↗</button></div>`;
    const paperEl=find('.air');let when=Infinity;
    find('button').onclick=()=>{when=last;find('button').hidden=true;if($('#song').paused)api.resume()};
    return u=>{
      const delta=Math.min(when,249.8);
      const k=clamp((last-delta)/1.1),fly=clamp((last-delta-1)/3.3);
      paperEl.style.setProperty('--k',reduced.matches?Math.round(k):k);
      paperEl.style.setProperty('--fly',reduced.matches?0:fly);
      find('button').hidden=last>=delta;
      find('p').textContent=fly>.48?'明年，下课见。':'把今年画过的那页，折给明年的自己。';
    };
  }
  function close(){stage.classList.remove('in-studio');host.hidden=true;host.replaceChildren();active=null;update=null}
  const segments=new Map([[3.736,cast],[89.412,()=>project(false)],[103.285,()=>project(true)],[120.667,debug],[243.618,ending]]);
  window.workshop={close,connect:controls=>{api=controls},draw(t,start){
    last=t;
    const make=segments.get(start);
    if(!make){if(active)close();return false}
    if(active!==start){
      close();active=start;host.hidden=false;stage.classList.add('in-studio');update=make();
    }
    update(t-start);return true;
  }};
})();
