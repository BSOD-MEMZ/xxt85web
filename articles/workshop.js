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
  function walkTree(){
    const nodes=[
      ['DesktopControl','桌面','#32769',0,false],
      ['PaneControl','任务栏','#32769',1,false],
      ['WindowControl','设置','ApplicationFrameWindow',2,false],
      ['ButtonControl','系统','Button',3,false],
      ['PaneControl','学习','#32769',1,false],
      ['WindowControl','新通知','Windows.UI.Core.CoreWindow',2,false],
      ['WindowControl','截图工具','Windows.UI.Core.CoreWindow',3,true],
      ['ImageControl','截取的画面','Image',4,false],
      ['TextControl','已保存到剪贴板','TextBlock',4,false],
      ['TextControl','标记并共享截图','TextBlock',4,false],
      ['ButtonControl','移到操作中心','Button',4,false],
      ['TextControl','图标','TextBlock',5,false],
      ['ButtonControl','通知设置','Button',4,false]
    ].map(([type,name,cls,depth,toast])=>({type,name,cls,depth,toast}));
    const code=[
      `<span class="walk-line" data-code="def"><span class="c-kw">def</span> <span class="c-fn">walk</span>(ctrl, depth=<span class="c-num">0</span>, max_depth=<span class="walk-max">5</span>):</span>`,
      `<span class="walk-line">    <span class="c-kw">if</span> depth &gt; max_depth:</span>`,
      `<span class="walk-line">        <span class="c-kw">return</span></span>`,
      `<span class="walk-line">    indent = <span class="c-str">"  "</span> * depth</span>`,
      `<span class="walk-line">    <span class="c-fn">print</span>(</span>`,
      `<span class="walk-line" data-code="print">        f<span class="c-str">"{indent}- {ctrl.ControlTypeName} | Name='{ctrl.Name}' | Class='{ctrl.ClassName}'"</span></span>`,
      `<span class="walk-line">    )</span>`,
      `<span class="walk-line">    <span class="c-kw">for</span> c <span class="c-kw">in</span> ctrl.GetChildren():</span>`,
      `<span class="walk-line" data-code="call">        <span class="c-fn">walk</span>(c, depth + <span class="c-num">1</span>, max_depth)</span>`
    ].join('');
    host.innerHTML=`<div class="walk">
      <div class="walk-code-panel">
        <small>01.23　／　QQListener</small>
        <h2>一层层往下，<br>找到那条通知。</h2>
        <pre class="walk-code" aria-label="QQListener 的 walk 函数"><code>${code}</code></pre>
        <p class="walk-src">摘自 QQListener：用 UIAutomation 递归遍历窗口树。</p>
      </div>
      <div class="walk-panel">
        <div class="walk-panel-head"><small>WINDOW TREE / WALK OUTPUT</small><span class="walk-count">0 / 0</span></div>
        <label class="walk-depth">max_depth <input type="range" min="2" max="5" step="1" value="5"><output>5</output></label>
        <ol class="walk-tree" aria-label="窗口树"></ol>
        <div class="walk-controls">
          <button type="button" class="walk-auto" aria-pressed="true" title="跟随影片自动遍历">自动</button>
          <button type="button" class="walk-step">单步</button>
          <span class="walk-hint">也可以直接点窗口</span>
        </div>
        <output class="walk-status" aria-live="polite"></output>
      </div>
    </div>`;
    const tree=find('.walk-tree'),count=find('.walk-count'),statusNode=find('.walk-status'),autoButton=find('.walk-auto'),stepButton=find('.walk-step'),depthInput=find('.walk-depth input'),depthOut=find('.walk-depth output'),maxValue=find('.walk-max'),printLine=find('[data-code="print"]'),callLine=find('[data-code="call"]'),defLine=find('[data-code="def"]');
    let maxDepth=5,auto=true,step=-1,visible=[],rows=[],lastStatus='';
    const getVisible=()=>nodes.filter(node=>node.depth<=maxDepth);
    const syncAuto=()=>autoButton.setAttribute('aria-pressed',String(auto));
    function paint(next){
      step=Math.max(-1,Math.min(visible.length-1,next));
      rows.forEach((row,index)=>{
        row.classList.toggle('is-visited',index<=step);
        row.classList.toggle('is-current',index===step);
        if(index===step)row.setAttribute('aria-current','true');else row.removeAttribute('aria-current');
      });
      [defLine,printLine,callLine].forEach(line=>line&&line.classList.remove('is-active'));
      if(defLine&&printLine){
        if(step<0)defLine.classList.add('is-active');
        else printLine.classList.add('is-active');
      }
      const current=visible[step];
      const previous=step>0?visible[step-1]:null;
      if(callLine)callLine.classList.toggle('is-recursing',!!(current&&previous&&current.depth>previous.depth));
      if(count)count.textContent=(step+1)+' / '+visible.length;
      const found=visible.some((node,index)=>index<=step&&node.toast);
      let message;
      if(step<0)message='按「单步」或直接点窗口节点，看看 walk() 怎么往下走。';
      else if(found)message='找到 Toast 宿主：Windows.UI.Core.CoreWindow。';
      else if(step===visible.length-1)message='递归在 max_depth 折返了。Toast 藏在更深的窗口里。';
      else if(current.cls==='Windows.UI.Core.CoreWindow')message='Windows.UI.Core.CoreWindow · 通知窗口';
      else message='walk() 正在一层层往下。';
      if(statusNode&&message!==lastStatus){statusNode.textContent=message;lastStatus=message}
    }
    function buildTree(){
      visible=getVisible();
      tree.replaceChildren(...visible.map((node,index)=>{
        const li=document.createElement('li');
        li.style.setProperty('--depth',node.depth);
        const button=document.createElement('button');
        button.type='button';
        button.className='walk-node'+(node.toast?' is-toast':'');
        button.dataset.step=index;
        button.title=`${node.type} | Name='${node.name}' | Class='${node.cls}'`;
        button.innerHTML=`<span class="wn-type">${node.type}</span> | Name='<span class="wn-name">${node.name}</span>' | Class='<span class="wn-class">${node.cls}</span>'`;
        button.onclick=()=>{auto=false;syncAuto();paint(index)};
        li.append(button);
        return li;
      }));
      rows=all('.walk-node');
      step=Math.min(step,visible.length-1);
      paint(step);
    }
    function setDepth(value){
      maxDepth=Number(value);
      depthOut.value=String(maxDepth);
      depthInput.setAttribute('aria-valuetext','max_depth '+maxDepth);
      if(maxValue)maxValue.textContent=String(maxDepth);
      auto=false;syncAuto();
      buildTree();
    }
    autoButton.onclick=()=>{auto=!auto;syncAuto()};
    stepButton.onclick=()=>{auto=false;syncAuto();paint(step+1)};
    depthInput.oninput=()=>setDepth(depthInput.value);
    depthInput.setAttribute('aria-valuetext','max_depth 5');
    buildTree();
    paint(-1);
    return u=>{
      if(!auto)return;
      const next=u<.55?-1:Math.min(visible.length-1,Math.floor((u-.55)/.55));
      if(next!==step)paint(next);
    };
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
  const segments=new Map([[3.736,cast],[89.412,()=>project(false)],[103.285,()=>project(true)],[120.667,walkTree],[243.618,ending]]);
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
