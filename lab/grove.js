(() => {
  const list = (n, f) => Array.from({ length:n }, (_, i) => f(i)).join('');
  const pine = (x, y, height, color) => `<g transform="translate(${x} ${y}) scale(${height / 50})" fill="var(--${color})">
    <g class="g-sway" style="--lag:-${x%13}s">
      <path d="M-1.3 1 L0-48 1.3 1 Z M0-50 Q-3-37-7-32 L-3-33 Q-6-26-10-22 L-5-23 Q-8-16-13-12 L-7-14 Q-10-8-16-5 Q-4-2 0-4 Q7-2 15-5 Q10-9 7-14 L12-12 Q8-18 5-23 L10-22 Q6-27 3-33 L7-32 Q3-38 0-50Z"/>
      <path d="M0-48 L-1-37 L3-33 L1-34 L4-26 L0-28 V-8 L11-6 L6-10 L7-8 L4-16 L9-14 L3-25 L7-24 L1-35 L5-34Z" fill="var(--mist)" opacity=".24"/>
    </g></g>`;
  const landscape = `<svg viewBox="0 -16 288 138" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <g class="g-day">
      <g class="sky-sun">
        <circle r="33" fill="#fff5d8" opacity=".23"/>
        <circle r="21" fill="#fff6de" opacity=".43"/>
        <circle r="12" fill="var(--sun)"/>
      </g>
      <path fill="#fffcf3" opacity=".75" d="M106 27 Q119 25 125 25 Q132 16 141 23 Q149 21 154 26 L170 27Z M181 42 Q192 40 206 40 Q211 36 216 38 Q224 28 233 37 Q243 35 246 40 L264 42Z"/>
      <path d="M53 24q5-1 8 3q1-6 8-7 M74 15q3-1 5 2q1-4 5-5 M83 28q3-1 6 3q1-5 6-6" fill="none" stroke="var(--bird)" stroke-linecap="round" stroke-width="1.45"/>
    </g>
    <g class="g-night" fill="var(--sun)">
      <circle cx="202" cy="29" r="23" opacity=".08"/><path d="M209 17 A14 14 0 1 0 216 31 A11 11 0 0 1 209 17Z"/>
      ${list(25,i=>`<circle class="g-star" style="--lag:-${i*.6}s" cx="${7+i*67%277}" cy="${-11+i*13%56}" r="${.4+i%4*.21}"/>`)}
      <path d="M76 18l1 4 4 1-4 1-1 4-1-4-4-1 4-1zM157 30l.7 3 3 .7-3 .7-.7 3-.7-3-3-.7 3-.7z"/>
    </g>
    <path fill="var(--mist)" d="M0 50L37 39 81 62 106 47 118 51 147 34 191 60 219 48 249 59 288 39V96H0Z"/>
    <path fill="var(--hill)" d="M0 30L22 41 38 36 74 61 96 56 122 69 154 48 182 61 199 56 215 62 262 38 288 44V99H0Z"/>
    <path fill="var(--mist)" d="M154 48L146 61 158 56 164 60 161 55 171 56Z M262 38L245 54 257 49 271 53 267 46 288 45Z"/>
    <path fill="var(--pines)" opacity=".72" d="M0 45Q43 40 89 67T194 70Q257 42 288 50V105H0Z"/>
    ${list(45, i=>pine(i*6.7,77-Math.cos((i*6.7-13)*.022)*14,6+i*7%11,'pines'))}
    <path fill="var(--valley)" d="M0 59Q38 50 103 75Q135 89 205 72T288 56V122H0Z"/>
    <path fill="var(--near)" d="M0 78 Q67 62 164 86Q232 95 288 65V122H0Z"/>
    ${[[3,95,70],[23,94,50],[39,92,66],[55,91,37],[67,91,27],[123,90,25],[135,92,17],[249,90,38],[270,87,57],[286,81,41]].map(([x,y,h],i)=>pine(x,y,h,i%3===1?'pines':'grass')).join('')}
    <g transform="translate(75 60)">
      <path d="M27 9V0H32V10" fill="var(--grass)"/>
      <path d="M4 14L16 2H33L41 16V31H4Z" fill="var(--back)"/>
      <path d="M24 13H41V30H24Z" fill="#774427" opacity=".32"/>
      <path d="M1 16L13 1H34L45 16H23L13 5 5 16Z" fill="var(--roof)"/>
      <path d="M8 19H15V30H8Z" fill="#694e45"/>
      <path fill="var(--light)" stroke="#946c53" stroke-width="1" d="M18 19H22V24H18Z M29 19H35V24H29Z"/>
      <path fill="none" stroke="var(--back)" stroke-width="2.3" stroke-linecap="round" opacity=".75" d="M30-4Q24-7 31-11T27-20"/>
      <circle r="1.65" cx="13" cy="13" fill="var(--roof)"/>
    </g>
    <path fill="var(--grass)" d="M0 84Q37 96 84 89C133 79 172 112 288 76V122H0Z"/>
    <path fill="var(--fog)" opacity=".67" d="M86 89Q31 95 105 100T100 122H141Q180 102 108 98T89 89Z"/>
    <path fill="var(--soil)" d="M0 96Q82 98 150 113Q222 88 288 94V122H0Z"/>
    <g fill="none" stroke="var(--valley)" stroke-linecap="round" opacity=".64">
      ${list(42,i=>`<path d="M${i*37%288} ${105+i*3%19}l-2 -3m2 3l1 -4"/>`)}
    </g>
    <g class="g-flowers"></g>
    <g class="g-night" fill="var(--sun)">${list(11,i=>`<g class="g-spark" style="--lag:-${i*1.73}s"><circle cx="${13+i*37%266}" cy="${68+i*9%48}" r="4" opacity=".13"/><circle cx="${13+i*37%266}" cy="${68+i*9%48}" r="1.25"/></g>`)}</g>
  </svg>`;

  function flower(x, value) {
    const h = Math.min(49, 19 + value * 4);
    const sign = x > 140 ? -1 : 1;
    return `<g transform="translate(${x} 117) scale(${sign} 1)">
      <g class="g-sway" style="--lag:-${x%4}s"><g class="g-bloom">
        <path d="M0 0 Q-6 -13 7 -${h}" fill="none" stroke="var(--stem)" stroke-width="2"/>
        ${list(Math.min(6, 2+value),j=>`<path fill="var(--${j%2?'leaf':'stem'})" transform="translate(${j*.9-1} -${8+j*h/8}) scale(${j%2?-1:1} 1)" d="M0 0Q3-12 14-11Q12-1 0 0"/>`)}
        <g transform="translate(7 -${h})" fill="var(--petal)">
          ${list(6,i=>`<ellipse transform="rotate(${i*60})" cx="0" cy="4" rx="2.8" ry="4.5"/>`)}
          <circle r="3.5" fill="#af6438"/>
        </g>
      </g></g>
    </g>`;
  }

  const views=[];
  const times=['morning','sunset','moon'];
  const names=['晨雾','落日','月夜'];
  const storageKey='alpineSkyPreview';
  const previewDuration=60_000;
  let timer,last=null,preview=null;
  function localScene(now){
    const hour=now.getHours();
    return hour<6||hour>=19?2:hour>=17?1:0;
  }
  function save(value){
    preview=value;
    try{
      if(value) sessionStorage.setItem(storageKey,JSON.stringify(value));
      else sessionStorage.removeItem(storageKey);
    }catch{}
  }
  function restore(){
    try{preview=JSON.parse(sessionStorage.getItem(storageKey)||'null')}catch{}
  }
  function active(now){
    if(preview&&(!Number.isInteger(preview.id)||!times[preview.id]||
      !Number.isFinite(preview.until)||preview.until<=+now||preview.until>+now+previewDuration))save(null);
    return preview?.id??localScene(now);
  }
  function tick(){
    clearTimeout(timer);
    const now=new Date(),id=active(now);
    const minute=preview?(preview.noon?750:[450,1080,1260][id]):now.getHours()*60+now.getMinutes();
    const key=id+'-'+!!preview+'-'+(id===2?'night':minute);
    if(last!==key){
      last=key;
      views.forEach(render=>render(id,!!preview,minute));
    }
    if(views.length&&!document.hidden){
      const nextMinute=60000-now.getSeconds()*1000-now.getMilliseconds();
      timer=setTimeout(tick,Math.min(nextMinute,preview?preview.until-now:Infinity));
    }
  }
  function select(id){
    save(id<0?null:{id,until:Date.now()+previewDuration});
    tick();
  }
  function resume(){restore();tick()}
  const url=new URL(location.href);
  if(url.searchParams.has('sky')){
    const noon=url.searchParams.get('sky')==='noon';
    const id=noon?0:times.indexOf(url.searchParams.get('sky'));
    save(id<0?null:{id,noon,until:Date.now()+previewDuration});
    url.searchParams.delete('sky');
    history.replaceState(history.state,'',url);
  }else restore();
  window.addEventListener('pageshow',e=>{if(e.persisted)resume();else tick()});
  window.addEventListener('pagehide',()=>clearTimeout(timer));
  window.addEventListener('focus',tick);
  document.addEventListener('visibilitychange',tick);

  function setup(chart,idx) {
    const grid = chart.querySelector('.github-calendar-grid');
    if (!grid || chart.classList.contains('garden-chart')) return;
    chart.classList.add('garden-chart');
    const title = chart.closest('.widget').querySelector('.menu-label');
    title.classList.add('g-title');
    title.innerHTML = '<span>贡献花园</span><span class="g-count"></span>';
    const plate = document.createElement('button');
    plate.className = 'g-plate';
    plate.innerHTML = landscape;
    plate.classList.add('alpine-window');
    plate.type='button';
    const view=plate.querySelector('svg');
    view.insertAdjacentHTML('afterbegin',`<defs><radialGradient id="halo${idx}"><stop stop-color="#ffdb86" stop-opacity=".85"/><stop offset="1" stop-color="#ffae4d" stop-opacity="0"/></radialGradient></defs>`);
    view.querySelector('.g-day path').classList.add('high-cloud');
    const birds=view.querySelector('.g-day path:last-child');
    birds.classList.add('birds');
    birds.style.translate='-32px -13px';
    const sun=view.querySelector('.sky-sun');
    const crest=view.querySelector('path[fill="var(--pines)"]');
    crest.insertAdjacentHTML('beforebegin',`<g class="summit"><path fill="var(--ridge)" d="M50 75 78 55 85 56 111 34 122 36 143 15 149 20 154 21 182 45 193 44 227 69V89H56Z"/><path fill="var(--cliff)" d="M143 15 149 20 154 21 182 45 193 44 223 67 168 59 150 42 153 57 132 46 142 26Z"/><path fill="var(--snow)" d="M93 49 111 34 122 36 143 15 149 20 154 21 176 40 154 30 160 40 143 23 137 38 133 31 119 44 121 40 112 38Z"/><path fill="var(--snow)" opacity=".46" d="M144 27 163 49 152 42 155 49 141 35Z M95 54 112 41 106 51 110 48 111 54Z"/></g>
    <g class="hill-mist" fill="var(--snow)" opacity=".58"><path d="M-40 42Q49 49 92 47T153 51Q78 50 54 53T-40 52Z"/><path d="M106 58Q145 57 170 53T230 53Q258 54 326 40V54Q248 54 220 58T106 58Z"/></g>`);
    const cottage=view.querySelector('g[transform="translate(75 60)"]');
    cottage.querySelector('path[stroke-linecap]').classList.add('chimney');
    cottage.insertAdjacentHTML('beforeend',`<g class="cabin-light" fill="url(#halo${idx})"><circle cx="20" cy="21" r="9"/><circle cx="32" cy="21" r="11"/></g>`);
    view.querySelector('.g-flowers').insertAdjacentHTML('beforebegin',`<g fill="var(--petal)" opacity=".8">${list(20,i=>`<circle cx="${5+(i*47)%276}" cy="${105+(i*i*7)%9+i%9}" r="${.5+i%3*.27}"/>`)}</g>`);
    plate.insertAdjacentHTML('beforeend','<span class="time-label"></span>');
    plate.addEventListener('click',()=>{
      const now=new Date();
      const next=(active(now)+1)%times.length;
      select(next===localScene(now)?-1:next);
    });
    plate.addEventListener('keydown',e=>{if(e.key==='Escape'&&preview)select(-1)});
    views.push((id,manual,minute)=>{
      if(id!==2){
        // Local daylight spans 06:00–19:00. The ridge occludes the disk near both ends.
        const t=(minute-360)/780;
        const phase=2*t-1;
        const x=65+166*t;
        const y=-2+(phase<0?55:68)*phase*phase;
        const scale=.87+.24*phase*phase;
        sun.setAttribute('transform','translate('+x.toFixed(3)+' '+y.toFixed(6)+') scale('+scale.toFixed(3)+')');
        const light=Math.max(0,1-Math.abs(phase)*1.65);
        sun.style.setProperty('--sun',id===1?'#fff2b7':'rgb(250,'+Math.round(175+46*light)+','+Math.round(72+48*light)+')');

      }
      const caption=id===0 && minute>=600?'白昼':names[id];
      plate.dataset.hour=times[id];
      plate.dataset.clock=manual?'manual':'auto';
      plate.querySelector('.time-label').textContent=caption+(manual?' · 预览':' · 自动')+'  ↻';
      const next=(id+1)%times.length;
      const tip='山间花园 · '+caption+(manual?'，预览 1 分钟后恢复当地时间':'，跟随当地时间')+'，点击切换到'+names[next];
      plate.setAttribute('aria-label',tip);
      plate.title=tip;
    });

    chart.prepend(plate);
    const detail = document.createElement('span');
    detail.className = 'g-detail';
    detail.setAttribute('role','status');
    detail.hidden = true;
    chart.append(detail);
    let selected, cells=[];
    function hide() {
      selected?.classList.remove('g-current');
      selected = null;
      detail.hidden = true;
    }
    function count(cell) {
      // Icarus puts the exact count at the end of the SVG title. The level is only a color bucket.
      return Number(cell.dataset.count ?? cell.querySelector('title')?.textContent.match(/(\d+)$/)?.[1]);
    }
    function sync() {
      hide();
      cells = [...grid.querySelectorAll('rect[data-date]')];
      const width = +(grid.querySelector('svg')?.getAttribute('width') || 1);
      const weeks = new Map();
      let total=0;
      for(const cell of cells) {
        const x = +cell.getAttribute('x');
        const n = count(cell);
        if (n > 0) weeks.set(x,(weeks.get(x)||0)+n);
        total+=n;
      }
      const label=title.querySelector('.g-count');
      if(cells.length)grid.querySelector('svg')?.setAttribute('aria-label','GitHub 贡献日历，'+cells[0].dataset.date+' 至 '+cells.at(-1).dataset.date);
      label.textContent=cells.length && Number.isFinite(total) ? `${total} 次贡献` : '';
      label.title=cells.length ? `${cells[0].dataset.date} — ${cells[cells.length-1].dataset.date}` : '';
      plate.querySelector('.g-flowers').innerHTML = [...weeks].map(([x,n])=>flower(7+274*(x+5.5)/width,n)).join('');
    }
    function show(cell) {
      if(!cell || !cell.dataset.date || selected===cell) return;
      hide();
      selected=cell;
      selected.classList.add('g-current');
      const [year,month,date]=cell.dataset.date.split('-');
      const n=count(cell);
      detail.textContent=`${year} 年 ${+month} 月 ${+date} 日${Number.isFinite(n)?' · '+n+' 次贡献':''}`;
      detail.hidden=false;
      const box=chart.getBoundingClientRect(),r=cell.getBoundingClientRect();
      detail.style.top=(r.top-box.top-detail.offsetHeight-6)+'px';
      detail.style.left=Math.max(0,Math.min(box.width-detail.offsetWidth,r.left-box.left+r.width/2-detail.offsetWidth/2))+'px';
    }
    grid.addEventListener('pointermove', e=>show(e.target.closest('rect[data-date]')));
    grid.addEventListener('pointerleave',hide);
    const link=chart.querySelector('.github-calendar-link');
    link.addEventListener('blur',hide);
    link.addEventListener('keydown',e=>{
      if(e.key==='Escape'){hide();return}
      const d={ArrowLeft:-7,ArrowRight:7,ArrowDown:1,ArrowUp:-1}[e.key];
      if(!cells.length||!d) return;
      e.preventDefault();
      show(cells[selected?Math.max(0, Math.min(cells.length-1,cells.indexOf(selected)+d)):cells.length-1]);
    });
    plate.addEventListener('pointermove',e=>{
      const r=plate.getBoundingClientRect();
      plate.style.setProperty('--lean',((e.clientX-r.left)/r.width-.5)*24+'deg');
    });
    plate.addEventListener('pointerleave',()=>plate.style.removeProperty('--lean'));
    new MutationObserver(sync).observe(grid,{childList:true});
    sync();
  }
  document.querySelectorAll('.github-calendar-chart').forEach(setup);
  tick();
})();
