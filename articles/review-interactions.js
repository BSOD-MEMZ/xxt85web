(() => {
  const cine=$('#cine'), panels=$('#panels'), snip=$('#snip'), screen=$('#screen');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const clamp=n=>Math.max(0,Math.min(1,n));
  const themeStart=195.461;
  let manual=false;
  function split(range,value){
    range.value=value;
    range.parentElement.style.setProperty('--split',range.value+'%');
    range.setAttribute('aria-valuetext','Aero '+range.value+'%，手账 '+(100-range.value)+'%');
  }
  for(const slider of document.querySelectorAll('.compare input')){
    const change=value=>{if(cine.contains(slider))manual=true;split(slider,value)};
    slider.oninput=()=>change(slider.value);
    slider.onpointerdown=()=>{if(cine.contains(slider))manual=true};
    slider.parentElement.nextElementSibling.querySelectorAll('button').forEach(b=>b.onclick=()=>change(b.dataset.split));
  }
  const glass=$('#cine input');
  // Four contact prints pass through the gate backwards before the winter flashback.
  const negatives=['assets/review26/room.webp','assets/review26/keys.webp','assets/installnas.jpg','../media/cover/imf9.jpg'].map(src=>{
    const image=new Image();image.src=src;return image;
  });
  // Scrubbing and pausing sample the same animation, independent of the browser frame rate.
  window.directCut=(t,start,p,pen)=>{
    const w=pen.canvas.width,h=pen.canvas.height,u=t-start;
    cine.hidden=start!==themeStart;
    if(cine.hidden)manual=false;
    panels.hidden=start!==215.003;
    screen.classList.toggle('showcase',!cine.hidden);
    screen.classList.toggle('montage',!panels.hidden);
    if(!cine.hidden && !manual){
      const reveal=clamp((u-.8)/4.0);
      split(glass,reduce.matches?50:100*(1-reveal*reveal*(3-2*reveal)));
    }
    snip.hidden=!(t>=171 && t<175.8);
    if(!panels.hidden)Array.from(panels.children).forEach((el,i)=>{
      const entry=reduce.matches?1:clamp((u-i*.53)*3.4);
      el.style.transform='translateY('+((1-entry)**2*(i%2?110:-110))+'%) scale('+(1.03+p*.15)+')';
    });
    pen.save();
    if(t<171 || t>184.15){
      if(snip.ariaPressed==='true'){
        snip.ariaPressed='false';
        snip.textContent='✂ 帮忙拉住彩带';
      }
    } else if(snip.ariaPressed==='true'){
      const fall=reduce.matches?1:clamp((t-175.839)*1.45);
      const tension=clamp((t-171)/4.839);
      pen.lineWidth=Math.min(13,w*.019);
      for(const side of [-1,1]){
        const y=h*(.62-.07*tension);
        pen.beginPath();pen.moveTo(w*(.5+side*.51),y);
        pen.quadraticCurveTo(w*(.5+side*.26),y+h*(.1*(1-tension)+.6*fall),w*(.5+side*.58*fall),y+h*fall);
        pen.strokeStyle='#fff2d9';pen.stroke();
        pen.setLineDash([2,9]);pen.strokeStyle='#da7d78';pen.stroke();pen.setLineDash([]);
      }
    }
    // A film strip bridges the 507 short and the earlier classroom story.
    if(!reduce.matches && t>39.55 && t<40.386){
      const pos=(t-39.55)/.836;
      const height=h*.26, width=height*1.78;
      pen.translate(w*.5,h*.5);pen.rotate(-.14);
      pen.globalAlpha=Math.min(1,pos*5,(1-pos)*5);
      pen.fillStyle='#09233b';pen.fillRect(-w,-height*.64,w*2,height*1.28);
      for(let j=-7;j<8;j++){
        const x=(j+(pos*5)%1)*(width+8);
        const image=negatives[(j-Math.floor(pos*5)+16)%4];
        if(image.naturalWidth)pen.drawImage(image,x,-height/2,width,height);
        pen.fillStyle='#c6ebef';
        for(let k=0;k<12;k++)for(const side of [-1,1])pen.fillRect(x+width*k/12,side*height*.566-3,width*.046,6);
      }
    }
    const iris=!reduce.matches && t>76.53 && t<77.72;
    screen.classList.toggle('iris',iris);
    if(iris){
      const radius=Math.hypot(w,h)*.58*clamp(Math.abs(t-77.142)/.57);
      pen.fillStyle='#0f203d';pen.beginPath();pen.rect(0,0,w,h);pen.arc(w/2,h*.45,radius,0,Math.PI*2);pen.fill('evenodd');
    }
    pen.restore();
  };
})();
