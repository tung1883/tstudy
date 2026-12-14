/* ---------- drawing helpers ---------- */
const R = (x,y,w,h,cls='c',r=6) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${cls}"/>`;
const T = (x,y,s,cls='') => `<text x="${x}" y="${y}" class="${cls}">${esc(s)}</text>`;
const C = (x,y,r,cls='c') => `<circle cx="${x}" cy="${y}" r="${r}" class="${cls}"/>`;
const E = (x1,y1,x2,y2,cls='e') => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${cls}"/>`;
const F = (svg, cap, h=250) => ({svg:`<svg viewBox="0 0 640 ${h}" role="img" aria-label="${esc(cap)}">${svg}</svg>`, cap});
const rowX = (n,w=54) => (640 - n*w)/2;
function cells(a, y, cls=()=>'c', w=54, index=true){
  const x = rowX(a.length,w);
  return a.map((v,i) => R(x+i*w+2,y,w-4,40,cls(i)) + T(x+i*w+w/2,y+20,v) + (index?T(x+i*w+w/2,y-10,i,'t2'):'')).join('');
}
function ptr(n, i, y, name, k=1, w=54){
  const x = rowX(n,w)+i*w+w/2;
  return `<path d="M${x} ${y}l-7 11h14z" class="p${k}"/>` + T(x,y+24,name);
}
function arrowE(a,b,r,cls){ const dx=b[0]-a[0], dy=b[1]-a[1], d=Math.hypot(dx,dy), ux=dx/d, uy=dy/d;
  const x2=b[0]-ux*(r+2), y2=b[1]-uy*(r+2);
  return E(a[0]+ux*r,a[1]+uy*r,x2,y2,cls) + `<path d="M${x2} ${y2}L${x2-ux*9-uy*5} ${y2-uy*9+ux*5}L${x2-ux*9+uy*5} ${y2-uy*9-ux*5}z" class="${cls==='eon'?'p1':'t2'}" fill="currentColor"/>`; }

/* ---------- animations: each returns frames ---------- */
const V = {};
V.HASH = () => { const a=[8,3,11,2,7,15], seen=[], out=[];
  for(let i=0;i<a.length;i++){ const need=9-a[i], j=a.indexOf(need), hit=j>=0&&j<i;
    out.push(F(cells(a,40,k=>k===i?'on':hit&&k===j?'ok':'c') + T(320,125,'map: value to index','t2') + seen.map((v,k)=>R(rowX(seen.length,80)+k*80+2,140,76,36)+T(rowX(seen.length,80)+k*80+40,158,v+' : '+k)).join(''),
      hit?`${a[i]} needs ${need}, which is already in the map. Answer: indices ${j} and ${i}.`:`Target 9. At ${a[i]} we need ${need}. Not in the map yet, so store ${a[i]}.`));
    if(hit) break; seen.push(a[i]); } return out; };
V.TWOPTR = () => { const a=[1,3,4,6,8,11,13]; let l=0,r=a.length-1; const out=[];
  while(l<r){ const s=a[l]+a[r];
    out.push(F(cells(a,60,i=>i===l?'on':i===r?'alt':i<l||i>r?'off':'c')+ptr(7,l,106,'left')+ptr(7,r,106,'right',2)+T(320,200,`${a[l]} + ${a[r]} = ${s}   target 10`),
      s===10?'Found the pair.':s<10?'Sum too small. The left value can never reach 10, so move left forward.':'Sum too big. The right value can never fit, so move right back.',230));
    if(s===10) break; s<10?l++:r--; } return out; };
V.WINDOW = () => { const a=[...'abcabcbb']; let l=0,best=0; const out=[];
  for(let r=0;r<a.length;r++){ const prev=a.slice(l,r).indexOf(a[r]); let msg='Grow the window to the right. Still no repeated letter.';
    if(prev>=0){ l+=prev+1; msg=`'${a[r]}' repeats, so shrink from the left until it is gone.`; }
    best=Math.max(best,r-l+1); const x=rowX(8);
    out.push(F(R(x+l*54-2,52,(r-l+1)*54+4,56,'on',10)+cells(a,60,i=>i<l||i>r?'off':'c')+ptr(8,l,116,'left')+ptr(8,r,152,'right',2)+T(320,212,`length ${r-l+1}   best ${best}`),msg)); } return out; };
V.BSEARCH = () => { const a=[2,5,8,12,16,23,38,56]; let l=0,h=a.length-1; const out=[];
  while(l<=h){ const m=(l+h)>>1;
    out.push(F(cells(a,60,i=>i===m?(a[m]===56?'ok':'on'):i<l||i>h?'off':'c')+ptr(8,l,106,'lo')+ptr(8,h,142,'hi',2)+ptr(8,m,178,'mid',3),
      a[m]===56?'mid holds 56. Done.':a[m]<56?`${a[m]} < 56: everything up to mid is ruled out.`:`${a[m]} > 56: everything from mid on is ruled out.`));
    if(a[m]===56) break; a[m]<56?l=m+1:h=m-1; } return out; };
V.BSANS = () => { const piles=[3,6,7,11]; let l=1,h=11; const out=[];
  const draw=(l,h,m,cap)=>{ let s=''; const w=52;
    for(let k=1;k<=11;k++) s+=R(34+(k-1)*w,150,w-4,36,k===m?'on':k<l||k>h?'off':'c')+T(34+(k-1)*w+24,168,k);
    piles.forEach((p,i)=>{ s+=R(220+i*54,110-p*8,40,p*8,'on',3)+T(240+i*54,124,p); });
    s+=T(320,214,'candidate eating speeds (bananas per hour)','t2'); out.push(F(s,cap,230)); };
  while(l<h){ const m=(l+h)>>1, t=piles.reduce((s,p)=>s+Math.ceil(p/m),0);
    draw(l,h,m,`Try speed ${m}: it takes ${t} hours. Limit is 8, so it ${t<=8?'works. Try slower.':'fails. Must go faster.'}`); t<=8?h=m:l=m+1; }
  draw(l,h,l,`Smallest speed that works is ${l}. We searched the answer, not the input.`); return out; };
V.PREFIX = () => { const a=[3,1,-2,4,2], p=[0]; a.forEach(v=>p.push(p.at(-1)+v)); const out=[]; let count=0;
  for(let i=1;i<p.length;i++){ const need=p[i]-4, js=p.slice(0,i).flatMap((v,j)=>v===need?[j]:[]); count+=js.length;
    out.push(F(T(320,22,'array','t2')+cells(a,44,k=>js.length&&k>=js.at(-1)&&k<i?'ok':k===i-1?'on':'c',54,false)+T(320,115,'prefix sums','t2')+cells(p,140,k=>k===i?'on':js.includes(k)?'alt':k>i?'off':'c')+T(320,215,`subarrays with sum 4 so far: ${count}`),
      js.length?`prefix ${p[i]} minus 4 = ${need} was seen before, so the slice after it sums to 4.`:`Looking for an earlier prefix equal to ${need}. None yet.`,235)); } return out; };
V.KADANE = () => { const a=[-2,1,-3,4,-1,2,1,-5,4]; let cur=0,best=-1e9,s=0; const out=[];
  a.forEach((v,i)=>{ const restart=i===0||cur<0; if(restart){cur=v;s=i}else cur+=v; best=Math.max(best,cur);
    let g=E(30,130,610,130); a.forEach((u,k)=>{ const h=Math.abs(u)*18; g+=R(38+k*64,u>0?130-h:130,44,h,k===i?'alt':k>=s&&k<i?'on':k>i?'off':'c',3)+T(60+k*64,u>0?142:118,u); });
    out.push(F(g+T(320,238,`best ending here ${cur}    best overall ${best}`),restart?`The running sum before this is useless, so restart at ${v}.`:`Extend the run with ${v}.`)); }); return out; };
function bars(a,i,st,ans){ let g=''; a.forEach((v,k)=>{ const h=(v-64)*11; g+=R(40+k*70,170-h,48,h,k===i?'alt':st.includes(k)?'on':ans[k]!=null?'off':'c',4)+T(64+k*70,184,v)+T(64+k*70,206,ans[k]??'-','t2'); }); return g; }
V.MONO = () => { const a=[73,74,75,71,69,72,76,73], st=[], ans=Array(8).fill(null), out=[];
  const snap=(i,cap)=>out.push(F(bars(a,i,st,ans)+T(320,232,`stack (days still waiting): [ ${st.map(k=>a[k]).join(', ')} ]`),cap));
  a.forEach((v,i)=>{ while(st.length&&a[st.at(-1)]<v){ const k=st.pop(); ans[k]=i-k; snap(i,`${v} is warmer than ${a[k]}: day ${k} waits ${i-k} day(s). Pop it.`); }
    st.push(i); snap(i,`Push ${v}. The stack stays decreasing.`); }); return out; };
V.STACK = () => { const a=[...'{[()()]}'], st=[], out=[];
  a.forEach((ch,i)=>{ const open='([{'.includes(ch); open?st.push(ch):st.pop();
    out.push(F(cells(a,30,k=>k===i?'on':k<i?'off':'c',54,false)+st.map((c,k)=>R(290,200-k*34,60,30,k===st.length-1?'alt':'c')+T(320,215-k*34,c)).join('')+E(280,234,360,234)+T(410,215,'stack','t2'),
      open?`'${ch}' opens: push it.`:`'${ch}' closes the bracket on top: pop.${!st.length?' Stack empty, so the string is valid.':''}`)); }); return out; };
V.FASTSLOW = () => { const pos=[[60,125],[150,125],[240,125],[330,60],[430,60],[500,125],[430,190],[330,190]], nx=[1,2,3,4,5,6,7,2];
  let s=0,f=0; const out=[];
  const snap=cap=>{ let g=''; nx.forEach((j,i)=>g+=arrowE(pos[i],pos[j],20,'e')); pos.forEach((p,i)=>{ g+=C(...p,20,i===s&&i===f?'ok':i===s?'on':i===f?'alt':'c')+T(...p,i); });
    g+=T(pos[s][0],pos[s][1]-32,'slow')+T(pos[f][0],pos[f][1]+34,'fast'); out.push(F(g,cap)); };
  snap('Both start at the head. slow moves 1 step, fast moves 2.');
  do{ s=nx[s]; f=nx[nx[f]]; snap(s===f?`They meet at node ${s}, which proves there is a cycle.`:'Inside the loop the gap shrinks by 1 every step.'); }while(s!==f);
  return out; };
V.GRAPH = () => { const g=['S..#....','.#.#.##.','.#...#..','.####...','......#T'], d={'0,0':0}, q=[[0,0]];
  while(q.length){ const [r,c]=q.shift(); [[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>{ const y=r+a,x=c+b; if(g[y]?.[x]&&g[y][x]!=='#'&&d[y+','+x]==null){ d[y+','+x]=d[r+','+c]+1; q.push([y,x]); }}); }
  const goal=d['4,7']; return Array.from({length:goal+1},(_,t)=>{ let s=''; g.forEach((row,r)=>[...row].forEach((ch,c)=>{ const v=d[r+','+c];
    s+=R(144+c*44,14+r*44,40,40,ch==='#'?'wall':v===t?(ch==='T'?'ok':'alt'):v<t?'on':'c')+(v!=null&&v<=t?T(164+c*44,34+r*44,v):ch==='T'?T(164+c*44,34+r*44,'T'):''); }));
    return F(s,t===goal?`Target reached at distance ${t}, and no shorter route exists.`:`BFS ring ${t}: every orange cell is exactly ${t} steps from S.`,245); }); };
function netg(pos,edges,cls,lab,ecl=()=>'e',dir=false,w){ let s=''; edges.forEach(([a,b,c],i)=>{ s+=dir?arrowE(pos[a],pos[b],22,ecl(i)):E(...pos[a],...pos[b],ecl(i));
  if(w) s+=R((pos[a][0]+pos[b][0])/2-11,(pos[a][1]+pos[b][1])/2-10,22,20,'off')+T((pos[a][0]+pos[b][0])/2,(pos[a][1]+pos[b][1])/2,c); });
  pos.forEach((p,i)=>s+=C(...p,22,cls(i))+T(...p,lab(i))); return s; }
V.DSU = () => { const p=[0,1,2,3,4,5,6], ops=[[0,1],[2,3],[1,3],[4,5],[5,6],[3,6]], out=[];
  const find=x=>p[x]===x?x:p[x]=find(p[x]);
  const draw=(cap,a,b)=>{ const roots=p.map((_,i)=>i).filter(i=>p[i]===i), pos=[]; const w=600/roots.length;
    const place=(i,x,y,sp)=>{ pos[i]=[x,y]; const k=p.map((_,j)=>j).filter(j=>j!==i&&p[j]===i); k.forEach((j,n)=>place(j,x-sp/2+sp*(n+.5)/k.length,y+75,sp/k.length)); };
    roots.forEach((r,n)=>place(r,20+w*(n+.5),45,w));
    const edges=p.flatMap((v,i)=>v!==i?[[i,v]]:[]); out.push(F(netg(pos,edges,i=>i===a||i===b?'on':p[i]===i?'ok':'c',i=>i,()=>'e',true),cap)); };
  draw('Seven items, each its own group. A green ring marks a root.');
  ops.forEach(([a,b])=>{ const x=find(a),y=find(b); if(x!==y)p[y]=x; draw(`union(${a}, ${b}): hang one root under the other.`,a,b); }); return out; };
V.TOPO = () => { const pos=[[80,60],[80,190],[240,125],[400,60],[400,190],[560,125]], e=[[0,2],[1,2],[2,3],[2,4],[3,5],[4,5],[1,4]], done=[], out=[];
  const deg=i=>e.filter(([a,b])=>b===i&&!done.includes(a)).length;
  const snap=cap=>out.push(F(netg(pos,e,i=>done.includes(i)?'off':deg(i)===0?'on':'c',i=>i,()=>'e',true)+T(320,235,`order: ${done.join(', ')||'(empty)'}`),cap));
  snap('Blue nodes have no unfinished prerequisite.');
  while(done.length<6){ const i=pos.findIndex((_,i)=>!done.includes(i)&&deg(i)===0); done.push(i); snap(`Take node ${i} and remove its outgoing edges.`); } return out; };
V.DIJKSTRA = () => { const pos=[[60,125],[220,45],[220,205],[420,60],[570,160]], e=[[0,1,4],[0,2,1],[2,1,2],[1,3,1],[2,3,5],[3,4,3]], d=[0,99,99,99,99], done=[], par=[], out=[];
  const snap=(c,cap)=>out.push(F(netg(pos,e,i=>i===c?'alt':done.includes(i)?'ok':d[i]<99?'on':'c',i=>d[i]<99?d[i]:'inf',i=>par.includes(i)?'eon':'e',false,true),cap));
  snap(-1,'Numbers in the circles are the best known distance from the left node.');
  while(done.length<5){ let u=-1; d.forEach((v,i)=>{ if(!done.includes(i)&&(u<0||v<d[u]))u=i; }); done.push(u);
    e.forEach(([a,b,w],k)=>{ const v=a===u?b:b===u?a:-1; if(v>=0&&!done.includes(v)&&d[u]+w<d[v]){ d[v]=d[u]+w; e.forEach(([x,y],j)=>{ if((x===v||y===v)&&par.includes(j)&&j!==k){ const o=x===v?y:x; if(d[o]<d[v]) par.splice(par.indexOf(j),1); }}); par.push(k); }});
    snap(u,`Settle the closest unsettled node (distance ${d[u]}) and relax its edges.`); } return out; };
V.DP1D = () => { const a=[2,7,9,3,1], dp=[], out=[];
  a.forEach((v,i)=>{ const skip=dp[i-1]??0, take=(dp[i-2]??0)+v; dp[i]=Math.max(skip,take);
    out.push(F(T(320,28,'house values','t2')+cells(a,50,k=>k===i?'on':'c',70,false)+T(320,125,'dp[i] = best loot using houses 0..i','t2')+cells(a.map((_,k)=>dp[k]??''),155,k=>k===i?'ok':k===i-1||k===i-2?'alt':'c',70),
      `dp[${i}] = max(skip: ${skip}, rob: ${take-v} + ${v}) = ${dp[i]}`,215)); }); return out; };
V.KNAP = () => { const coins=[1,3,4], dp=[0], out=[];
  for(let s=1;s<=6;s++){ const from=coins.filter(c=>c<=s).map(c=>[c,dp[s-c]+1]); const [c,v]=from.reduce((a,b)=>b[1]<a[1]?b:a); dp[s]=v;
    out.push(F(T(320,35,'coins 1, 3, 4. Fewest coins for each amount','t2')+cells(Array.from({length:7},(_,i)=>dp[i]??''),90,i=>i===s?'ok':i===s-c?'on':from.some(([k])=>s-k===i)?'alt':'c',70),
      `Amount ${s}: options ${from.map(([k,n])=>`coin ${k} gives ${n}`).join(', ')}. Best is ${v}.`,180)); } return out; };
V.STRDP = () => { const a='abcde', b='ace', t=[...Array(4)].map(()=>Array(6).fill(0)), out=[], done=[];
  const draw=(i,j,cap)=>{ let s=''; [...a].forEach((c,k)=>s+=T(262+k*52,22,c)); [...b].forEach((c,k)=>s+=T(166,104+k*46,c));
    for(let y=0;y<4;y++)for(let x=0;x<6;x++){ const seen=y===0||x===0||done.includes(y+','+x);
      s+=R(186+x*52,40+y*46,48,42,y===i&&x===j?'ok':(i&&((y===i-1&&x===j)||(y===i&&x===j-1)||(y===i-1&&x===j-1)))?'alt':'c')+(seen?T(210+x*52,61+y*46,t[y][x]):''); }
    out.push(F(s,cap,230)); };
  draw(0,0,'Longest common subsequence of "abcde" and "ace". Empty prefixes score 0.');
  for(let i=1;i<=3;i++)for(let j=1;j<=5;j++){ const m=b[i-1]===a[j-1]; t[i][j]=m?t[i-1][j-1]+1:Math.max(t[i-1][j],t[i][j-1]); done.push(i+','+j);
    draw(i,j,m?`'${b[i-1]}' matches: diagonal + 1 = ${t[i][j]}`:`No match: take the larger of up and left = ${t[i][j]}`); } return out; };
V.INTERVALS = () => { const a=[[1,3],[2,6],[8,10],[9,12],[14,16]], m=[], out=[]; const X=v=>30+v*36;
  a.forEach(([l,r],i)=>{ const top=m.at(-1), join=top&&l<=top[1]; if(join) top[1]=Math.max(top[1],r); else m.push([l,r]);
    let s=''; for(let v=0;v<=16;v+=2) s+=E(X(v),20,X(v),200)+T(X(v),214,v,'t2');
    a.forEach(([x,y],k)=>s+=R(X(x),24+k*24,(y-x)*36,16,k===i?'alt':k<i?'off':'c',4));
    m.forEach(([x,y])=>s+=R(X(x),160,(y-x)*36,26,'ok',4)+T(X((x+y)/2),173,x+'-'+y));
    out.push(F(s,join?`[${l},${r}] starts before the last block ends: merge them.`:`[${l},${r}] starts after the last block: open a new one.`,230)); }); return out; };
V.HEAP = () => { const a=[5,2,9,1,7,6,8]; let h=[]; const out=[], pos=[[320,120],[240,200],[400,200]];
  a.forEach((v,i)=>{ let msg=`Heap has room: add ${v}.`; if(h.length<3) h.push(v); else if(v>h[0]){ msg=`${v} beats the smallest (${h[0]}): replace it.`; h[0]=v; } else msg=`${v} is not above the smallest (${h[0]}): ignore it.`; h.sort((x,y)=>x-y);
    let s=cells(a,30,k=>k===i?'alt':k<i?'off':'c'); h.slice(1).forEach((_,k)=>s+=E(...pos[0],...pos[k+1])); h.forEach((x,k)=>s+=C(...pos[k],22,k===0?'on':'c')+T(...pos[k],x));
    s+=T(480,120,'root = k-th largest','t2'); out.push(F(s,msg+' Min-heap of size k=3.')); }); return out; };
V.TREE = () => { const pos=[[320,35],[200,100],[440,100],[140,165],[260,165],[500,165],[220,225]], e=[[0,1],[0,2],[1,3],[1,4],[2,5],[4,6]], h={}, out=[];
  const go=i=>{ const k=e.filter(([a])=>a===i).map(([,b])=>b); k.forEach(go); h[i]=1+Math.max(0,...k.map(j=>h[j]));
    out.push(F(netg(pos,e,j=>j===i?'ok':h[j]?'on':'c',j=>h[j]??'?'),k.length?`Children reported ${k.map(j=>h[j]).join(' and ')}, so this node returns ${h[i]}.`:'A leaf returns height 1.')); }; go(0); return out; };
V.BACKTRACK = () => { const out=[], nodes=[[320,30,'{ }']], e=[], found=[];
  const build=(i,set,x,y,w,me)=>{ if(i===3) return; [true,false].forEach((take,n)=>{ const nx=x+(n?w:-w), ns=take?[...set,i+1]:set, id=nodes.length; nodes.push([nx,y+66,'{'+ns.join('')+'}']); e.push([me,id]); build(i+1,ns,nx,y+66,w/2,id); }); };
  build(0,[],320,30,160,0);
  nodes.forEach((nd,v)=>{ const path=[v]; let c=v; while(c){ c=e.find(([,b])=>b===c)[0]; path.push(c); }
    const leaf=!e.some(([a])=>a===v); if(leaf) found.push(nd[2]);
    let s=''; e.forEach(([a,b])=>s+=E(nodes[a][0],nodes[a][1],nodes[b][0],nodes[b][1],b<=v&&path.includes(b)?'eon':'e'));
    nodes.forEach(([x,y,l],k)=>s+=R(x-24,y-14,48,28,k===v?(leaf?'ok':'alt'):k<v?'on':'c')+T(x,y,k<=v?l:''));
    out.push(F(s,leaf?`Leaf: record ${nd[2]} (${found.length} of 8), then undo and go back.`:`Choose: take or skip element ${Math.round((nd[1]-30)/66)+1}.`,250)); }); return out; };

