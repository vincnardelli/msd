/* Percorso MSD adattato alle esplorazioni CIA: soglia, albero, test, foresta. */
(() => {
'use strict';
const D=window.ALBERO_DATI, reg=D.kind==='regressione', $=id=>document.getElementById(id);
const fmt=(x,d=0)=>(Number(x)+1e-10).toLocaleString('it-IT',{maximumFractionDigits:d,minimumFractionDigits:d});
const pct=x=>fmt(100*x,1)+'%', value=x=>reg?fmt(x,2):pct(x);
const mean=a=>a.reduce((s,x)=>s+x,0)/a.length;
const mse=(p,y)=>mean(p.map((x,i)=>(x-y[i])**2));
const metric=reg?'MSE':'Brier score';
const S={feature:0,cut:0,splitDepth:1,depth:2,n:1,case:0,decision:.5,panel:'split'};
let timer=null, learning=null;
const training=D.labels.map((_,feature)=>window.MSDTreeGrowth.prepare(D.train_x,D.train_y,feature));
const leafColors=['#2563eb','#ea580c','#059669','#7c3aed','#c026d3','#0891b2','#b45309','#475569'];
function visibleGrowth(model){
 const visible=new Set([0]);
 model.nodes.forEach(n=>{if(n.left>=0&&(!learning||learning.done.has(n.id))){visible.add(n.left);visible.add(n.right);}});
 return {visible,frontier:model.nodes.filter(n=>visible.has(n.id)&&(n.left<0||(learning&&!learning.done.has(n.id))))};
}
function drawGrowingTree(model,label){
 const {visible,frontier}=visibleGrowth(model),active=learning?model.nodes[learning.order[learning.index]]:null;
 const svg=$('split-tree'),W=Math.max(760,model.leaves.length*160),H=(S.splitDepth+1)*90+10;
 svg.replaceChildren();svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.style.minWidth=(W>760?W:580)+'px';
 const pos={};let k=0;
 function layout(id){const n=model.nodes[id];let x;if(n.left<0)x=(k+++.5)*W/model.leaves.length;else{layout(n.left);layout(n.right);x=(pos[n.left].x+pos[n.right].x)/2;}pos[id]={x,y:12+n.level*90};}layout(0);
 model.nodes.forEach(n=>{if(n.left<0||!visible.has(n.left))return;const a=pos[n.id];[[n.left,'Sì'],[n.right,'No']].forEach(([id,answer])=>{const b=pos[id];line(svg,a.x,a.y+49,b.x,b.y,'#cbd5e1');text(svg,(a.x+b.x)/2,(a.y+49+b.y)/2-4,answer);});});
 model.nodes.forEach(n=>{if(!visible.has(n.id))return;const a=pos[n.id],col=active?.id===n.id?green:n.left<0?leafColors[(n.leaf-1)%leafColors.length]:n.id===0?green:'#64748b';
 el('rect',{x:a.x-74,y:a.y,width:148,height:49,rx:7,fill:n.left<0?col:'#fff','fill-opacity':n.left<0?.08:1,stroke:col,'stroke-width':active?.id===n.id?3:n.id===0?2:1},svg);
 text(svg,a.x,a.y+20,n.left<0?`F${n.leaf} · ${value(n.prediction)}`:learning&&!learning.done.has(n.id)?active?.id===n.id?`Provo ≤ ${fmt(n.candidates[learning.scan][0],1)}`:'Da dividere…':`${label} ≤ ${fmt(n.threshold,1)}?`,'middle',col,13);
 text(svg,a.x,a.y+39,`${fmt(n.n)} ${reg?'negozi':'clienti'}`,'middle','#475569',12);
 });
 if(active){const wrap=svg.parentElement;wrap.scrollLeft=pos[active.id].x*svg.getBoundingClientRect().width/W-wrap.clientWidth/2;}
 $('split-depth-summary').textContent=`${frontier.length} ${learning?(frontier.length===1?'gruppo attuale':'gruppi attuali'):'foglie'}`;
 $('split-growth-note').textContent=`Profondità ${S.splitDepth}: al massimo ${S.splitDepth} ${S.splitDepth===1?'domanda':'domande'} lungo un percorso. ${reg?'Ogni foglia prevede le vendite medie, in migliaia di unità.':'Ogni foglia prevede la quota di default.'}`;
 $('split-total-card').hidden=S.splitDepth===1;
 $('split-total-label').textContent=`${reg?'RSS':'Gini medio pesato'} ${frontier.length===1?'nel gruppo':`nei ${frontier.length} gruppi`}`;
 $('split-total').textContent=fmt(frontier.reduce((sum,n)=>sum+n.loss,0)/(reg?1:D.train_n),reg?2:4);
 document.querySelectorAll('[data-split-depth]').forEach(b=>{b.classList.toggle('on',+b.dataset.splitDepth===S.splitDepth);b.setAttribute('aria-pressed',String(+b.dataset.splitDepth===S.splitDepth));});
}
const NS='http://www.w3.org/2000/svg', green='#059669', orange='#ea580c', blue='#2563eb';
function el(tag,attrs={},parent){const e=document.createElementNS(NS,tag);Object.entries(attrs).forEach(([k,v])=>e.setAttribute(k,v));parent?.appendChild(e);return e;}
function text(svg,x,y,t,anchor='middle',fill='#475569',size=13){const e=el('text',{x,y,'text-anchor':anchor,fill,'font-size':size},svg);e.textContent=t;return e;}
function line(svg,x1,y1,x2,y2,stroke,width=2,dash=''){return el('line',{x1,y1,x2,y2,stroke,'stroke-width':width,'stroke-dasharray':dash},svg);}
function stop(){if(timer)clearInterval(timer);timer=null;learning=null;$('learn').textContent='▶ Guarda come impara';$('learn-end').hidden=true;$('learning-status').hidden=true;$('grow').textContent='▶ Aggiungi gli alberi';}
function panel(name){stop();if(name==='split')drawSplit();S.panel=name;['split','tree','test','forest'].forEach(k=>$('panel-'+k).hidden=k!==name);document.querySelectorAll('[data-panel]').forEach(b=>{b.classList.toggle('on',b.dataset.panel===name);b.setAttribute('aria-pressed',String(b.dataset.panel===name));});location.hash=name==='tree'?'albero':name;}
document.querySelectorAll('[data-panel]').forEach(b=>b.onclick=()=>panel(b.dataset.panel));document.querySelectorAll('[data-next]').forEach(b=>b.onclick=()=>panel(b.dataset.next));
function axes(svg,{height=270,xmin=0,xmax=1,ymax=1,ymin=0,xlabel='',ylabel='',ticks=null}){
 svg.replaceChildren();const L=64,R=20,T=28,B=48,W=760,H=height;
 const x=v=>L+(v-xmin)/(xmax-xmin)*(W-L-R),y=v=>H-B-(v-ymin)/(ymax-ymin)*(H-T-B);
 for(let i=0;i<5;i++){const v=ymin+(ymax-ymin)*i/4;line(svg,L,y(v),W-R,y(v),'#e5e7eb',1);text(svg,L-10,y(v)+4,fmt(v,reg?1:(ymax-ymin<.001?5:3)),'end');}
 (ticks||Array.from({length:5},(_,i)=>[xmin+(xmax-xmin)*i/4,null])).forEach(([v,label])=>text(svg,x(v),H-B+22,label??fmt(v,1)));
 text(svg,L,16,ylabel,'start');text(svg,(L+W-R)/2,H-5,xlabel);return {x,y,L,R,T,B,W,H};
}
function drawSplit(){
 const rootCuts=D.cuts[S.feature],label=D.labels[S.feature];
 const model=learning?.model||window.MSDTreeGrowth.grow(training[S.feature],{threshold:rootCuts[S.cut][0],depth:S.splitDepth,minLeaf:reg?12:40,regression:reg});
 const active=learning?model.nodes[learning.order[learning.index]]:model.nodes[0];
 const cuts=learning?active.candidates:rootCuts,c=cuts[learning?learning.scan:S.cut],best=cuts.reduce((a,b)=>a[1]<=b[1]?a:b);
 const {visible,frontier}=visibleGrowth(model);
 $('split-cut').hidden=!!learning;$('split-cut').previousElementSibling.hidden=!!learning;
 $('split-cut').disabled=!!learning;$('split-feature').disabled=!!learning;
 $('split-left-title').textContent=learning?'Nodo corrente · Sì':'Primo ramo · Sì';$('split-right-title').textContent=learning?'Nodo corrente · No':'Primo ramo · No';
 $('criterion-title').textContent=learning?`Passaggio ${learning.index+1}: cerca il minimo in questo nodo`:'La prima domanda: prova le soglie, cerca il minimo';
 $('split-score-label').textContent=`${reg?'RSS':'Gini'} ${learning?'nel nodo corrente':'dopo la prima domanda'}`;
 if(learning){
  $('learning-status').hidden=false;
  $('learning-status').textContent=`Passaggio ${learning.index+1} di ${learning.order.length} · livello ${active.level} · ${fmt(active.n)} ${reg?'negozi':'clienti'}. `+(learning.phase==='scan'?`Provo ${label.toLowerCase()} ≤ ${fmt(c[0],1)}.`:`Scelta la soglia ${fmt(active.threshold,1)}: nascono due rami.`);
  $('split-look').innerHTML=learning.phase==='scan'?`Il nodo verde contiene <b>${fmt(active.n)} osservazioni</b>. Provo le soglie usando solo questo gruppo. La curva si costruisce mentre confronto ${reg?'il RSS':'il Gini medio pesato'}.`:`Divido il gruppo: <b>${model.nodes[active.left].n}</b> osservazioni a sinistra e <b>${model.nodes[active.right].n}</b> a destra. Poi ripeto la ricerca nei nodi successivi, fino alla profondità scelta.`;
 }else $('split-look').innerHTML=`Ogni tratto colorato indica ${reg?'le vendite medie':'la quota di default'} di una foglia. Premi <b>Guarda come impara</b>: l’albero cerca una soglia alla volta, poi ripete la ricerca nei gruppi ottenuti. Puoi procedere anche con <b>Un passaggio</b>.`;
 $('split-cut').max=rootCuts.length-1;$('split-cut').value=S.cut;$('split-value').textContent=`${label} ≤ ${fmt(rootCuts[S.cut][0],1)} ${D.units[S.feature]}`;
 $('split-left').textContent=value(c[3]);$('split-right').textContent=value(c[4]);
 $('split-left-n').textContent=`${fmt(c[2])} ${reg?'negozi':'clienti'}`;$('split-right-n').textContent=`${fmt(active.n-c[2])} ${reg?'negozi':'clienti'}`;
 $('split-score').textContent=fmt(c[1],reg?2:4);
 $('split-best').textContent=learning&&learning.phase==='scan'?'Confronto le soglie del nodo…':c===best?'È il minimo per questa variabile.':`Minimo per questa variabile: ${fmt(best[1],reg?2:4)}, con soglia ${fmt(best[0],1)}.`;
 const svg=$('split-scatter'),bx=D.bounds[S.feature],maxY=reg?Math.ceil(Math.max(...D.points.map(p=>p[2]))):1.15;
 const a=axes(svg,{height:280,xmin:bx[0],xmax:bx[1],ymax:maxY,xlabel:`${label} (${D.units[S.feature]})`,ylabel:reg?'Vendite osservate (mila unità)':'Esito osservato: 0 = nessun default, 1 = default'});
 frontier.forEach((n,j)=>{const lo=Math.max(bx[0],n.lower),hi=Math.min(bx[1],n.upper),col=leafColors[(n.leaf?n.leaf-1:j)%leafColors.length];
 el('rect',{x:a.x(lo),y:a.T,width:a.x(hi)-a.x(lo),height:280-a.B-a.T,fill:col,opacity:.055},svg);
 line(svg,a.x(lo),a.y(n.prediction),a.x(hi),a.y(n.prediction),col,3);
 if(a.x(hi)-a.x(lo)>22)text(svg,(a.x(lo)+a.x(hi))/2,a.T+14,n.leaf?`F${n.leaf}`:'Gruppo', 'middle',col,12);
 });
 D.points.forEach((p,i)=>{const yy=reg?p[2]:p[2]+((i%11)-5)*.008;el('circle',{cx:a.x(p[S.feature]),cy:a.y(yy),r:reg?2.8:2.1,fill:reg?'#64748b':p[2]?orange:blue,opacity:learning&&(p[S.feature]<=active.lower||p[S.feature]>active.upper)?.08:.45},svg);});
 if(learning){const lo=Math.max(bx[0],active.lower),hi=Math.min(bx[1],active.upper);el('rect',{x:a.x(lo),y:a.T,width:a.x(hi)-a.x(lo),height:280-a.B-a.T,fill:green,opacity:.08},svg);line(svg,a.x(c[0]),a.T,a.x(c[0]),280-a.B,green,3);}
 model.nodes.filter(n=>n.left>=0&&(!learning||learning.done.has(n.id))).forEach(n=>line(svg,a.x(n.threshold),a.T,a.x(n.threshold),280-a.B,n.id===0?green:'#94a3b8',n.id===0?3:1.5,n.id===0?'':'4 4'));
 const sc=$('split-curve'),min=best[1],max=Math.max(...cuts.map(c=>c[1])),span=Math.max(max-min,Math.abs(max)*.001,.000001),zero=$('curve-zero').checked;
 const ymin=zero?0:Math.max(0,min-span*.15),ymax=max+span*.18;
 const ax=axes(sc,{height:260,xmin:cuts[0][0],xmax:cuts.at(-1)[0]===cuts[0][0]?cuts[0][0]+1:cuts.at(-1)[0],ymin,ymax,xlabel:`Soglie possibili di ${label.toLowerCase()}`,ylabel:reg?'RSS: somma degli errori al quadrato':'Gini medio pesato'});
 const known=!learning||learning.phase==='chosen',tried=known?cuts:cuts.slice(0,learning.scan+1);
 el('polyline',{points:tried.map(c=>`${ax.x(c[0])},${ax.y(c[1])}`).join(' '),fill:'none',stroke:'#64748b','stroke-width':2.5},sc);
 if(known){
  line(sc,ax.L,ax.y(best[1]),ax.W-ax.R,ax.y(best[1]),green,1,'3 4');
  line(sc,ax.x(best[0]),ax.y(best[1]),ax.x(best[0]),ax.H-ax.B,green,2,'4 3');
  el('circle',{cx:ax.x(best[0]),cy:ax.y(best[1]),r:8,fill:'white',stroke:green,'stroke-width':3},sc);
  text(sc,Math.max(ax.L+35,Math.min(ax.W-ax.R-35,ax.x(best[0]))),ax.y(best[1])-18,'minimo','middle',green,15).setAttribute('font-weight','700');
 }
 el('circle',{cx:ax.x(c[0]),cy:ax.y(c[1]),r:4,fill:known&&Math.abs(c[1]-best[1])<1e-9?green:'#113159'},sc);
 $('curve-scale-note').textContent=zero?'Asse verticale da zero.':`Asse verticale ingrandito: da ${fmt(ymin,reg?1:5)} a ${fmt(ymax,reg?1:5)}. Le differenze sono più visibili; i valori non cambiano.`;
 $('curve-result').innerHTML=known?`<b>Minimo ${reg?'RSS':'Gini'}: ${fmt(best[1],reg?2:6)}</b> · ${label} ≤ <b>${fmt(best[0],1)} ${D.units[S.feature]}</b><br><span class="mini">${Math.abs(c[1]-best[1])<1e-9?'La soglia mostrata raggiunge il minimo.':`La soglia mostrata ha ${reg?'RSS':'Gini'} ${fmt(c[1],reg?2:6)}: +${fmt(c[1]-best[1],reg?2:6)} rispetto al minimo.`}</span>`:`Soglie provate nel nodo: <b>${tried.length} di ${cuts.length}</b>. Confronto i valori prima di scegliere il minimo.`;
 drawGrowingTree(model,label);
}
$('curve-zero').onchange=()=>drawSplit();
document.querySelectorAll('[data-split-depth]').forEach(b=>b.onclick=()=>{stop();S.splitDepth=+b.dataset.splitDepth;drawSplit();});
$('split-feature').innerHTML=D.labels.map((v,i)=>`<option value="${i}">${v}</option>`).join('');
$('split-feature').onchange=e=>{stop();S.feature=+e.target.value;S.cut=Math.floor(D.cuts[S.feature].length/2);drawSplit();};
$('split-cut').oninput=e=>{stop();S.cut=+e.target.value;drawSplit();};
function startLearning(){
 stop();const cuts=D.cuts[S.feature];S.cut=cuts.reduce((best,c,i)=>c[1]<cuts[best][1]?i:best,0);
 const model=window.MSDTreeGrowth.grow(training[S.feature],{threshold:cuts[S.cut][0],depth:S.splitDepth,minLeaf:reg?12:40,regression:reg});
 learning={model,order:model.nodes.filter(n=>n.left>=0).sort((a,b)=>a.level-b.level||a.id-b.id).map(n=>n.id),index:0,scan:0,phase:'scan',frame:0,done:new Set()};
 $('learn-end').hidden=false;drawSplit();
}
function chooseNode(){const n=learning.model.nodes[learning.order[learning.index]];learning.scan=n.candidates.reduce((best,c,i)=>c[1]<n.candidates[best][1]?i:best,0);learning.done.add(n.id);learning.phase='chosen';learning.frame=0;}
function nextNode(){if(learning.index+1===learning.order.length){stop();drawSplit();return false;}learning.index++;learning.scan=0;learning.phase='scan';learning.frame=0;return true;}
$('learn').onclick=()=>{
 if(timer){clearInterval(timer);timer=null;$('learn').textContent='▶ Riprendi';return;}
 if(!learning)startLearning();$('learn').textContent='Ⅱ Pausa';
 timer=setInterval(()=>{
  const n=learning.model.nodes[learning.order[learning.index]];
  if(learning.phase==='scan'){learning.scan=Math.min(n.candidates.length-1,Math.floor((++learning.frame)/22*n.candidates.length));if(learning.frame>=22)chooseNode();}
  else if(++learning.frame>=12&&!nextNode())return;
  drawSplit();
 },80);
};
$('learn-step').onclick=()=>{if(timer){clearInterval(timer);timer=null;}if(!learning)startLearning();else if(learning.phase==='chosen'&&!nextNode())return;chooseNode();$('learn').textContent='▶ Continua';drawSplit();};
$('learn-end').onclick=()=>{stop();drawSplit();};

$('split-intro').innerHTML=reg?'Quale domanda separa negozi con vendite diverse? <b>Muovi la soglia</b> e aumenta la profondità per dividere ancora i gruppi.':'Quale domanda separa clienti con rischi diversi? <b>Muovi la soglia</b> e aumenta la profondità per dividere ancora i gruppi.';
$('split-look').innerHTML=reg?'Ogni tratto colorato indica la <b>media di una foglia</b>. L’albero cerca la divisione che rende minima la somma delle distanze verticali al quadrato, il <b>RSS</b>.':'Ogni tratto colorato indica la <b>quota di default in una foglia</b>. L’albero cerca la divisione con il <b>Gini medio pesato più basso</b>: gruppi più omogenei rispetto all’esito.';
$('criterion-title').textContent='La prima domanda: prova le soglie, cerca il minimo';$('split-score-label').textContent=reg?'RSS dopo la prima domanda':'Gini dopo la prima domanda';
$('split-note').textContent=`Scegli la prima soglia; le successive minimizzano RSS o Gini nei rispettivi gruppi, usando solo la variabile selezionata. Il cerchio vuoto indica il minimo nel nodo mostrato. Minimo ${reg?12:40} osservazioni per foglia. ${reg?'Sono mostrati tutti i 320 negozi di training.':'Il grafico mostra 900 clienti di training; i calcoli usano tutti gli 8.000.'}`;
const series=D.evaluation.map(m=>({train:mse(m.train,D.train_y),test:mse(m.test,D.test_y)}));
function curve(id,points,selected,labels,xlabel){const svg=$(id), ymax=Math.max(...points.flatMap(p=>[p.train,p.test]))*1.13||1;const a=axes(svg,{ymax,xmin:0,xmax:Math.max(1,points.length-1),ticks:labels.map((l,i)=>[i,l]).filter((_,i)=>points.length<10||i===0||(i+1)%5===0),xlabel,ylabel:metric+' · più basso è meglio'});
 ['train','test'].forEach((key,k)=>{const col=k?orange:green;el('polyline',{points:points.map((p,i)=>`${a.x(i)},${a.y(p[key])}`).join(' '),fill:'none',stroke:col,'stroke-width':3},svg);points.forEach((p,i)=>el('circle',{cx:a.x(i),cy:a.y(p[key]),r:i===selected?6:3,fill:i===selected?col:'#fff',stroke:col,'stroke-width':2},svg));});line(svg,a.x(selected),a.T,a.x(selected),a.H-a.B,'#64748b',1,'4 4');}
function drawErrors(p){if(reg){const svg=el('svg',{viewBox:'0 0 760 260',role:'img','aria-label':'Vendite osservate e previste per gli 80 negozi di test'});$('test-errors').replaceChildren(svg);const max=Math.ceil(Math.max(...D.test_y,...p)),a=axes(svg,{height:260,xmin:0,xmax:max,ymax:max,xlabel:'Vendite osservate (mila unità)',ylabel:'Vendite previste (mila unità)'});line(svg,a.x(0),a.y(0),a.x(max),a.y(max),'#94a3b8',2,'5 4');p.forEach((v,i)=>el('circle',{cx:a.x(D.test_y[i]),cy:a.y(v),r:3.5,fill:orange,opacity:.65},svg));const note=document.createElement('p');note.className='small-note';note.textContent='Ogni punto è un negozio di test. Sulla diagonale previsione e vendite osservate coincidono.';$('test-errors').appendChild(note);}
 else {let tp=0,fp=0,tn=0,fn=0;p.forEach((v,i)=>{if(v>=S.decision){if(D.test_y[i])tp++;else fp++;}else if(D.test_y[i])fn++;else tn++;});$('test-errors').innerHTML=`<h2 class="section-title">Che cosa sbaglia sui ${fmt(D.test_n)} clienti di test?</h2><table class="confusion"><caption>Soglia ${pct(S.decision)} · righe: esito osservato</caption><thead><tr><th></th><th>Previsto: nessun default</th><th>Previsto: default</th></tr></thead><tbody><tr><th>Nessun default</th><td>${fmt(tn)}</td><td class="error">${fmt(fp)} falsi allarmi</td></tr><tr><th>Default</th><td class="error">${fmt(fn)} non individuati</td><td>${fmt(tp)} individuati</td></tr></tbody></table><p>Default individuati: <b>${tp} su ${tp+fn} (${pct(tp/(tp+fn))})</b>. Accuracy: ${pct((tp+tn)/p.length)}.</p><p class="small-note">Prevedere sempre “nessun default” dà già ${pct(1-mean(D.test_y))} di accuracy, ma non individua alcun default.</p>`;}}
function drawTest(){const m=D.evaluation[S.depth],s=series[S.depth];$('eval-depth').value=S.depth;$('eval-leaves').textContent=`${m.leaves} foglie`;['train','test'].forEach(k=>$('eval-'+k).textContent=fmt(s[k],reg?2:4));curve('eval-curve',series,S.depth,D.evaluation.map(m=>m.depth??'Illimitata'),'Profondità massima');$('decision-value').textContent=pct(S.decision);drawErrors(m.test);$('eval-look').innerHTML=`Più divisioni creano gruppi più piccoli. Guarda le due curve: l’errore sul training può scendere senza che quello sul test migliori. Qui il divario è <b>${fmt(s.test-s.train,reg?2:4)}</b> (${metric} test − training). Il minimo per foglia resta ${reg?12:40} osservazioni.`;}
$('eval-depth').innerHTML=D.evaluation.map((m,i)=>`<option value="${i}">${m.depth??'Senza limite'}</option>`).join('');$('eval-depth').onchange=e=>{S.depth=+e.target.value;drawTest();};$('decision').oninput=e=>{S.decision=+e.target.value/100;drawTest();};$('decision-control').hidden=reg;
$('sample-bar').innerHTML=`<span>Training · ${fmt(D.train_n)} ${reg?'negozi':'clienti'} · 80%</span><span>Test · ${fmt(D.test_n)} · 20%</span>`;
$('metric-help').textContent=reg?'MSE = media degli errori di previsione al quadrato. Una previsione distante dalle vendite osservate pesa di più. Unità: (migliaia di unità vendute)².':'Brier score = media di (probabilità prevista − esito 0/1)². Valuta le probabilità, prima della scelta di una soglia. Più vicino a zero è meglio.';
// Medie progressive: la foresta media le probabilità, non i voti di maggioranza.
const cumul={train:[],test:[]},fscores=[];['train','test'].forEach(k=>{const sum=D[k+'_y'].map(()=>0);D.forest[k].forEach((pred,j)=>{pred.forEach((v,i)=>sum[i]+=v);cumul[k].push(sum.map(v=>v/(j+1)));});});
for(let i=0;i<20;i++)fscores.push({train:mse(cumul.train[i],D.train_y),test:mse(cumul.test[i],D.test_y)});
if(!reg)S.case=cumul.test[19].reduce((best,p,i)=>Math.abs(p-.5)<Math.abs(cumul.test[19][best]-.5)?i:best,0);
function drawForest(){const i=S.n-1;$('forest-case').value=S.case;$('forest-count').textContent=S.n;$('forest-n').value=S.n;['train','test'].forEach(k=>$('forest-'+k).textContent=fmt(fscores[i][k],reg?2:4));curve('forest-curve',fscores.slice(0,S.n),i,Array.from({length:S.n},(_,i)=>i+1),'Numero di alberi');
 $('forest-roots').innerHTML=D.forest.roots.slice(0,S.n).map((r,j)=>`<div class="root-card"><span class="k">Albero ${j+1}</span><b>${D.labels[r.feature]} ≤ ${fmt(r.threshold,1)}</b></div>`).join('');
 $('forest-look').innerHTML=`La foresta fa la <b>media ${reg?'delle vendite previste':'delle probabilità'}</b>. Aggiungi alberi: le loro differenze si compensano, ma l’errore sul test non deve scendere a ogni passo. Confrontalo con il primo albero: <b>${fmt(fscores[0].test,reg?2:4)} → ${fmt(fscores[i].test,reg?2:4)}</b>.`;
 const predictions=D.forest.test.slice(0,S.n).map(p=>p[S.case]),avg=cumul.test[i][S.case],actual=D.test_y[S.case];$('forest-case-value').textContent=`n. ${S.case+1}`;
 const svg=$('forest-votes');svg.replaceChildren();const max=reg?Math.max(15,...predictions,actual):1,x=j=>20+j*16,y=v=>158-v/max*132;
 predictions.forEach((v,j)=>el('rect',{x:x(j),y:y(v),width:11,height:Math.max(1,158-y(v)),fill:'#93c5fd'},svg));line(svg,16,y(avg),345,y(avg),green,2);text(svg,18,18,'Linea verde: media della foresta','start');text(svg,18,180,'1','start');text(svg,334,180,'20','end');
 $('forest-prediction').innerHTML=`<p class="small-note">${D.labels.map((label,j)=>label+': '+fmt(D.test_x[S.case][j])+' '+D.units[j]).join(' · ')}</p>Previsione: <b>${value(avg)} ${reg?'mila unità':''}</b><br>Osservato: <b>${reg?fmt(actual,2)+' mila unità':actual?'Default':'Nessun default'}</b>.`;}
$('forest-case').max=D.test_n-1;$('forest-case').oninput=e=>{S.case=+e.target.value;drawForest();};$('forest-n').oninput=e=>{stop();S.n=+e.target.value;drawForest();};$('grow').onclick=()=>{if(timer){stop();return;}S.n=1;drawForest();$('grow').textContent='■ Ferma';timer=setInterval(()=>{S.n++;drawForest();if(S.n===20)stop();},350);};
S.cut=Math.floor(D.cuts[0].length/2);drawSplit();drawTest();drawForest();const hash=location.hash.slice(1);panel(hash==='albero'||hash==='casi'?'tree':['split','test','forest'].includes(hash)?hash:'split');
document.addEventListener('visibilitychange',()=>{if(document.hidden&&timer){clearInterval(timer);timer=null;if(learning)$('learn').textContent='▶ Riprendi';else $('grow').textContent='▶ Aggiungi gli alberi';}});
})();
