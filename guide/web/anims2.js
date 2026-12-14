/* animations for the remaining patterns; helpers come from anims.js */
const X = (n,i,w=54) => rowX(n,w)+i*w+w/2;
const note = (y,s,cls='t2') => T(320,y,s,cls);
function grid(m, x, y, w, h, cls=()=>'c', lab=(r,c)=>m[r][c]){
  return m.map((row,r)=>row.map((_,c)=>R(x+c*w+2,y+r*h+2,w-4,h-4,cls(r,c))+T(x+c*w+w/2,y+r*h+h/2,lab(r,c))).join('')).join('');
}
const boxRow = (a,y,w,cls=()=>'c') => cells(a,y,cls,w,false);
const bin = (v,n=8) => v.toString(2).padStart(n,'0');

V.COUNT = () => { const a=[...'banana'], m={}, out=[];
  a.forEach((ch,i)=>{ m[ch]=(m[ch]||0)+1; const k=Object.keys(m); let s=boxRow(a,20,54,j=>j===i?'on':j<i?'off':'c');
    k.forEach((c,j)=>{ const x=rowX(k.length,90)+j*90+25; s+=R(x,200-m[c]*32,40,m[c]*32,c===ch?'on':'c',6)+T(x+20,218,c)+T(x+20,188-m[c]*32,m[c]); });
    out.push(F(s,`Read '${ch}': its count becomes ${m[ch]}. Work with the counts, not the letters.`,235)); }); return out; };
V.CYCLIC = () => { const a=[3,4,-1,1], out=[];
  const snap=(i,j,cap)=>out.push(F(note(30,'value v belongs at index v - 1')+cells(a,80,k=>k===i?'on':k===j?'alt':a[k]===k+1?'ok':'c',70),cap,170));
  snap(-1,-1,'Find the first missing positive number using no extra memory.');
  for(let i=0;i<a.length;){ const v=a[i]; if(v>0&&v<=a.length&&a[v-1]!==v){ snap(i,v-1,`${v} belongs at index ${v-1}: swap them.`); [a[i],a[v-1]]=[a[v-1],a[i]]; snap(v-1,i,`${v} is now home.`); } else i++; }
  const miss=a.findIndex((v,i)=>v!==i+1); snap(miss,-1,`Index ${miss} does not hold ${miss+1}, so ${miss+1} is the first missing positive.`); return out; };
V.MATRIX = () => { const m=[[1,2,3,4],[5,6,7,8],[9,10,11,12]], seen=[], out=[]; let t=0,b=2,l=0,r=3;
  const go=(y,x,cap)=>{ seen.push(y+','+x); out.push(F(grid(m,200,20,60,56,(i,j)=>i===y&&j===x?'alt':seen.includes(i+','+j)?'on':'c')+note(215,'output: '+seen.map(k=>{const [i,j]=k.split(',');return m[i][j]}).join(' ')),cap,235)); };
  while(t<=b&&l<=r){ for(let x=l;x<=r;x++) go(t,x,'Walk the top edge, then shrink the top.'); t++; for(let y=t;y<=b;y++) go(y,r,'Down the right edge, then shrink the right.'); r--;
    if(t<=b){ for(let x=r;x>=l;x--) go(b,x,'Back along the bottom edge.'); b--; } if(l<=r){ for(let y=b;y>=t;y--) go(y,l,'Up the left edge.'); l++; } } return out; };
V.SIM = () => { const cmd=[...'GGLGGLGGLGG'], d=[[0,-1],[-1,0],[0,1],[1,0]], names=['north','west','south','east']; let x=3,y=3,h=0; const trail=[[x,y]], out=[];
  cmd.forEach((c,i)=>{ if(c==='L') h=(h+1)%4; else { x+=d[h][0]; y+=d[h][1]; trail.push([x,y]); }
    let s=boxRow(cmd,8,36,k=>k===i?'alt':k<i?'off':'c'); for(let r=0;r<5;r++)for(let q=0;q<7;q++) s+=C(194+q*42,68+r*40,3,'off');
    s+=`<polyline class="eon" points="${trail.map(([p,q])=>(194+p*42)+','+(68+q*40)).join(' ')}"/>`+C(194+x*42,68+y*40,11,'alt');
    out.push(F(s,c==='G'?`G: move one step ${names[h]}.`:`L: turn left, now facing ${names[h]}. Just keep the state the statement describes.`,250)); }); return out; };
V.STRING = () => { const a=[...'  -42 km'], out=[]; let sign=1,v=0,state='skip spaces';
  for(let i=0;i<a.length;i++){ const c=a[i]; let msg, stop=false;
    if(state==='skip spaces'&&c===' ') msg='Leading space: skip.'; else if(state==='skip spaces'&&c==='-'){ sign=-1; state='digits'; msg='A minus sign: remember it.'; }
    else if(c>='0'&&c<='9'){ state='digits'; v=v*10+ +c; msg=`Digit ${c}: value = value * 10 + ${c}.`; } else { stop=true; msg=`'${c===' '?'space':c}' is not a digit: stop.`; }
    out.push(F(boxRow(a.map(c=>c===' '?'sp':c),50,60,k=>k===i?'on':k<i?'off':'c')+note(130,'state: '+state)+note(165,`sign ${sign>0?'+':'-'}   value ${v}`,''),msg,190)); if(stop)break; } return out; };
V.KMP = () => { const t=[...'ababcababd'], p=[...'ababd'], f=p.map(()=>0), out=[];
  for(let i=1,k=0;i<p.length;i++){ while(k&&p[i]!==p[k]) k=f[k-1]; if(p[i]===p[k])k++; f[i]=k; }
  const draw=(i,j,cap)=>{ const x=rowX(t.length,52), off=i-j; let s=cells(t,30,k=>k===i?'on':'c',52);
    p.forEach((c,k)=>{ if(off+k<t.length) s+=R(x+(off+k)*52+2,90,48,40,k<j?'ok':k===j?'alt':'c')+T(x+(off+k)*52+26,110,c); });
    s+=note(160,'failure table of "ababd": '+f.join(' ')); out.push(F(s,cap,185)); };
  let j=0; for(let i=0;i<t.length;i++){ while(j&&t[i]!==p[j]){ draw(i,j,`Mismatch. Do not restart: slide so the already matched border (length ${f[j-1]}) lines up.`); j=f[j-1]; }
    const m=t[i]===p[j]; draw(i,j,m?`'${t[i]}' matches.`:'Mismatch at the start: move on.'); if(m)j++; if(j===p.length){ draw(i,j-1,`Whole pattern found, starting at index ${i-p.length+1}.`); break; } } return out; };
V.RHASH = () => { const a=[...'abcabc'], out=[], seen={}; const val=c=>c.charCodeAt(0)-96; let h=0;
  for(let i=0;i<=a.length-3;i++){ const prev=h; h=i===0?val(a[0])*100+val(a[1])*10+val(a[2]):(h-val(a[i-1])*100)*10+val(a[i+2]);
    const hit=h in seen; const x=rowX(a.length);
    out.push(F(R(x+i*54,52,162,56,'on',10)+cells(a,60)+note(150,i===0?`hash("abc") = 1*100 + 2*10 + 3 = ${h}`:`(${prev} - ${val(a[i-1])}*100) * 10 + ${val(a[i+2])} = ${h}`,'')+note(185,'seen: '+(Object.entries(seen).map(([k,v])=>k+' at '+v).join(', ')||'nothing')),
      hit?`Hash ${h} was seen at index ${seen[h]}: "${a.slice(i,i+3).join('')}" repeats.`:`Roll the window: drop the left letter, add the right one, in O(1).`,210)); seen[h]=i; } return out; };
V.TRIE = () => { const nodes=[{c:'*',x:320,y:30,p:-1,end:false}], out=[], words=['cat','car','dog'], at={ca:[200,100],c:[200,100]};
  const place={c:[190,95],ca:[190,160],cat:[130,225],car:[250,225],d:[450,95],do:[450,160],dog:[450,225]};
  const key={'':0}; const draw=(cur,cap)=>{ let s=''; nodes.forEach((n,i)=>{ if(n.p>=0) s+=E(nodes[n.p].x,nodes[n.p].y,n.x,n.y); }); nodes.forEach((n,i)=>s+=C(n.x,n.y,19,i===cur?'alt':n.end?'ok':'c')+T(n.x,n.y,n.c)); out.push(F(s,cap,260)); };
  draw(0,'An empty trie: only the root.');
  words.forEach(w=>{ for(let i=1;i<=w.length;i++){ const pre=w.slice(0,i), had=pre in key; if(!had){ key[pre]=nodes.length; nodes.push({c:w[i-1],x:place[pre][0],y:place[pre][1],p:key[w.slice(0,i-1)],end:false}); }
      if(i===w.length) nodes[key[pre]].end=true; draw(key[pre],`Insert "${w}": ${had?`'${w[i-1]}' already exists, share it`:`add a node for '${w[i-1]}'`}${i===w.length?' and mark the end of a word':''}.`); } });
  return out; };
V.SUFFIX = () => { const w='banana', sufs=[...w].map((_,i)=>[w.slice(i),i]), out=[];
  const draw=(list,hi,cap)=>out.push(F(list.map(([s,i],k)=>R(230,8+k*38,180,32,hi.includes(k)?'on':'c')+T(320,24+k*38,s)+T(206,24+k*38,i,'t2')).join(''),cap,245));
  draw(sufs,[],'All suffixes of "banana", labelled by start index.');
  const sorted=[...sufs].sort((a,b)=>a[0]<b[0]?-1:1); draw(sorted,[],'Sort them. This order of start indices is the suffix array.');
  for(let k=1;k<sorted.length;k++){ let l=0; while(sorted[k][0][l]&&sorted[k][0][l]===sorted[k-1][0][l]) l++; draw(sorted,[k-1,k],`Neighbours "${sorted[k-1][0]}" and "${sorted[k][0]}" share ${l} letter(s). The largest such value is the longest repeat.`); } return out; };
V.PALIN = () => { const a=[...'abacabb'], out=[]; let best='';
  for(let c=0;c<2*a.length-1;c++){ let l=c>>1, r=l+c%2, ok=0; if(a[l]!==a[r]) continue;
    while(l>=0&&r<a.length&&a[l]===a[r]){ const s=a.slice(l,r+1).join(''); if(s.length>best.length) best=s; ok=s; const x=rowX(a.length);
      out.push(F(R(x+l*54,52,(r-l+1)*54,56,'on',10)+cells(a,60)+note(150,`palindrome "${s}"   best "${best}"`,''),`Centre ${c%2?'between '+(c>>1)+' and '+((c>>1)+1):'at '+(c>>1)}: both ends match, so expand.`,175)); l--; r++; } } return out; };
V.SORT = () => { const a=[9,4,12,6,1,10], out=[]; const draw=(hi,cap,ans)=>{ let s=''; a.forEach((v,i)=>s+=R(150+i*58,180-v*12,44,v*12,hi.includes(i)?'alt':'c',6)+T(172+i*58,198,v)); s+=note(225,ans||''); out.push(F(s,cap,240)); };
  draw([],'Which two numbers are closest? Checking every pair is O(n^2).');
  a.sort((x,y)=>x-y); draw([],'Sort first. Now the closest pair must be neighbours.'); let best=99,p=[];
  for(let i=1;i<a.length;i++){ const d=a[i]-a[i-1]; if(d<best){best=d;p=[a[i-1],a[i]]} draw([i-1,i],`Neighbours differ by ${d}.`,`best so far: ${p.join(' and ')} (difference ${best})`); } return out; };
V.TERNARY = () => { const f=x=>(x-7)*(x-7); let l=0,r=14; const out=[]; const px=x=>60+x*37, py=x=>195-f(x)*3.4;
  const curve=`<polyline class="g" points="${Array.from({length:57},(_,i)=>px(i/4)+','+py(i/4)).join(' ')}"/>`;
  while(r-l>2){ const m1=l+Math.floor((r-l)/3), m2=r-Math.floor((r-l)/3); const left=f(m1)<f(m2);
    out.push(F(R(px(l),12,px(r)-px(l),190,'off',4)+curve+C(px(m1),py(m1),9,'on')+C(px(m2),py(m2),9,'alt')+T(px(l),220,l)+T(px(r),220,r),`Compare f(${m1})=${f(m1)} and f(${m2})=${f(m2)}: the minimum cannot be ${left?'right of '+m2:'left of '+m1}, so drop that third.`,240));
    left?r=m2:l=m1; }
  out.push(F(R(px(l),12,px(r)-px(l),190,'off',4)+curve+C(px(7),py(7),10,'ok'),'Only a few candidates remain: check them. The minimum is at 7.',240)); return out; };
V.QSEL = () => { const a=[7,2,9,4,8,1,6], out=[]; const want=4; let l=0,r=a.length-1;
  const draw=(cls,cap)=>out.push(F(note(30,'find the 5th smallest (index 4)')+cells(a,80,cls,60),cap,160));
  while(l<=r){ const pv=a[r]; let s=l; draw(k=>k===r?'alt':k<l||k>r?'off':'c',`Pivot ${pv}. Move smaller values to its left.`);
    for(let i=l;i<r;i++) if(a[i]<pv){ [a[i],a[s]]=[a[s],a[i]]; s++; } [a[s],a[r]]=[a[r],a[s]];
    draw(k=>k===s?'ok':k<l||k>r?'off':k<s?'on':'c',s===want?`Pivot ${pv} landed at index 4: it is the answer.`:`Pivot ${pv} landed at index ${s}. Only the ${s<want?'right':'left'} side can hold index 4.`);
    if(s===want)break; s<want?l=s+1:r=s-1; } return out; };
V.DNC = () => { const out=[], lv=[[[5,2,8,1,9,3,7,4]]];
  while(lv.at(-1)[0].length>1) lv.push(lv.at(-1).flatMap(g=>[g.slice(0,g.length/2),g.slice(g.length/2)]));
  const rows=lv.map(x=>x.map(g=>[...g])); const draw=(upto,sortedFrom,cap)=>{ let s=''; for(let d=0;d<=upto;d++){ const n=rows[d].length; rows[d].forEach((g,i)=>{ const w=g.length*48, x=20+600/n*(i+.5)-w/2;
      g.forEach((v,k)=>s+=R(x+k*48+1,10+d*60,46,34,d>=sortedFrom?'ok':d===upto?'on':'c')+T(x+k*48+24,27+d*60,v)); }); } out.push(F(s,cap,250)); };
  for(let d=0;d<rows.length;d++) draw(d,99,d?'Split every block in half.':'Merge sort an array.');
  for(let d=rows.length-2;d>=0;d--){ rows[d].forEach(g=>g.sort((a,b)=>a-b)); draw(d,d,'Merge two sorted halves in linear time. Pairs that cross the halves get counted here.'); } return out; };
V.MITM = () => { const L=[0,3,34,37], Rr=[0,4,12,16], target=19, out=[];
  const draw=(i,j,cap)=>out.push(F(note(18,'items 3, 34  |  items 4, 12     target 19')+note(55,'all sums of the first half')+boxRow(L,68,80,k=>k===i?'on':'c')+note(135,'all sums of the second half')+boxRow(Rr,148,80,k=>k===j?'alt':'c')+note(215,i>=0&&j>=0?`${L[i]} + ${Rr[j]} = ${L[i]+Rr[j]}`:'',''),cap,235));
  draw(-1,-1,'2^4 subsets becomes 2^2 + 2^2. Each half is listed separately.');
  let i=0,j=Rr.length-1; while(i<L.length&&j>=0){ const s=L[i]+Rr[j]; draw(i,j,s===target?'Found: 3 from the first half plus 16 from the second.':s<target?'Too small: take a bigger left sum.':'Too big: take a smaller right sum.'); if(s===target)break; s<target?i++:j--; } return out; };
V.MONOQ = () => { const a=[1,3,-1,-3,5,3,6,7], q=[], res=[], out=[];
  a.forEach((v,i)=>{ let msg=''; if(q.length&&q[0]<=i-3){ msg+=`${a[q.shift()]} left the window. `; } while(q.length&&a[q.at(-1)]<=v) msg+=`${a[q.pop()]} can never win again, drop it. `; q.push(i); if(i>=2) res.push(a[q[0]]);
    const x=rowX(8), lo=Math.max(0,i-2);
    out.push(F(R(x+lo*54,32,(i-lo+1)*54,56,'on',10)+cells(a,40,k=>q.includes(k)?'alt':'c')+note(120,'deque (front first)')+q.map((k,n)=>R(rowX(q.length,60)+n*60+2,135,56,36,n===0?'ok':'c')+T(rowX(q.length,60)+n*60+30,153,a[k])).join('')+note(200,'window maxima: '+res.join(' '),''),msg+`The front is the maximum.`,220)); }); return out; };
V.LIST = () => { const a=[1,2,3,4], nx=[1,2,3,-1], out=[]; let prev=-1,cur=0; const x=i=>130+i*125;
  const draw=cap=>{ let s=''; nx.forEach((j,i)=>{ if(j>=0) s+=arrowE([x(i),100],[x(j),100],26,'e'); }); a.forEach((v,i)=>s+=C(x(i),100,26,i===cur?'alt':i===prev?'on':'c')+T(x(i),100,v)); if(prev>=0) s+=T(x(prev),150,'prev'); if(cur>=0) s+=T(x(cur),50,'cur'); out.push(F(s,cap,180)); };
  draw('Reverse the list by turning one arrow at a time.');
  while(cur>=0){ const n=nx[cur]; nx[cur]=prev; draw(`Point ${a[cur]} back to ${prev<0?'nothing':a[prev]}. We saved the next node first.`); prev=cur; cur=n; draw(cur<0?`Done: ${a[prev]} is the new head.`:'Step both pointers forward.'); } return out; };
const BSTP=[[320,30],[190,100],[450,100],[120,175],[260,175],[520,175],[220,235]], BSTV=[8,4,12,2,6,14,5], BSTE=[[0,1],[0,2],[1,3],[1,4],[2,5],[4,6]];
V.BST = () => { const out=[], path=[]; let i=0; const target=5;
  while(i!==undefined){ path.push(i); const v=BSTV[i]; out.push(F(netg(BSTP,BSTE,k=>k===i?(v===target?'ok':'alt'):path.includes(k)?'on':'c',k=>BSTV[k]),v===target?'Found 5 after looking at only 4 nodes.':`Searching 5: ${target<v?'5 < '+v+', go left':'5 > '+v+', go right'}. The other side is skipped.`,265));
    if(v===target)break; const kids=BSTE.filter(([a])=>a===i).map(([,b])=>b); i=kids.find(k=>target<v?BSTV[k]<v:BSTV[k]>v); } return out; };
V.TREEDP = () => { const pos=BSTP, val=[3,4,5,1,3,1,4], dp={}, out=[];
  const go=i=>{ const k=BSTE.filter(([a])=>a===i).map(([,b])=>b); k.forEach(go); const take=val[i]+k.reduce((s,j)=>s+dp[j][1],0), skip=k.reduce((s,j)=>s+Math.max(...dp[j]),0); dp[i]=[take,skip];
    out.push(F(netg(pos,BSTE,j=>j===i?'ok':dp[j]?'on':'c',j=>val[j])+Object.keys(dp).map(j=>T(pos[j][0]+52,pos[j][1],dp[j].join('/'),'t2')).join(''),`Rob tree: node ${val[i]} returns take/skip = ${take}/${skip}. Taking it forbids taking its children.`,265)); }; go(0); return out; };
V.LCA = () => { const par=[null,0,0,1,1,2,4], dep=[0,1,1,2,2,2,3]; let u=6,v=3; const out=[];
  const draw=cap=>out.push(F(netg(BSTP,BSTE,k=>k===u&&u===v?'ok':k===u?'on':k===v?'alt':'c',k=>k),cap,265));
  draw('Find the lowest common ancestor of nodes 6 and 3.');
  while(dep[u]>dep[v]){ u=par[u]; draw(`Lift the deeper node until both are at depth ${dep[v]}. Binary lifting does this in big jumps.`); }
  while(u!==v){ u=par[u]; v=par[v]; draw(u===v?`They meet at node ${u}: that is the answer.`:'Move both up together.'); } return out; };
V.MST = () => { const pos=[[80,70],[240,40],[240,200],[420,70],[420,200],[570,130]], e=[[0,1,4],[0,2,3],[1,2,1],[1,3,2],[2,4,6],[3,4,5],[3,5,7],[4,5,4]], p=[0,1,2,3,4,5], used=[], out=[];
  const find=x=>p[x]===x?x:find(p[x]); let total=0; const order=e.map((_,i)=>i).sort((a,b)=>e[a][2]-e[b][2]);
  const draw=(c,cap)=>out.push(F(netg(pos,e,i=>used.some(k=>e[k].slice(0,2).includes(i))?'on':'c',i=>i,i=>used.includes(i)?'eon':i===c?'alt':'e',false,true)+note(240,'total weight '+total),cap,255));
  draw(-1,'Kruskal: look at edges from cheapest to most expensive.');
  for(const k of order){ const [a,b,w]=e[k]; if(find(a)!==find(b)){ p[find(a)]=find(b); used.push(k); total+=w; draw(k,`Edge of weight ${w} joins two separate groups: take it.`); } else draw(k,`Edge of weight ${w} would close a cycle: skip it.`); if(used.length===5)break; } return out; };
V.SCC = () => { const pos=[[90,60],[90,190],[220,125],[390,125],[520,60],[520,190]], e=[[0,1],[1,2],[2,0],[2,3],[3,4],[4,5],[5,3]], out=[];
  const reach=(s,ed)=>{ const seen=[s]; for(let i=0;i<seen.length;i++) ed.forEach(([a,b])=>{ if(a===seen[i]&&!seen.includes(b)) seen.push(b); }); return seen; };
  const draw=(cls,cap)=>out.push(F(netg(pos,e,cls,i=>i,()=>'e',true),cap));
  draw(()=>'c','Which nodes can all reach each other?');
  const done=[]; for(const s of [0,3]){ const f=reach(s,e), b=reach(s,e.map(([a,b])=>[b,a])); draw(i=>f.includes(i)?'on':done.includes(i)?'off':'c',`From node ${s}, follow arrows forward.`); draw(i=>b.includes(i)?'alt':done.includes(i)?'off':'c',`Now follow them backward.`);
    const comp=f.filter(i=>b.includes(i)); done.push(...comp); draw(i=>comp.includes(i)?'ok':done.includes(i)?'off':'c',`In both sets: {${comp.join(', ')}} is one strongly connected component. Tarjan finds all of them in one DFS.`); }
  return out; };
V.EULER = () => { const pos=[[100,125],[250,45],[250,205],[400,125],[550,45],[550,205]].slice(0,5), P5=[[110,55],[110,195],[320,125],[530,55],[530,195]], e=[[0,1],[1,2],[2,0],[2,3],[3,4],[4,2]], used=[], out=[], stack=[0], path=[];
  const draw=(c,cap)=>out.push(F(netg(P5,e,i=>i===c?'alt':'c',i=>i,i=>used.includes(i)?'eon':'e')+note(235,'circuit: '+(path.join(' ')||'(building)')),cap,250));
  draw(0,'Every node has even degree, so a circuit using each edge once exists.');
  while(stack.length){ const u=stack.at(-1); const k=e.findIndex(([a,b],i)=>!used.includes(i)&&(a===u||b===u)); if(k>=0){ used.push(k); const v=e[k][0]===u?e[k][1]:e[k][0]; stack.push(v); draw(v,`Hierholzer: walk an unused edge ${u} to ${v}.`); } else { path.push(stack.pop()); draw(u,`Node ${u} has no unused edge left: add it to the circuit and back up.`); } } return out; };
V.FLOW = () => { const pos=[[150,45],[150,125],[150,205],[470,45],[470,125],[470,205]], e=[[0,3],[0,4],[1,3],[2,4],[2,5]], match={}, out=[];
  const draw=(path,cap)=>out.push(F(netg(pos,e,i=>path.includes(i)?'alt':Object.values(match).includes(i)||i in match?'ok':'c',i=>['A','B','C','x','y','z'][i],i=>match[e[i][1]]===e[i][0]?'eon':'e'),cap));
  draw([],'Match workers A, B, C to jobs x, y, z.');
  for(let a=0;a<3;a++){ const seen=[]; let trail=[]; const tryit=u=>{ for(const [x,b] of e){ if(x!==u||seen.includes(b))continue; seen.push(b); trail.push(u,b); draw(trail,`${'ABC'[u]} asks for job ${'xyz'[b-3]}${b in match?', taken by '+'ABC'[match[b]]+'. Can they move?':', which is free.'}`); if(!(b in match)||tryit(match[b])){ match[b]=u; return true; } trail.length-=2; } return false; };
    tryit(a); draw([],`${Object.keys(match).length} matched. This augmenting path is how max flow grows by one.`); } return out; };
V.BRUTE = () => { const out=[], hits=[];
  for(let a=0;a<=5;a++){ const rest=17-5*a, ok=rest>=0&&rest%3===0; if(ok)hits.push(`${a} fives + ${rest/3} threes`);
    out.push(F(note(30,'can 17 be made from 5s and 3s?','')+note(70,'try every number of fives')+boxRow([0,1,2,3,4,5],85,60,k=>k===a?'on':k<a?'off':'c')+note(160,rest<0?`${a} fives is already too much`:`remaining ${rest}, divisible by 3? ${ok?'yes':'no'}`,''),ok?`Works: ${hits.at(-1)}.`:'Fix one variable, solve the rest directly.',195)); } return out; };
V.DPGRID = () => { const m=[[1,3,1,2],[1,5,1,3],[4,2,1,1]], d=m.map(r=>r.map(()=>null)), out=[];
  for(let r=0;r<3;r++)for(let c=0;c<4;c++){ const up=r?d[r-1][c]:null, left=c?d[r][c-1]:null, from=[up,left].filter(v=>v!==null); d[r][c]=m[r][c]+(from.length?Math.min(...from):0);
    const lay=(x,mat,lab)=>grid(mat,x,40,56,56,(i,j)=>i===r&&j===c?'ok':lab&&((i===r-1&&j===c)||(i===r&&j===c-1))?'alt':'c',(i,j)=>mat[i][j]??'');
    out.push(F(T(160,20,'cost of each cell','t2')+T(480,20,'cheapest total to here','t2')+lay(48,m,false)+lay(368,d,true),`Cell (${r},${c}): ${m[r][c]}${from.length?' + min('+from.join(', ')+')':''} = ${d[r][c]}. Only up and left can lead here.`,225)); } return out; };
V.LIS = () => { const a=[10,9,2,5,3,7,101,18], t=[], out=[];
  a.forEach((v,i)=>{ let p=t.findIndex(x=>x>=v); if(p<0)p=t.length; const app=p===t.length, old=t[p]; t[p]=v;
    out.push(F(cells(a,35,k=>k===i?'on':k<i?'off':'c')+note(110,'tails[k] = smallest last value of an increasing run of length k+1')+boxRow(t,130,60,k=>k===p?'ok':'c')+note(200,`longest length ${t.length}`,''),app?`${v} extends the longest run.`:`${v} replaces ${old}: same length, but easier to extend. Found by binary search.`,220)); }); return out; };
V.INTERVAL = () => { const a=[1,3,5,2], n=4, d=[...Array(n)].map(()=>Array(n).fill('')), out=[]; const pre=[0]; a.forEach(v=>pre.push(pre.at(-1)+v));
  const draw=(l,r,k,cap)=>out.push(F(boxRow(a,10,70,i=>i>=l&&i<=r?(k===null||i<=k?'on':'alt'):'c')+grid(d,208,70,56,42,(i,j)=>i===l&&j===r?'ok':j<i?'off':'c'),cap,245));
  for(let i=0;i<n;i++) d[i][i]=0; draw(0,0,null,'Merge adjacent piles; each merge costs its total. A single pile costs 0.');
  for(let len=2;len<=n;len++) for(let l=0;l+len<=n;l++){ const r=l+len-1; let best=1e9; for(let k=l;k<r;k++){ const v=d[l][k]+d[k+1][r]+pre[r+1]-pre[l]; if(v<best)best=v; if(len>2) draw(l,r,k,`Segment ${l}..${r}, last merge splits after ${k}: ${d[l][k]} + ${d[k+1][r]} + ${pre[r+1]-pre[l]} = ${v}.`); }
      d[l][r]=best; draw(l,r,null,`Best for segment ${l}..${r} is ${best}.`); } return out; };
V.STATEDP = () => { const p=[7,1,5,3,6,4], out=[]; let hold=-1e9, free=0; const h=[], f=[];
  p.forEach((v,i)=>{ const nh=Math.max(hold,free-v), nf=Math.max(free,hold+v); hold=nh; free=nf; h.push(hold); f.push(free);
    out.push(F(note(16,'price')+boxRow(p,26,60,k=>k===i?'on':k<i?'off':'c')+T(80,108,'no stock','t2')+boxRow(p.map((_,k)=>f[k]??''),88,60,k=>k===i?'ok':'c')+T(80,168,'holding','t2')+boxRow(p.map((_,k)=>h[k]??''),148,60,k=>k===i?'alt':'c'),
      `Price ${v}: holding = max(keep, buy) = ${hold}; no stock = max(wait, sell) = ${free}.`,205)); }); return out; };
V.BITDP = () => { const cost=[[9,2,7],[6,4,3],[5,8,1]], dp={0:0}, out=[];
  for(let mask=0;mask<7;mask++){ const who=[0,1,2].filter(j=>mask>>j&1).length; for(let j=0;j<3;j++){ if(mask>>j&1)continue; const nm=mask|1<<j, v=dp[mask]+cost[who][j], better=!(nm in dp)||v<dp[nm]; if(better)dp[nm]=v;
      out.push(F(T(120,20,'cost[worker][job]','t2')+grid(cost,30,35,60,42,(r,c)=>r===who&&c===j?'alt':mask>>c&1?'off':'c')+note(180,'dp[set of jobs taken]')+boxRow([0,1,2,3,4,5,6,7].map(m=>dp[m]??''),195,56,m=>m===nm?'ok':m===mask?'on':'c')+[0,1,2,3,4,5,6,7].map(m=>T(X(8,m,56),248,bin(m,3),'t2')).join(''),
        `Set ${bin(mask,3)}: worker ${who} takes job ${j}, giving ${v}. ${better?'New best for '+bin(nm,3):'Not better'}.`,265)); } } return out; };
V.DIGIT = () => { const N='352', out=[]; let tight=1, total=0; const seq=[];
  const draw=(i,cap)=>out.push(F(note(20,'count numbers from 0 to 352 that contain no digit 4','')+boxRow([...N],50,70,k=>k===i?'on':k<i?'off':'c')+seq.map((s,k)=>note(125+k*28,s,'')).join(''),cap,215));
  draw(-1,'Walk the digits of the limit from the most significant.');
  [...N].forEach((ch,i)=>{ const d=+ch, rest=N.length-1-i, smaller=[...Array(d).keys()].filter(x=>x!==4).length, add=smaller*9**rest; total+=add; seq.push(`position ${i}: ${smaller} smaller digits x 9^${rest} = ${add}`);
    draw(i,`Picking a digit below ${d} frees the rest (9 choices each). Picking ${d} stays tight and moves on.`); });
  seq.push(`plus 352 itself: total ${total+1}`); draw(3,`Answer ${total+1}. For a range [L,R] subtract f(L-1).`); return out; };
V.DPOPT = () => { const a=[0,-1,-2,4,-7,3], k=2, dp=[], q=[], out=[];
  a.forEach((v,i)=>{ if(q.length&&q[0]<i-k) q.shift(); dp[i]=v+(q.length?dp[q[0]]:0); const src=q[0]; while(q.length&&dp[q.at(-1)]<=dp[i]) q.pop(); q.push(i);
    out.push(F(note(16,'jump at most 2 steps, maximise the sum')+cells(a,40,j=>j===i?'on':j===src?'alt':'c',60)+note(105,'dp')+boxRow(a.map((_,j)=>dp[j]??''),118,60,j=>j===i?'ok':q.includes(j)?'alt':'c')+note(190,'deque of useful indices: '+q.join(' '),''),`dp[${i}] = ${v}${src===undefined?'':' + dp['+src+']'} = ${dp[i]}. The deque hands over the window maximum in O(1), not O(k).`,210)); }); return out; };
V.GREEDY = () => { const a=[[1,4],[3,5],[0,6],[5,7],[3,9],[6,10],[8,11]], out=[], take=[]; let end=0; const x=v=>60+v*46;
  const draw=(i,cap)=>out.push(F(a.map(([l,r],k)=>R(x(l),8+k*30,(r-l)*46,22,take.includes(k)?'ok':k===i?'alt':k<i?'off':'c',11)+T(x((l+r)/2),19+k*30,l+'-'+r)).join('')+E(x(end),0,x(end),220,'eon'),cap,225));
  draw(-1,'Attend as many meetings as possible. Sorted by END time.');
  a.forEach(([l,r],i)=>{ if(l>=end){ take.push(i); end=r; draw(i,`${l}-${r} starts after we are free: take it. Ending earliest never hurts.`); } else draw(i,`${l}-${r} overlaps what we took: skip.`); }); return out; };
V.CONSTRUCT = () => { const out=[], l=[]; let lo=1,hi=7,n=0;
  while(lo<=hi){ const useLo=n%2===0, v=useLo?lo++:hi--; l.push(v); n++; const d=l.slice(1).map((x,i)=>Math.abs(x-l[i]));
    out.push(F(note(25,'arrange 1..7 so all neighbour differences are different','')+boxRow([...l,...Array(7-l.length).fill('')],60,60,k=>k===l.length-1?'on':'c')+note(140,'differences: '+(d.join(' ')||'-'),''),`Alternate smallest and largest remaining: place ${v}. The differences shrink by 1 each time.`,175)); } return out; };
V.BITS = () => { const a=[5,3,5,7,3]; let acc=0; const out=[];
  a.forEach((v,i)=>{ const before=acc; acc^=v; const row=(y,val,name,cls)=>T(150,y+17,name,'t2')+[...bin(val)].map((b,k)=>R(200+k*36,y,32,34,b==='1'?cls:'c')+T(216+k*36,y+17,b)).join('');
    out.push(F(boxRow(a,8,54,k=>k===i?'on':k<i?'off':'c')+row(70,before,'so far','on')+row(115,v,'xor '+v,'alt')+row(175,acc,'= '+acc,'ok'),`Pairs cancel because x xor x = 0. After ${i+1} values: ${acc}.`,220)); }); return out; };
V.NUMTH = () => { const comp=[], out=[]; let cur=0;
  const draw=(cap,hit)=>{ let s=''; for(let v=2;v<=41;v++){ const k=v-2, x=70+(k%10)*50, y=10+Math.floor(k/10)*50; s+=R(x,y,46,44,v===cur?'alt':hit.includes(v)?'on':comp[v]?'off':'ok')+T(x+23,y+22,v); } out.push(F(s,cap,215)); };
  draw('Sieve of Eratosthenes up to 41.',[]);
  for(const p of [2,3,5]){ cur=p; const hit=[]; for(let m=p*p;m<=41;m+=p){ if(!comp[m])hit.push(m); comp[m]=true; } draw(`${p} is prime: cross out its multiples starting at ${p*p}.`,hit); }
  cur=0; draw('Next prime 7 has 7*7 > 41, so everything left is prime.',[]); return out; };
V.COMB = () => { const t=[[1]], out=[];
  for(let n=1;n<=5;n++){ t[n]=Array(n+1).fill(''); for(let k=0;k<=n;k++){ t[n][k]=k===0||k===n?1:t[n-1][k-1]+t[n-1][k];
      out.push(F(t.map((row,i)=>row.map((v,j)=>{ const x=320-(i+1)*30+j*60, y=10+i*42; return R(x+4,y,52,34,i===n&&j===k?'ok':i===n-1&&(j===k||j===k-1)&&k&&k<n?'alt':'c')+T(x+30,y+17,v); }).join('')).join(''),
        k===0||k===n?`C(${n},${k}) = 1: only one way.`:`C(${n},${k}) = ${t[n-1][k-1]} + ${t[n-1][k]}: either use the new item or do not.`,265)); } } return out; };
V.PROB = () => { const a=['A','B','C','D','E','F'], picks=[1,1,3,1,5,4], out=[]; let kept='';
  a.forEach((v,i)=>{ const roll=picks[i], keep=i===0||roll===1; if(keep)kept=v;
    out.push(F(note(20,'keep one random item from a stream of unknown length','')+boxRow(a,55,60,k=>k===i?'on':k<i?'off':'c')+note(130,`item ${i+1}: keep it with probability 1/${i+1}`,'')+R(290,155,60,44,'ok')+T(320,177,kept),keep?`Die says keep: ${v} replaces the current choice.`:`Die says no: stay with ${kept}. Every item ends with equal probability.`,215)); }); return out; };
V.GAME = () => { const n=10, st=[], out=[];
  for(let i=0;i<=n;i++){ const moves=[1,2,3].filter(m=>m<=i), good=moves.find(m=>st[i-m]==='L'); st[i]=good?'W':'L';
    out.push(F(note(20,'take 1, 2 or 3 stones; whoever takes the last one wins','')+cells(Array.from({length:n+1},(_,k)=>st[k]??''),80,k=>k===i?'on':moves.includes(i-k)?'alt':st[k]==='L'?'ok':'c',52),
      !moves.length?'0 stones: the player to move has lost (L).':good?`${i} stones: take ${good} and leave the opponent on an L. So W.`:`${i} stones: every move leaves the opponent a W. So L.`,150)); } return out; };
V.GEOM = () => { const p=[[80,180],[180,60],[250,150],[330,30],[390,170],[470,100],[560,190],[300,210]].sort((a,b)=>a[0]-b[0]||a[1]-b[1]), out=[], h=[];
  const cr=(o,a,b)=>(a[0]-o[0])*(b[1]-o[1])-(a[1]-o[1])*(b[0]-o[0]);
  const draw=(c,cap)=>out.push(F((h.length>1?`<polyline class="eon" points="${h.map(q=>q.join(',')).join(' ')}"/>`:'')+p.map(q=>C(...q,9,q===c?'alt':h.includes(q)?'on':'c')).join(''),cap,235));
  draw(null,'Convex hull, upper chain: visit points from left to right.');
  for(const q of p){ while(h.length>1&&cr(h.at(-2),h.at(-1),q)<=0){ draw(q,'The cross product shows a turn the wrong way: drop the last hull point.'); h.pop(); } h.push(q); draw(q,'Add the new point.'); } return out; };
V.MATH = () => { const out=[], rows=[];
  for(let n=1;n<=8;n++){ const sq=Math.floor(Math.sqrt(n)), open=[]; for(let b=1;b<=n;b++){ let c=0; for(let d=1;d<=b;d++) if(b%d===0)c++; open.push(c%2); } rows.push(sq);
    out.push(F(note(20,'n bulbs, round i toggles every i-th bulb. How many stay on?','')+boxRow(open,60,54,k=>open[k]?'ok':'off')+note(130,'n:       '+rows.map((_,i)=>String(i+1).padStart(2)).join(' '),'')+note(160,'answer:  '+rows.map(v=>String(v).padStart(2)).join(' '),''),n<8?`n = ${n}: ${sq} on (1 means lit). Keep computing small cases.`:'The pattern is floor(sqrt(n)): only perfect squares have an odd number of divisors.',185)); } return out; };
V.MATRIXPOW = () => { const mul=(a,b)=>[[a[0][0]*b[0][0]+a[0][1]*b[1][0],a[0][0]*b[0][1]+a[0][1]*b[1][1]],[a[1][0]*b[0][0]+a[1][1]*b[1][0],a[1][0]*b[0][1]+a[1][1]*b[1][1]]];
  let base=[[1,1],[1,0]], res=[[1,0],[0,1]], e=10; const out=[];
  const draw=cap=>out.push(F(note(16,'Fibonacci(10) = a corner of [[1,1],[1,0]] to the 10th','')+T(180,55,'base','t2')+grid(base,120,70,60,50,()=>'on')+T(460,55,'result','t2')+grid(res,400,70,60,50,()=>'ok')+note(205,`exponent left: ${e} = ${e.toString(2)} in binary`,''),cap,230));
  draw('Square the matrix repeatedly: log n steps instead of n.');
  while(e){ if(e&1){ res=mul(res,base); draw('Low bit is 1: multiply the result by the base.'); } e>>=1; if(e){ base=mul(base,base); draw('Square the base and drop one bit.'); } }
  draw(`Fibonacci(10) = ${res[0][1]}.`); return out; };
V.RANGE = () => { const a=[2,1,4,3,5,2,6,1], t=[], out=[]; const build=(i,l,r)=>{ t[i]={l,r,v:0}; t[i].v=l===r?a[l]:build(2*i,l,(l+r)>>1)+build(2*i+1,((l+r)>>1)+1,r); return t[i].v; }; build(1,0,7);
  const draw=(on,alt,cap)=>{ let s=''; t.forEach((n,i)=>{ if(!n)return; const d=Math.floor(Math.log2(i)), w=75*(n.r-n.l+1), x=20+75*n.l; s+=R(x+3,8+d*56,w-6,38,on.includes(i)?'on':alt.includes(i)?'alt':'c')+T(x+w/2,27+d*56,n.v); }); out.push(F(s,cap,235)); };
  draw([],[],'Each box stores the sum of the range under it.');
  const used=[]; const q=(i,l,r)=>{ const n=t[i]; if(r<n.l||l>n.r)return 0; if(l<=n.l&&n.r<=r){ used.push(i); draw(used,[],`Query 2..6: the box covering ${n.l}..${n.r} lies inside, take ${n.v} whole.`); return n.v; } return q(2*i,l,r)+q(2*i+1,l,r); };
  const s=q(1,2,6); draw(used,[],`Sum = ${s}, using only ${used.length} boxes.`);
  const up=[]; for(let i=1;;){ up.push(i); const n=t[i]; n.v+=3; draw([],up,`Update index 5 by +3: fix only the boxes on its path.`); if(n.l===n.r)break; i=5<=((n.l+n.r)>>1)?2*i:2*i+1; } return out; };
V.DESIGN = () => { let c=[]; const out=[]; const ops=[['put',1],['put',2],['put',3],['get',1],['put',4],['get',2],['put',5]];
  ops.forEach(([op,k])=>{ let msg; if(op==='get'){ if(c.includes(k)){ c=[k,...c.filter(x=>x!==k)]; msg=`get(${k}): hit. Move it to the front.`; } else msg=`get(${k}): miss, it was evicted.`; }
    else { c=[k,...c.filter(x=>x!==k)]; msg=`put(${k}): insert at the front.`; if(c.length>3) msg+=` Full, so evict ${c.pop()} from the back.`; }
    let s=note(20,'LRU cache of size 3: hash map finds the node, linked list keeps the order','')+T(130,75,'most recent','t2')+T(510,75,'least recent','t2');
    c.forEach((v,i)=>{ const x=170+i*130; s+=R(x,95,70,50,i===0?'on':'c')+T(x+35,120,v); if(i<c.length-1) s+=arrowE([x+70,120],[x+130,120],2,'e'); }); out.push(F(s,msg,180)); }); return out; };
V.INTERACT = () => { let l=1,r=16; const x=11, out=[];
  while(l<=r){ const m=(l+r)>>1; const ans=m===x?'correct':m<x?'higher':'lower';
    out.push(F(note(20,'a hidden number from 1 to 16','')+boxRow(Array.from({length:16},(_,i)=>i+1),60,38,k=>k+1===m?(m===x?'ok':'on'):k+1<l||k+1>r?'off':'c')+T(230,150,'you ask: '+m)+T(420,150,'judge says: '+ans),m===x?'Found in 4 questions. Print, flush, read, repeat.':'Each answer removes half of what is left.',175));
    if(m===x)break; m<x?l=m+1:r=m-1; } return out; };
V.CONC = () => { const out=[]; const step=(run,s1,s2,done,cap)=>{ let s=''; ['first()','second()','third()'].forEach((n,i)=>s+=T(100,45+i*55,n)+R(170,25+i*55,300,40,done.includes(i)?'ok':run===i?'on':'off')+T(320,45+i*55,done.includes(i)?'done':run===i?'running':'waiting'));
    s+=note(205,`semaphore A = ${s1}     semaphore B = ${s2}`,''); out.push(F(s,cap,225)); };
  step(-1,0,0,[],'Three threads start in any order but must print in order.'); step(0,0,0,[],'second and third block on a semaphore at 0.'); step(-1,1,0,[0],'first finishes and releases A.'); step(1,0,0,[0],'second acquires A and runs.'); step(-1,0,1,[0,1],'second releases B.'); step(2,0,0,[0,1],'third acquires B.'); step(-1,0,0,[0,1,2],'Order is guaranteed regardless of scheduling.'); return out; };
V.SQL = () => { const rows=[['Ann','IT',90],['Bo','HR',60],['Cy','IT',80],['Di','HR',70],['Ed','IT',90]], out=[];
  const draw=(data,cls,head,cap)=>out.push(F(grid([head],150,5,115,36,()=>'off')+grid(data,150,45,115,36,cls),cap,235));
  draw(rows,()=>'c',['name','dept','salary'],'Task: the top earner of each department.');
  draw(rows,r=>rows[r][1]==='IT'?'on':'alt',['name','dept','salary'],'PARTITION BY dept: split the rows into groups.');
  const s=[...rows].sort((a,b)=>a[1].localeCompare(b[1])||b[2]-a[2]); const rank=s.map(r=>1+s.filter(o=>o[1]===r[1]&&o[2]>r[2]).length);
  draw(s.map((r,i)=>[r[0],r[2],rank[i]]),r=>s[r][1]==='IT'?'on':'alt',['name','salary','rank'],'RANK() OVER (PARTITION BY dept ORDER BY salary DESC). Ties share a rank.');
  draw(s.map((r,i)=>[r[0],r[1],rank[i]]),r=>rank[r]===1?'ok':'off',['name','dept','rank'],'WHERE rank = 1 keeps the answer.'); return out; };
V.SHELL = () => { const stages=[['cat words.txt',['the day is','is sunny the','the the']],["tr -s ' ' '\\n'",['the','day','is','is','sunny','the','the','the']],['sort',['day','is','is','sunny','the','the','the','the']],['uniq -c',['1 day','2 is','1 sunny','4 the']],['sort -rn',['4 the','2 is','1 sunny','1 day']]], out=[];
  stages.forEach(([cmd,o],i)=>{ let s=''; stages.forEach(([c],k)=>s+=R(8+k*126,8,120,36,k===i?'on':k<i?'off':'c')+T(68+k*126,26,c.split(' ')[0]+(k===4?' -rn':''))); s+=note(68,cmd,''); o.forEach((v,k)=>s+=R(250,82+k*24,140,22,'c',4)+T(320,93+k*24,v));
    out.push(F(s,`Pipe stage ${i+1}: ${cmd}`,280)); }); return out; };
V.JS = () => { const out=[], ms=[0,40,80,300,330]; let timer=null, fired=[];
  const x=t=>60+t; const draw=(i,cap)=>{ let s=E(x(0),100,x(520),100)+note(20,'debounce(fn, 100ms): run only after calls stop for 100ms','');
    ms.forEach((t,k)=>{ if(k<=i) s+=C(x(t),100,8,k===i?'alt':'on')+T(x(t),75,t,'t2'); }); if(timer!==null) s+=R(x(ms[i]),115,100,16,'on',4)+T(x(ms[i])+50,145,'timer','t2'); fired.forEach(t=>s+=C(x(t),100,10,'ok')+T(x(t),170,'fn at '+t)); out.push(F(s,cap,195)); };
  ms.forEach((t,i)=>{ const reset=timer!==null&&t<timer; if(timer!==null&&t>=timer){ fired.push(timer); } timer=t+100; draw(i,reset?`Call at ${t}: cancel the pending timer and start a new one. The closure keeps the timer id.`:`Call at ${t}: start a timer.`); });
  fired.push(timer); timer=null; draw(4,'Quiet for 100ms: fn runs. Five calls, two runs.'); return out; };
