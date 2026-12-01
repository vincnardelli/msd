/* CART a una variabile: la prima soglia è scelta dall'utente, le altre dal training. */
(function(root){
'use strict';
function prepare(x,y,feature){
 const rows=x.map((r,i)=>[r[feature],y[i]]).sort((a,b)=>a[0]-b[0]);
 const sums=[0],squares=[0];rows.forEach((r,i)=>{sums.push(sums[i]+r[1]);squares.push(squares[i]+r[1]*r[1]);});
 return {rows,sums,squares};
}
function grow(data,{threshold,depth,minLeaf,regression}){
 const {rows,sums,squares}=data,N=rows.length,nodes=[],leaves=[];
 const loss=(lo,hi)=>{const n=hi-lo,s=sums[hi]-sums[lo];return Math.max(0,regression?squares[hi]-squares[lo]-s*s/n:2*s*(1-s/n));};
 function branch(lo,hi,level,lower,upper,forced=false){
  const n=hi-lo,id=nodes.length,node={id,n,level,lower,upper,prediction:(sums[hi]-sums[lo])/n,loss:loss(lo,hi),left:-1,right:-1,candidates:[]};nodes.push(node);
  let at=-1,cut=null,best=node.loss;
  if(level<depth){for(let j=lo+minLeaf;j<=hi-minLeaf;j++){
   if(rows[j-1][0]===rows[j][0])continue;
   const score=loss(lo,j)+loss(j,hi);
   node.candidates.push([(rows[j-1][0]+rows[j][0])/2,score/(regression?1:n),j-lo,(sums[j]-sums[lo])/(j-lo),(sums[hi]-sums[j])/(hi-j)]);
   if(score<best-1e-10){best=score;at=j;cut=(rows[j-1][0]+rows[j][0])/2;}
  }}
  if(forced){at=lo;while(at<hi&&rows[at][0]<=threshold)at++;cut=threshold;}
  if(at>lo&&at<hi&&at-lo>=minLeaf&&hi-at>=minLeaf){
   node.threshold=cut;node.left=branch(lo,at,level+1,lower,cut);node.right=branch(at,hi,level+1,cut,upper);
  }else{node.leaf=leaves.length+1;leaves.push(node);}
  return id;
 }
 branch(0,N,0,-Infinity,Infinity,true);
 return {nodes,leaves,score:leaves.reduce((s,n)=>s+n.loss,0)/(regression?1:N)};
}
const api={prepare,grow};if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.MSDTreeGrowth=api;
})(typeof window==='undefined'?globalThis:window);
