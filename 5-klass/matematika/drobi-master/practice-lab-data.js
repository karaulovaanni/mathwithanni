/* Standard-sized numbers; difficulty comes from the operation and its structure. */
(()=>{
 const P=FractionNext,M=MixedModels,F=M.frac,R=M.from,E=M.eq,C=P.compute;
 const denoms=[6,8,10,12,15,16,18,20,24];
 const pool=[];
 for(const d of denoms)for(const left of ['ordinary','mixed'])for(const right of ['ordinary','mixed'])for(const op of ['+','-']){
  const nums=type=>{const out=[];for(let whole=type==='mixed'?1:0;whole<=3;whole++)for(const r of [...new Set([1,2,3,Math.floor(d/2)-1,Math.floor(d/2),Math.floor(d/2)+1,d-3,d-2,d-1])].filter(r=>r>0&&r<d))if(whole*d+r<100)out.push(whole*d+r);return out};
  const aa=nums(left),bb=nums(right);
  for(let i=0;i<aa.length;i++)for(let j=0;j<bb.length;j++){
   const a=aa[i],b=bb[j];if(op==='-'&&a<b)continue;
   const n=op==='+'?a+b:a-b,exchange=op==='+'?a%d+b%d>=d:a%d<b%d;
   const whole=n%d===0,reduce=n%d>0&&P.gcd(n%d,d)>1;
   pool.push({d,a,b,left,right,op,n,exchange,whole,reduce});
  }
 }
 function make(t){const q=`${t.left==='ordinary'?F(t.a,t.d):R(t.a,t.d)} ${t.op==='+'?'+':'−'} ${t.right==='ordinary'?F(t.b,t.d):R(t.b,t.d)}`,end=R(...P.norm(t.n,t.d));
  const steps=[q,`${F(t.a,t.d)} ${t.op==='+'?'+':'−'} ${F(t.b,t.d)}`,F(`${t.a} ${t.op==='+'?'+':'−'} ${t.b}`,t.d),F(t.n,t.d),end].filter((s,i,a)=>i===0||s!==a[i-1]);
  return {...C(t.d,[t.op,t.a,t.b]),q:E(q),meta:t,solution:steps.map((s,i)=>`<div class="nx-solution-row">${i?'<span>=</span>':''}${s}</div>`).join('')};
 }
 function take(list,count=24){const used=new Set(),out=[];for(let i=0;i<count;i++){
  const d=denoms[Math.min(denoms.length-1,Math.floor(i*denoms.length/count))],feature=i%4;
  let candidates=list.filter(t=>t.d===d&&!used.has(`${t.op}:${t.a}:${t.b}:${t.d}:${t.left}:${t.right}`));
  if(!candidates.length)candidates=list.filter(t=>!used.has(`${t.op}:${t.a}:${t.b}:${t.d}:${t.left}:${t.right}`));
  const preferred=candidates.filter(t=>feature===0?t.whole:feature===1?t.reduce:feature===2?t.exchange:!t.exchange&&!t.reduce&&!t.whole);
  if(preferred.length)candidates=preferred;if(!candidates.length)break;
  const t=candidates[(i*37+11)%candidates.length];used.add(`${t.op}:${t.a}:${t.b}:${t.d}:${t.left}:${t.right}`);out.push(make(t));
 }return out}
 function configurable({op='all',left='all',right='all',situation='all'}={}){
  const allowed=pool.filter(t=>(op==='all'||t.op===op)&&(left==='all'||t.left===left)&&(right==='all'||t.right===right)&&(situation==='all'||(situation==='exchange'?t.exchange:!t.exchange)));
  // Round-robin across operand types/actions, so “all” really includes all combinations.
  const groups=[];for(const O of ['+','-'])for(const L of ['ordinary','mixed'])for(const Q of ['ordinary','mixed']){const g=allowed.filter(t=>t.op===O&&t.left===L&&t.right===Q);if(g.length)groups.push(take(g,24))}
  return Array.from({length:24},(_,i)=>groups[i%groups.length][Math.floor(Math.floor(i/groups.length)*23/Math.max(1,Math.ceil(24/groups.length)-1))]);
 }
 P.configurableArithmetic=configurable;
 P.plus=take(pool.filter(t=>t.left==='ordinary'&&t.right==='ordinary'&&t.a<t.d&&t.b<t.d&&t.op==='+'));
 P.minus=take(pool.filter(t=>t.left==='ordinary'&&t.right==='ordinary'&&t.a<t.d&&t.b<t.d&&t.op==='-'));
 P.sumsMixed=take(pool.filter(t=>t.left==='mixed'&&t.right==='mixed'&&t.op==='+'));
 P.differencesMixed=take(pool.filter(t=>t.left==='mixed'&&t.right==='mixed'&&t.op==='-'));
 P.combined=configurable({left:'mixed'});P.ordinaryMix=configurable({left:'ordinary',right:'ordinary'});P.generalArithmetic=configurable();
 const series=(count,build)=>Array.from({length:count},(_,i)=>{const d=denoms[Math.floor(i*denoms.length/count)],a=(3+i%3)*d+(i*5+1)%(d-1)+1,b=(1+i%2)*d+(i*3+2)%(d-1)+1,c=(i*7+3)%(d-1)+1;return build(d,a,b,c,i)});
 P.chainsArithmetic=series(18,(d,a,b,c)=>C(d,['+',['-',a,b],c]));
 P.bracketsArithmetic=series(18,(d,a,b,c)=>C(d,['-',a,['-',b,c]]));
 P.challenge=series(18,(d,a,b,c,i)=>C(d,i%2?['-',['+',a,c],['-',b,c]]:['-',a,['-',b,c]]));
 P.generalArithmetic=series(24,(d,a,b,c,i)=>C(d,i%2?['-',['+',a,c],b]:['+',['-',a,b],['+',c,1]]));
 P.phraseArithmetic=series(18,(d,a,b,c,i)=>{const asts=[['-',['+',a,b],c],['-',a,['-',b,c]],['+',['-',a,b],c]],answer=i%3,words=[`Из суммы ${R(a,d)} и ${R(b,d)} вычти ${F(c,d)}.`,`Из ${R(a,d)} вычти разность ${R(b,d)} и ${F(c,d)}.`,`К разности ${R(a,d)} и ${R(b,d)} прибавь ${F(c,d)}.`];return{...C(d,asts[answer]),kind:'phrase',q:words[answer]+'<p>Выбери запись и вычисли.</p>',options:asts.map(x=>E(P.showAst(x,d))),choice:String(answer)}});
 P.missingArithmetic=series(16,(d,a,b,c,i)=>({...C(d,i%2?['+',b,c]:['-',a,c]),q:i%2?E(`□ − ${F(c,d)}`,R(b,d)):E(`${F(c,d)} + □`,R(a,d))}));
 P.oddArithmetic=series(12,(d,a,b,c,i)=>{const n=2*d+(i*3+1)%(d-1)+1,options=[['+',n-c,c],['-',n+c,c],['-',n+b,b]],choice=i%4;options.splice(choice,0,['-',n+c,c-1]);return{...C(d,options[choice]),kind:'oddOne',q:'Три выражения дают одинаковый ответ. Выбери другое и вычисли его.',options:options.map(x=>E(P.showAst(x,d))),optionsAst:options,choice:String(choice)}});

 const auditBase=take(pool.filter(x=>x.reduce||x.n>=x.d),12);P.auditsArithmetic=Array.from({length:12},(_,i)=>{const t=auditBase[i],status=['valid','unfinished','error'][i%3],value=status==='valid'?R(...P.norm(t.n,t.d)):F(t.n+(status==='error'?1:0),t.d);return{...t,kind:'auditResult',q:E(P.showAst(t.ast,t.d),value),status}});
 P.arithmeticMatching=[6,8,12,15,18,24].map((d,i)=>Array.from({length:4},(_,j)=>C(d,i%2?['-',(j+4)*d+1,['+',d+2,j+1]]:['+',['+',(j+1)*d+1,d+2],j+1])));
 P.construction=[{d:8,cards:[11,5,3],n:13},{d:12,cards:[29,11,7],n:25},{d:15,cards:[37,19,8],n:26},{d:18,cards:[47,23,11],n:35},{d:20,cards:[59,31,17],n:45},{d:24,cards:[83,47,19],n:55}];
 P.ribbonOrders=[{d:12,cards:[17,11,8,7,5],target:30},{d:18,cards:[43,25,17,14,11],target:82},{d:24,cards:[35,29,17,13,7],target:71},{d:30,cards:[47,37,23,17,11],target:81},{d:8,cards:[19,13,9,7,3],target:35},{d:15,cards:[41,29,23,11,7],target:59},{d:20,cards:[53,37,29,17,11],target:99},{d:24,cards:[71,53,31,23,17],target:125}];
 P.storiesArithmetic=series(12,(d,a,b,c,i)=>{const t=C(d,i%3===0?['+',a,c]:i%3===1?['-',a,b]:['-',a+d,['+',b,c]]);if(i%3===2)a+=d;const texts=[`В кувшине было ${R(a,d)} л воды. Долили ${F(c,d)} л. Сколько воды стало?`,`Для картины приготовили ${R(a,d)} л краски. Израсходовали ${R(b,d)} л. Сколько осталось?`,`В мастерской было ${R(a,d)} м шнура. На первую подвеску ушло ${R(b,d)} м, на вторую — ${F(c,d)} м. Сколько шнура осталось?`];return{...t,q:texts[i%3]}});
 // Reuse the established pair renderer and its multiple-valid-answer validation.
 const pair=(a,b,c,d,D)=>({kind:'pair',a,b,c,d,...(D?{D}:{}),q:`${F(a,b)} <span class="nx-and">и</span> ${F(c,d)}`});
 const one=[[2,4],[3,6],[4,8],[5,10],[3,12],[6,12],[4,16],[5,15],[7,14],[8,24],[9,18],[10,20],[6,18],[4,20],[12,24],[7,21],[8,16],[9,27],[10,30],[12,36],[15,30],[16,32],[18,36],[20,40]];
 const both=[[2,3],[3,4],[4,6],[4,10],[6,8],[3,5],[5,6],[4,9],[6,9],[8,12],[5,8],[6,10],[9,12],[8,10],[10,15],[12,18],[8,18],[12,16],[10,12],[15,20],[9,15],[14,21],[12,20],[16,24]];
 P.onePair=one.map(([b,d],i)=>pair(i%(b-1)+1,b,(i*3+2)%(d-1)+1,d,d));
 P.bothPair=both.map(([b,d],i)=>pair((i*3+1)%(b-1)+1,b,(i*5+2)%(d-1)+1,d,b*d/P.gcd(b,d)));
 P.choosePair=both.map(([b,d],i)=>pair((i*5+2)%(b-1)+1,b,(i*7+1)%(d-1)+1,d));
 P.doublePair=both.slice(0,12).map(([b,d],i)=>({...pair(i%(b-1)+1,b,(i*3+1)%(d-1)+1,d),kind:'doublePair'}));
 P.commonDenominatorChoices=both.map(([b,d],i)=>{const l=b*d/P.gcd(b,d),options=[b,d,l,2*l,l+b,l+d].filter((v,j,a)=>v<=96&&a.indexOf(v)===j).sort((a,b)=>a-b);return{kind:'multiples',b,d,options,q:`Для знаменателей <strong>${b}</strong> и <strong>${d}</strong> выбери все подходящие общие знаменатели.`}});
 const dockPairs=both.slice(0,12);P.commonDock=dockPairs.map(([b,d],i)=>{const a=i%(b-1)+1,c=(i+1)%(d-1)+1,D=b*d/P.gcd(b,d);return{a,b,c,d,left:[[a*D/b,D],[a*2*D/b,2*D],[a*D/b+1,D]],right:[[c*2*D/d,2*D],[c*D/d+1,D],[c*D/d,D]]}});
 P.audits12=P.bothPair.slice(0,12).map((t,i)=>({...t,D:null,kind:'auditPair',N:t.a*t.D/t.b+(i%3===0?1:0),D1:t.D,K:t.c*t.D/t.d,D2:t.D,valid:i%3!==0}));
 P.comparePairs=P.choosePair.slice(0,12).map(t=>({...t,kind:'comparePair',q:`Два ученика прошли ${F(t.a,t.b)} и ${F(t.c,t.d)} одного маршрута. Приведи дроби к общему знаменателю и сравни.`}));
 P.commonPaint=P.bothPair.filter(t=>t.D<=24).slice(0,8);
 P.triple=[[[1,2],[1,3],[1,4]],[[2,3],[3,4],[5,6]],[[3,5],[7,10],[2,3]],[[1,4],[3,8],[5,12]],[[2,3],[5,9],[7,6]],[[3,4],[7,12],[5,8]]].map(fractions=>({kind:'triple',fractions,q:fractions.map(x=>F(...x)).join(' ; ')}));
 P.paintWalkthrough=[{a:1,b:2,c:3,d:4,D:4},{a:2,b:3,c:3,d:4,D:12},{a:3,b:5,c:7,d:10,D:10},{a:3,b:4,c:5,d:6,D:12},{a:5,b:6,c:7,d:9,D:18},{a:5,b:8,c:7,d:12,D:24}];
})();
