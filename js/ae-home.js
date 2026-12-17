(function(){
'use strict';
const root=document.querySelector('.ae-home'); if(!root)return;
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const track=root.querySelector('.ae-track');
if(track){
 const buttons=root.querySelectorAll('[data-ae-dir]');
 const cards=Array.from(track.children);
 function sync(){const max=Math.max(0,track.scrollWidth-track.clientWidth);buttons.forEach(b=>{b.disabled=Number(b.dataset.aeDir)<0?track.scrollLeft<=2:track.scrollLeft>=max-2;});}
 function move(dir){const start=track.scrollLeft;const base=cards[0].offsetLeft;const offsets=cards.map(c=>c.offsetLeft-base);const max=track.scrollWidth-track.clientWidth;const target=dir>0?(offsets.find(x=>x>start+3)??max):([...offsets].reverse().find(x=>x<start-3)??0);track.scrollTo({left:Math.max(0,Math.min(max,target)),behavior:reduced.matches?'auto':'smooth'});}
 buttons.forEach(b=>b.addEventListener('click',()=>move(Number(b.dataset.aeDir))));
 track.addEventListener('scroll',sync,{passive:true});window.addEventListener('resize',sync,{passive:true});if('ResizeObserver' in window)new ResizeObserver(sync).observe(track);sync();
}
if(!reduced.matches&&'IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('ae-enter');observer.unobserve(entry.target);}}),{threshold:.2});root.querySelectorAll('.ae-heading').forEach(el=>observer.observe(el));}
})();

/* Independent responsive header menu; does not alter cinematic scrolling. */
(function(){
 'use strict';
 const header=document.querySelector('header.top');
 if(!header)return;
 const toggle=header.querySelector('.ae-menu-toggle'),nav=header.querySelector('.ae-mobile-nav');
 if(!toggle||!nav)return;
 function setOpen(open){
  open=Boolean(open);
  header.classList.toggle('ae-menu-open',open);
  toggle.setAttribute('aria-expanded',String(open));
  toggle.setAttribute('aria-label',open?'Close navigation':'Open navigation');
  const label=toggle.querySelector('.ae-menu-label');if(label)label.textContent=open?'Close':'Menu';
  nav.toggleAttribute('inert',!open);
  nav.setAttribute('aria-hidden',String(!open));
 }
 toggle.addEventListener('click',()=>setOpen(toggle.getAttribute('aria-expanded')!=='true'));
 nav.addEventListener('click',e=>{if(e.target.closest('a')){toggle.focus({preventScroll:true});setOpen(false);}});
 document.addEventListener('click',e=>{if(!header.contains(e.target))setOpen(false);});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&toggle.getAttribute('aria-expanded')==='true'){setOpen(false);toggle.focus({preventScroll:true});}});
})();


(function(){
'use strict';
const root=document.querySelector('body.hesper-page .ae-home');
const showcase=root?.querySelector('#experience .ae-portfolio-shell');
if(!showcase)return;
const region=showcase.querySelector('.ae-portfolio-scroll-region');
const sticky=showcase.querySelector('.ae-portfolio-sticky');
const nav=showcase.querySelector('.ae-portfolio-nav');
const navButtons=Array.from(showcase.querySelectorAll('[data-ae-portfolio-item]'));
const panels=Array.from(showcase.querySelectorAll('[data-ae-portfolio-panel]'));
const figures=Array.from(showcase.querySelectorAll('[data-ae-portfolio-figure]'));
const controls=Array.from(showcase.querySelectorAll('[data-ae-portfolio-dir]'));
const progress=showcase.querySelector('.ae-portfolio-progress-fill');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
if(!navButtons.length||!region||!sticky)return;
// Keep the original heading and CTA inside the visible sticky scene.
const wrap=showcase.parentElement;
const heading=wrap.querySelector(':scope > .ae-heading'),action=wrap.querySelector(':scope > .ae-page-action');
if(heading||action){const row=document.createElement('div');row.className='ae-portfolio-heading-row';sticky.prepend(row);if(heading)row.append(heading);if(action)row.append(action);}
let active=-1,travel=0,top=0,pending=false;
const total=navButtons.length;
const clamp=(value,min,max)=>Math.min(max,Math.max(min,value));
function setActive(index){
 index=clamp(index,0,total-1);if(index===active)return;active=index;
 navButtons.forEach((button,i)=>{button.classList.toggle('is-active',i===index);button.setAttribute('aria-pressed',String(i===index));});
 [...panels,...figures].forEach(item=>{const on=Number(item.dataset.aePortfolioPanel??item.dataset.aePortfolioFigure)===index;item.classList.toggle('is-active',on);item.hidden=!on;item.inert=!on;});
 controls.forEach(button=>{const dir=Number(button.dataset.aePortfolioDir);button.disabled=(dir<0&&index===0)||(dir>0&&index===total-1);});
 if(progress)progress.style.width=((index+1)/total*100)+'%';
 // Reveal the selected label within the mobile rail without moving the page.
 const button=navButtons[index];if(nav.scrollWidth>nav.clientWidth){const r=button.getBoundingClientRect(),n=nav.getBoundingClientRect();if(r.left<n.left||r.right>n.right)nav.scrollTo({left:nav.scrollLeft+r.left-n.left-(n.width-r.width)/2,behavior:reduced.matches?'auto':'smooth'});}
}
function sync(){pending=false;if(!travel)return;const rect=region.getBoundingClientRect();setActive(Math.round(clamp((top-rect.top)/travel,0,1)*(total-1)));}
function request(){if(!pending){pending=true;requestAnimationFrame(sync);}}
function measure(){
 const header=document.querySelector('header.top');const headerHeight=header?.getBoundingClientRect().height||0;
 const available=innerHeight-headerHeight-16;const height=Math.ceil(sticky.getBoundingClientRect().height);
 travel=(!reduced.matches&&total>1&&height<=available)?Math.round(Math.max(180,innerHeight*.30)*(total-1)):0;
 top=Math.max(headerHeight+8,(innerHeight-height+headerHeight)/2);
 region.style.setProperty('--portfolio-top',top+'px');region.style.setProperty('--portfolio-height',height+'px');region.style.setProperty('--portfolio-travel',travel+'px');region.classList.toggle('is-pinned',travel>0);request();
}
function go(index){index=clamp(index,0,total-1);if(!travel){setActive(index);return;}
 const target=window.scrollY+region.getBoundingClientRect().top-top+travel*index/(total-1);
 if(window.__lenis&&!reduced.matches)window.__lenis.scrollTo(target,{duration:.65});else window.scrollTo({top:target,behavior:reduced.matches?'auto':'smooth'});
}
navButtons.forEach((button,index)=>button.addEventListener('click',()=>go(index)));
controls.forEach(button=>button.addEventListener('click',()=>go(active+Number(button.dataset.aePortfolioDir))));
window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',measure,{passive:true});reduced.addEventListener('change',measure);
if(window.ResizeObserver)new ResizeObserver(measure).observe(sticky);
document.fonts?.ready.then(measure);setActive(0);measure();
})();
