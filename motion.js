(() => {
const q=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s)), root=document.documentElement;
const reduced=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const make=(tag,cls,text='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=text;return el};
const nav=q('nav.navbar-main'), menu=q('.navbar-start'), toggle=make('button','night');
q('.navbar-end')?.prepend(toggle);
const night=()=>root.dataset.night==='true';
function label(){toggle.textContent=night()?'☀':'☾';toggle.title=night()?'切换到日间':'切换到夜间';toggle.setAttribute('aria-label',toggle.title)}
label();toggle.onclick=()=>{
 const update=()=>{root.dataset.night=String(!night());try{localStorage.night=root.dataset.night}catch{}label()};
 if(!document.startViewTransition||reduced())return update();
 const r=toggle.getBoundingClientRect(),x=r.left+r.width/2,y=r.top+r.height/2;
 root.classList.add('reveal');const t=document.startViewTransition(update);
 t.ready.then(()=>root.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${Math.ceil(Math.hypot(innerWidth,innerHeight))}px at ${x}px ${y}px)`]},{duration:480,easing:'ease-out',pseudoElement:'::view-transition-new(root)'})).catch(()=>{});
 t.finished.finally(()=>root.classList.remove('reveal'));
};
if(menu){const bar=make('span','runner');menu.append(bar);const move=a=>{bar.style.width=(a?.offsetWidth||0)+'px';bar.style.transform=`translateX(${a?.offsetLeft||0}px)`};const reset=()=>move(menu.querySelector('.is-active'));for(const a of menu.querySelectorAll('a')){a.onmouseenter=a.onfocus=()=>move(a);a.onblur=reset}menu.onmouseleave=reset;addEventListener('resize',reset);document.fonts.ready.then(reset);reset()}
const avatar=q('img.avatar'), pet=make('button','pet'), bubble=make('output','');let idle,hide,count=0,last=0;
if(avatar&&q('#kitty')){
 pet.append(q('#kitty').content.cloneNode(true),bubble);
 if(location.hostname==='127.0.0.1'){
  const bg=pet.querySelector('svg rect'), original=bg.getAttribute('fill');
  const preview=()=>bg.setAttribute('fill',({'#mist':'#dedfe1','#cloud':'#d6e2ec'})[location.hash]||original);
  addEventListener('hashchange',preview);preview();
 }
 pet.setAttribute('aria-label','点一下小猫');avatar.replaceWith(pet);
 function wake(){pet.classList.remove('asleep');clearTimeout(idle);idle=setTimeout(()=>pet.classList.add('asleep'),60000)}
 for(const e of ['pointermove','keydown','scroll','pointerdown'])addEventListener(e,wake,{passive:true});idle=setTimeout(()=>pet.classList.add('asleep'),60000);
 pet.onclick=()=>{wake();const now=Date.now();count=now-last<900?count+1:1;last=now;
 if(!reduced()){
  pet.querySelector('.tail')?.animate([{transform:'rotate(0deg)'},{transform:'rotate(16deg)'},{transform:'rotate(-10deg)'},{transform:'rotate(0deg)'}],{duration:620,easing:'ease-in-out'});
  pet.querySelector('.hat')?.animate([{transform:'none'},{transform:'translateY(-11px)'},{transform:'translateY(1px)'},{transform:'none'}],{duration:410});
 }
 const lines=['你也在摸鱼吗？','又有一个想法。','今天写点什么？','代码在跑，我在睡觉。'];bubble.textContent=count>=5?'帽子都要掉了。':lines[Math.floor(Math.random()*lines.length)];clearTimeout(hide);hide=setTimeout(()=>bubble.textContent='',3000)};
}
const dialog=make('dialog','');dialog.id='nap';dialog.innerHTML='<img src="/cat.svg" alt="">Nexuzzz0 is sleeping…<br>有些问题，睡醒了再解决。<small>点击或按任意键醒来</small>';document.body.append(dialog);dialog.onclick=()=>dialog.close();let keys='',stamp=0;
addEventListener('keydown',e=>{if(dialog.open){e.preventDefault();dialog.close();return}if(e.isComposing||e.repeat||e.target.closest('input,textarea,select,[contenteditable]'))return;
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'&&q('button.search')){e.preventDefault();q('button.search').click();return}
 if(e.ctrlKey||e.metaKey||e.altKey)return;keys=(Date.now()-stamp>900?'':keys)+e.key.toLowerCase();stamp=Date.now();keys=keys.slice(-3);if(keys==='zzz'){keys='';dialog.showModal()}});
const notes=all('article .title a[href^="/posts/"]');for(const a of notes){const article=a.closest('article');article.closest('.card')?.classList.add('note');const link=make('a','read-note',article.querySelector('.byline')?.textContent.includes('旧文摘要')?'查看摘要':'阅读全文');link.href=a.href;article.append(link)}
const now=q('[data-type=now] .card-content');if(now)now.insertAdjacentHTML('beforeend','<details class="log"><summary>小站足迹</summary>2026.12　重新搭建博客<br>2024.12　更新技术笔记<br>2023.11　创建主页</details>');
const since=make('div','since'), random=make('button','wander','随机逛逛');since.append(`自 2023.11.21 起，已走过 ${Math.floor((Date.now()-Date.parse('2023-11-21T00:00:00+08:00'))/86400000)} 天 · `,random);(q('footer')||document.body).append(since);random.disabled=true;
fetch('/entries.json').then(r=>r.json()).then(posts=>{const choices=posts.filter(p=>p.url!==location.pathname);random.disabled=!choices.length;random.onclick=()=>location.assign(choices[Math.floor(Math.random()*choices.length)].url);
 for(const tag of all('a.tags.has-addons')){const mark=on=>notes.forEach(a=>a.closest('.card')?.classList.toggle('match',on&&posts.some(p=>p.url===a.pathname&&p.tags.some(t=>decodeURI(t)===decodeURI(tag.pathname)))));tag.onmouseenter=tag.onfocus=()=>mark(true);tag.onmouseleave=tag.onblur=()=>mark(false)}}).catch(()=>random.hidden=true);
const article=q('article .content'),meter=make('div','meter');let prev=scrollY;
if(article&&!notes.length){document.body.append(meter);const hs=article.querySelectorAll('h2,h3');if(hs.length>=3){const toc=make('div','log');hs.forEach((h,i)=>{h.id||='part-'+i;const a=make('a','',h.textContent);a.href='#'+encodeURIComponent(h.id);toc.append(a,document.createElement('br'))});article.prepend(toc)}}
function scrolling(){if(Math.abs(scrollY-prev)>10){nav?.classList.toggle('away',scrollY>120&&scrollY>prev);prev=scrollY}if(meter.isConnected){const r=article.getBoundingClientRect();meter.style.width=r.height>innerHeight?Math.min(100,Math.max(0,-100*r.top/(r.height-innerHeight)))+'%':'0'}}
addEventListener('scroll',scrolling,{passive:true});addEventListener('resize',scrolling);scrolling();
if(article && /^\/(posts\/|thoughts\/)/.test(location.pathname) && !notes.length){
 const btn=make('button','read-switch','专注阅读');btn.type='button';btn.setAttribute('aria-pressed','false');
 q('.column-main').prepend(btn);
 function reading(on){document.body.classList.toggle('reading',on);btn.textContent=on?'退出专注':'专注阅读';btn.setAttribute('aria-pressed',String(on));scrolling()}
 btn.onclick=()=>reading(!document.body.classList.contains('reading'));
 addEventListener('keydown',e=>{if(e.key==='Escape'&&!dialog.open&&!q('.searchbox.show')&&!e.target.closest('input,textarea')&&document.body.classList.contains('reading'))reading(false)});
}
if(q('.cat-test')){const box=q('.cat-test'),btn=make('button','wander','换一顶帽子');const svg=q('#kitty').content.cloneNode(true).querySelector('svg');svg.removeAttribute('class');svg.style.cssText='max-width:100%;aspect-ratio:1;border-radius:50%';svg.id='lab-cat';const size=q('#cat-size');const scale=()=>svg.style.width=size.value+'px';scale();size.addEventListener('input',scale);q('#mini-cat').hidden=true;box.querySelector('.sample').append(svg);let n=0;btn.onclick=()=>svg.querySelector('.hat').setAttribute('fill',['#e4d487','#91b9ef','#e69880','#98c9af'][++n%4]);box.append(btn)}
})();
