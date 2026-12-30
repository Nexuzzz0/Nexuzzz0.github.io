(()=>{
 const one=s=>document.querySelector(s),reduce=matchMedia('(prefers-reduced-motion: reduce)');
 for(const el of document.querySelectorAll('.card.note,nav.navbar-main')){
  el.addEventListener('pointermove',e=>{if(reduce.matches||e.pointerType==='touch')return;const r=el.getBoundingClientRect();el.style.setProperty('--mx',`${e.clientX-r.left}px`);el.style.setProperty('--my',`${e.clientY-r.top}px`)});
 }
 for(const title of document.querySelectorAll('article.article > .title')){
  const path=title.querySelector('a')?.pathname||location.pathname;
  if(path.startsWith('/posts/'))title.style.viewTransitionName='post-'+Array.from(path,ch=>ch.codePointAt(0).toString(16)).join('-');
 }
 const fog=document.createElement('div');fog.className='fog-edge';fog.setAttribute('aria-hidden','true');document.body.append(fog);
 const content=/^\/(posts|thoughts)\//.test(location.pathname)&&one('article .content');
 const ruler=document.createElement('div'),label=document.createElement('span');ruler.className='ruler';ruler.setAttribute('aria-hidden','true');ruler.append(label);
 if(content)document.body.append(ruler);
 let pending=false;
 function update(){pending=false;fog.classList.toggle('on',scrollY>32);if(!content)return;
  const r=content.getBoundingClientRect();ruler.hidden=r.height<=innerHeight;if(ruler.hidden)return;
  const percent=Math.round(Math.min(1,Math.max(0,(80-r.top)/(r.height-innerHeight+80)))*100)+'%';label.style.top=percent;label.textContent=percent;
 }
 function schedule(){if(!pending){pending=true;requestAnimationFrame(update)}}
 addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);if(content&&window.ResizeObserver)new ResizeObserver(schedule).observe(content);update();
 const search=one('.searchbox'),panel=one('.searchbox-container'),trigger=one('button.search');
 if(search&&panel&&trigger)new MutationObserver(()=>{
  if(!search.classList.contains('show')||reduce.matches||!panel.animate)return;
  const a=trigger.getBoundingClientRect(),b=panel.getBoundingClientRect();
  panel.animate([{opacity:0,translate:`${a.left+a.width/2-b.left-b.width/2}px ${Math.max(0,a.top)-b.top}px`,scale:'.18 .45'},{opacity:1,translate:'0 0',scale:'1'}],{duration:300,easing:'cubic-bezier(.2,.8,.25,1)',transformOrigin:'top center'});
 }).observe(search,{attributes:true,attributeFilter:['class']});
})();
