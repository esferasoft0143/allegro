(()=>{const header=document.querySelector('header.top');const sections=document.querySelectorAll('body.hesper-page .ae-home > .ae-reference');const measure=()=>{const height=header?Math.ceil(header.getBoundingClientRect().bottom)+10:0;sections.forEach(s=>s.style.setProperty('--ref-top',height+'px'));};measure();window.addEventListener('resize',measure,{passive:true});})();

(()=>{
 const root=document.getElementById('capabilities');if(!root)return;const find=s=>Array.from(root.querySelectorAll(s));
 const rows=find('.ae-i-item button'),details=find('.ae-i-detail'),shots=find('.ae-i-shot'),ticks=find('.ae-i-tick'),counter=root.querySelector('output'),bar=root.querySelector('.ae-i-track i');
 if(!root||!rows.length)return; const count=rows.length,last=Math.max(1,count-1);
 const reduceMQ=matchMedia('(prefers-reduced-motion: reduce)'),tabletMQ=matchMedia('(min-width:768px) and (max-width:1024px)'),reduce={get matches(){return reduceMQ.matches||tabletMQ.matches},addEventListener(t,f){reduceMQ.addEventListener(t,f);tabletMQ.addEventListener(t,f)}},desktop=matchMedia('(min-width:901px) and (min-height:760px)');
 let scroll,tween,active=-1,position=0;
 const gs=window.gsap,st=window.ScrollTrigger;
 const clamp=x=>Math.min(1,Math.max(0,x)),smooth=x=>x*x*(3-2*x);
 function show(p){
  position=p;const next=Math.round(p);
  if(next!==active){
   active=next;counter.textContent=String(next+1).padStart(2,'0')+' / '+String(count).padStart(2,'0');
   rows.forEach((b,i)=>{b.setAttribute('aria-expanded',i===next);details[i].setAttribute('aria-hidden',i!==next);shots[i].setAttribute('aria-hidden',i!==next)})
  }
  bar.style.transform='scaleX('+((1+p)/count)+')';
  shots.forEach((shot,i)=>{
   const reveal=i?smooth(clamp((p-i+.82)/.64)):1;
   const weight=1-smooth(clamp((Math.abs(i-p)-.18)/.64));
   shot.style.clipPath='inset('+(100-100*reveal)+'% 0 0 0)';
   shot.firstElementChild.style.transform=reduce.matches?'none':'scale('+(1.04+.1*Math.min(1,Math.abs(i-p)))+') translateY('+Math.max(-5,Math.min(5,(i-p)*5))+'%)';
   details[i].style.height=weight===1?'auto':weight*(details[i].firstElementChild?.offsetHeight||0)+'px';
   details[i].style.opacity=clamp(weight*1.7-.35);
   ticks[i].style.transform='scaleX('+weight+')'
  })
 }
 function choose(i){
  tween?.kill();i=(i+count)%count;
  if(scroll){const y=scroll.start+(scroll.end-scroll.start)*i/last;window.__lenis ? window.__lenis.scrollTo(Math.max(0,y),{duration:.65}) : window.scrollTo({top:Math.max(0,y),behavior:'smooth'});return}
  if(reduce.matches||!gs){show(i);return}
  const v={p:position};tween=gs.to(v,{p:i,duration:.62,ease:'power2.inOut',onUpdate:()=>show(v.p)})
 }
 rows.forEach((b,i)=>{b.onclick=()=>choose(i);b.onkeydown=e=>{let n=({ArrowDown:i+1,ArrowUp:i-1,Home:0,End:count-1})[e.key];if(n===undefined)return;e.preventDefault();rows[(n+count)%count].focus({preventScroll:true});choose(n)}});
 find('.ae-i-buttons button').forEach((b,i)=>b.onclick=()=>choose(active+(i?1:-1)));
 root.classList.add('ae-i-ready');
 function setup(){
  tween?.kill();scroll?.kill();scroll=null;
  const wide=desktop.matches&&!reduce.matches&&!!st&&!!gs&&count>1;
  root.classList.toggle('ae-i-scroll',wide);show(Math.round(position));
  const shell=root.querySelector('.ae-i-shell'); const available=innerHeight-(parseFloat(getComputedStyle(root).getPropertyValue('--ref-top'))||0); const list=root.querySelector('.ae-i-list'); const head=root.querySelector('.ae-i-header'); const maxDetail=Math.max(...details.map(d=>d.firstElementChild?.offsetHeight||0)); const rowHeight=rows.reduce((sum,b)=>sum+b.offsetHeight,0); if(wide && Math.max(rowHeight+maxDetail,root.querySelector('.ae-i-gallery').offsetHeight)+head.offsetHeight+80>available){root.classList.remove('ae-i-scroll');} 
  if(root.classList.contains('ae-i-scroll')){
   gs.registerPlugin(st);
   const offset=()=>parseFloat(getComputedStyle(root).getPropertyValue('--ae-top'));
   scroll=st.create({trigger:root,start:()=>'top '+offset()+'px',end:'bottom bottom',invalidateOnRefresh:true,onUpdate:s=>show(s.progress*(count-1)),onRefresh:s=>show(s.progress*(count-1))});
   show(scroll.progress*(count-1))
  }
  if(st)st.refresh()
 }
 setup();reduce.addEventListener('change',setup);desktop.addEventListener('change',setup);
})();



(()=>{
 const section=document.querySelector('#experience');if(!section)return;const frames=[...section.querySelectorAll('.pf-frame')],tabs=[...section.querySelectorAll('.pf-nav button')],controls=[...section.querySelectorAll('.pf-controls button')],meter=section.querySelector('.pf-meter i');
 if(!frames.length)return;
 // Use the original WordPress product image exclusively; retain scroll transitions.
 if(!window.gsap||!window.ScrollTrigger)return;
 gsap.registerPlugin(ScrollTrigger);
 gsap.matchMedia().add({desktop:'(min-width:1001px) and (min-height:720px)',reduceMotion:'(prefers-reduced-motion:reduce)',tablet:'(min-width:768px) and (max-width:1024px)',base:'all'},ctx=>{
 // Tablets use the static layout with no scroll effects, like reduced motion.
 const {desktop}=ctx.conditions,reduce=ctx.conditions.reduceMotion||ctx.conditions.tablet;
 if(!desktop||reduce||frames.length<2){
   frames.forEach((frame,i)=>{
     const art=frame.querySelector('.pf-art');
     if(reduce)return;
     gsap.fromTo(art,{scale:.86,y:30},{scale:1,y:0,ease:'none',scrollTrigger:{trigger:frame,start:'top bottom',end:'center center',scrub:true}});

   });
   return;
 }
 section.classList.add('pf-live');
 let index=-1,active=0;
 const count=frames.length,progress={value:0};
 function update(){
  let pos=progress.value;active=Math.max(0,Math.min(count-1,Math.round(pos)));
  if(index!==active){
    tabs.forEach((b,i)=>b.setAttribute('aria-current',String(i===active)));
    controls[0].disabled=!active;controls[1].disabled=active===count-1;index=active;
  }
  meter.style.transform='scaleX('+((1+pos)/count)+')';
  frames.forEach((f,i)=>{
   const delta=i-pos,dist=Math.abs(delta),q=Math.min(1,Math.max(0,(dist-.17)/.66));
   f.style.visibility=q===1?'hidden':'visible';
   f.setAttribute('aria-hidden',String(i!==active));
   if(q===1)return;
   const sign=Math.sign(delta),copy=f.querySelector('.pf-copy'),art=f.querySelector('.pf-art');
   copy.style.transform='translateY('+sign*q*90+'px)';
   copy.style.opacity=Math.max(0,1-2*q);
   art.style.transform='translate('+sign*q*78+'%,'+q*18+'%) scale('+(1-q*.4)+')';
   art.style.opacity=1-q;

  })
 }
 const anim=gsap.to(progress,{value:count-1,ease:'none',onUpdate:update,scrollTrigger:{trigger:section,start:()=> 'top '+parseFloat(getComputedStyle(section).getPropertyValue('--ref-top'))+'px',end:'bottom bottom',scrub:true,invalidateOnRefresh:true,onRefresh:update}});
 function jump(i){const st=anim.scrollTrigger;const y=st.start+(st.end-st.start)*i/Math.max(1,count-1);window.__lenis?window.__lenis.scrollTo(y,{immediate:true}):window.scrollTo({top:y,behavior:'instant'})}
 tabs.forEach((b,i)=>b.onclick=()=>jump(i));controls.forEach((b,i)=>b.onclick=()=>jump(Math.max(0,Math.min(count-1,active+(i?1:-1)))));
 update();
 return ()=>{section.classList.remove('pf-live');frames.forEach(f=>{f.removeAttribute('aria-hidden');[f,f.querySelector('.pf-copy'),f.querySelector('.pf-art')].forEach(el=>el.removeAttribute('style'))});[...tabs,...controls].forEach(b=>b.onclick=null)}
 });
 ScrollTrigger.refresh();
})();



(()=>{
 const section=document.getElementById('oem-partners');if(!section)return;
 const get=q=>Array.from(section.querySelectorAll(q));
 const logos=get('.oem-brand'),names=get('.oem-controls button'),lines=get('.oem-spoke'),dots=get('.oem-traveller'),sky=get('.oem-sky')[0];
 const space=section.querySelector('.oem-space'),stage=section.querySelector('.oem-stage'),wrap=section.querySelector('.oem-wrap'),controls=section.querySelector('.oem-controls');
 if(!logos.length||!sky||!space||!stage||!wrap||!controls)return;
 const count=logos.length,last=Math.max(1,count-1);
 const reducedMQ=matchMedia('(prefers-reduced-motion: reduce)'),tabletMQ=matchMedia('(min-width:768px) and (max-width:1024px)'),reduced={get matches(){return reducedMQ.matches||tabletMQ.matches},addEventListener(t,f){reducedMQ.addEventListener(t,f);tabletMQ.addEventListener(t,f)}},large=matchMedia('(min-width:951px) and (min-height:760px)');
 let current=0,lastAuto=-1,pinned=false,move=null,raf=0,layoutFrame=0;
 const clamp=x=>Math.min(1,Math.max(0,x));
 // Original reference trajectory, scale, ring angle, spoke and traveller geometry.
 function place(value){
   current=value;const a=Math.round(value);
   sky.style.transform='rotate('+(-value*17)+'deg)';
   logos.forEach((logo,i)=>{
     const angle=Math.PI+(i-value)*2*Math.PI/count,dx=Math.cos(angle)*34,dy=Math.sin(angle)*34;
     const focus=Math.max(0,1-Math.abs(value-i)),hit=i===a;
     logo.style.left=(50+dx)+'%';logo.style.top=(50+dy)+'%';
     logo.style.transform='translate(-50%,-50%) scale('+(.86+.34*focus)+')';
     logo.setAttribute('aria-pressed',hit);names[i].setAttribute('aria-pressed',hit);
     names[i].querySelector('i').style.transform='scaleX('+focus+')';
     const path=lines[i];path.setAttribute('x2',50+dx);path.setAttribute('y2',50+dy);path.style.opacity=.2+.8*focus;
     const dist=.28+.48*focus;
     dots[i].setAttribute('cx',50+dx*dist);dots[i].setAttribute('cy',50+dy*dist);dots[i].style.opacity=.25+.75*focus;
   });
 }
 function metrics(){
   const top=parseFloat(getComputedStyle(stage).top)||0;
   const travel=Math.max(1,section.offsetHeight-stage.offsetHeight);
   return {top,travel,rect:section.getBoundingClientRect()};
 }
 function follow(){
   raf=0;
   if(!pinned){
     // Smaller desktops, tablets and phones cannot pin the scene, so turn the orbit as it scrolls
     // through the viewport instead (same dwell and easing as the pinned version).
     if(reduced.matches)return;
     const r=space.getBoundingClientRect(),vh=innerHeight||1;
     // Full turn while the orbit's top travels from 90% to 10% of the viewport height.
     const t=(count-1)*clamp((vh*.9-r.top)/(vh*.8)),k=Math.floor(t),u=clamp((t-k-.12)/.76);
     const value=k+u*u*(3-2*u);
     // Only follow the scroll when it actually moved the orbit, so a tapped logo keeps its selection.
     if(Math.abs(value-lastAuto)>1e-4){lastAuto=value;move?.kill();place(value);}
     return;
   }
   const {top,travel,rect}=metrics();
   // Same reference dwell (12%), rotation window (76%), and smoothstep easing.
   const t=(count-1)*clamp((top-rect.top)/travel),k=Math.floor(t),u=clamp((t-k-.12)/.76);
   const value=k+u*u*(3-2*u);
   if(Math.abs(value-current)>1e-7)place(value);
 }
 function request(){if(!raf)raf=requestAnimationFrame(follow);}
 function select(i){
   move?.kill();
   if(pinned){const {top,travel,rect}=metrics();const y=Math.max(0,window.scrollY+rect.top-top+travel*i/last);
     if(window.__lenis)window.__lenis.scrollTo(y,{duration:.65});else window.scrollTo({top:y,behavior:'smooth'});return;}
   if(reduced.matches||!window.gsap){place(i);return;}
   const v={n:current};move=gsap.to(v,{n:i,duration:.65,ease:'power2.inOut',onUpdate:()=>place(v.n)});
 }
 names.forEach((b,i)=>{
   logos[i].onclick=b.onclick=()=>select(i);
   b.onkeydown=e=>{const next={ArrowLeft:(i+count-1)%count,ArrowRight:(i+1)%count,Home:0,End:count-1}[e.key];if(next===undefined)return;e.preventDefault();names[next].focus({preventScroll:true});select(next)};
 });
 section.classList.add('oem-enabled');
 function setup(){
   layoutFrame=0;
   const wide=large.matches&&count>1&&!reduced.matches;
   const wasPinned=pinned;
   section.classList.toggle('oem-scroll',wide);
   if(wide){
     const cs=getComputedStyle(controls),gap=parseFloat(cs.marginTop)||0;
     const limit=Math.max(1,stage.clientHeight-controls.offsetHeight-gap-8);
     section.style.setProperty('--oem-orbit-limit',limit+'px');
     // Never pin a scene that cannot fit its full WordPress content and controls.
     pinned=wrap.offsetHeight<=stage.clientHeight+1;
   }else pinned=false;
   section.classList.toggle('oem-scroll',pinned);
   if(!pinned)section.style.removeProperty('--oem-orbit-limit');
   if(pinned){move?.kill();follow();}else{if(wasPinned)place(Math.round(current));lastAuto=-1;follow();}
   if(wasPinned!==pinned)window.ScrollTrigger?.refresh();
 }
 function scheduleSetup(){if(!layoutFrame)layoutFrame=requestAnimationFrame(setup);}
 place(0);setup();
 window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',scheduleSetup,{passive:true});
 window.addEventListener('load',scheduleSetup,{once:true});document.fonts?.ready.then(scheduleSetup);
 large.addEventListener('change',scheduleSetup);reduced.addEventListener('change',scheduleSetup);
 // Refresh geometry after other pinned sections or CMS assets change their sizes.
 if(window.ResizeObserver){const observer=new ResizeObserver(request);observer.observe(section);}
 window.ScrollTrigger?.addEventListener('refresh',request);
})();


window.addEventListener('load',()=>window.ScrollTrigger?.refresh());document.fonts?.ready.then(()=>window.ScrollTrigger?.refresh());
