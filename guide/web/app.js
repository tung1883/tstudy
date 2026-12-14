const P=D.patterns, SITES=['LeetCode','Codeforces','AtCoder','CSES'];
const $=s=>document.querySelector(s);
const fmt=n=>n.toLocaleString('en-US');
const total=c=>SITES.reduce((s,x)=>s+((D.problems[x][c]||[]).length),0);
const UNCAT={name:'Uncategorized',sig:'no pattern assigned yet',idea:'Read the statement, then start from the decision map and the size limits',cost:'varies',group:'Not classified yet'};
const info=c=>P[c]||TOPICS[c]||UNCAT;
for(const [c,t] of Object.entries(TOPICS)) if(!V[c]) V[c]=()=>diagramFrames(t);
/* topic cards borrow a pictogram */
'A_HLD:TREE A_CENTROID:TREEDP A_DSUTREE:DSU A_PSEG:RANGE A_LCT:LCA A_BEATS:RANGE A_LICHAO:DPOPT A_SLOPE:DPOPT A_ALIENS:BSANS A_SOS:BITDP A_FFT:MATRIXPOW A_XORBASIS:BITS A_MOBIUS:NUMTH A_BM:MATH A_BRIDGE:SCC A_OFFDSU:DSU S_API:JS S_LB:FLOW S_RATE:HEAP S_AUTH:INTERACT S_CACHE:HASH S_CDN:GEOM S_INDEX:BST S_REPL:SUFFIX S_SHARD:DNC S_CHASH:CYCLIC S_CAP:MITM S_TXN:SQL S_DEADLOCK:CONC S_IDEMP:FASTSLOW S_QUEUE:STACK S_OUTBOX:LIST S_REALTIME:TOPO S_URL:TRIE S_FEED:SUFFIX S_METHOD:GREEDY C_RECON:BSEARCH C_SQLI:SQL C_XSS:STRING C_SSRF:FLOW C_PATH:TRIE C_ACCESS:INTERACT C_BOF:STACK C_ROP:LIST C_FMT:STRING C_REV:RHASH C_XOR:BITS C_RSA:NUMTH C_HASH:HASH C_PCAP:GRAPH C_FORENSIC:BSEARCH C_PRIVESC:SHELL O_GIT:TOPO O_CICD:SIM O_DEPLOY:TWOPTR O_IMAGE:CONSTRUCT O_K8S:BRUTE O_K8SDEBUG:BSEARCH O_IAC:DESIGN O_CONFIG:SHELL O_SECRETS:INTERACT O_NET:GRAPH O_OBS:KADANE O_SLO:BSANS O_INCIDENT:DPOPT O_LATENCY:TERNARY O_BACKUP:RHASH'
  .split(' ').forEach(p=>{ const [a,b]=p.split(':'); ICONS[a]=ICONS[b]; });
/* CSES practice for the advanced patterns */
const PRACTICE={A_HLD:['2134'],A_CENTROID:['2080','2081'],A_DSUTREE:['1137'],A_PSEG:['1737'],A_BEATS:['1735'],A_LICHAO:['2086'],A_FFT:['2111','2112','2113'],A_BRIDGE:['2076','2077'],A_OFFDSU:['2133']};

const TRACKS={
  algo:{name:'Algorithms',title:'A field guide to problem patterns',sub:'How to recognise each pattern, why it works, and every problem filed under it.',ask:'Which pattern is it?',
    groups:[...D.groups,...ADV_GROUPS],tree:{q:TREE.q,o:[...TREE.o,ADV_TREE]},color:'#58cc02'},
  design:{name:'Design',title:'Backend and system design',sub:'The building blocks, when to reach for each, and a bank service you can build lesson by lesson.',ask:'Which building block?',groups:DESIGN_GROUPS,tree:DESIGN_TREE,color:'#1cb0f6'},
  ctf:{name:'CTF',title:'Capture the flag',sub:'How each class of bug or puzzle works and how to fix it. Practise only on challenges and labs you are allowed to attack.',ask:'Where do I start?',groups:CTF_GROUPS,tree:CTF_TREE,color:'#ff4b4b'},
  devops:{name:'DevOps',title:'DevOps and operations',sub:'Ship changes safely, run them, and find out what broke.',ask:'What is the situation?',groups:DEVOPS_GROUPS,tree:DEVOPS_TREE},
  net:{name:'Network',title:'Networking',sub:'How packets get from here to there, and how to find where they stop.',ask:'What fails or what do you need?',groups:NET_GROUPS,tree:NET_TREE},
  linux:{name:'Linux',title:'Linux, Unix and sysadmin',sub:'The shell, processes, files, services and how to run a machine.',ask:'What are you doing?',groups:LINUX_GROUPS,tree:LINUX_TREE},
  low:{name:'Low level',title:'Hardware, assembly, OS and compilers',sub:'What happens underneath your code, from gates to a compiler.',ask:'What do you want to understand?',groups:LOW_GROUPS,tree:LOW_TREE},
  db:{name:'Database',title:'Databases',sub:'How data is modelled, queried, stored and kept correct.',ask:'What do you need?',groups:DB_GROUPS,tree:DB_TREE}
};
let trackId='algo';
const track=()=>TRACKS[trackId];
const codes=id=>TRACKS[id].groups.flatMap(g=>g[1]);
/* pictograms for the systems cards */
'N_MODEL:DPGRID N_ARP:GRAPH N_SUBNET:BITS N_ROUTE:DIJKSTRA N_TCP:TWOPTR N_DNS:TREE N_HTTP:STRING N_TLS:INTERACT N_NAT:CYCLIC L_PIPE:FLOW L_TEXT:KMP L_PROC:TREEDP L_PERM:GEOM L_FS:TRIE L_SYSTEMD:SIM L_SSH:INTERACT L_LOG:SORT L_PERF:DPOPT L_DB:SQL H_BITS:BITS H_LOGIC:GAME H_PIPE:DNC H_CACHE:HASH A_REGS:BRUTE A_CALL:STACK A_LINK:DSU C_MEM:LIST K_SYSCALL:SHELL K_VM:MATRIX K_SCHED:MONOQ K_SYNC:CONC K_IO:DESIGN P_LEX:PALIN P_TYPE:BST P_GEN:JS P_OPT:GREEDY'
  .split(' ').forEach(p=>{ const [a,b]=p.split(':'); ICONS[a]=ICONS[b]; });
'D_MODEL:DPGRID D_NORMAL:DNC D_JOIN:DSU D_AGG:PREFIX D_STORE:STACK D_BTREE:BST D_LSM:SUFFIX D_PLAN:BSEARCH D_ALGO:HASH D_ACID:INTERACT D_MVCC:LIST D_LOCK:CONC D_WAL:SHELL D_MIGRATE:CYCLIC D_NOSQL:TREE D_REDIS:HEAP'
  .split(' ').forEach(p=>{ const [a,b]=p.split(':'); ICONS[a]=ICONS[b]; });
const trackOf=c=>Object.keys(TRACKS).find(id=>codes(id).includes(c))||'algo';
const COLORS=[['#58cc02','#58a700'],['#1cb0f6','#1899d6'],['#ce82ff','#a568cc'],['#ff9600','#cd7900'],['#ff4b4b','#d83c3c'],['#00cd9c','#00a47d'],['#2b70c9','#1f5799'],['#ff86d0','#d66bac'],['#e8b100','#b98c00'],['#7a6ff0','#5d52cc']];
const GREY=['#8f8f8f','#6f6f6f'];
const colorOf=c=>{ const i=TRACKS[trackOf(c)].groups.findIndex(([,cs])=>cs.includes(c)); return i<0?GREY:COLORS[i%COLORS.length]; };
const vars=c=>{ const [a,b]=colorOf(c); return `--u:${a};--ud:${b}`; };

/* ---------- custom scrollbar (the native one is hidden) ---------- */
function scrollbar(el,host,axis='v'){
  const page=el===document.scrollingElement, v=axis==='v', rail=document.createElement('div'), thumb=document.createElement('i');
  rail.className=`sb ${axis}${page?' page':''}`; rail.setAttribute('aria-hidden','true'); rail.append(thumb); host.append(rail);
  const size=()=>v?el.clientHeight:el.clientWidth, full=()=>v?el.scrollHeight:el.scrollWidth, pos=()=>v?el.scrollTop:el.scrollLeft;
  const set=x=>el.scrollTo({[v?'top':'left']:x,behavior:'instant'});
  const track=()=>v?rail.clientHeight:rail.clientWidth;
  const update=()=>{ rail.hidden=false; const s=size(), f=full(); if(!s||f<=s+1){ rail.hidden=true; return; } const len=Math.max(36,track()*s/f);
    thumb.style[v?'height':'width']=len+'px'; thumb.style[v?'top':'left']=(track()-len)*pos()/(f-s)+'px'; };
  let from=null;
  thumb.onpointerdown=e=>{ e.preventDefault(); e.stopPropagation(); thumb.setPointerCapture(e.pointerId); from=[v?e.clientY:e.clientX,pos()]; rail.classList.add('drag'); };
  thumb.onpointermove=e=>{ if(!from)return; const len=v?thumb.offsetHeight:thumb.offsetWidth; set(from[1]+((v?e.clientY:e.clientX)-from[0])*(full()-size())/(track()-len)); };
  thumb.onpointerup=thumb.onpointercancel=()=>{ from=null; rail.classList.remove('drag'); };
  rail.onpointerdown=e=>{ if(e.target!==rail)return; const r=thumb.getBoundingClientRect(); set(pos()+((v?e.clientY<r.top:e.clientX<r.left)?-1:1)*size()*.9); };
  rail.onclick=e=>e.stopPropagation();
  (page?window:el).addEventListener('scroll',update,{passive:true});
  const ro=new ResizeObserver(update), watch=()=>{ ro.observe(el); if(page) ro.observe(document.body); [...el.children].forEach(c=>ro.observe(c)); };
  watch(); new MutationObserver(m=>{ if(m.every(x=>rail.contains(x.target)))return; watch(); requestAnimationFrame(update); }).observe(page?document.body:el,{childList:true,subtree:true});
  const onResize=()=>{ if(rail.isConnected) update(); else removeEventListener('resize',onResize); };
  addEventListener('resize',onResize); requestAnimationFrame(update);
}

/* ---------- custom dropdown ---------- */
function dropdown(host,label,options,value,change){
  host.classList.add('dd');
  host.innerHTML=`<button type="button" aria-haspopup="listbox" aria-expanded="false" aria-label="${label}"><span></span><svg viewBox="0 0 16 16"><path d="M3 6l5 5 5-5"/></svg></button><div class="menu" hidden><ul role="listbox" aria-label="${label}">${options.map(([v,t])=>`<li role="option" tabindex="-1" data-v="${esc(v)}">${esc(t)}</li>`).join('')}</ul></div>`;
  const btn=host.querySelector('button'), menu=host.querySelector('.menu'), items=[...host.querySelectorAll('li')];
  scrollbar(host.querySelector('ul'),menu);
  const mark=v=>{ value=v; btn.querySelector('span').textContent=options.find(o=>o[0]===v)[1]; items.forEach(li=>li.setAttribute('aria-selected',li.dataset.v===v)); };
  const open=o=>{ menu.hidden=!o; btn.setAttribute('aria-expanded',o); if(o)(items.find(li=>li.dataset.v===value)||items[0]).focus({preventScroll:true}); };
  const pick=li=>{ mark(li.dataset.v); open(false); btn.focus(); change(value); };
  btn.onclick=()=>open(menu.hidden);
  btn.onkeydown=e=>{ if(e.key==='ArrowDown'){ e.preventDefault(); open(true); } };
  menu.onclick=e=>{ const li=e.target.closest('li'); if(li)pick(li); };
  menu.onmousedown=e=>e.preventDefault();
  menu.onkeydown=e=>{ const i=items.indexOf(document.activeElement);
    const to={ArrowDown:i+1,ArrowUp:i-1,Home:0,End:items.length-1}[e.key];
    if(to!==undefined){ e.preventDefault(); items[Math.max(0,Math.min(items.length-1,to))].focus(); }
    else if(e.key==='Enter'||e.key===' '){ e.preventDefault(); if(i>=0)pick(items[i]); }
    else if(e.key==='Escape'){ e.preventDefault(); e.stopPropagation(); open(false); btn.focus(); } };
  host.onfocusout=e=>{ if(!host.contains(e.relatedTarget)) open(false); };
  mark(value);
}

/* ---------- animation player ---------- */
let timers=[];
const stopAll=()=>{ timers.forEach(clearInterval); timers=[]; document.querySelectorAll('[data-a=play]').forEach(b=>b.textContent='Play'); };
function player(host,code){
  if(!V[code]){ host.innerHTML=''; return; }
  const fr=V[code](); let i=0,t=null;
  host.innerHTML=`<div class="player"><div class="stage"></div><div class="cap" aria-live="polite"></div><div class="ctl"><button class="btn primary" data-a="play">Play</button><button class="btn" data-a="prev">Back</button><button class="btn" data-a="next">Next</button><input type="range" min="0" max="${fr.length-1}" value="0" aria-label="Step"><span class="n"></span></div></div>`;
  const q=s=>host.querySelector(s);
  /* crop to the union of all frames, so drawings are as large as possible without jumping */
  let x1=1e9,y1=1e9,x2=-1e9,y2=-1e9;
  for(const f of fr){ q('.stage').innerHTML=f.svg; const b=q('.stage svg').getBBox(); if(!b.width)continue; x1=Math.min(x1,b.x); y1=Math.min(y1,b.y); x2=Math.max(x2,b.x+b.width); y2=Math.max(y2,b.y+b.height); }
  const w=Math.max(x2-x1+24,420), box=x2>x1?`${(x1+x2-w)/2} ${y1-12} ${w} ${y2-y1+24}`:null;
  const show=k=>{ i=(k+fr.length)%fr.length; q('.stage').innerHTML=fr[i].svg; if(box) q('.stage svg').setAttribute('viewBox',box); q('.cap').textContent=fr[i].cap; q('input').value=i; q('.n').textContent=`${i+1} / ${fr.length}`; };
  const stop=()=>{ clearInterval(t); t=null; q('[data-a=play]').textContent='Play'; };
  q('.ctl').onclick=e=>{ const a=e.target.dataset.a; if(!a)return;
    if(a==='play'){ if(e.target.textContent==='Pause')return stop(); stop(); if(i===fr.length-1)show(0); e.target.textContent='Pause'; t=setInterval(()=>{ if(i===fr.length-1)return stop(); show(i+1); },1100); timers.push(t); }
    else{ stop(); show(i+(a==='next'?1:-1)); } };
  q('input').oninput=e=>{ stop(); show(+e.target.value); };
  show(0);
}

/* ---------- pattern text and problem lists ---------- */
const URLS={LeetCode:u=>`https://leetcode.com/problems/${u}/`,Codeforces:u=>`https://codeforces.com/problemset/problem/${u}`,AtCoder:u=>`https://atcoder.jp/contests/${u}`,CSES:u=>`https://cses.fi/problemset/task/${u}`};
const head=c=>`<div class="head" style="${vars(c)}"><div class="medal">${icon(c)}</div><div><span class="tag">${c.replace(/^[A-Z]_/,'')}</span> <span class="muted">${info(c).group}</span><h2>${esc(info(c).name)}</h2></div></div>`;
const facts=c=>`<div class="facts"><div><small>Spot it</small>${esc(info(c).sig)}</div><div><small>Key idea</small>${esc(info(c).idea)}</div>${info(c).cost?`<div><small>Cost</small>${esc(info(c).cost)}</div>`:''}</div>`;
const row=(site,[id,title,url,meta,idea])=>`<li><span class="id">${esc(id)}</span><a href="${URLS[site](url)}" target="_blank" rel="noopener">${esc(title)}</a><span class="meta">${esc(meta)}</span>${idea?`<span class="idea">${esc(idea)}</span>`:''}</li>`;
const cses=id=>Object.values(D.problems.CSES).flat().find(r=>r[0]===id);
const practise=c=>{ const rows=P[c]?P[c].ex.map(n=>D.lc[n]?row('LeetCode',D.lc[n]):''):(PRACTICE[c]||[]).map(id=>cses(id)).filter(Boolean).map(r=>row('CSES',r.slice(0,4)));
  return rows.length?`<h3>Start with these</h3><ul class="examples">${rows.join('')}</ul>`:''; };
const linkList=list=>`<ul class="examples">${list.map(l=>`<li><a href="${esc(l.u)}" target="_blank" rel="noopener">${esc(l.t)}</a><span class="meta">${l.cf?'Codeforces blog':new URL(l.u).hostname.replace('www.','')}</span></li>`).join('')}</ul>`;
function theory(c){
  const th=THEORY[c], t=TOPICS[c]; if(!th&&!t)return '';
  const [why,recipe,trap]=th?th:[t.theory,null,t.trap];
  return `<h3 style="margin-top:22px">Theory</h3><p>${esc(why)}</p>${recipe?`<div class="panelbox stage flow">${flow(recipe)}</div>`:''}<div class="trap"><small>Common trap</small>${esc(trap)}</div>`;
}
const plain=src=>`<div class="codebox"><button class="btn copy" data-copy>Copy</button><pre><code>${esc(src)}</code></pre></div>`;
const LANG={python:'Python',javascript:'JavaScript',sql:'SQL',bash:'Shell',sh:'Shell commands',c:'C','c-linux':'C (Linux)',asm:'x86-64 assembly (NASM)',yaml:'YAML',hcl:'HCL',go:'Go',nginx:'nginx',dockerfile:'Dockerfile',proto:'Protocol Buffers',promql:'PromQL',text:'Worked example'};
function depth(c){
  const d=DEPTH[c], tpl=D.code[c]; let h='';
  if(tpl) h+=`<h3 style="margin-top:22px">Template <span class="tag">${LANG[tpl[0]]}</span></h3>${plain(tpl[1])}`;
  if(d){
    if(d.more?.length) h+=`<h3 style="margin-top:22px">Going deeper</h3>${d.more.map(p=>`<p>${esc(p)}</p>`).join('')}`;
    if(d.src) h+=`<h3 style="margin-top:18px">Try it <span class="tag">${LANG[d.lang]}</span></h3>${plain(d.src)}`;
    if(d.quiz) h+=`<h3 style="margin-top:22px">Check yourself</h3>${d.quiz.map(([q,a])=>`<div class="quiz"><p>${esc(q)}</p><button class="btn" data-reveal aria-expanded="false">Show answer</button><p class="answer" hidden>${esc(a)}</p></div>`).join('')}`;
  }
  return h+courseBox(c);
}
/* markdown as used by the course README files: bullets, bold, code, links */
const md=(text,dir)=>{ const inline=s=>esc(s).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*(.+?)\*\*/g,'<b>$1</b>')
    .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g,(m,t,u)=>`<a href="${/^https?:/.test(u)?u:'../course/'+dir+'/'+u}" target="_blank" rel="noopener">${t}</a>`);
  let out='',list=false;
  for(const line of text.split('\n')){ const item=line.match(/^\s*[-*] (.*)/);
    if(item){ if(!list){ out+='<ul>'; list=true; } out+=`<li>${inline(item[1])}</li>`; continue; }
    if(list){ out+='</ul>'; list=false; }
    if(line.trim()) out+=`<p>${inline(line)}</p>`; }
  return out+(list?'</ul>':''); };
function courseBox(c){
  const ref=COURSE[c]||DEPTH[c]?.course; if(!ref)return '';
  const [dir,mod]=ref.split(' '), t=D.course[dir], m=t?.modules[mod]; if(!m)return '';
  const books=t.books.length?`<h4>Books for this track</h4><ul>${t.books.map(([name,uri])=>`<li><a href="${esc(uri)}" target="_blank" rel="noopener">${esc(name)}</a></li>`).join('')}</ul>`:'';
  return `<div class="course"><small>In your course: ${dir}, module ${mod.slice(1)}</small><h3>${esc(m[0])}</h3>${md(m[1],dir)}${books}</div>`;
}
/* long code lines scroll sideways with our own scrollbar */
const codeBars=root=>root.querySelectorAll('.codebox').forEach(b=>scrollbar(b.querySelector('pre'),b,'h'));
const reading=c=>{ const l=LINKS.filter(l=>l.c.includes(c)); return l.length?`<h3 style="margin-top:22px">Read more</h3>${linkList(l)}`:''; };

const within=(m,v)=>{ const [a,b]=v.split(':').map(Number); return m!=='?'&&+m>=a&&+m<=b; };
const bands=list=>[['all','Any difficulty'],...list];
const LEVELS={
  LeetCode:{opts:bands([['E','Easy'],['M','Medium'],['H','Hard']]),test:(m,v)=>m[0]===v},
  Codeforces:{opts:bands([['0:1199','Rated under 1200'],['1200:1599','1200 to 1599'],['1600:1999','1600 to 1999'],['2000:2399','2000 to 2399'],['2400:9999','2400 and up']]),test:within},
  AtCoder:{opts:bands([['-99999:399','Estimated under 400'],['400:799','400 to 799'],['800:1199','800 to 1199'],['1200:1599','1200 to 1599'],['1600:1999','1600 to 1999'],['2000:99999','2000 and up']]),test:within},
  CSES:{opts:null,test:(m,v)=>m===v}
};
function problemList(host,code){
  const sites=SITES.filter(s=>(D.problems[s][code]||[]).length);
  if(!sites.length){ host.innerHTML=''; return; }
  let site=sites[0], level='all', order='asc', q='', shown=50;
  host.innerHTML=`<h3 style="margin-top:24px">Every problem filed here</h3><div class="filters tabs">${sites.map(s=>`<button class="btn" data-site="${s}">${s} ${fmt(D.problems[s][code].length)}</button>`).join('')}</div>
  <div class="filters"><input type="search" placeholder="Search by title or number" aria-label="Search problems"><div class="lv"></div><div class="or"></div></div><p class="muted count"></p><ul class="examples"></ul><button class="btn more" style="margin-top:14px">Show 100 more</button>`;
  const el=s=>host.querySelector(s);
  function draw(){
    let rows=D.problems[site][code].filter(r=>(level==='all'||LEVELS[site].test(r[3],level))&&(!q||(r[0]+' '+r[1]).toLowerCase().includes(q)));
    if(order==='desc') rows=[...rows].reverse(); if(order==='az') rows=[...rows].sort((a,b)=>a[1].localeCompare(b[1]));
    el('.count').textContent=`${fmt(rows.length)} problem${rows.length===1?'':'s'}`;
    el('ul.examples').innerHTML=rows.slice(0,shown).map(r=>row(site,r)).join('');
    el('.more').hidden=rows.length<=shown;
  }
  function filters(){
    host.querySelectorAll('[data-site]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.site===site));
    const opts=LEVELS[site].opts||[['all','Any section'],...[...new Set(D.problems[site][code].map(r=>r[3]))].map(s=>[s,s])];
    level='all';
    dropdown(el('.lv'),'Difficulty',opts,'all',v=>{ level=v; shown=50; draw(); });
    dropdown(el('.or'),'Order',[['asc',site==='LeetCode'||site==='CSES'?'Listed order':'Easiest first'],['desc','Reversed order'],['az','Title A to Z']],order,v=>{ order=v; shown=50; draw(); });
    draw();
  }
  el('.tabs').onclick=e=>{ const b=e.target.closest('[data-site]'); if(b){ site=b.dataset.site; shown=50; filters(); } };
  el('input').oninput=e=>{ q=e.target.value.toLowerCase().trim(); shown=50; draw(); };
  el('.more').onclick=()=>{ shown+=100; draw(); };
  filters();
}
function openPattern(c,hit){
  stopAll();
  $('#panel').innerHTML=`<button class="btn" data-close>Close</button>${hit?`<div class="found"><small>${hit.site} problem, filed under this pattern</small><ul class="examples">${row(hit.site,hit.r)}</ul></div>`:''}${head(c)}${facts(c)}<div class="pl"></div>${theory(c)}${depth(c)}<div style="margin-top:20px">${practise(c)}</div>${reading(c)}<div class="all"></div>`;
  const d=$('#drawer'); if(!d.open) d.showModal(); $('#panel').scrollTop=0;
  player($('#panel .pl'),c); codeBars($('#panel')); if(P[c]||c==='UNCAT') problemList($('#panel .all'),c);
}

/* ---------- decision map ---------- */
let path=[], n=5;
const leaves=x=>typeof x==='string'?[x]:x.o.flatMap(o=>leaves(o[1]));
function board(){
  stopAll();
  let node=track().tree; const cols=[],crumbs=[];
  for(let d=0;;d++){ const sel=path[d];
    cols.push(`<div class="col"><h3>${node.q}</h3>${node.o.map((o,i)=>`<button class="node ${sel===i?'sel':''}" data-d="${d}" data-i="${i}"><span>${esc(o[0])}</span>${typeof o[1]==='string'?'':`<span class="tag">${new Set(leaves(o[1])).size}</span>`}</button>`).join('')}</div>`);
    if(sel==null)break; crumbs.push(node.o[sel][0]); node=node.o[sel][1]; if(typeof node==='string')break; }
  const leaf=typeof node==='string'?node:null;
  $('#mapbody').innerHTML=`<div class="crumbs">${crumbs.length?'<button class="btn" data-back="0">Start over</button>':'<span class="muted">Answer the question in the first column. A number on a button counts the cards behind it.</span>'}${crumbs.map((c,i)=>`<button class="tag crumb" data-back="${i+1}" title="Go back to this answer">${esc(c)}</button>`).join('')}</div>
  <div class="hbox"><div class="hscroll"><div class="map"><svg id="wires"></svg>${(leaf?cols.slice(-2):cols).join('')}${leaf?`<div class="col leaf">${head(leaf)}${facts(leaf)}<div class="pl"></div><p><button class="btn primary" data-open="${leaf}">${total(leaf)?`Theory and all ${fmt(total(leaf))} problems`:'Theory and reading'}</button></p>${practise(leaf)}</div>`:''}</div></div></div>`;
  if(leaf) player($('#mapbody .pl'),leaf);
  scrollbar($('#mapbody .hscroll'),$('#mapbody .hbox'),'h');
  wires();
}
function wires(){
  const map=$('#mapbody .map'); if(!map)return; const svg=$('#wires'); svg.setAttribute('width',0); svg.setAttribute('height',0);
  const base=map.getBoundingClientRect(), cols=[...map.querySelectorAll(':scope>.col')]; let s='';
  svg.setAttribute('width',map.offsetWidth); svg.setAttribute('height',map.offsetHeight);
  cols.slice(0,-1).forEach((c,i)=>{ const a=c.querySelector('.sel'); if(!a)return; const ar=a.getBoundingClientRect(), next=cols[i+1], br=next.getBoundingClientRect();
    const targets=next.classList.contains('leaf')?[next.querySelector('.head')]:[...next.querySelectorAll('.node')];
    targets.forEach(t=>{ const r=t.getBoundingClientRect(), x1=ar.right-base.left, y1=ar.top+ar.height/2-base.top, x2=br.left-base.left, y2=r.top+r.height/2-base.top, on=t.classList.contains('sel')||t.classList.contains('head');
      s+=`<path fill="none" stroke="var(${on?'--blue':'--line'})" stroke-width="${on?5:3}" d="M${x1} ${y1}C${x1+16} ${y1} ${x2-16} ${y2} ${x2} ${y2}"/>`; }); });
  svg.innerHTML=s;
}
function growth(){
  const N=10**n, rows=[['O(log n)',Math.log2(N)],['O(sqrt n)',Math.sqrt(N)],['O(n)',N],['O(n log n)',N*Math.log2(N)],['O(n^2)',N*N],['O(n^3)',N**3],['O(2^n)',2**N]];
  $('#cx').innerHTML=`<p><b>n = ${fmt(Math.round(N))}</b></p>`+rows.map(([l,v])=>`<div class="cx ${v>1e8?'no':''}"><span>${l}</span><span><i style="width:${Math.min(100,100*Math.log10(Math.max(v,1))/12)}%"></i></span><span class="muted">${v>1e8?'too slow':'fits'}</span></div>`).join('')+'<p class="muted">Bar length is the operation count on a log scale.</p>';
}

/* ---------- territory and units ---------- */
function squarify(items,x,y,w,h){
  if(items.length===1) return [[items[0],x,y,w,h]];
  const sum=items.reduce((s,i)=>s+i[1],0); let acc=0,k=0;
  while(k<items.length-1&&acc+items[k][1]/2<sum/2){ acc+=items[k][1]; k++; } k=Math.max(1,k);
  const f=items.slice(0,k).reduce((s,i)=>s+i[1],0)/sum;
  return w>h?[...squarify(items.slice(0,k),x,y,w*f,h),...squarify(items.slice(k),x+w*f,y,w*(1-f),h)]:[...squarify(items.slice(0,k),x,y,w,h*f),...squarify(items.slice(k),x,y+h*f,w,h*(1-f))];
}
function territory(site){
  const top=Object.keys(P).map(c=>[c,(D.problems[site][c]||[]).length]).filter(r=>r[1]).sort((a,b)=>b[1]-a[1]).slice(0,24), max=top[0][1], ramp=['#cce3fd','#9dc8f7','#6aabf1','#257de0','#1757ac'];
  $('#treemap').innerHTML=squarify(top,0,0,100,100).map(([[c,v],x,y,w,h])=>{ const k=Math.min(4,Math.floor(Math.sqrt(v/max)*5));
    return `<button style="left:${x}%;top:${y}%;width:${w}%;height:${h}%;background:${ramp[k]};color:${k>2?'#fff':'#10233b'}" data-open="${c}" data-tip="${esc(P[c].name)}: ${fmt(v)} ${site} problems" aria-label="${esc(P[c].name)}: ${fmt(v)} problems">${w>6&&h>9?`${esc(P[c].name)}<br>${fmt(v)}`:''}</button>`; }).join('');
}
const card=c=>`<button class="card" data-open="${c}" style="${vars(c)}"><div class="medal">${icon(c)}</div><h4>${esc(info(c).name)}</h4><p>${esc(info(c).sig)}</p><footer>${total(c)?fmt(total(c))+' problems':TOPICS[c]&&trackId==='algo'?'advanced':'theory and diagram'}</footer></button>`;
function units(filter=''){
  const base=track().groups, groups=trackId==='algo'?[...base,['Not classified yet',['UNCAT']]]:base;
  const html=groups.map(([g,cs],i)=>{ const m=cs.filter(c=>(c+' '+info(c).name+' '+info(c).sig).toLowerCase().includes(filter));
    return m.length?`<div class="unit" style="${vars(m[0])}"><div><small>${i<base.length?'Unit '+(i+1):'Leftovers'}</small><h3>${g}</h3></div><b>${m.length} ${trackId==='algo'?'pattern':'card'}${m.length>1?'s':''}</b></div><div class="cards">${m.map(card).join('')}</div>`:''; }).join('');
  $('#units').innerHTML=html||'<p class="muted">No card matches that search.</p>';
}

/* ---------- wiring ---------- */
const SECTIONS=[['top','Start','GREEDY'],['path','Build a bank','LIST'],['map','Decision map','TOPO'],['size','Input size','DPOPT'],['land','Territory','DPGRID'],['all','Cards','STACK'],['books','Reading list','SUFFIX']];
const ONLY={path:'design',size:'algo',land:'algo'};
let NAV=[];
const shown=id=>!ONLY[id]||ONLY[id]===trackId;
function showTrack(id){
  trackId=TRACKS[id]?id:'algo'; path=[];
  const t=track();
  NAV=SECTIONS.filter(s=>shown(s[0]));
  for(const [sid] of SECTIONS) $('#'+sid).hidden=!shown(sid);
  $('#tracks').innerHTML=Object.entries(TRACKS).map(([k,v])=>`<button class="btn" data-track="${k}" aria-pressed="${k===trackId}">${v.name}</button>`).join('');
  $('#navlist').innerHTML=NAV.map(([sid,name,ic],i)=>`<button class="nav" data-go="${sid}"><span style="color:${COLORS[i][0]}">${icon(ic)}</span>${name}</button>`).join('');
  $('#title').textContent=t.title; $('#sub').textContent=t.sub; $('#ask').textContent=t.ask;
  const stats=trackId==='algo'?SITES.map(s=>[fmt(D.totals[s]),s]):[[codes(trackId).length,'cards'],[t.groups.length,'units'],[LINKS.filter(l=>l.c.some(c=>codes(trackId).includes(c))).length,'reading links']];
  $('#stats').innerHTML=stats.map(([a,b])=>`<div class="stat"><b>${a}</b>${b}</div>`).join('');
  $('#find').value=''; board(); units(); reading_list(); if(trackId==='design') bank();
  scrollTo({top:0,behavior:'instant'}); spy();
}
function reading_list(){
  const mine=LINKS.filter(l=>l.c.some(c=>codes(trackId).includes(c))||(trackId==='algo'&&!l.c.length));
  const cf=mine.filter(l=>l.cf), other=mine.filter(l=>!l.cf);
  $('#booklist').innerHTML=(cf.length?`<h3>Codeforces blog posts</h3>${linkList(cf)}`:'')+`<h3 style="margin-top:20px">Guides and practice</h3>${linkList(other)}`;
}

/* ---------- the simplebank lesson path ---------- */
const DONE_KEY='patterns-bank-done';
const done=()=>{ try{ return new Set(JSON.parse(localStorage.getItem(DONE_KEY))||[]); }catch(e){ return new Set(); } };
const save=set=>{ try{ localStorage.setItem(DONE_KEY,JSON.stringify([...set])); }catch(e){} };
function bank(open){
  const d=done(), all=D.path.flatMap(s=>s.lessons), n=all.filter(l=>d.has(l[2])).length;
  $('#bankbody').innerHTML=`<p class="muted">Follows <a href="https://github.com/techschool/simplebank" target="_blank" rel="noopener">techschool/simplebank</a> in Go. Select a lesson to watch it and mark it done. Progress stays in this browser.</p>
  <div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${all.length}" aria-valuenow="${n}"><i style="width:${100*n/all.length}%"></i></div><p class="muted">${n} of ${all.length} lessons done</p>`+
  D.path.map((s,i)=>{ const [a,b]=COLORS[i%COLORS.length], note=PATH_NOTES[i];
    return `<div class="unit" style="--u:${a};--ud:${b}"><div><small>Section ${i+1}</small><h3>${esc(s.title)}</h3></div><b>${s.lessons.filter(l=>d.has(l[2])).length} / ${s.lessons.length}</b></div>
    ${note?`<p>${esc(note[0])}</p><p class="chips">${note[1].map(c=>`<button class="btn" data-open="${c}">${esc(info(c).name)}</button>`).join('')}</p>`:''}
    <div class="trail" style="--u:${a};--ud:${b}">${s.lessons.map(([num,title,url],k)=>`<div class="step" style="--x:${[0,1,2,1,0,-1,-2,-1][k%8]}"><button class="lesson ${d.has(url)?'done':''}" data-lesson="${esc(url)}" aria-label="Lesson ${num}: ${esc(title)}" data-tip="${num}. ${esc(title)}" aria-expanded="${open===url}">${num}</button>
      ${open===url?`<div class="pop"><b>${num}. ${esc(title)}</b><p><a class="btn primary" href="${esc(url)}" target="_blank" rel="noopener">Watch</a> <button class="btn" data-mark="${esc(url)}">${d.has(url)?'Mark not done':'Mark done'}</button></p></div>`:''}</div>`).join('')}</div>`; }).join('');
}
growth();
dropdown($('#sitepick'),'Site shown in the block map',SITES.map(s=>[s,s]),'LeetCode',territory); territory('LeetCode');
scrollbar(document.scrollingElement,document.body);
scrollbar($('#panel'),$('#drawer'));
document.addEventListener('click',e=>{
  const cp=e.target.closest('[data-copy]'); if(cp){ const text=cp.parentElement.querySelector('code').textContent; (navigator.clipboard?.writeText(text)??Promise.reject()).then(()=>cp.textContent='Copied',()=>cp.textContent='Select and copy'); return; }
  const rv=e.target.closest('[data-reveal]'); if(rv){ const a=rv.nextElementSibling; a.hidden=!a.hidden; rv.setAttribute('aria-expanded',!a.hidden); rv.textContent=a.hidden?'Show answer':'Hide answer'; return; }
  const tr=e.target.closest('[data-track]'); if(tr){ history.replaceState(null,'','#'+tr.dataset.track); return showTrack(tr.dataset.track); }
  const ls=e.target.closest('[data-lesson]'); if(ls){ const y=scrollY; bank(ls.getAttribute('aria-expanded')==='true'?null:ls.dataset.lesson); return scrollTo({top:y,behavior:'instant'}); }
  const mk=e.target.closest('[data-mark]'); if(mk){ const s=done(), u=mk.dataset.mark; s.has(u)?s.delete(u):s.add(u); save(s); const y=scrollY; bank(u); return scrollTo({top:y,behavior:'instant'}); }
  const g=e.target.closest('[data-go]'); if(g) return document.getElementById(g.dataset.go).scrollIntoView({behavior:'smooth'});
  const o=e.target.closest('[data-open]'); if(o) return openPattern(o.dataset.open);
  const b=e.target.closest('[data-d],[data-back]'); if(b){ path=b.dataset.back!=null?path.slice(0,+b.dataset.back):[...path.slice(0,+b.dataset.d),+b.dataset.i]; const y=scrollY; board(); scrollTo({top:y,behavior:'instant'}); const sc=$('#mapbody .hscroll'); sc.scrollLeft=sc.scrollWidth; }
});
$('#drawer').addEventListener('click',e=>{ if(e.target.closest('[data-close]')||e.target===$('#drawer')) $('#drawer').close(); });
$('#drawer').addEventListener('close',stopAll);
$('#n').oninput=e=>{ n=+e.target.value; growth(); };
$('#find').oninput=e=>units(e.target.value.toLowerCase().trim());
$('#theme').onclick=()=>{ const r=document.documentElement; r.dataset.theme=r.dataset.theme==='dark'?'light':'dark'; };
document.documentElement.dataset.theme=matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light';
function spy(){ let at='top'; for(const [id] of NAV) if(document.getElementById(id).getBoundingClientRect().top<200) at=id; document.querySelectorAll('[data-go]').forEach(b=>b.setAttribute('aria-current',b.dataset.go===at)); }
addEventListener('scroll',spy,{passive:true});
addEventListener('resize',wires); document.fonts&&document.fonts.ready.then(wires);
document.addEventListener('mousemove',e=>{ const t=e.target.closest&&e.target.closest('[data-tip]'), tip=$('#tip');
  if(!t){ tip.style.display='none'; return; } tip.textContent=t.dataset.tip; tip.style.display='block'; tip.style.left=Math.min(e.clientX+14,innerWidth-270)+'px'; tip.style.top=e.clientY+14+'px'; });

/* ---------- search everything: cards, problems, lessons, reading, books ---------- */
const ALL=SITES.flatMap(site=>Object.entries(D.problems[site]).flatMap(([code,rows])=>rows.map(r=>({site,code,r,id:String(r[0]).toLowerCase(),title:r[1].toLowerCase()}))));
const ALIAS={lc:'LeetCode',leetcode:'LeetCode',cf:'Codeforces',codeforces:'Codeforces',ac:'AtCoder',atcoder:'AtCoder',cses:'CSES'};
const bodyOf=c=>[info(c).sig,info(c).idea,THEORY[c]?.[0],THEORY[c]?.[2],TOPICS[c]?.theory,TOPICS[c]?.trap,...(DEPTH[c]?.more||[]),...(DEPTH[c]?.quiz||[]).flat()].filter(Boolean).join(' ').toLowerCase();
const OTHER_ITEMS=[
  ...Object.entries(TRACKS).flatMap(([id,t])=>codes(id).map(c=>({kind:'Card',rank:0,code:c,label:info(c).name,sub:`${t.name} card`,name:info(c).name.toLowerCase(),body:c.toLowerCase()+' '+bodyOf(c)}))),
  ...D.path.flatMap(sec=>sec.lessons.map(([num,title,url])=>({kind:'Lesson',rank:1,url,label:`${num}. ${title}`,sub:'simplebank: '+sec.title,name:title.toLowerCase(),body:'simplebank '+sec.title.toLowerCase()}))),
  ...LINKS.map(l=>({kind:'Reading',rank:3,url:l.u,label:l.t,sub:l.cf?'Codeforces blog':new URL(l.u).hostname.replace('www.',''),name:l.t.toLowerCase(),body:l.u.toLowerCase()})),
  ...[...new Map(Object.values(D.course).flatMap(c=>c.books)).entries()].map(([title,uri])=>({kind:'Book',rank:3,url:uri,label:title,sub:'your library',name:title.toLowerCase(),body:'book'}))
];
/* lower score is better; problems match on number or title only */
function search(text){
  let q=text.toLowerCase().trim().replace(/^#/,''), site=null;
  const m=q.match(/^(leetcode|lc|codeforces|cf|atcoder|ac|cses)(?:\s+|$)(.*)$/); if(m){ site=ALIAS[m[1]]; q=m[2].trim(); }
  if(!q) return [];
  const words=q.split(/\s+/), has=t=>words.every(w=>t.includes(w)), found=[];
  if(!site) for(const it of OTHER_ITEMS){
    const score=it.name===q?0 : it.name.startsWith(q)?1 : has(it.name)?2 : q.length>2&&has(it.name+' '+it.body)?5 : -1;
    if(score>=0) found.push([score,it.rank,it]); }
  for(const p of ALL){ if(site&&p.site!==site)continue;
    const score=p.id===q?0 : p.title===q?1 : p.id.startsWith(q)?3 : p.title.startsWith(q)?3 : has(p.title)?4 : -1;
    if(score>=0) found.push([score,2,{kind:p.site,code:p.code,problem:p,label:p.r[1],num:p.r[0],sub:info(p.code).name,url:URLS[p.site](p.r[2])}]); }
  return found.sort((a,b)=>a[0]-b[0]||a[1]-b[1]||(a[2].problem&&b[2].problem?SITES.indexOf(a[2].kind)-SITES.indexOf(b[2].kind)||String(a[2].num).localeCompare(String(b[2].num),undefined,{numeric:true}):0)).map(x=>x[2]);
}
let hits=[], at=0;
function showHits(){
  const found=search($('#fq').value); hits=found.slice(0,30); at=0;
  $('#fnote').textContent=!$('#fq').value.trim()?`Searches ${fmt(ALL.length)} problems and all cards, lessons, reading links and books.`:found.length?`${fmt(found.length)} match${found.length>1?'es':''}${found.length>30?', showing 30':''}`:'Nothing matches.';
  $('#fr').innerHTML=hits.map((h,i)=>`<li role="option" id="fr${i}" data-hit="${i}" aria-selected="${i===0}"><span class="tag">${h.kind}</span><span class="t">${h.num!=null?`<b>${esc(h.num)}</b> `:''}${esc(h.label)}<small>${esc(h.sub)}</small></span>${h.problem?`<a href="${esc(h.url)}" target="_blank" rel="noopener">Problem page</a>`:''}</li>`).join('');
  $('#fr').scrollTop=0;
}
function move(d){ if(!hits.length)return; at=(at+d+hits.length)%hits.length; document.querySelectorAll('#fr li').forEach((li,i)=>li.setAttribute('aria-selected',i===at)); $('#fr'+at).scrollIntoView({block:'nearest'}); $('#fq').setAttribute('aria-activedescendant','fr'+at); }
function pickHit(i){ const h=hits[i]; if(!h)return; $('#finder').close(); if(h.code) openPattern(h.code,h.problem); else window.open(h.url,'_blank','noopener'); }
function openFinder(text){ const d=$('#finder'); if($('#drawer').open) $('#drawer').close(); if(!d.open) d.showModal(); if(text!=null) $('#fq').value=text; showHits(); $('#fq').focus(); $('#fq').select(); }
$('#findbtn').onclick=()=>openFinder();
$('#fq').oninput=showHits;
$('#fq').onkeydown=e=>{ if(e.key==='ArrowDown'){ e.preventDefault(); move(1); } else if(e.key==='ArrowUp'){ e.preventDefault(); move(-1); } else if(e.key==='Enter'){ e.preventDefault(); pickHit(at); } else if(e.key==='Escape'){ e.preventDefault(); $('#finder').close(); } };
$('#finder').addEventListener('click',e=>{ if(e.target===$('#finder')) return $('#finder').close(); if(e.target.closest('a'))return; const li=e.target.closest('[data-hit]'); if(li) pickHit(+li.dataset.hit); });
document.addEventListener('keydown',e=>{ const typing=/^(INPUT|TEXTAREA)$/.test(document.activeElement.tagName); if((e.key==='/'&&!typing)||(e.key.toLowerCase()==='k'&&(e.ctrlKey||e.metaKey))){ e.preventDefault(); openFinder(); } });
scrollbar($('#fr'),$('#finder .frbox'));

/* deep links: #open:KNAP  #map:0.0.0  #menu:KNAP (drawer with a dropdown open)  #units */
const [h,arg]=location.hash.slice(1).split(':');
showTrack(TRACKS[h]?h:h==='open'&&arg?trackOf(arg):'algo');
if(TRACKS[h]&&arg) $('#'+arg)?.scrollIntoView({behavior:'instant'});
if(h==='open'&&arg) openPattern(arg);
if(h==='menu'&&arg){ openPattern(arg); $('#panel').scrollTop=$('#panel .all').offsetTop-40; $('#panel .lv button').click(); }
if(h==='map'&&arg){ path=arg.split('.').map(Number); board(); $('#map').scrollIntoView({behavior:'instant'}); }
if(h==='find') openFinder(decodeURIComponent(arg||''));
if(h==='units') $('#all').scrollIntoView({behavior:'instant'});
if(h==='audit'){ const bad=[]; const lines=el=>{ const r=document.createRange(); r.selectNodeContents(el); return new Set([...r.getClientRects()].filter(x=>x.width>1).map(x=>Math.round((x.top+x.bottom)/20))).size; };
  const check=(sel,where)=>document.querySelectorAll(sel).forEach(el=>{ if(el.offsetParent&&lines(el)>1) bad.push(where+' wraps: '+el.textContent.trim()); });
  for(const id of Object.keys(TRACKS)){ showTrack(id); check('#tracks .btn',id); check('#navlist .nav',id); 
    const walk=(node,p)=>{ path=p; board(); check('#mapbody .node > span:first-child',id); check('#mapbody .col h3',id+' heading'); if(document.documentElement.scrollWidth>innerWidth) bad.push(id+' page overflows');
      const map=$('#mapbody .hscroll'); if(map.scrollWidth>map.clientWidth+1) bad.push(id+' map scrolls sideways at '+p); node.o.forEach((o,i)=>{ if(typeof o[1]!=='string') walk(o[1],[...p,i]); else { path=[...p,i]; board(); if(map.isConnected){} const m=$('#mapbody .hscroll'); if(m.scrollWidth>m.clientWidth+1) bad.push(id+' map scrolls sideways at '+path); } }); };
    walk(TRACKS[id].tree,[]); path=[]; board(); }
  const uniq=[...new Set(bad)]; document.body.innerHTML=`<pre style="font-size:13px">width ${innerWidth}: ${uniq.length} layout problems\n${uniq.slice(0,60).join('\n')}</pre>`; }
if(h==='test'){ const out=[];
  for(const c of [...Object.keys(P),'UNCAT']){ try{ openPattern(c); if(P[c]&&(!V[c]||V[c]().some(f=>/NaN|undefined/.test(f.svg+f.cap)))) out.push(c+':anim'); if(P[c]&&!ICONS[c]) out.push(c+':icon'); }catch(e){ out.push(c+':'+e.message); } }
  $('#drawer').close();
  for(const id of Object.keys(TRACKS)){ try{ showTrack(id);
      for(const c of codes(id)){ openPattern(c); if(!V[c]||V[c]().some(f=>/NaN|undefined/.test(f.svg+f.cap))) out.push(c+':anim'); if(!ICONS[c]) out.push(c+':icon'); if(!info(c).name) out.push(c+':name'); if(!theory(c)) out.push(c+':theory'); if(!depth(c)) out.push(c+':depth'); if(Object.keys(D.course).length&&(COURSE[c]||DEPTH[c]?.course)&&!courseBox(c)) out.push(c+':course'); }
      const miss=codes(id).filter(c=>!leaves(TRACKS[id].tree).includes(c)); if(miss.length) out.push(id+' tree misses '+miss); const bad=leaves(TRACKS[id].tree).filter(c=>!codes(id).includes(c)); if(bad.length) out.push(id+' tree unknown '+bad);
      $('#drawer').close(); }catch(e){ out.push(id+': '+e.message); } }
  showTrack('design'); const first=$('#bankbody [data-lesson]'); first.click(); $('#bankbody [data-mark]').click(); const prog=$('#bankbody .bar').getAttribute('aria-valuenow'); $('#bankbody [data-mark]').click();
  const summary=Object.keys(TRACKS).map(id=>id+' '+codes(id).length).join(', ')+`; links ${LINKS.length}; lessons ${D.path.flatMap(s=>s.lessons).length}; progress after mark ${prog}; templates ${Object.keys(D.code).length}; deep cards ${Object.keys(DEPTH).length}; course links ${Object.keys(TRACKS).flatMap(codes).filter(c=>courseBox(c)).length}; failures [${out}]`;
  showTrack('algo');
  const counted=SITES.map(s=>s+' '+Object.values(D.problems[s]).reduce((a,l)=>a+l.length,0));
  try{ /* drive the dropdown, search and paging the way a user would */
    const top=q=>{ const h=search(q)[0]; return h?`${h.kind} ${h.num??h.label} ${h.code??''}`:'none'; };
    openFinder('84'); const press=k=>$('#fq').dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true})); press('Enter');
    const found=[top('84'),top('lc 84'),top('cf 4a'),top('cses 1640'),top('two sum'),top('histogram'),top('deadlock'),top('tcp'),top('grpc'),top('zzzzqq')].join(' | ')+` | enter opened: ${$('#panel .found a')?.textContent} / ${$('#panel h2')?.textContent}`; $('#drawer').close();
  openPattern('KNAP'); const $p=s=>$('#panel '+s), key=k=>document.activeElement.dispatchEvent(new KeyboardEvent('keydown',{key:k,bubbles:true}));
  const before=$p('.count').textContent; $p('.lv button').click(); const opened=!$p('.lv .menu').hidden; key('ArrowDown'); key('Enter');
  const afterKey=$p('.lv button span').textContent+' -> '+$p('.count').textContent, closed=$p('.lv .menu').hidden;
  openPattern('SIM'); const a=$('#panel .all ul.examples').children.length; $p('.more').click(); const more=$('#panel .all ul.examples').children.length;
  $p('.all input').value='zzzzqq'; $p('.all input').dispatchEvent(new Event('input')); const none=$p('.count').textContent;
  openPattern('DSU'); $('#panel [data-site="Codeforces"]').click(); $p('.lv button').click(); key('End'); key('Enter'); const tab=$p('.lv button span').textContent+' '+$p('.count').textContent;
  $('#panel [data-site="LeetCode"]').click(); $p('.or button').click(); key('End'); key('Enter'); const sorted=$p('.or button span').textContent+', first: '+$('#panel .all ul.examples a').textContent;
  const bar=$('#drawer .sb'), ui=`finder: ${found}\ndropdown opened=${opened} closed=${closed} [${before}] [${afterKey}]\npaging ${a} to ${more}, no match: ${none}\ntabs: ${tab} / ${sorted}\nselects=${document.querySelectorAll('select').length} drawer scrollbar=${!!bar}`;
  out.ui=ui; }catch(e){ out.ui='UI TEST ERROR '+e.message+' '+e.stack; }
  $('#drawer').close(); document.body.innerHTML=`<pre style="font-size:14px">patterns ${Object.keys(P).length} animations ${Object.keys(V).length} failures [${out}]\ntree covers ${new Set(leaves(TREE)).size}\n${counted.join(', ')}\n${out.ui}\n${summary}</pre>`; }
