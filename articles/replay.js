(() => {
  const song = $('#song'), bar = $('#soundtrack'), screen = $('#screen'), cut = $('#cut');
  const seek = $('#scrub'), play = $('.play'), enable = $('#lyrics');
  const songAsset = song.getAttribute('src');
  let audioObjectUrl = null;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const title = 'はじまりの未来', artist = '初音ミク / 40mP / sasakure.UK';
  // 正片里的 2026 开发数据占 201.224–209.448；为保持 4:16，两段静态停留在前面收短了。
  const dataSceneStart = 201.224;
  const scenes = [
    [0,'xxtsoft 2026','下课以后','写给一起等过下课铃的人。'],
    [3.736,'序幕 / 下课铃','有些故事，','是从一句「快来看看」开始的。'],
    [9.902,'01.23 / 科技楼','Cookie 来找我。','“xxt，你知道吗，S老师那里有好多配件！”','installnas.jpg'],
    [17.142,'01.23 / 旧零件','挑台最小的。','从前的下载机，变成了我们的 NAS。','nasin507.jpg'],
    [25.703,'02.09 / 507','下一次回来，','我们带上了摄像机。'],
    [28.335,'02.09 / 507','永夜堡垒','组 NAS 的那间办公室成了片场。'],
    [34.434,'摄影 / xxt8582753','夜里的 507。','和 kingstar、AbCd、Cookie 一起。'],
    [40.386,'2025.11 / 另一个故事','404-2',''],
    [45.1,'17:40','教室突然亮了。',''],
    [49.5,'培优课前','Office 只下了一半。',''],
    [53.7,'老师插入 U 盘','没激活。',''],
    [56.6,'AbCd 和我','不知道啊。',''],
    [61.41,'2026.05 / 06','全班回头。',''],
    [65.037,'07.03 / 不眠之夜','“xxt出来一下”','只有两层楼。那天，特别想在楼梯间遇见一个传送门。'],
    [71.170,'07.03 / Cookie','“我宁愿不要那间办公室，','我也不会出卖你们！”'],
    [77.142,'05.16 省赛 → 07.29 国赛','八小时。','五月还在庆祝进省赛，七月已经坐在国赛现场。','competition28.jpg'],
    [80.197,'八小时 / 键盘','手落在键盘上。','留给答辩的时间，越来越少。'],
    [83.323,'07.29 / 答辩','“只讲你的创新点\n就行了。”','那一刻，轮到我自己回答了。','competition29.jpg'],
    [86.550,'07.29 / 回程','窗外是江南。','那八小时里，最想自己做的，还是把界面画出来。'],
    [89.412,'约五月 → 06.06','EntertainingIsland','纸上的倒计时'],
    [103.285,'约七月 → 08.13','ClassIslandInjector','从手绘网格到图层编辑器'],
    [114.245,'ClassIslandInjector','拖到想要的位置。','编辑器实录'],
    [117.142,'ClassIslandInjector','让提醒动起来。','效果实录'],
    [120.667,'01.23 / QQListener','一层层往下，','找到那条通知。'],
    [132.924,'08.31 / 校门口','雨停了。','晚自习前，得先找到装鼓的箱子。','taiko5.jpg'],
    [136.422,'08.31 / 校门口','拿到了！',''],
    [142.222,'08.31 / 路上','跑！',''],
    [146.332,'08.31 / 机房','鼓到了！','接下来的任务：十分钟速通小卖部，回班自习。','taiko7.jpg'],
    [151.393,'第二天 / 机房','这个装在哪儿？','一张桌子，一堆零件，几双忙不过来的手。'],
    [160.396,'第二天 / 机房','终于拼起来了。',''],
    [164.700,'剪彩仪式','总得有条彩带吧？','撕几张卷子，拼起来，贴在门口。','taiko11.jpg'],
    [167.639,'机房门口','门开了。',''],
    [175.839,'南方中学','咔。','然后是门外的掌声。'],
    [184.150,'09.25 / CppSekai','讲台前的机厅。','这次，直接在班里的希沃上打。','playonseewo.jpg'],
    [190.611,'CppSekai','课间，来一局？',''],
    [193.461,'课间十分钟','手指落下去的那一刻，','平时翻课件的大屏，真的变成了机台。','playonseewo.jpg'],
    [195.461,'十月初 / xxtsoft.top','首页换装','Aero 与手账'],
    [dataSceneStart,'2026 / 开发数据','屏幕亮着的那些晚上，也值得记一笔。',''],
    [209.448,'12.26 / 放学以后','再看一眼机房。','刚才还挤在这里的人，都回去上课了。'],
    [215.003,'八月 / 回放','快一点，再快一点。',''],
    [218.923,'致一起折腾的各位','还好按下了录像。','不然谁会信，我们真的用卷子剪了彩。'],
    [225.213,'那张试卷','一半留给昨天。','另一半，折成纸飞机。'],
    [228.251,'2026 → 2027','明年，下课见。','谢谢你也来这间机房坐了一会儿。'],
    [235.4,'致明年的我们','铃响以后，','还会有人跑到教室门口，喊一声「xxt！」吗？'],
    [243.618,'xxtsoft / 2027','下一个课间。','这次，我们折一架飞机。']
  ];
  let rows = [], current, scene, frame, loading, error = '', lastFocus;
  // LDDC puts the translation on the same start time; empty stamps end the preceding syllable.
  function parse(text) {
    const groups = new Map();
    for (const line of text.split(/\r?\n/)) {
      const stamps = [...line.matchAll(/\[(\d+):(\d+(?:\.\d+)?)\]([^\[]*)/g)].map(m => ({t:+m[1]*60 + +m[2], text:m[3]}));
      if (!stamps.length || stamps[0].t < .7) continue;
      const t = stamps[0].t;
      if (groups.has(t)) groups.get(t).translation = stamps.map(s=>s.text).join('');
      else groups.set(t,{t, end:stamps.at(-1).t, words:stamps.map((s,i)=>({...s,until:stamps[i+1]?.t ?? s.t+.2})).filter(s=>s.text)});
    }
    rows = [...groups.values()];
    render();
  }
  async function loadLyrics() {
    if (location.protocol !== 'file:') {
      try {
        const response = await fetch(songAsset.replace(/\.mp3$/,'.lrc'));
        if (response.ok) parse(await response.text());
        if (rows.length) return;
      } catch { /* Use the bundled offline copy. */ }
    }
    const script = document.createElement('script');
    script.src = 'review-lyrics.js';
    const ready = new Promise(resolve=>{
      script.onload=()=>{parse(window.reviewLyrics);resolve()};
      script.onerror=()=>{enable.disabled=true;enable.textContent='无歌词';resolve()};
    });
    document.head.append(script);
    await ready;
  }
  const layer=$('#motion'), pen=layer.getContext('2d');
  const clamp=n=>Math.max(0,Math.min(1,n));
  const cover=document.querySelector('.sky');
  for(let i=0;i<39;i++) {
    const fleck=document.createElement('i');
    const size=8+(i*17%24);
    fleck.style.cssText='width:'+size+'px;height:'+size+'px;left:'+(i*43%100)+'%;top:'+(i*29%96)+'%;rotate:'+i*31+'deg';
    cover.append(fleck);
    if(!reduce.matches) fleck.animate([{transform:'translate(-6vw,7vh) rotate(-30deg)',opacity:.08},{opacity:.9,offset:.5},{transform:'translate(6vw,-7vh) rotate(90deg)',opacity:.1}],{duration:6500+i%8*1000,delay:-i*1140,iterations:Infinity,direction:'alternate',easing:'ease-in-out'});
  }
  $('#film a').addEventListener('click',()=>song.pause());
  if(!reduce.matches){
    const observer=new IntersectionObserver(entries=>entries.forEach(({target,isIntersecting})=>{
      if(!isIntersecting)return;
      observer.unobserve(target);
      target.animate([{opacity:0,transform:'translateY(30px) rotate(-3deg)'},{opacity:1,transform:'none'}],{duration:850,easing:'cubic-bezier(.18,.72,.18,1)'});
    }),{threshold:.15});
    document.querySelectorAll('#album figure,#film,.strip figure').forEach(el=>observer.observe(el));
  }
  let letters=[];
  // Music in/out (seconds), source, source in. Consecutive shots can share a single continuous take.
  const edits = [
    [0, 5.96, 6, .12],                  // Empty room, echoed at the end
    [28.335, 34.434, 'imf9a', 0],
    [34.434, 40.386, 'imf9b', 0],
    [80.197, 83.323, 5, 0],          // Keyboard insert
    [114.245, 117.142, 7, 0],        // Match the paper grid to the real editor
    [117.142, 120.667, '7b', .02],        // Notification animation
    [136.422, 142.222, 4, 0],         // Box at the gate
    [142.222, 146.332, 3, 0],         // Run across wet pavement
    [151.393, 164.700, 1, 0],        // Assemble the drum
    [167.639, 184.150, 2, 0],           // Ribbon falls 8.2 seconds in
    [190.611, 193.461, 8, 0],         // Classroom demo
    [209.448, 215.003, 6, .03],
    [218.923, 225.213, 2, 9.92]         // Reprise: faces after the cut
  ];
  const stills=new Map();
  const clipCache=new Map();
  const clipOrder=[...new Set(edits.map(edit=>edit[2]))];
  const special=[
    [3.736,'assets/bg_light_sound.jpg',...['Cookie','AbCd','kingstar','xxt8582753'].map(name=>'../support/intro/avatars/'+name+'.jpg')],
    [40.386,'assets/thatisthebestcomputer.jpg'],
    [65.037,'assets/bg_school_refusal.jpg'],
    [228.251,'assets/wishtree.jpg'],
    [89.412,'../support/drafts/assets/entertainingisland.jpg','assets/EntertainingIsland.jpg'],
    [103.285,'../support/drafts/assets/classislandinjector.jpg','assets/Photoshop.png'],
    [195.461,'assets/review26/aero.webp','assets/review26/paper.webp']
  ];
  const shots=[...special,...scenes.filter(s=>s[4]).map(s=>[s[0],'assets/'+s[4]])].sort((a,b)=>a[0]-b[0]);
  // Everything the film can draw, including the interactive sets and reel thumbnails.
  const filmImages=[...new Set([
    ...shots.flatMap(([, ...urls])=>urls),
    'assets/review26/room.webp',
    'assets/review26/keys.webp',
    'assets/review26/box.webp',
    'assets/review26/run.webp',
    'assets/review26/drum.webp',
    'assets/review26/clap.webp',
    '../media/cover/imf9.jpg'
  ])];
  function picturesAt(t,span){
    return shots.filter(([time])=>time>=t-1 && time<=t+span).flatMap(([, ...urls])=>urls);
  }
  function warm(url){
    if(!stills.has(url)){
      const image=new Image();image.src=url;
      const ready=image.decode().then(()=>true,()=>false);
      stills.set(url,{image,ready});
    }
    return stills.get(url).ready;
  }
  let windowStart=-1;
  const decks=Array.from(screen.querySelectorAll('.take'));
  function prepare(v,edit){
    if(v.edit===edit)return;
    const [, ,id,offset]=edit;
    v.pause();v.hidden=true;v.muted=true;v.edit=edit;
    v.preload='auto';
    v.onloadedmetadata=()=>{
      if(v.edit!==edit)return;
      const elapsed=song.currentTime-edit[0];
      v.currentTime=offset+(!reduce.matches && elapsed>0 && song.currentTime<edit[1]?elapsed:0);
    };
    v.oncanplay=v.onseeked=()=>{if(song.paused && !screen.hidden)render()};
    v.src=clipCache.get(id)||('assets/'+id+'.mp4');
    v.load();
  }
  function film(t){
    const index=screen.hidden?-1:edits.findIndex(([start,end])=>t>=start && t<end);
    const edit=edits[index];
    const active=edit && decks[index%2];
    for(const v of decks)if(v!==active && !v.hidden){v.pause();v.hidden=true}
    if(screen.hidden)return;
    if(windowStart!==Math.floor(t)){
      windowStart=Math.floor(t);
      picturesAt(t,16).forEach(warm);
    }
    // The other decoder holds the next cut, not a duplicate of the full movie.
    const upcoming=edits.findIndex(([start])=>start>t && start-t<12);
    if(upcoming>=0)prepare(decks[upcoming%2],edits[upcoming]);
    if(!edit)return;
    prepare(active,edit);
    if(!active.readyState || active.error)return;
    const target=edit[3]+(reduce.matches?0:t-edit[0]);
    const paused=song.paused || reduce.matches || song.seeking || song.readyState<3;
    if(paused)active.pause();
    if(!active.seeking && Math.abs(active.currentTime-target)>(paused?.05:.14))active.currentTime=target;
    if(active.readyState>=2 && !active.seeking)active.hidden=false;
    if(!paused && active.paused && !active.seeking && !active.hidden)active.play().catch(()=>{});
  }
  song.addEventListener('waiting',()=>decks.forEach(v=>v.pause()));
  // The soundtrack owns all movement: pause and seeking also freeze or reposition the artwork.
  function draw(t){
    const start=scene[0], elapsed=t-start;
    const duration=(scenes[scenes.indexOf(scene)+1]?.[0] || song.duration || 257)-start;
    const p=reduce.matches?.5:clamp(elapsed/duration),u=reduce.matches?1:elapsed;
    film(t);

    const w=innerWidth,h=innerHeight;
    if(layer.width!==w || layer.height!==h){layer.width=w;layer.height=h}
    pen.clearRect(0,0,w,h);
    window.directCut(t,start,p,pen);
    const dramatic=window.cinema.draw(t,pen);
    if(window.workshop.draw(t,start)||dramatic)return;
    const time=reduce.matches?0:t;
    const instant=reduce.matches || start===175.839;
    const fade=instant?1:clamp(u*2.8);
    const img=cut.querySelector('img');
    img.style.transform='scale('+(1.03+.12*p)+') translateX('+((p-.5)*4)+'%)';
    cut.style.opacity=fade;
    for(let i=0;i<letters.length;i++){
      const f=instant?1:clamp((u-i*.053)*2.6);
      letters[i].style.opacity=f;
      letters[i].style.transform='translateY('+((1-f)**2*28)+'px)';
    }
    cut.querySelector('p').style.opacity=reduce.matches?1:clamp((u-.8)*1.75);
    function path(points,color,width=1){pen.beginPath();for(const [x,y] of points)pen.lineTo(x,y);pen.strokeStyle=color;pen.lineWidth=width;pen.stroke()}
    function ring(x,y,r,c){pen.beginPath();pen.arc(x,y,r,0,Math.PI*2);pen.strokeStyle=c;pen.lineWidth=1.4;pen.stroke()}
    if(start===65.037 || start===71.170){
      const night=stills.get('assets/bg_school_refusal.jpg')?.image;
      if(night?.naturalWidth){
        const z=reduce.matches?.5:clamp((t-65.037)/12.105);
        const fit=Math.max(w/night.naturalWidth,h/night.naturalHeight)*(1+.095*z);
        const dw=night.naturalWidth*fit,dh=night.naturalHeight*fit;
        pen.drawImage(night,(w-dw)*.5,(h-dh)*.5,dw,dh);
      }
      const glow=pen.createLinearGradient(0,0,0,h);
      glow.addColorStop(0,'#0f1932aa');glow.addColorStop(.5,'#152043ce');glow.addColorStop(1,'#35547a88');pen.fillStyle=glow;pen.fillRect(0,0,w,h);
      const size=Math.min(w*.22,h*.092)*(1+p*.18);
      pen.fillStyle='#ffedce';pen.shadowColor='#9ccfff';pen.shadowBlur=36;
      pen.fillRect((w-size)/2,h*.115,size,size);pen.shadowBlur=0;
      path([[w/2,h*.115],[w/2,h*.115+size]],'#1c354f',5);
      path([[(w-size)/2,h*.115+size/2],[(w+size)/2,h*.115+size/2]],'#1c354f',5);
      for(let i=0;i<14;i++){
        const z=((i+1-p*3+14)%14)/14;
        const width=size+z*w,y=h*.66+h*.36*z*z;
        path([[(w-width)/2,y],[(w+width)/2,y]],'#b8d4f388',1+z*3);
      }
    }
    // Train window: distant hills, moving wires, then foreground poles.
    if(start===86.550){
      for(let row=0;row<3;row++){
        pen.fillStyle=['#78b8ca88','#337898aa','#1b4564cc'][row];
        pen.beginPath();pen.moveTo(0,h);
        for(let x=0;x<=w+4;x+=4){const a=x+u*(35+row*60);pen.lineTo(x,h*(.56+row*.09)+Math.sin(a*.009)*32+Math.sin(a*.024)*9)}
        pen.lineTo(w,h);pen.fill();
      }
      for(let x=-(u*460%570);x<w+570;x+=570){path([[x,h],[x,h*.19]],'#123b53aa',9);path([[x-35,h*.23],[x+35,h*.23]],'#123b53aa',5);path([[x,h*.23],[x+285,h*.27],[x+570,h*.23]],'#16455d99',2)}
    }
    if(start===132.924){
      for(let i=0;i<120;i++){const y=(i*53+time*470)%(h+50);const x=(i*97-y*.24+w)%w;path([[x,y],[x-6,y+24]],'#dffaff55')}
    }
    if(start===104.500){
      for(let i=0;i<6;i++){const a=(u*.35+i/6)%1;ring(w*.31,h*.44,a*w*.49,'rgba(168,255,247,'+(.8*(1-a))+')')}
    }
    // Keep the centre of the real ribbon cut unobstructed.
    const joined=$('#snip').getAttribute('aria-pressed')==='true';
    for(let i=0;i<(start===175.839?(joined?160:48):scene.live?0:34);i++){
      const burst=start===175.839;
      const x=burst?w*(joined?(i%2?.79:.21):.5)+Math.sin(i*39)*w*.45*u:(i*127+time*(9+i%9))%(w+40)-20;
      const y=burst?h*.32+95*u*u-(i%17)*19*u:(i*79+time*17)%(h+40)-20;
      pen.save();pen.translate(x,y);pen.rotate(i+time*1.3);pen.fillStyle=['#ffffffaf','#91ffebb0','#ffbddfcb','#ffebaca8'][i%4];
      if(burst)pen.fillRect(-5,-4,11,6);else{pen.beginPath();pen.moveTo(-4,5);pen.lineTo(6,1);pen.lineTo(0,-5);pen.fill()}
      pen.restore();
    }
    if(start===0 || start>=225){
      const q=reduce.matches?.25:start===0?p:(time-225)/31;
      const point=a=>[w*(1.16-1.32*a),h*(.23+.07*Math.sin(a*9))];
      pen.setLineDash([6,8]);path(Array.from({length:70},(_,i)=>point(q-i*.006)),'#ffffffba',2);pen.setLineDash([]);
      pen.save();pen.translate(...point(q));pen.rotate(-.32*Math.cos(q*9));pen.scale(w/1250,w/1250);
      for(const [c,vertices] of [['white',[[-80,-23],[68,-16],[19,12],[1,45]]],['#80c6ee',[[-80,-23],[1,45],[-5,9]]],['#dcf8ff',[[-80,-23],[-5,9],[64,26]]]]){
        pen.fillStyle=c;pen.beginPath();for(const [x,y] of vertices)pen.lineTo(x,y);pen.fill();
      }pen.restore();
    }
  }
  function showScene(t) {
    const next = scenes.findLast(s=>s[0]<=t);
    if(!next)return;
    if(next===scene){draw(t);return}
    setFilmData(next[0]===dataSceneStart);
    scene = next;
    const [start,date,heading,note,file] = next;
    const img = cut.querySelector('img');
    img.hidden = !file;
    cut.classList.toggle('words',!file);
    screen.classList.toggle('dawn',start>=228);
    if(start===65.037 || start===71.170)warm('assets/bg_school_refusal.jpg');
    if (file) {
      img.src = 'assets/'+file;
      screen.style.setProperty('--still',`url("assets/${file}")`);
    } else screen.style.removeProperty('--still');
    cut.querySelector('b').textContent=date;
    cut.querySelector('h2').textContent=heading;
    cut.querySelector('p').textContent=note;
    const shot=edits.find(([from,to])=>start>=from && start<to);
    scene.live=!!shot && start!==0 && start!==3.736;
    screen.classList.toggle('demo',shot?.[2]===7 || shot?.[2]==='7b' || shot?.[2]===8);
    screen.classList.toggle('opening',start===0 || start===3.736);
    screen.dataset.shot=scene.live?'live':!file?'type':[77.142,146.332,184.150].includes(start)?'wide':[25.703,83.323,136.422,169.452,209.448].includes(start)?'reverse':'print';
    const headingNode=cut.querySelector('h2');
    headingNode.replaceChildren();letters=[];
    for(const ch of heading){
      if(ch==='\n'){headingNode.append(document.createElement('br'));continue}
      const span=document.createElement('span');span.textContent=ch;letters.push(span);headingNode.append(span);
    }
    draw(t);
  }
  const clock = t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
  const out='cubic-bezier(.19,.78,.26,1)';
  let projecting=false, clearStage, clearBar;
  const filmData=$('#film-data');
  function motion(el,frames,duration,delay=0){
    if(reduce.matches)return;
    el.animate(frames,{duration,delay,easing:out,fill:'backwards'});
  }
  function animateLine(){
    if(reduce.matches || song.seeking)return;
    for(const [selector,delay] of [['#jp',0],['#cn',45]]){
      const line=$(selector);
      line.getAnimations().forEach(anim=>anim.cancel());
      motion(line,[{opacity:.1,translate:'0 7px',filter:'blur(2px)'},{opacity:1,translate:'0 0',filter:'blur(0)'}],290,delay);
    }
  }
  function render() {
    if(bar.hidden) return;
    const t=song.currentTime, duration=song.duration||0;
    if (projecting) showScene(t);
    if(projecting && filmData && !filmData.hidden && window.REVIEW_FILM_DATA)window.REVIEW_FILM_DATA.update(t-dataSceneStart);
    seek.disabled=!duration;
    seek.max=duration||1;
    seek.value=t;
    seek.style.setProperty('--pos',100*t/(duration||1)+'%');
    $('#clock').textContent=clock(t)+' / '+clock(duration);
    const row = !error && enable.ariaPressed==='true' && rows.findLast(r=>r.t<=t && t<r.end+.35);
    if (current!==row) {
      current=row;
      animateLine();
      $('#jp').textContent=error || (row?'':title);
      $('#cn').textContent=row ? row.translation||'' : artist;
      if(row) for(const word of row.words) {
        word.node=document.createElement('span');
        word.node.textContent=word.text;
        $('#jp').append(word.node);
      }
    }
    if(row) for(const word of row.words) {
      const pct=Math.round(100*Math.min(1,Math.max(0,(t-word.t)/Math.max(.001,word.until-word.t))));
      if(word.pct!==pct || !word.node.style.length) word.node.style.setProperty('--fill',pct+'%');
      const lit=pct>0 && pct<100;
      if(lit!==word.lit){word.node.classList.toggle('singing',lit);word.lit=lit}
      word.pct=pct;
    }
  }
  function tick() {
    render();
    if (!song.paused && !bar.hidden) frame=requestAnimationFrame(tick);
  }
  function state() {
    if(!bar.hidden)motion(play,[{scale:.84,rotate:'-12deg'},{scale:1.07,offset:.6},{scale:1,rotate:'0deg'}],300);
    play.textContent=song.paused?'▶':'Ⅱ';
    play.setAttribute('aria-label',song.paused?'播放':'暂停');
    cancelAnimationFrame(frame);
    tick();
  }
  // Keep the outgoing frame alive until the fade ends. Reopening cancels cleanup.
  function showBar(){
    clearTimeout(clearBar);bar.hidden=false;bar.inert=false;
    bar.classList.remove('leaving');document.body.classList.add('listening');
  }
  function hideBar(){
    clearTimeout(clearBar);bar.inert=true;bar.classList.add('leaving');
    clearBar=setTimeout(()=>{
      bar.hidden=true;document.body.classList.remove('listening');
    },reduce.matches?0:330);
  }
  function project(on,finished=false){
    clearTimeout(clearStage);projecting=on;
    screen.inert=!on;
    $('main').inert=$('footer').inert=on;
    document.body.classList.toggle('showing',on);
    $('#movie').textContent=on?'阅读':'放映';
    if(on){
      setFilmData(false);
      screen.hidden=false;screen.classList.remove('leaving','finale');
      scene=null;$('#exit').focus({preventScroll:true});
    }else{
      decks.forEach(v=>v.pause());
      screen.classList.toggle('finale',finished);
      screen.classList.add('leaving');
      if(!finished)$('#movie').focus({preventScroll:true});
      clearStage=setTimeout(()=>{
        screen.hidden=true;film(0);window.workshop.close();window.cinema.close();setFilmData(false);
      },reduce.matches?0:finished?930:450);
    }
    render();
  }
  function setFilmData(on){
    if(!filmData)return;
    const opening=on && filmData.hidden;
    filmData.hidden=!on;
    screen.classList.toggle('data-cut',on);
    if(on){
      if(opening)filmData.scrollTop=0;
      syncFilmDataHeight();
      if(window.REVIEW_FILM_DATA)window.REVIEW_FILM_DATA.reset();
    }
  }
  function syncFilmDataHeight(){
    if(filmData)filmData.style.setProperty('--film-bar-h',Math.ceil(bar.getBoundingClientRect().height)+'px');
  }
  function finishFilm(){
    state();
    if(!projecting)return;
    project(false,true);hideBar();
    const intro=$('#intro');
    intro.scrollIntoView({behavior:'instant',block:'center'});
    intro.focus({preventScroll:true});
    motion(intro,[{opacity:0,translate:'0 30px'},{opacity:1,translate:'0 0'}],850,360);
  }
  async function start() {
    error=''; current=null;
    try { await song.play(); }
    catch(e) {
      if(e.name==='AbortError') return;
      if(e.name==='NotAllowedError'){
        error='点击 ▶ 开始放映';state();return;
      }
      error='播放失败，点 ▶ 重试';
      if(projecting) project(false);
      state();
    }
  }
  // A request to watch opens the whole media pipeline once. Nothing is fetched during the cut.
  const lobby=$('#boarding'), message=lobby.querySelector('[role=status]'), count=lobby.querySelector('output');
  const action=$('#start-flight');
  let boarding;
  function waitForMedia(media,signal){
    return new Promise(resolve=>{
      function finish(ok){
        for(const event of ['canplay','seeked','error'])media.removeEventListener(event,check);
        signal.removeEventListener('abort',check);
        resolve(ok);
      }
      function check(){
        if(signal.aborted || media.error)finish(false);
        else if(!media.seeking && media.readyState>=3)finish(true);
      }
      for(const event of ['canplay','seeked','error'])media.addEventListener(event,check);
      signal.addEventListener('abort',check);
      check();
    });
  }
  function preloadClipElement(id,signal){
    return new Promise(resolve=>{
      if(signal.aborted)return resolve(false);
      const v=document.createElement('video');
      v.preload='auto';v.muted=true;v.playsInline=true;v.src='assets/'+id+'.mp4';
      let settled=false;
      function finish(ok){
        if(settled)return;
        settled=true;
        signal.removeEventListener('abort',abort);
        v.removeAttribute('src');v.load();
        resolve(ok);
      }
      function abort(){finish(false)}
      v.addEventListener('canplaythrough',()=>finish(true),{once:true});
      v.addEventListener('error',()=>finish(false),{once:true});
      signal.addEventListener('abort',abort,{once:true});
      v.load();
    });
  }
  async function preloadClip(id,signal){
    if(clipCache.has(id))return true;
    if(location.protocol==='file:')return preloadClipElement(id,signal);
    try{
      const response=await fetch('assets/'+id+'.mp4',{signal});
      if(!response.ok)return false;
      const blob=await response.blob();
      if(signal.aborted)return false;
      clipCache.set(id,URL.createObjectURL(blob));
      return true;
    }catch(err){return false}
  }
  async function prepareSong(signal){
    if(location.protocol==='file:'){
      song.preload='auto';
      if(song.error || song.readyState===0)song.load();
      return waitForMedia(song,signal);
    }
    if(!audioObjectUrl){
      try{
        const response=await fetch(songAsset,{signal});
        if(!response.ok)return false;
        const blob=await response.blob();
        if(signal.aborted)return false;
        audioObjectUrl=URL.createObjectURL(blob);
      }catch(err){return false}
    }
    if(song.src!==audioObjectUrl || song.error){
      song.src=audioObjectUrl;
      song.preload='auto';
      song.load();
    }else if(song.readyState===0){
      song.preload='auto';
      song.load();
    }
    return waitForMedia(song,signal);
  }
  function preloadFilmImages(){
    return Promise.all(filmImages.map(url=>warm(url))).then(results=>results.every(Boolean));
  }
  if(filmData){
    if('ResizeObserver' in window)new ResizeObserver(syncFilmDataHeight).observe(bar);
    window.addEventListener('resize',syncFilmDataHeight);
  }
  function dismiss(){
    if(!boarding)return;
    boarding.abort();boarding=null;lobby.close();
  }
  function cancelFlight(){
    dismiss();
    if(!projecting && bar.hidden){
      song.pause();song.preload='none';song.load();
      for(const v of decks){v.pause();v.removeAttribute('src');v.edit=null;v.load()}
    }
    lastFocus?.focus({preventScroll:true});
  }
  lobby.oncancel=e=>{e.preventDefault();cancelFlight()};
  $('#cancel-flight').onclick=cancelFlight;
  async function board(origin,t){
    if(boarding)return;
    lastFocus=origin;
    if(!bar.hidden && !bar.inert){
      song.currentTime=t;project(true);start();return;
    }
    const controller=boarding=new AbortController(),signal=controller.signal;
    const begin=performance.now();
    action.hidden=true;lobby.style.setProperty('--ready','0%');
    message.textContent='正在一次加载全部画面…';lobby.showModal();
    const jobs=[['背景音乐',prepareSong(signal)],['同步歌词',(loading??=loadLyrics()).then(()=>rows.length>0)]];
    clipOrder.forEach((id,i)=>jobs.push(['电影片段 '+(i+1)+'/'+clipOrder.length,preloadClip(id,signal)]));
    jobs.push(['照片和手稿',preloadFilmImages()]);
    const pending=new Set(jobs),failed=[];
    function progress(){
      if(signal.aborted)return;
      const n=jobs.length-pending.size-failed.length;
      count.textContent=n+' / '+jobs.length;
      lobby.style.setProperty('--ready',100*n/jobs.length+'%');
      message.textContent=pending.size?'正在加载全部画面 · '+pending.values().next().value[0]+'…':'全部画面已就绪';
    }
    function offer(text,label,fn){
      message.textContent=text;action.textContent=label;action.hidden=false;action.onclick=fn;
    }
    function launch(){if(signal.aborted)return;dismiss();song.currentTime=t;showBar();project(true);start()}
    function retry(){dismiss();loading=undefined;stills.clear();board(origin,t)}
    progress();
    await Promise.all(jobs.map(async job=>{
      if(!await job[1])failed.push(job[0]);
      pending.delete(job);progress();
    }));
    if(signal.aborted)return;
    if(song.error || failed.includes('背景音乐'))return offer('音乐未能载入。','重新加载',retry);
    if(failed.length)return offer([...new Set(failed)].join('、')+'未就绪。','仍要放映',launch);
    // Allow the first paint to settle on cache hits without fabricating loading steps.
    if(!reduce.matches)await new Promise(resolve=>setTimeout(resolve,Math.max(0,720-(performance.now()-begin))));
    launch();
  }
  window.workshop.connect({pause:()=>song.pause(),resume:start});
  document.querySelectorAll('[data-watch]').forEach(b=>b.onclick=()=>board(b,+b.dataset.watch));
  song.volume=+$('#volume').value;
  $('#volume').oninput=e=>song.volume=+e.target.value;
  song.onplay=song.onpause=state;
  song.onended=finishFilm;
  song.onloadedmetadata=song.onseeked=render;
  seek.oninput=()=>{song.currentTime=+seek.value;render()};
  enable.onclick=()=>{enable.ariaPressed=String(enable.ariaPressed!=='true');render()};
  play.onclick=()=>song.paused?start():song.pause();
  $('#movie').onclick=()=>project(!projecting);
  $('#exit').onclick=()=>project(false);
  $('#stop').onclick=()=>{
    song.pause();if(projecting)project(false);hideBar();
    lastFocus?.focus({preventScroll:true});
  };
  $('.enter').onclick=e=>{
    e.preventDefault();
    if(!bar.hidden && !bar.inert){project(true);start();return}
    board(e.currentTarget,song.ended?0:song.currentTime);
  };
  $('#chapters').onclick=()=>{
    const reel=$('#reel'),buttons=[...reel.querySelectorAll('[data-cue]')];
    const resume=!song.paused;song.pause();
    const active=buttons.findLast(b=>+b.dataset.cue<=song.currentTime);
    buttons.forEach(b=>{
      b.toggleAttribute('aria-current',b===active);
      b.onclick=()=>{reel.close();song.currentTime=+b.dataset.cue;project(true);start()};
    });
    reel.onclose=()=>{if(resume && song.paused)start()};
    reel.showModal();active?.focus();
  };
  $('#snip').onclick=()=>{
    $('#snip').setAttribute('aria-pressed','true');
    $('#snip').textContent='拉好啦，等剪刀落下！';
    if(song.paused)start();
  };
  document.addEventListener('keydown',e=>{
    if(!projecting || $('#reel').open || e.defaultPrevented) return;
    if(e.key==='Escape') project(false);
    if(e.code==='Space' && !e.target.closest('button,input')) {e.preventDefault();play.click()}
  });
})();
