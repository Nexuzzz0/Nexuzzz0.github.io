(()=>{
 const q=(s,o=document)=>o.querySelector(s),all=(s,o=document)=>Array.from(o.querySelectorAll(s));
 const nav=q('nav.navbar-main'),btn=q('.navbar-toggle'), brand=q('.navbar-logo'),reduce=matchMedia('(prefers-reduced-motion:reduce)');
 const icon=(paths,w=20)=>'<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+paths+'</svg>';
 const icons={
 night:'<path d="M20.8 14A9 9 0 0 1 10 3.2 9 9 0 1 0 20.8 14Z"/><path d="M17 3v5m-2.5-2.5h5"/>',
 day:'<circle cx="12" cy="12" r="4.5"/><path d="M12 1v2.5M12 20.5V23M1 12h2.5M20.5 12H23M4 4l1.8 1.8M18.2 18.2 20 20M4 20l1.8-1.8M18.2 5.8 20 4"/>',
 search:'<circle cx="10.4" cy="10.4" r="7.1"/><path d="m16 16 5.2 5.2"/>',
 menu:'<path d="M3 7.5h18M3 16.5h18"/>',close:'<path d="M5 5l14 14M5 19 19 5"/>',
 archive:'<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11h14V8M10 12h4"/>',
 folder:'<path d="M3 6a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/>',
 tag:'<path d="m3 3 9 .2 9 9-8.8 8.8-9-9Z"/><circle cx="8" cy="8" r="1.25"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 6v6l4 2"/>',
 flower:'<path d="M12 21v-9Q2 13 2 4q10 0 10 8 0-9 10-10 0 11-10 10M6 21h12"/>',
 arrow:'<path d="M3 12h17m-6-6 6 6-6 6"/>'
 };
 const toggle=q('.night');
 const theme=()=>{const dark=document.documentElement.dataset.night==='true';toggle.innerHTML=icon(dark?icons.day:icons.night);};
 theme();new MutationObserver(theme).observe(document.documentElement,{attributes:true,attributeFilter:['data-night']});
 toggle.addEventListener('click',()=>{if(!reduce.matches)toggle.animate([{transform:'rotate(-50deg) scale(.76)'},{transform:'rotate(5deg) scale(1.08)'},{transform:'none'}],{duration:420})});
 q('button.search').innerHTML=icon(icons.search);
 nav.classList.add('ready');
 const small=matchMedia('(max-width:820px)');
 window.IcarusNavbar?.destroy();
 const fold=on=>{nav.classList.toggle('is-open',on);btn.setAttribute('aria-expanded',String(on));btn.innerHTML=icon(on?icons.close:icons.menu)};
 const layout=()=>{nav.classList.toggle('is-collapsed',small.matches);fold(false)};
 layout();small.addEventListener('change',layout);btn.onclick=()=>fold(!nav.classList.contains('is-open'));
 document.addEventListener('pointerdown',e=>{if(nav.classList.contains('is-open')&&!nav.contains(e.target))fold(false)});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('is-open')){fold(false);btn.focus()}});
 q('.navbar-menu').addEventListener('click',e=>{if(e.target.closest('a,.search'))fold(false)});
 q('.searchbox')?.addEventListener('click',e=>{if(e.target===e.currentTarget)q('.searchbox-close').click()});
 const active=q('.navbar-start a.is-active')||q('.navbar-start a[href="/"]');
 function settle(){if(!small.matches&&!q('.navbar-start:hover')){let r=q('.runner');r.style.width=active.offsetWidth+'px';r.style.transform='translateX('+active.offsetLeft+'px)'}}
 new ResizeObserver(settle).observe(q('.navbar-start'));q('.navbar-start').addEventListener('mouseleave',()=>requestAnimationFrame(settle));settle();
 brand.addEventListener('pointermove',e=>{if(reduce.matches)return;let r=brand.getBoundingClientRect(),t=(e.clientX-r.left)/r.width;brand.style.setProperty('--tilt',(t-.5)*14+'deg');brand.style.setProperty('--glow',(1-t)*100+'%');q('.glare').style.transform='translateX('+(17+52*t)+'px)'});
 brand.addEventListener('pointerleave',()=>{brand.removeAttribute('style');q('.glare').style.transform='translateX(0px)'});
 const widgetIcons={now:'clock',tags:'tag',archives:'archive',categories:'folder',github_calendar:'flower'};
 for(let [type,name] of Object.entries(widgetIcons))for(let title of all('[data-type="'+type+'"] .menu-label'))title.insertAdjacentHTML('afterbegin',icon(icons[name],17));
 const pet=q('.pet');if(pet)pet.parentNode.insertAdjacentHTML('beforeend','<svg class="trail" viewBox="0 0 280 130" fill="none" aria-hidden="true"><path d="M-8 100 Q26 103 39 74 C53 43 21 54 38 75 Q55 96 90 60 M193 67 Q224 72 233 36 Q241 6 216 33 Q199 57 251 47 Q270 43 288 22" stroke="currentColor" stroke-dasharray="3 5" stroke-width="1.25"/><path d="M65 16l2 7 7 2-7 2-2 7-2-7-7-2 7-2z M220 79l2 6 6 2-6 2-2 6-2-6-6-2 6-2Z" fill="#dfa44d"/><path d="M252 41l20-11-5 18-6-6 8-9-10 8z" fill="currentColor"/></svg>');
 for(const a of all('.read-note'))a.insertAdjacentHTML('beforeend',icon(icons.arrow,16));
 const forest=(x,y,s)=>'<path transform="translate('+x+' '+y+') scale('+s+')" fill="#265562" d="M0 0l-6 14 3-1-6 11 4-1-6 10h22L5 23l4 1-6-11 3 1Z"/>';
 const stampArt=[
 '<circle cx="52" cy="19" r="10" fill="#fff1c8"/><path fill="#8aa4b1" d="M0 45 18 22 34 39 47 32 78 62H0Z"/><path fill="#436885" d="M-3 64 35 16 81 63Z"/><path fill="#fff7de" d="m15 41 20-25 18 18-12-4-1 7-6-10-5 13-5-5Z"/><path fill="#81adb8" d="M0 54H76V78H0Z"/><path fill="#e6e3cf" d="M7 61h35l-16 2 13 2H12l11-2Zm28 8h22l-9 1H36Z"/>'+forest(63,38,1.15)+forest(54,49,.82)+forest(5,45,.98),
 '<circle cx="23" cy="26" r="14" fill="#f6b161"/><path d="M0 52q22-7 43 0t41-3V78H0Z" fill="#658fa1"/><path fill="#40556d" d="M16 77 36 60 61 54 76 57V77Z"/><path fill="#fff6da" d="M40 61 44 22H53L58 58Z"/><path fill="#b65c41" d="M43 30h11l1 8H42ZM41 46h15l1 7H41Z"/><path fill="#283f54" d="M39 23h19v3H39Zm3-9 6-6 7 6Z"/><path d="M44 14v9m9-9v9M46 18h5" stroke="#405567" stroke-width="2"/><path d="M4 56h21M15 61h12M1 66h14" stroke="#fff6d7"/>',
 '<circle cx="48" cy="20" r="11" fill="#ffefc5"/><path fill="#68928c" d="M0 44 23 25 39 40 64 28 76 46V78H0Z"/><path fill="#406e6d" d="M0 35q38 32 77 8v35H0Z"/><path fill="#efe0af" d="M34 48Q15 54 38 56T24 76h27Q69 59 41 55T34 48Z"/>'+forest(12,15,1.8)+forest(25,32,1.1)+forest(66,23,1.6)+forest(55,36,.93)
 ];
 // Preserve each original stamp and give same-day notes distinct designs.
 const stamps = new Map([
   ['buuctf-notes', 0], ['ctfshow-notes', 1], ['archive-2024-10-21', 2],
   ['archive-2024-10-15', 3], ['php-notes', 4], ['archive-2024-02-01', 5],
   ['archive-2023-11-21', 6], ['http-request', 0], ['java-reflection', 1],
   ['php-gc', 2], ['docker-first-page', 4], ['proxy-and-balance', 6]
 ]);
 const backgrounds=['#a7ccdf','#f4d5ae','#a5c4ae','#ebbc8d','#a9ccd7','#536687','#f6d2a1'];
 stampArt.push(
 '<circle cx="32" cy="25" r="15" fill="#ffe9bd"/><path fill="#b87255" d="M0 47 28 33 42 40 76 24V76H0Z"/><path fill="#744a45" d="M0 54 41 45 76 42V76H0Z"/><path fill="#f8d9aa" d="M19 51Q44 48 39 56T33 76H62Q50 67 52 59T19 51Z"/>'+forest(8,30,1.5)+forest(65,16,1.9),
 '<circle cx="53" cy="23" r="12" fill="#fff2c7"/><path fill="#819f9b" d="M0 22 16 29 33 43 60 39 76 29V76H0Z"/><path fill="#4b899d" d="M0 44H76V76H0Z"/><path stroke="#efe8cf" d="M1 54h24m28 9h23M19 67h14m20-17h13"/><path d="M21 54 39 23V54ZM42 31 55 54H42Z" fill="#fffbe6"/><path d="M17 56H58L50 62H24Z" fill="#b04e32"/>',
 '<path fill="#ffe2a0" d="M57 8A12 12 0 1 0 68 24Q51 24 57 8Z"/><path d="M0 48 33 20 62 48 76 38V76H0Z" fill="#31475e"/><path fill="#ece5d9" d="M19 33 33 20 46 33 34 28 33 32 29 28Z"/><path fill="#c4d8e1" d="M0 59Q33 40 76 55V76H0Z"/><path fill="#b8704f" d="M25 43H53V62H25Z"/><path d="M18 47 27 32H49L59 47Z" fill="#384153" stroke="#ffebd3" stroke-width="3"/><path d="M29 51h6v7h-6zm13 0h6v7h-6Z" fill="#ffdf8b"/>'+forest(7,26,1.49)+forest(68,30,1.36),
 '<circle cx="49" cy="23" r="15" fill="#f39b63"/><path fill="#b48e71" d="M0 33 31 50 76 39V76H0Z"/><path fill="#59817c" d="M0 57 35 47 76 53V76H0Z"/><path fill="#fffdeb" d="M9 31 63 10 48 52 33 42 23 49 21 36Z"/><path fill="#7296ac" d="M21 36 63 10 28 39 23 49Z"/><path fill="#c0d9df" d="M28 39 63 10 48 52Z"/><path d="M27 49Q17 71 4 56" stroke="#fff" stroke-dasharray="3 3" fill="none"/>'
 );
 const holes=Array.from({length:11},(_,k)=>{let p=4+8*k;return `<circle cx="${p}" cy="0" r="2.4"/><circle cx="${p}" cy="88" r="2.4"/><circle cx="0" cy="${p}" r="2.4"/><circle cx="88" cy="${p}" r="2.4"/>`}).join('');
 all('.note article,body .column-main article.article:has(h1.title)').forEach((el,i)=>{
 const day=q('.byline span',el)?.textContent.match(/^\d{4}\.\d{2}\.\d{2}/)?.[0]
   || q('.article-meta time',el)?.getAttribute('title')?.slice(0,10).replaceAll('-','.');
 const path=q('.title a',el)?.pathname || location.pathname;
 if(!path.startsWith('/posts/') || !day || !/^\d{4}\.\d{2}\.\d{2}$/.test(day))return;
 const slug=path.split('/')[2];
 const j=stamps.get(slug) ?? Array.from(slug).reduce((n,c)=>(n*31+c.codePointAt(0))%stampArt.length,0);
 const id='alpinePost'+i;
 const frame=`<svg viewBox="0 0 88 88"><defs><mask id="${id}"><path d="M0 0H88V88H0Z" fill="white"/><g fill="black">${holes}</g></mask>
 <linearGradient id="${id}ink" x2="0" y2="1"><stop stop-color="#143f5d" stop-opacity=".11"/><stop offset=".53" stop-color="#fff3bc" stop-opacity=".18"/><stop offset="1" stop-color="#123445" stop-opacity=".12"/></linearGradient></defs>
 <path mask="url(#${id})" d="M0 0H88V88H0Z" fill="#fffbec" stroke="#a59973" stroke-width=".7"/>
 <svg x="6" y="6" width="76" height="76" viewBox="0 0 76 76" overflow="hidden"><path fill="${backgrounds[j]}" d="M0 0H76V76H0Z"/>${stampArt[j]}<path fill="url(#${id}ink)" d="M0 0H76V76H0Z"/><path d="M9 16q3-2 5 1 2-4 6-4M19 9q2-1 4 1 1-3 4-3" stroke="${j===5?'#fff5ce':'#365358'}" fill="none" stroke-width="1.3"/></svg></svg>`;
 const seal=`<svg class="postmark" viewBox="0 0 100 52" stroke="currentColor" fill="none" stroke-width="1.2"><circle cx="26" cy="26" r="24"/><circle cx="26" cy="26" r="20.5"/><path d="M8 19H44M8 32H44M18 17l6-7 4 5 3-3 4 5M21 37h10M50 18q11-6 23 0t26-1M50 25q11-6 23 0t26-1M50 32q11-6 23 0t26-1"/><text x="26" y="28.6" font-family="Menlo,monospace" font-size="7.5" font-weight="600" text-anchor="middle" stroke="none" fill="currentColor">${day.slice(2)}</text></svg>`;
 el.insertAdjacentHTML('beforeend',`<span class="postage p${j%3}" data-issued="${day}" aria-hidden="true">${frame}${seal}</span>`);
 if(!el.closest('.note'))el.classList.add('letter-detail');
 });
 const read=q('.read-switch');
 if(read){
 const tools=document.createElement('div');tools.className='letter-tools';
 const home=document.createElement('a');home.href='/';home.innerHTML='<svg width="16" height="16" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="1.6" aria-hidden="true"><path d="M20 12H4l7-7m-7 7 7 7"/></svg>返回首页';
 read.before(tools);tools.append(home,read);
 }
 const right=q('.column-right'),left=q('.column-left'),garden=right&&q('[data-type=github_calendar]',right);
 if(garden){right.prepend(garden);const mobile=matchMedia('(max-width:820px)');const move=()=>mobile.matches?left.prepend(garden):right.prepend(garden);move();mobile.addEventListener('change',move)}
})();
