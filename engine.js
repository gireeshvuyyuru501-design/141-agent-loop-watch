// Agent Loop Watch — supply a fresh state object for each independent stream.
function score(input, s={}) {
  if(input.length!==2 || input.some(x=>!Number.isFinite(x)||Math.abs(x)>1e9||x<0)) throw Error('Check numeric fields and range');
  const [a,b,c]=input;
  
  s.h=[...(s.h||[]),a+':'+b].slice(-32);
  let n=1,j=0;
  for(let k=1;
  k<=4&&k<=s.h.length;
  k++){let r=1;
  while((r+1)*k<=s.h.length&&s.h.slice(-(r+1)*k,-r*k).join()==s.h.slice(-k).join())r++;
  if(r>n){n=r;
  j=k}}return [s.h.length,j,n]
}
if(typeof module!=='undefined')module.exports=score
