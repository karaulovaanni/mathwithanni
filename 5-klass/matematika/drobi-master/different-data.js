/* Exact rational data for three independent fraction lessons. */
(function(root){
'use strict';
const gcd=(a,b)=>{a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a||1};
const norm=(n,d)=>{const g=gcd(n,d);return{n:n/g,d:d/g}};
const lcm=(a,b)=>a/gcd(a,b)*b;
const cmp=(a,b)=>Math.sign(a.n*b.d-b.n*a.d);
const add=(a,b)=>norm(a.n*b.d+b.n*a.d,a.d*b.d);
const sub=(a,b)=>norm(a.n*b.d-b.n*a.d,a.d*b.d);
const f=(n,d)=>({n,d});
const pairs=[[2,6],[3,6],[4,12],[6,10],[6,15],[10,15],[6,12],[8,24],[9,18],[10,20],[12,18],[15,30],[12,24],[14,21],[14,35],[18,30],[20,30],[15,25]];
function result(terms,op){return terms.slice(1).reduce(op==='+'?add:sub,terms[0])}
function raw(terms,op){const D=terms.reduce((D,t)=>lcm(D,t.d),1),N=terms.map(t=>t.n*(D/t.d)).reduce((a,b)=>op==='+'?a+b:a-b);return{n:N,d:D}}
function reduceTask(t){const r=raw(t.terms,t.op);return r.n%r.d!==0&&gcd(r.n,r.d)>1}
function bank(op){
 const out=[],used=new Set();
 for(let i=0;i<24;i++){const goal=i%6!==5?'reduce':i%12===5?'whole':'ready',candidate=[];
  for(let offset=0;offset<pairs.length;offset++){const [b,d]=pairs[(Math.floor(i* pairs.length/24)+offset)%pairs.length];for(let a=1;a<(i>=18?2*b:b);a++)for(let c=1;c<(i>=18?2*d:d);c++){
   const terms=[f(a,b),f(c,d)],t={terms,op},r=raw(terms,op);if(r.n<0||r.n>99||r.d>96)continue;
   const good=goal==='reduce'?r.n%r.d!==0&&gcd(r.n,r.d)>1:goal==='whole'?r.n%r.d===0:r.n%r.d!==0&&gcd(r.n,r.d)===1;
   const key=a+'/'+b+op+c+'/'+d;if(good&&!used.has(key))candidate.push({...t,key,answer:result(terms,op)});
  }if(candidate.length)break}
  const clean=candidate.filter(t=>t.terms.every(t=>gcd(t.n,t.d)===1)),list=clean.length?clean:candidate;if(!list.length)throw Error('Missing candidate');const t=list[(17+i*29)%list.length];used.add(t.key);out.push(t);
 }return out
}
const comparisons=[[3,4,2,3],[2,5,3,10],[1,2,3,6],[5,6,3,4],[4,9,5,12],[7,10,2,3],[3,8,5,12],[5,8,7,12],[4,5,7,10],[7,9,5,6],[3,5,9,15],[11,12,7,8],[5,12,3,7],[7,15,4,9],[8,15,5,9],[7,20,3,8],[11,18,5,8],[13,24,7,12],[7,6,5,4],[9,8,7,6],[11,6,7,4],[13,10,5,4],[8,5,13,8],[14,9,17,12]].map(([a,b,c,d])=>({terms:[f(a,b),f(c,d)],op:'compare'}));
const addition=bank('+'),subtraction=bank('-');
function longer(op){const out=[];for(let i=0;i<18;i++){const goal=i%6!==5?'reduce':i%12===5?'whole':'ready';let found=null;for(let j=0;j<1000&&!found;j++){
 const [b,d]=pairs[(i+j)%pairs.length],e=[3,4,5,6,8,10,12][(i+j*3)%7],a=op==='-'?b+1+(j*7+i)%(b-1):1+(j*7+i)%(b-1),c=1+(j*5+i)%(d-1),g=1+(j*3+i)%(e-1),terms=[f(a,b),f(c,d),f(g,e)];const r=raw(terms,op);if(r.d>96||r.n<0||r.n>99)continue;
 const good=goal==='reduce'?r.n%r.d!==0&&gcd(r.n,r.d)>1:goal==='whole'?r.n%r.d===0:r.n%r.d!==0&&gcd(r.n,r.d)===1;
 const key=terms.map(x=>x.n+'/'+x.d).join(op);if(good&&!out.some(x=>x.key===key))found={terms,op,key,answer:result(terms,op)};
 }if(!found)throw Error('Missing longer task '+op+i);out.push(found)}return out}
const sorting=[[[3,4],[2,3],[5,6],[1,2]],[[4,5],[7,10],[2,3],[3,4]],[[7,6],[5,4],[9,8],[4,3]],[[11,12],[7,8],[5,6],[13,15]],[[3,10],[5,12],[2,5],[1,3]],[[5,8],[7,12],[2,3],[3,5]],[[7,9],[11,15],[4,5],[5,6]],[[13,10],[7,6],[5,4],[9,8]]].map(a=>a.map(x=>f(...x)));
const between=[
 {lo:f(1,3),hi:f(3,4),cards:[[1,2],[2,3],[3,8],[6,8],[2,6]]},
 {lo:f(2,5),hi:f(5,6),cards:[[1,2],[3,4],[7,10],[4,10],[10,12]]},
 {lo:f(3,4),hi:f(7,6),cards:[[5,6],[9,8],[1,1],[6,8],[14,12]]},
 {lo:f(5,12),hi:f(7,8),cards:[[3,5],[2,3],[5,6],[10,24],[7,8]]},
 {lo:f(2,3),hi:f(9,10),cards:[[3,4],[5,6],[7,8],[4,6],[18,20]]},
 {lo:f(7,10),hi:f(11,12),cards:[[4,5],[5,6],[7,8],[14,20],[22,24]]}
].map(t=>({...t,cards:t.cards.map(x=>f(...x))}));
const orders=[
 {cards:[[1,2],[1,3],[1,4],[1,6],[3,4]],target:f(5,6)},
 {cards:[[2,3],[3,8],[1,6],[1,4],[5,8]],target:f(7,8)},
 {cards:[[3,5],[7,12],[1,4],[2,15],[5,6]],target:f(11,15)},
 {cards:[[5,6],[3,10],[1,4],[7,20],[1,6]],target:f(13,20)},
 {cards:[[3,4],[5,12],[1,6],[2,3],[1,2]],target:f(7,6)},
 {cards:[[7,10],[3,8],[1,5],[1,8],[2,3]],target:f(9,10)}
].map(t=>({...t,cards:t.cards.map(x=>f(...x))}));
const cuts=[
 {start:f(5,6),target:f(1,3),cards:[[1,3],[1,6],[1,4],[1,8],[3,8]]},
 {start:f(7,8),target:f(1,4),cards:[[1,2],[1,8],[1,6],[1,3],[3,8]]},
 {start:f(11,12),target:f(1,3),cards:[[1,4],[1,3],[1,6],[1,8],[3,8]]},
 {start:f(9,10),target:f(1,4),cards:[[3,10],[7,20],[1,6],[1,5],[1,8]]},
 {start:f(7,6),target:f(1,3),cards:[[1,2],[1,3],[1,4],[1,6],[3,8]]},
 {start:f(4,5),target:f(1,6),cards:[[1,3],[3,10],[1,4],[1,8],[1,5]]}
].map(t=>({...t,cards:t.cards.map(x=>f(...x))}));
function audits(kind){return (kind==='compare'?comparisons:kind==='add'?addition:subtraction).slice(0,12).map((t,i)=>{
 if(kind==='compare'){const correct=cmp(...t.terms),sign=i%3===0?correct:correct===0?1:-correct;return{...t,sign,status:sign===correct?'valid':'error'}}
 const r=raw(t.terms,t.op),answer=result(t.terms,t.op),status=['valid','unfinished','error'][i%3];
 return{...t,status,shown:status==='valid'?answer:status==='unfinished'?f(r.n,r.d):f(r.n+1,r.d)};
 })}
function stories(kind){return (kind==='compare'?comparisons:kind==='add'?addition:subtraction).slice(0,8).map((t,i)=>({...t,story:i}))}
function missing(kind){return (kind==='add'?addition:subtraction).slice(0,12).map((t,i)=>kind==='add'?{...t,promptType:'missing-add',answer:t.terms[1]}:{...t,promptType:'missing-start',answer:t.terms[0]})}
function validateAnswer(answer,w,n,d){
 const hasW=w!==null,hasN=n!==null,hasD=d!==null;if(!hasW&&!hasN&&!hasD)return{ok:false,message:'Запиши ответ.'};
 const W=w??0,N=n??0,D=d??1;if(![W,N,D].every(Number.isSafeInteger)||W<0||N<0||D<=0||hasN!==hasD)return{ok:false,message:'Проверь целую часть, числитель и знаменатель.'};
 if((W*D+N)*answer.d!==answer.n*D)return{ok:false,message:'Проверь вычисление и общий знаменатель.'};
 if(N===0&&hasD&&D!==1)return{ok:false,message:'Для целого ответа заполни только целую часть или используй знаменатель 1.'};
 if(N&&gcd(N,D)>1)return{ok:false,message:'Значение верное. Сократи дробь до конца.'};
 if(hasW&&N>=D)return{ok:false,message:'В дробной части ещё есть целое. Выдели его или запиши ответ одной дробью.'};
 return{ok:true,message:'Верно!'}
}
root.UnlikeFractions={gcd,norm,lcm,cmp,add,sub,f,result,raw,reduceTask,comparisons,addition,subtraction,longAddition:longer('+'),longSubtraction:longer('-'),sorting,between,orders,cuts,audits,stories,missing,validateAnswer};
})(typeof window==='undefined'?globalThis:window);