/* diagram topics. D(code,group,name,spot,idea,theory,trap,nodes,edges,steps)
   nodes "id:col,row:Label/second line"; edges "a>b"; step "ids and edges|caption" (prefix ! = problem, + = success) */
const TOPICS = {};
const DEPTH = {};
function X_(code,more,lang,src,quiz,course){ DEPTH[code]={more,lang,src,quiz,course}; }
function D_(code,group,name,sig,idea,theory,trap,nodes,edges,steps){
  TOPICS[code]={name,sig,idea,theory,trap,group,cost:'',nodes,edges,steps};
}
function diagramFrames(t){
  const N={}; t.nodes.split(';').forEach(s=>{ const [id,xy,label]=s.trim().split(':'); const [c,r]=xy.split(',').map(Number); N[id]={x:70+c*150,y:34+r*78,l:label.split('/')}; });
  const E=t.edges.split(' ').filter(Boolean).map(s=>s.split('>'));
  const clip=(a,b)=>{ const dx=b.x-a.x, dy=b.y-a.y, k=Math.min(dx?64/Math.abs(dx):1e9, dy?28/Math.abs(dy):1e9); return [a.x+dx*k,a.y+dy*k]; };
  const draw=(mark,cap)=>{ let s='';
    E.forEach(([a,b])=>{ const m=mark[a+'>'+b]||mark[b+'>'+a], p=clip(N[a],N[b]), q=clip(N[b],N[a]), dx=q[0]-p[0], dy=q[1]-p[1], d=Math.hypot(dx,dy)||1, ux=dx/d, uy=dy/d;
      const cls=m==='!'?'ebad':m==='+'?'egood':m?'eon':'e';
      s+=`<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]-ux*6}" y2="${q[1]-uy*6}" class="${cls}"/><path class="head-${cls}" d="M${q[0]} ${q[1]}L${q[0]-ux*11-uy*6} ${q[1]-uy*11+ux*6}L${q[0]-ux*11+uy*6} ${q[1]-uy*11-ux*6}z"/>`; });
    for(const [id,n] of Object.entries(N)){ const m=mark[id]; s+=`<rect x="${n.x-62}" y="${n.y-26}" width="124" height="52" rx="12" class="${m==='!'?'alt':m==='+'?'ok':m?'on':'c'}"/>`;
      n.l.forEach((line,i)=>s+=`<text x="${n.x}" y="${n.y+(i-(n.l.length-1)/2)*17}" class="lbl">${esc(line)}</text>`); }
    const h=Math.max(...Object.values(N).map(n=>n.y))+40, w=Math.max(...Object.values(N).map(n=>n.x))+72;
    return {svg:`<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(cap)}">${s}</svg>`,cap}; };
  return [draw({},t.sig?'Step through the diagram with Next or Play.':''),...t.steps.map(st=>{ const [ids,cap]=st.split('|'), mark={}; ids.split(' ').filter(Boolean).forEach(x=>{ const m=x[0]==='!'||x[0]==='+'?x[0]:'1'; mark[m==='1'?x:x.slice(1)]=m; }); return draw(mark,cap); })];
}
/* "a>b>c" drawn as a row (wrapping) of boxes, used for the recipe of a pattern */
function flow(recipe){
  const steps=recipe.split('>'), per=3; let s='';
  const pos=i=>[105+(i%per)*215, 34+Math.floor(i/per)*86];
  steps.forEach((t,i)=>{ const [x,y]=pos(i); const words=t.split(' '), lines=['']; words.forEach(w=>{ if((lines.at(-1)+' '+w).trim().length>20) lines.push(w); else lines[lines.length-1]=(lines.at(-1)+' '+w).trim(); });
    s+=`<rect x="${x-92}" y="${y-30}" width="184" height="60" rx="14" class="${i===0?'on':i===steps.length-1?'ok':'c'}"/>`+lines.map((l,k)=>`<text x="${x}" y="${y+(k-(lines.length-1)/2)*17}" class="lbl">${esc(l)}</text>`).join('');
    if(i<steps.length-1){ const [nx,ny]=pos(i+1); s+= ny===y?`<line class="eon" x1="${x+92}" y1="${y}" x2="${nx-98}" y2="${ny}"/><path class="head-eon" d="M${nx-92} ${ny}l-10 -6v12z"/>`
      :`<path class="eon" fill="none" d="M${x} ${y+30}V${y+43}H${nx}V${ny-36}"/><path class="head-eon" d="M${nx} ${ny-30}l-6 -10h12z"/>`; } });
  const rows=Math.ceil(steps.length/per), cols=Math.min(per,steps.length);
  return `<svg viewBox="0 0 ${cols*215-5} ${rows*86-10}" role="img" aria-label="${esc(steps.join(', then '))}">${s}</svg>`;
}
