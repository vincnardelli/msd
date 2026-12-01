(() => {
'use strict';
const D=window.ALBERO_DATI, reg=D.kind==='regressione', $=id=>document.getElementById(id);
const fmt=(n,d=0)=>Number(n).toLocaleString('it-IT',{minimumFractionDigits:d,maximumFractionDigits:d});
const pct=n=>fmt(100*n,1)+'%';
const S={depth:2,dims:2,x:[...D.initial],threshold:.5,selected:null,step:Infinity,mode:'esplora',case:0,stage:0};
const C={ink:'#113159',muted:'#64748b',line:'#cbd5e1',purple:'#7c3aed',red:'#b91c1c',blue:'#2563eb'};
const svgNS='http://www.w3.org/2000/svg';
function el(tag,attrs={},parent){const e=document.createElementNS(svgNS,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(parent)parent.appendChild(e);return e;}
function text(parent,x,y,value,cls='node-small',anchor='middle'){const e=el('text',{x,y,class:cls,'text-anchor':anchor},parent);e.textContent=value;return e;}
const nodes=()=>D.models[`${S.dims}-${S.depth}`];
function route(x=S.x,ns=nodes()){let i=0,p=[0];while(ns[i].left!==-1){const n=ns[i];i=x[n.feature]<=n.threshold?n.left:n.right;p.push(i);}return p;}
function mix(a,b,t){return '#'+[0,1,2].map(i=>Math.round(parseInt(a.slice(i*2+1,i*2+3),16)*(1-t)+parseInt(b.slice(i*2+1,i*2+3),16)*t).toString(16).padStart(2,'0')).join('');}
function color(p){return mix('#dceafb','#f9c597',Math.max(0,Math.min(1,reg?(p-3)/10:p)));}
const value=n=>reg?fmt(n.prediction,2):pct(n.prediction);
const splitLabel=n=>`${D.labels[n.feature]} ≤ ${fmt(n.threshold,1)}`;
function rectangles(){const out={};function walk(i,b){out[i]=b;const n=nodes()[i];if(n.left===-1)return;const a=b.map(v=>[...v]),c=b.map(v=>[...v]);a[n.feature][1]=n.threshold;c[n.feature][0]=n.threshold;walk(n.left,a);walk(n.right,c);}walk(0,D.bounds.map(b=>[...b]));return out;}
function drawTree(){const ns=nodes(),path=route(),active=new Set(path.slice(0,Number.isFinite(S.step)?S.step+1:path.length));const leaves=ns.filter(n=>n.left===-1),W=Math.max(760,leaves.length*140),H=(S.depth+1)*94+24;
const svg=$('tree');svg.setAttribute('viewBox',`0 0 ${W} ${H}`);svg.replaceChildren();$('tree-wrap').classList.toggle('deep',leaves.length>4);svg.style.minWidth=leaves.length>4?W+'px':'';
const pos={};let k=0;function layout(i,d){const n=ns[i];if(n.left===-1){pos[i]={x:(k+++.5)*W/leaves.length,y:22+d*94};}else{layout(n.left,d+1);layout(n.right,d+1);pos[i]={x:(pos[n.left].x+pos[n.right].x)/2,y:22+d*94};}}layout(0,0);
for(const n of ns){if(n.left===-1)continue;for(const [child,lab] of [[n.left,'Sì'],[n.right,'No']]){const a=pos[n.id],b=pos[child],on=active.has(child);el('path',{d:`M${a.x},${a.y+51} L${b.x},${b.y-5}`,fill:'none',stroke:on?C.purple:C.line,'stroke-width':on?3:1.5},svg);const x=a.x+(b.x-a.x)*.58,y=a.y+51+(b.y-a.y-56)*.48;text(svg,x+(b.x<a.x?-10:10),y,lab,'edge-label');}}
for(const n of ns){const p=pos[n.id],on=active.has(n.id),selected=S.selected===n.id,w=n.left===-1?126:142;const g=el('g',{class:'node',tabindex:0,role:'button','aria-label':n.left===-1?`Foglia ${n.leaf}: ${value(n)}, ${n.n} osservazioni`:`${splitLabel(n)}: ${n.n} osservazioni`},svg);
el('rect',{x:p.x-w/2,y:p.y-5,width:w,height:57,rx:7,fill:n.left===-1?color(n.prediction):'#fff',stroke:on?C.purple:selected?C.ink:C.line,'stroke-width':on?3:selected?2:1},g);
if(n.left===-1){text(g,p.x,p.y+16,`F${n.leaf} · ${value(n)}`,'node-title');text(g,p.x,p.y+37,reg?'migliaia di unità':'rischio di default');}else{text(g,p.x,p.y+16,splitLabel(n),'node-title');text(g,p.x,p.y+37,`${fmt(n.n)} ${reg?'negozi':'clienti'}`);}
g.addEventListener('click',()=>selectNode(n.id));g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();selectNode(n.id);}});
}
const used=[...new Set(ns.filter(n=>n.left!==-1).map(n=>n.feature))];
$('summary').textContent=`${leaves.length} foglie · ${fmt(ns[0].n)} osservazioni di training`;
$('unused-note').textContent=used.length===1?`A questa profondità l’albero usa solo ${D.labels[used[0]].toLowerCase()}. Cambiare ${D.labels[1-used[0]].toLowerCase()} non cambia la previsione.`:'';
$('step').textContent=Number.isFinite(S.step)&&S.step>=path.length-1?'Riparti dalla radice':'Segui un passo';
}
function selectNode(i){S.selected=i;drawTree();drawPlot();drawDetail();}
function drawPrediction(){const path=route(),n=nodes()[path.at(-1)];$('leaf-label').textContent=`F${n.leaf}`;
$('prediction').textContent=reg?fmt(n.prediction,2)+' mila unità':pct(n.prediction);
$('prediction-detail').innerHTML=reg?`Media delle vendite dei <b>${fmt(n.n)} negozi</b> nella foglia.`:`<b>${fmt(n.positive)} default su ${fmt(n.n)} clienti.</b><br>Classe con soglia ${pct(S.threshold)}: <b>${n.prediction>=S.threshold?'Default':'Nessun default'}</b>.`;
if(!reg)$('prob-bar').firstElementChild.style.width=(100*n.prediction)+'%';
$('path').innerHTML='<b>Il percorso della tua osservazione</b><ol>'+path.slice(0,-1).map((id,i)=>{const a=nodes()[id],left=path[i+1]===a.left;return `<li class="${Number.isFinite(S.step)&&i===S.step-1?'active':''}">${D.labels[a.feature]} ${fmt(S.x[a.feature])}: <b>${left?'≤':'>'} ${fmt(a.threshold,1)}</b></li>`;}).join('')+`<li><b>Foglia F${n.leaf}</b></li></ol>`;
}
function drawDetail(){const path=route(),n=nodes()[S.selected??path.at(-1)],leaf=n.left===-1;let html=`<div class="k">${leaf?'Foglia F'+n.leaf:n.id===0?'Radice':'Nodo interno'}</div><div class="facts"><div><b>${fmt(n.n)}</b>${reg?'negozi':'clienti'}</div><div><b>${value(n)}</b>${reg?'vendite medie':'probabilità di default'}</div></div>`;
if(reg){html+=`<p>Vendite totali: <b>${fmt(n.sum,2)} mila unità</b>.</p><div class="eq">${fmt(n.sum,2)} / ${fmt(n.n)} = ${fmt(n.prediction,2)}</div><p>Ogni negozio che arriva qui riceve ${leaf?'questa stessa previsione':'la media del nodo, prima di altre divisioni'}.</p>`;}
else{html+=`<p><b>${fmt(n.positive)}</b> clienti in default e <b>${fmt(n.n-n.positive)}</b> senza default.</p><div class="bar"><span style="width:${100*n.prediction}%"></span></div><div class="eq">${fmt(n.positive)} / ${fmt(n.n)} = ${pct(n.prediction)}</div><p>Gini: <b>${fmt(n.impurity,3)}</b>. Vale 0 quando tutti appartengono alla stessa classe.</p>`;}
if(!leaf){const a=nodes()[n.left],b=nodes()[n.right],after=(a.n*a.impurity+b.n*b.impurity)/n.n;html+=`<p><b>${splitLabel(n)}?</b><br>Sì: ${fmt(a.n)} osservazioni. No: ${fmt(b.n)}.</p><p>${reg?'Errore quadratico medio':'Gini'} nel nodo: ${fmt(n.impurity,3)}.<br>Dopo lo split, media pesata: <b>${fmt(after,3)}</b>.</p>`;}
$('detail').innerHTML=html;
}
function star(x,y,r=9){return Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,rr=i%2?r*.42:r;return `${x+Math.cos(a)*rr},${y+Math.sin(a)*rr}`;}).join(' ');}
function drawPlot(){const svg=$('plot');svg.replaceChildren();const W=760,H=340,L=64,R=20,T=18,B=52;const bx=D.bounds[0],by=D.bounds[1],sx=x=>L+(x-bx[0])/(bx[1]-bx[0])*(W-L-R),sy=y=>H-B-(y-by[0])/(by[1]-by[0])*(H-T-B);const rects=rectangles(),ns=nodes(),leaf=route().at(-1);
for(const n of ns.filter(n=>n.left===-1)){const b=rects[n.id];el('rect',{x:sx(b[0][0]),y:sy(b[1][1]),width:sx(b[0][1])-sx(b[0][0]),height:sy(b[1][0])-sy(b[1][1]),fill:color(n.prediction),stroke:'#fff','stroke-width':2},svg);}
for(const p of D.points){if(p[0]<bx[0]||p[0]>bx[1]||p[1]<by[0]||p[1]>by[1])continue;el('circle',{cx:sx(p[0]),cy:sy(p[1]),r:reg?2.3:p[2]?3.1:1.9,fill:reg?C.ink:p[2]?C.red:C.blue,opacity:reg?.32:p[2]?.85:.22},svg);}
for(const n of ns.filter(n=>n.left===-1)){const b=rects[n.id],w=sx(b[0][1])-sx(b[0][0]),h=sy(b[1][0])-sy(b[1][1]);if(w>50&&h>30){const x=(sx(b[0][0])+sx(b[0][1]))/2,y=(sy(b[1][0])+sy(b[1][1]))/2;el('rect',{x:x-22,y:y-14,width:44,height:26,rx:5,fill:'#fff','fill-opacity':.88},svg);text(svg,x,y+4,`F${n.leaf}`,'node-title');}}
const selected=S.selected??leaf,b=rects[selected];el('rect',{x:sx(b[0][0]),y:sy(b[1][1]),width:sx(b[0][1])-sx(b[0][0]),height:sy(b[1][0])-sy(b[1][1]),fill:'none',stroke:selected===leaf?C.purple:C.ink,'stroke-width':3,'stroke-dasharray':selected===leaf?'none':'6 3'},svg);
for(let i=0;i<=4;i++){const x=bx[0]+(bx[1]-bx[0])*i/4;text(svg,sx(x),H-B+22,fmt(x),'tick');const y=by[0]+(by[1]-by[0])*i/4;text(svg,L-10,sy(y)+4,fmt(y),'tick','end');}
text(svg,(L+W-R)/2,H-7,`${D.labels[0]} ($)`,'axt');const yl=text(svg,17,(T+H-B)/2,`${D.labels[1]} (${D.units[1]})`,'axt');yl.setAttribute('transform',`rotate(-90 17 ${(T+H-B)/2})`);
el('polygon',{points:star(sx(S.x[0]),sy(S.x[1]),10),fill:C.purple,stroke:'#fff','stroke-width':2},svg);
}
function sync(){for(let i=0;i<2;i++){$('x'+i).value=S.x[i];$('label'+i).innerHTML=`${D.labels[i]} <b>${fmt(S.x[i])} ${D.units[i]}</b>`;}$('features').value=S.dims;document.querySelectorAll('[data-depth]').forEach(b=>{b.classList.toggle('on',+b.dataset.depth===S.depth);b.setAttribute('aria-pressed',+b.dataset.depth===S.depth);});$('threshold').value=S.threshold;$('threshold-value').textContent=pct(S.threshold);}
function render(){sync();drawTree();drawPrediction();drawPlot();drawDetail();if(S.mode==='casi'&&S.stage===2)caseAnswer();}
function change(){S.selected=null;S.step=Infinity;render();}
function setMode(mode){S.mode=mode;const c=mode==='casi';$('casi').hidden=!c;for(const k of ['esplora','casi']){$('m-'+k).classList.toggle('on',k===mode);$('m-'+k).setAttribute('aria-pressed',k===mode);}if(c)showCase();}
const cases=reg?[
 {title:'Quanto venderà il negozio?',q:'Da dove viene il numero scritto nella foglia?',steps:['Imposta prezzo e pubblicità. Leggi le domande dell’albero e prova a prevedere la foglia di arrivo.','Segui il percorso viola. Clicca la foglia e guarda quanti negozi contiene.','Confronta vendite totali e numero di negozi. La previsione è la loro media.']},
 {title:'Un dollaro cambia la previsione?',q:'Che cosa succede attraversando una soglia?',steps:['Usiamo solo il prezzo. Posizioniamo il negozio appena sotto la prima soglia. Annota la previsione.','Ora il prezzo supera la soglia di un dollaro. Osserva il cambio di ramo e di previsione.','L’albero produce valori costanti nelle regioni. Il salto descrive il modello, non prova un effetto causale del prezzo.']},
 {title:'Conta anche la pubblicità?',q:'Due negozi con lo stesso prezzo ricevono sempre la stessa previsione?',steps:['Usiamo prezzo e pubblicità con profondità 3. Partiamo da un budget pubblicitario basso.','Aumentiamo la pubblicità mantenendo il prezzo. Controlla se cambia la foglia.','La pubblicità conta nei rami che la usano per dividere i negozi. L’effetto della variabile dipende dal percorso.']}
]:[
 {title:'Quanto rischio nella foglia?',q:'Dire “nessun default” significa rischio zero?',steps:['Segui il cliente fino alla foglia. Leggi sia la percentuale sia la classe prevista.','Clicca la foglia. Conta i default e tutti i clienti che ci sono arrivati.','La probabilità è la quota di default nella foglia. La soglia trasforma quella probabilità in una classe.']},
 {title:'Cambia la decisione della banca',q:'La banca può cambiare decisione senza ricostruire l’albero?',steps:['Partiamo da soglia 50%. Annota probabilità e classe del cliente.','Abbassiamo la soglia al 10%. Le domande e la probabilità restano identiche.','La decisione cambia solo se la probabilità della foglia supera la nuova soglia. I costi degli errori guidano la scelta.']},
 {title:'Più domande, gruppi più piccoli',q:'Che cosa cambia passando da una a tre domande?',steps:['Un albero di profondità 1 divide i clienti in due gruppi. Leggi il numero di clienti nella foglia.','Aggiungiamo domande, fino a profondità 3. Osserva numerosità e quota di default nella nuova foglia.','Gruppi più dettagliati descrivono meglio il training. Per sapere se prevedono meglio servono dati nuovi.']}
];
function setupCase(){S.dims=2;S.depth=2;S.threshold=.5;S.x=[...D.initial];S.selected=null;S.step=Infinity;
if(reg&&S.case===1){S.dims=1;S.depth=1;const t=nodes()[0].threshold;S.x[0]=Math.max(0,Math.min(D.bounds[0][1],Math.floor(t)+(S.stage>0?1:0)));}
if(reg&&S.case===2){S.depth=3;const ns=nodes(),target=ns.find(n=>n.feature===1&&n.left!==-1);if(target){const r=rectangles()[target.id];S.x=[Math.round((r[0][0]+r[0][1])/2),Math.round(S.stage===0?Math.max(r[1][0],target.threshold-3):Math.min(r[1][1],target.threshold+3))];}}
if(!reg&&S.case===1){S.dims=1;S.depth=2;S.threshold=S.stage===0?.5:.1;const ns=nodes(),candidate=ns.find(n=>n.left===-1&&n.prediction>=.1&&n.prediction<.5);if(candidate){const r=rectangles()[candidate.id];S.x[0]=Math.round((r[0][0]+r[0][1])/2);}}
if(!reg&&S.case===2)S.depth=S.stage===0?1:3;
}
function showCase(){setupCase();render();const c=cases[S.case];document.querySelectorAll('[data-case]').forEach(b=>b.classList.toggle('on',+b.dataset.case===S.case));$('c-dom').textContent=c.q;$('c-txt').textContent=c.steps[S.stage];$('c-n').textContent=`Passo ${S.stage+1} di 3`;$('c-prev').disabled=S.stage===0;$('c-next').disabled=S.stage===2;$('c-ris').hidden=S.stage!==2;caseAnswer();}
function caseAnswer(){const n=nodes()[route().at(-1)];$('c-ris').innerHTML=reg?`In questa configurazione: foglia <b>F${n.leaf}</b>, <b>${fmt(n.n)} negozi</b>, previsione <b>${fmt(n.prediction,2)} mila unità</b>.`:`In questa configurazione: <b>${fmt(n.positive)} default su ${fmt(n.n)} clienti</b>, rischio <b>${pct(n.prediction)}</b>. Classe con soglia ${pct(S.threshold)}: <b>${n.prediction>=S.threshold?'Default':'Nessun default'}</b>.`;}
$('features').innerHTML=`<option value="1">Solo ${D.labels[0].toLowerCase()}</option><option value="2">${D.labels[0]} e ${D.labels[1].toLowerCase()}</option>`;
$('features').onchange=e=>{S.dims=+e.target.value;change();};
document.querySelectorAll('[data-depth]').forEach(b=>b.onclick=()=>{S.depth=+b.dataset.depth;change();});
for(let i=0;i<2;i++){const input=$('x'+i);input.min=D.bounds[i][0];input.max=D.bounds[i][1];input.step=1;input.oninput=e=>{S.x[i]=+e.target.value;change();};}
$('threshold').oninput=e=>{S.threshold=+e.target.value;change();};$('threshold-block').hidden=reg;$('prob-bar').hidden=reg;
$('obs-title').textContent=reg?'Il tuo negozio':'Il tuo cliente';
$('intro').innerHTML=reg?'Quanto venderà un negozio? Ogni domanda divide i negozi. Nella foglia l’albero prevede le <b>vendite medie</b>.':'Il cliente andrà in default? Ogni domanda divide i clienti. Nella foglia l’albero stima la <b>quota di default</b>.';
$('plot-title').textContent='Le stesse regole dividono il grafico';
$('legend').innerHTML=reg?'<span class="grad"></span><span>Vendite previste: basse / alte</span><span class="observation">★ Il tuo negozio</span>':'<span><i class="dot" style="background:#2563eb"></i>Nessun default</span><span><i class="dot" style="background:#b91c1c"></i>Default</span><span class="observation">★ Il tuo cliente</span>';
$('plot-note').textContent=reg?'Clicca o trascina la stella nel grafico. La regione viola è la foglia della tua osservazione.':'Clicca o trascina la stella. Lo sfondo indica il rischio previsto, i punti indicano gli esiti osservati.';
$('data-note').innerHTML=`<b>Dati: ${reg?'Carseats':'Default'} (ISLR).</b> Alberi stimati su ${fmt(D.train_n)} ${reg?'negozi':'clienti'} di training, usando ${D.labels.map(x=>x.toLowerCase()).join(' e ')}. ${fmt(D.test_n)} osservazioni di test tenute da parte. ${reg?'Tutti i negozi di training sono nel grafico.':`Il grafico mostra un campione uniforme di ${fmt(D.plotted_n)} clienti di training. Conteggi e probabilità usano tutto il training.`} Le foglie usano il training; il passaggio 3 misura le previsioni sul test. La foresta del passaggio 4 è un esempio con 20 alberi. Le soglie in figura sono arrotondate a un decimale.`;
$('step').onclick=()=>{const p=route();S.step=!Number.isFinite(S.step)||S.step>=p.length-1?0:S.step+1;drawTree();drawPrediction();};$('all').onclick=()=>{S.step=Infinity;drawTree();drawPrediction();};
$('reset').onclick=()=>{S.depth=2;S.dims=2;S.x=[...D.initial];S.threshold=.5;S.selected=null;S.step=Infinity;S.case=0;S.stage=0;setMode('esplora');render();};
$('m-esplora').onclick=()=>setMode('esplora');$('m-casi').onclick=()=>setMode('casi');
cases.forEach((c,i)=>{const b=document.createElement('button');b.className='caso';b.dataset.case=i;b.textContent=c.title;b.onclick=()=>{S.case=i;S.stage=0;showCase();};$('casi-list').appendChild(b);});
$('c-prev').onclick=()=>{S.stage=Math.max(0,S.stage-1);showCase();};$('c-next').onclick=()=>{S.stage=Math.min(2,S.stage+1);showCase();};
let drag=false;const plot=$('plot');function move(e){const point=plot.createSVGPoint();point.x=e.clientX;point.y=e.clientY;const p=point.matrixTransform(plot.getScreenCTM().inverse());if(!drag&&(p.x<64||p.x>740||p.y<18||p.y>288))return;S.x=[Math.round(Math.max(0,Math.min(1,(p.x-64)/676))*D.bounds[0][1]),Math.round(Math.max(0,Math.min(1,(288-p.y)/270))*D.bounds[1][1])];change();}
plot.addEventListener('pointerdown',e=>{drag=true;plot.setPointerCapture(e.pointerId);move(e);});plot.addEventListener('pointermove',e=>{if(drag)move(e);});plot.addEventListener('pointerup',()=>drag=false);plot.addEventListener('pointercancel',()=>drag=false);
$('fs').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen();}catch{if(window.parent!==window)window.open(location.href,'_blank','noopener');}};if(!document.documentElement.requestFullscreen)$('fs').hidden=true;
document.addEventListener('fullscreenchange',()=>{$('fs').textContent=document.fullscreenElement?'Esci dallo schermo intero':'Schermo intero';});
if(window.parent!==window&&window.ResizeObserver)new ResizeObserver(()=>parent.postMessage({esplorazione:document.body.scrollHeight},'*')).observe(document.body);
render();if(location.hash==='#casi')setMode('casi');
})();
