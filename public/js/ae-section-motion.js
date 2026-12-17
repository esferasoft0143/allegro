/* Gesture-stepped reveals and reversible portfolio; hero unchanged. */
(function(){
'use strict';
const root=document.querySelector('body.hesper-page main.ae-home');
if(!root||!Element.prototype.animate)return;
// Tablets (768–1024px) get the static, no-scroll-effect layout (same path as reduced motion):
// pinned scenes there left large empty bands above and below the content.
const reducedMQ=matchMedia('(prefers-reduced-motion: reduce)'),tabletMQ=matchMedia('(min-width:768px) and (max-width:1024px)');
const reduced={get matches(){return reducedMQ.matches||tabletMQ.matches},addEventListener(t,f){reducedMQ.addEventListener(t,f);tabletMQ.addEventListener(t,f)}};
const desktop=matchMedia('(min-width: 901px)');
const clamp=x=>Math.max(0,Math.min(1,x));
const jobs=[];
function add(el,frames,delay=0,anchor=el){
 const a=el.animate(frames,{duration:1000,fill:'both',easing:'linear'});a.pause();
 jobs.push({el,a,delay,anchor});
}
const rise=[{opacity:0,translate:'0 64px'},{opacity:1,translate:'0 0'}];
const lateral=[{opacity:0,translate:'min(9vw, 110px) 0'},{opacity:1,translate:'0 0'}];
const headings=[];
function textGroup(h){
 const group=h.closest('.ae-heading')||h;
 const animations=[];
 const kicker=group.querySelector('.ae-kicker');
 let delay=0;
 function stage(el,frames,duration,start){
  const a=el.animate(frames,{duration,delay:start,fill:'both',easing:'linear'});
  a.pause();a.currentTime=0;animations.push({a,end:start+duration});
 }
 const reveal=[{opacity:0,translate:'0 18px'},{opacity:1,translate:'0 0'}];
 if(kicker&&kicker.textContent.trim()){stage(kicker,reveal,300,0);delay=300;}
 const headingStart=delay;
 const original=h.textContent;
 if(!h.children.length&&original.trim()){
  h.setAttribute('aria-label',original);h.replaceChildren();
  const segment=typeof Intl.Segmenter==='function'?new Intl.Segmenter(undefined,{granularity:'grapheme'}):null;
  original.split(/(\s+)/).forEach(w=>{if(!w.trim()){h.append(document.createTextNode(w));return;}
   const word=document.createElement('span');word.className='ae-typing-word';word.setAttribute('aria-hidden','true');
   const letters=segment?Array.from(segment.segment(w),x=>x.segment):Array.from(w);
   letters.forEach(letter=>{const span=document.createElement('span');span.className='ae-motion-letter';span.textContent=letter;word.append(span);stage(span,[{opacity:0},{opacity:1}],1,delay);delay+=38;});h.append(word);
  });
 }else{stage(h,reveal,400,delay);delay+=400;}
 const content=[...group.querySelectorAll('p')];
 if(group!==h){let next=group.nextElementSibling;while(next&&next.matches('p')){content.push(next);next=next.nextElementSibling;}}

 if(group.closest('#book'))content.push(...root.querySelectorAll('#book .ae-contact > *'));
 [...new Set(content)].forEach((el,i)=>stage(el,reveal,420,headingStart+60+i*65));
 headings.push({h,group,animations,active:false});
}
root.querySelectorAll('.ae-section .ae-heading h2, .ae-strength-title').forEach(h=>{if(!h.closest('#story, #book'))textGroup(h);});
const sequences=[];
function sequence(selector){
 const items=Array.from(root.querySelectorAll(selector));
 if(!items.length)return;
 const animations=items.map(el=>{const a=el.animate(rise,{duration:1000,fill:'both',easing:'cubic-bezier(.22,1,.36,1)'});a.pause();a.currentTime=0;a._target=0;return a;});
 sequences.push({items,animations,count:0,section:items[0].closest("section"),forward:false});
}
// About Us: pinned, native-scroll timeline; no wheel capture or scrollTo.
const story=root.querySelector('#story'), satellite=story?.querySelector('.ae-story-satellite'), storyCopy=story?.querySelector('.ae-about > div');
const storyWrap=story?.querySelector('.ae-wrap'), storyHeading=story?.querySelector('.ae-heading');
const storyStages=[storyHeading?.querySelector('.ae-kicker'),storyHeading?.querySelector('h2'),storyCopy?.querySelector('.ae-story-content'),storyCopy?.querySelector(':scope > .ae-link')].filter(Boolean);
let storyTravel=0, storyTop=0;
// Each element has its own one-way reveal state. No reset on scroll or resize.
const storyRevealed=storyStages.map(()=>false);
const storyAnimations=storyStages.map(()=>null);
function revealStoryStage(i,instant=false,delay=0){
 const el=storyStages[i];
 if(storyRevealed[i])return;
 storyRevealed[i]=true;
 el.classList.add('ae-story-revealed');
 storyPhase(el,1,0);
 if(!instant){
  const a=el.animate([{opacity:0,translate:'0 20px'},{opacity:1,translate:'0 0'}],{duration:360,delay,fill:'backwards',easing:'cubic-bezier(.22,1,.36,1)'});
  storyAnimations[i]=a;
  a.onfinish=()=>{if(storyAnimations[i]===a)storyAnimations[i]=null;};
 }
}
function storyPhase(el,opacity,y){
 el.style.opacity=String(opacity);el.style.translate=`0 ${y}px`;
 el.style.visibility=opacity<=0?'hidden':'visible';
 el.style.pointerEvents=opacity<=0?'none':'';
}
const smoothStory=x=>{x=clamp(x);return x*x*(3-2*x);};
if(storyWrap&&satellite&&storyCopy&&storyHeading){
 story.classList.add('ae-story-timeline');
 if(!reduced.matches)storyStages.forEach(el=>{el.classList.add('ae-story-stage');storyPhase(el,0,20);});
}
function measureStory(){
 if(!story?.classList.contains('ae-story-timeline'))return;
 storyTop=Math.min(innerHeight*.25,Math.ceil(document.querySelector('header.top')?.getBoundingClientRect().bottom||0)+10);
 const fold=Math.max(1,innerHeight-storyTop);
 story.style.setProperty('--story-top',storyTop+'px');
 story.style.setProperty('--story-fold',fold+'px');
 // Measure the complete text at its pinned width before enabling the scene.
 story.classList.toggle('ae-story-pinned',!reduced.matches);
 const compact=innerWidth<=900;
 const padding=parseFloat(getComputedStyle(storyWrap).paddingTop)||0;
 const satelliteRoom=compact?satellite.offsetHeight+20:0;
 const active=!reduced.matches&&storyCopy.offsetHeight+padding*2+satelliteRoom+18<=fold;
 story.classList.toggle('ae-story-pinned',active);
 storyTravel=active?Math.round(fold*1.8):0;
 story.style.setProperty('--story-travel',storyTravel+'px');
}
function drawStory(vh,y){
 if(!story?.classList.contains('ae-story-timeline'))return;
 const r=story.getBoundingClientRect(), pinned=story.classList.contains('ae-story-pinned');
 const p=pinned?clamp((storyTop-r.top)/Math.max(1,storyTravel)):clamp((vh*.85-r.top)/Math.max(1,Math.min(r.height,vh*.85)));
 // A section that has not entered the viewport must remain fully hidden.
 // Native scrolling advances four independently spaced stops; nothing resets on exit.
 const stops=[.10,.30,.52,.74];
 const startLine=vh*.76;
 const naturalTravel=Math.max(1,Math.min(r.height+startLine-Math.max(storyTop+30,vh*.26),vh*1.18));
 const revealProgress=pinned?p:clamp((startLine-r.top)/naturalTravel);
 const focusIndex=storyStages.findIndex(el=>el.contains(document.activeElement));
 if(reduced.matches){storyStages.forEach((el,i)=>revealStoryStage(i,true));}
 else if(r.top<vh && (pinned?r.top<=storyTop:r.top<=startLine) || r.bottom<=storyTop || focusIndex>=0){
  let newlyVisible=0;
  storyStages.forEach((el,i)=>{
   if(storyRevealed[i])return;
   const reached=revealProgress>=stops[i] || focusIndex>=i || r.bottom<=storyTop;
   if(reached)revealStoryStage(i,false,newlyVisible++*160);
  });
 }
 if(reduced.matches)return;
 const motion=smoothStory(p/.65), wide=innerWidth>900;
 const earthMotion=smoothStory(p);
 story.style.setProperty('--story-earth-x',((earthMotion-.5)*storyWrap.clientWidth*.10)+'px');
 story.style.setProperty('--story-earth-y',((.5-earthMotion)*Math.min(storyWrap.clientHeight,vh)*.12)+'px');
 satellite.style.setProperty('--story-x',((wide&&pinned?storyWrap.clientWidth*.24:storyWrap.clientWidth*.025)*motion)+'px');
 satellite.style.setProperty('--story-y',((wide?0:-12)*motion)+'px');
 satellite.style.setProperty('--story-scale',String(.68+.16*motion));
 satellite.style.setProperty('--story-rotate',(-8+16*motion)+'deg');
 satellite.style.opacity="1";
}

sequence('#capabilities .ae-domain');
sequence('#why-allegro .ae-card');
sequence('#engineering-support .ae-engineering-list > article');
// Partner grid is static; retain the existing heading/content sequence without hiding logos.
const shell=root.querySelector('#experience .ae-slider-shell'),track=shell?.querySelector('.ae-track');
let runway,pinGroup,max=0,top=0,enabled=false,pending=false;
if(track){runway=document.createElement('div');runway.className='ae-motion-runway';const wrap=shell.parentElement; const heading=wrap.querySelector(':scope > .ae-heading'), action=wrap.querySelector(':scope > .ae-page-action'); pinGroup=document.createElement('div');pinGroup.className='ae-portfolio-pin-group';wrap.insertBefore(runway,heading||shell);runway.append(pinGroup);if(heading)pinGroup.append(heading);pinGroup.append(shell);if(action)pinGroup.append(action);}
// Contact-only pinned scene. Native scroll, no wheel interception.
const contact=root.querySelector(':scope > #book');
const contactWrap=contact?.querySelector(':scope > .ae-wrap');
const contactHeading=contactWrap?.querySelector('.ae-heading');
const contactCopy=contactWrap?.querySelector('.ae-contact');
const contactFrame=contactWrap?.querySelector('.ae-contact-frame');
let contactTop=0,contactTravel=0;
function measureContact(){
 if(!contactWrap||!contactHeading||!contactCopy)return;
 contactTop=Math.min(innerHeight*.25,Math.ceil(document.querySelector('header.top')?.getBoundingClientRect().bottom||0)+10);
 const fold=Math.max(1,innerHeight-contactTop);
 const phone=innerWidth<=600;
 const earthSpace=phone?Math.min(250,Math.max(140,innerWidth*.58)):0;
 const frameHeight=contactFrame?.offsetHeight || contactHeading.offsetHeight+contactCopy.offsetHeight;
 const active=!reduced.matches&&fold>=frameHeight+64+(phone?earthSpace+16:0);
 contactTravel=active?Math.round(fold*.85):0;
 contact.classList.toggle('ae-contact-pinned',active);
 contact.style.setProperty('--contact-top',contactTop+'px');
 contact.style.setProperty('--contact-fold',fold+'px');
 contact.style.setProperty('--contact-travel',contactTravel+'px');
}
function drawContact(){
 if(!contactWrap||!contactHeading||!contactCopy)return;
 const active=contact.classList.contains('ae-contact-pinned');
 const p=active?clamp((contactTop-contact.getBoundingClientRect().top)/Math.max(1,contactTravel)):1;
 const phone=innerWidth<=600;
 // Short phones use natural scroll instead of clipping the text or freezing Earth.
 const mobileProgress=!active&&!reduced.matches?clamp((innerHeight-contact.getBoundingClientRect().top)/(innerHeight*.85)):p;
 const earthProgress=smoothStory(mobileProgress);
 const compact=contactWrap.clientWidth<=900;
 contactWrap.style.setProperty('--contact-earth-x',(phone?(.035-earthProgress*.05):((compact?.12:.24)-earthProgress*(compact?.06:.09)))*contactWrap.clientWidth+'px');
 contactWrap.style.setProperty('--contact-earth-r',(-7+earthProgress*14)+'deg');
 contactWrap.style.setProperty('--contact-earth-tilt',(12-earthProgress*12)+'deg');
 contactWrap.style.setProperty('--contact-earth-scale',String((compact?.68:.72)+earthProgress*(compact?.36:.52)));
 // Contact text stays visible throughout the Earth scroll animation.
}
function measure(){
 measureStory();measureContact();
 if(!track){request();return;}
 enabled=!reduced.matches&&pinGroup.offsetHeight+100<innerHeight;
 track.classList.toggle("ae-portfolio-entry",enabled);
 max=Math.max(0,track.scrollWidth-track.clientWidth);
 enabled=enabled&&max>5;
 runway.classList.toggle('ae-motion-pinned',enabled);
 top=Math.max(76,(innerHeight-pinGroup.offsetHeight)/2);
 runway.style.setProperty('--ae-pin-top',top+'px');
 runway.style.height=enabled?(pinGroup.offsetHeight+max)+'px':'';
 request();
}
let previousY=window.scrollY;
let wheelMode=false,lastWheel=0,gestureConsumed=false;
function setItem(o,i,visible,instant=false){const a=o.animations[i],target=visible?1000:0;if(instant){a.pause();a.currentTime=target;a._target=target;return;}if(a._target===target)return;a._target=target;a.playbackRate=visible?1.7:-2.5;a.play();}
function showAll(o){o.count=o.items.length;o.items.forEach((_,i)=>setItem(o,i,true,true));}
function reset(o){o.count=0;o.items.forEach((_,i)=>setItem(o,i,false,true));}
function draw(){pending=false;
 const y=window.scrollY,up=y<previousY-1;previousY=y;const vh=innerHeight;
 drawStory(vh,y);drawContact();
 if(enabled){const p=clamp((top-runway.getBoundingClientRect().top)/max);track.scrollLeft=p*max;}
 sequences.forEach(o=>{
  const r=o.section.getBoundingClientRect();
  if(reduced.matches){showAll(o);return;}
  if(r.top>=vh+80){if(o.count)reset(o);return;}
  if(r.bottom<=0){showAll(o);return;}
  if(up&&!wheelMode&&r.top<vh&&r.bottom>0){showAll(o);return;}
  if(!wheelMode){while(o.count<o.items.length&&o.items[o.count].getBoundingClientRect().top<vh*.65)o.count++;}
  o.items.forEach((el,i)=>setItem(o,i,i<o.count||el.contains(document.activeElement)));
 });
 headings.forEach(o=>{
  const r=o.group.getBoundingClientRect();
  if(reduced.matches||o.group.contains(document.activeElement)||(!o.active&&r.bottom<=0)){
   o.animations.forEach(({a,end})=>{a.pause();a.currentTime=end;});o.active=true;return;
  }
  if(!o.active&&r.top<vh*.78&&r.bottom>0){o.active=true;o.animations.forEach(({a})=>{a.currentTime=0;a.play();});}
  // Never reset or interrupt a text sequence after it has started.

 });
 jobs.forEach(({el,a,delay,anchor})=>{
 const r=anchor.getBoundingClientRect();const p=clamp(((vh*.68-r.top)/(Math.min(r.height, vh*.25)+vh*.18)-delay)/(1-delay));
 a.currentTime=(reduced.matches||el.contains(document.activeElement)?1:p)*1000;
 });
}
function wheel(e){
 if(reduced.matches||e.ctrlKey||Math.abs(e.deltaX)>Math.abs(e.deltaY)||!e.deltaY||!e.cancelable)return;
 if(e.target.closest?.('header, input, textarea, select, [contenteditable], [data-lenis-prevent]'))return;
 const now=performance.now();if(now-lastWheel>180)gestureConsumed=false;lastWheel=now;wheelMode=true;
 if(e.deltaY<0){gestureConsumed=false;sequences.forEach(o=>{const r=o.section.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)showAll(o);});request();return;}
 const o=sequences.find(o=>{const r=o.section.getBoundingClientRect();return r.top<innerHeight*.55&&r.bottom>innerHeight*.45;});
 if(!o||o.count>=o.items.length)return;
 const item=o.items[o.count],r=item.getBoundingClientRect();
 if(r.top>innerHeight*.85)return;
 e.preventDefault();e.stopImmediatePropagation();
 if(gestureConsumed)return;
 gestureConsumed=true;o.count++;setItem(o,o.count-1,true);request();
}
window.addEventListener('wheel',wheel,{capture:true,passive:false});
window.addEventListener('pointerdown',()=>{wheelMode=false;request();},{passive:true});
window.addEventListener('touchstart',()=>{wheelMode=false;request();},{passive:true});
window.addEventListener('keydown',()=>{wheelMode=false;request();});
function request(){if(!pending){pending=true;requestAnimationFrame(draw);}}
if(track){
 // In pinned mode arrows advance the vertical timeline, not a competing horizontal animation.
 shell.addEventListener('click',e=>{const b=e.target.closest('[data-ae-dir]');if(!b||!enabled)return;e.stopPropagation();const step=track.firstElementChild?.getBoundingClientRect().width||track.clientWidth;const target=clamp((track.scrollLeft+Number(b.dataset.aeDir)*(step+20))/max)*max;window.scrollTo({top:window.scrollY+runway.getBoundingClientRect().top-top+target,behavior:'smooth'});},true);
 if(window.ResizeObserver){const observer=new ResizeObserver(measure);observer.observe(track);observer.observe(pinGroup);}
}
window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',measure,{passive:true});root.addEventListener('focusin',request);reduced.addEventListener('change',()=>{measure();request();});desktop.addEventListener('change',measure);document.fonts?.ready.then(measure);measure();request();
})();
