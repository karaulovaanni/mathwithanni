/* Most results require reduction; varied expressions use ordinary-sized numbers. */
(()=>{
 const P=FractionNext,M=MixedModels,F=M.frac,R=M.from,E=M.eq,C=P.compute;
 const denoms=[6,8,10,12,15,16,18,20,24];
 const needsReduction=(n,d)=>n%d>0&&P.gcd(n,d)>1;
 const goal=i=>i%6!==5?'reduce':i%12===5?'whole':'ready';
 const matches=(n,d,g)=>g==='reduce'?needsReduction(n,d):g==='whole'?n%d===0:n%d>0&&P.gcd(n,d)===1;
 const pool=[];
 for(const d of denoms)for(const left of ['ordinary','mixed'])for(const right of ['ordinary','mixed'])for(const op of ['+','-']){
  const nums=type=>{const out=[];for(let whole=type==='mixed'?1:0;whole<=3;whole++)for(let r=1;r<d;r++)if(whole*d+r<100)out.push(whole*d+r);return out};
  for(const a of nums(left))for(const b of nums(right)){if(op==='-'&&a<b)continue;const n=op==='+'?a+b:a-b;pool.push({d,a,b,left,right,op,n,reduce:needsReduction(n,d)})}
 }
 function make(t){const q=`${t.left==='ordinary'?F(t.a,t.d):R(t.a,t.d)} ${t.op==='+'?'+':'−'} ${t.right==='ordinary'?F(t.b,t.d):R(t.b,t.d)}`,end=R(...P.norm(t.n,t.d));
  const steps=[q,`${F(t.a,t.d)} ${t.op==='+'?'+':'−'} ${F(t.b,t.d)}`,F(`${t.a} ${t.op==='+'?'+':'−'} ${t.b}`,t.d),F(t.n,t.d),end].filter((s,i,a)=>i===0||s!==a[i-1]);
  return {...C(t.d,[t.op,t.a,t.b]),q:E(q),meta:t,solution:steps.map((s,i)=>`<div class="nx-solution-row">${i?'<span>=</span>':''}${s}</div>`).join('')};
 }
 function choose(list,i,count,used){const d=denoms[Math.min(denoms.length-1,Math.floor(i*denoms.length/count))],g=goal(i),key=t=>`${t.op}:${t.a}:${t.b}:${t.d}:${t.left}:${t.right}`;
  let candidates=list.filter(t=>t.d===d&&matches(t.n,t.d,g)&&!used.has(key(t)));if(!candidates.length)candidates=list.filter(t=>matches(t.n,t.d,g)&&!used.has(key(t)));
  const clean=candidates.filter(t=>P.gcd(t.a,t.d)===1&&P.gcd(t.b,t.d)===1);if(clean.length)candidates=clean;
  if(!candidates.length)throw Error('No arithmetic candidate');const t=candidates[(i*43+17)%candidates.length];used.add(key(t));return make(t);
 }
 function take(list,count=24){const used=new Set();return Array.from({length:count},(_,i)=>choose(list,i,count,used))}
 function configurable({op='all',left='all',right='all'}={}){const groups=[];for(const O of ['+','-'])for(const L of ['ordinary','mixed'])for(const Q of ['ordinary','mixed']){if((op==='all'||op===O)&&(left==='all'||left===L)&&(right==='all'||right===Q))groups.push(pool.filter(t=>t.op===O&&t.left===L&&t.right===Q))}const used=new Set();return Array.from({length:24},(_,i)=>choose(groups[i%groups.length],i,24,used))}
 P.configurableArithmetic=configurable;
 P.plus=take(pool.filter(t=>t.left==='ordinary'&&t.right==='ordinary'&&t.a<t.d&&t.b<t.d&&t.op==='+'));
 P.minus=take(pool.filter(t=>t.left==='ordinary'&&t.right==='ordinary'&&t.a<t.d&&t.b<t.d&&t.op==='-'));
 P.sumsMixed=take(pool.filter(t=>t.left==='mixed'&&t.right==='mixed'&&t.op==='+'));
 P.differencesMixed=take(pool.filter(t=>t.left==='mixed'&&t.right==='mixed'&&t.op==='-'));
 P.combined=configurable({left:'mixed'});P.ordinaryMix=configurable({left:'ordinary',right:'ordinary'});
 const ev=x=>Array.isArray(x)?x[0]==='+'?ev(x[1])+ev(x[2]):ev(x[1])-ev(x[2]):x;
 const nonnegative=x=>!Array.isArray(x)?x>=0:nonnegative(x[1])&&nonnegative(x[2])&&ev(x)>=0;
 let seed=38127;const rand=n=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed%n};
 const usedExpressions=new Set();
 const patterns={
  chain:[(a,b,c)=>['+',['+',a,b],c],(a,b,c)=>['-',['+',a,b],c],(a,b,c)=>['+',['-',a,b],c],(a,b,c)=>['-',['-',a,b],c]],
  brackets:[(a,b,c)=>['+',a,['-',b,c]],(a,b,c)=>['-',a,['+',b,c]],(a,b,c)=>['-',['+',a,b],c],(a,b,c)=>['+',['-',a,b],c],(a,b,c)=>['-',a,['-',b,c]],(a,b,c)=>['+',a,['+',b,c]]],
  hard:[(a,b,c,e)=>['-',['+',a,b],['-',c,e]],(a,b,c,e)=>['+',['-',a,b],['-',c,e]],(a,b,c,e)=>['-',a,['+',['-',b,c],e]],(a,b,c,e)=>['+',['+',a,b],['-',c,e]],(a,b,c,e)=>['-',['-',a,b],['-',c,e]],(a,b,c,e)=>['-',a,['-',b,['+',c,e]]]],
  general:[(a,b,c)=>['+',['+',a,b],c],(a,b,c)=>['-',['+',a,b],c],(a,b,c)=>['+',a,['-',b,c]],(a,b,c,e)=>['-',['+',a,c],['-',b,e]],(a,b,c)=>['-',a,['+',b,c]],(a,b,c,e)=>['+',['-',a,b],['+',c,e]]]
 };
 function expressions(count,mode){return Array.from({length:count},(_,i)=>{const d=denoms[Math.floor(i*denoms.length/count)],pattern=i%patterns[mode].length;for(let tries=0;tries<10000;tries++){const a=(3+rand(4))*d+1+rand(d-1),b=(1+rand(2))*d+1+rand(d-1),c=(rand(2))*d+1+rand(d-1),e=1+rand(d-1),ast=patterns[mode][pattern](a,b,c,e),n=ev(ast);if(!nonnegative(ast)||!matches(n,d,goal(i)))continue;const key=d+':'+JSON.stringify(ast);if(usedExpressions.has(key))continue;usedExpressions.add(key);const task=C(d,ast);task.meta={pattern,mode,a,b,c,e};if(mode==='chain'){const plain=(x)=>Array.isArray(x)?`${plain(x[1])} ${x[0]==='+'?'+':'−'} ${R(x[2],d)}`:R(x,d);task.q=E(plain(ast));task.solution=task.solution.replace(P.showAst(ast,d),plain(ast))}return task}throw Error('No expression '+mode+':'+i)})}
 P.chainsArithmetic=expressions(24,'chain');P.bracketsArithmetic=expressions(24,'brackets');P.challenge=expressions(24,'hard');P.generalArithmetic=expressions(24,'general');
 P.phraseArithmetic=expressions(18,'brackets').map((t,i)=>{const {a,b,c}=t.meta,d=t.d,asts=[['+',['+',a,b],c],['-',['+',a,b],c],['+',a,['-',b,c]],['-',a,['+',b,c]],['-',a,['-',b,c]],['+',['-',a,b],c]],idx=asts.findIndex(x=>JSON.stringify(x)===JSON.stringify(t.ast));const words=[`К сумме ${R(a,d)} и ${R(b,d)} прибавь ${R(c,d)}.`,`Из суммы ${R(a,d)} и ${R(b,d)} вычти ${R(c,d)}.`,`К ${R(a,d)} прибавь разность ${R(b,d)} и ${R(c,d)}.`,`Из ${R(a,d)} вычти сумму ${R(b,d)} и ${R(c,d)}.`,`Из ${R(a,d)} вычти разность ${R(b,d)} и ${R(c,d)}.`,`К разности ${R(a,d)} и ${R(b,d)} прибавь ${R(c,d)}.`];const wrong=asts.filter((_,j)=>j!==idx).filter(x=>nonnegative(x)&&ev(x)!==t.n).filter((x,j,a)=>a.findIndex(y=>ev(y)===ev(x))===j);const options=[t.ast,...wrong.slice(0,2)],position=i%3;options.splice(position,0,options.shift());return{...t,kind:'phrase',q:words[idx]+'<p>Выбери запись и вычисли.</p>',options:options.map(x=>E(P.showAst(x,d))),choice:String(position)}});
 // The unknown itself, rather than the displayed sum, must usually reduce.
 P.missingArithmetic=take(pool.filter(t=>t.op==='-'),18).map((t,i)=>({...t,q:i%2?E(`□ + ${R(t.meta.b,t.d)}`,R(t.meta.a,t.d)):E(`${R(t.meta.b,t.d)} + □`,R(t.meta.a,t.d))}));
 P.oddArithmetic=expressions(12,'general').map((t,i)=>{const d=t.d,target=t.n||2*d,n=target-1,k=1+i%(d-1),options=[['+',1,n-1],['-',n+k,k],['-',n+2*k,2*k]],choice=i%4;options.splice(choice,0,['-',target+k,k]);return{...C(d,options[choice]),kind:'oddOne',q:'Три выражения дают одинаковый ответ. Выбери другое и вычисли его.',options:options.map(x=>E(P.showAst(x,d))),optionsAst:options,choice:String(choice)}});
 const auditBase=take(pool.filter(x=>x.reduce||x.n>=x.d),12);P.auditsArithmetic=auditBase.map((t,i)=>{const status=['valid','unfinished','error'][i%3],value=status==='valid'?R(...P.norm(t.n,t.d)):F(t.n+(status==='error'?1:0),t.d);return{...t,kind:'auditResult',q:E(P.showAst(t.ast,t.d),value),status}});
 P.arithmeticMatching=Array.from({length:6},()=>{const out=[],seen=new Set();while(out.length<4)for(const t of expressions(4,'general')){const key=P.norm(t.n,t.d).join('/');if(!seen.has(key)){seen.add(key);out.push(t)}if(out.length===4)break}return out});
 P.construction=[{d:8,cards:[11,5,2],n:14},{d:12,cards:[29,11,6],n:24},{d:15,cards:[37,19,7],n:25},{d:18,cards:[47,23,12],n:36},{d:20,cards:[59,31,16],n:44},{d:24,cards:[83,47,18],n:54}];
 P.ribbonOrders=[{d:12,cards:[17,11,8,7,5],target:30},{d:18,cards:[43,25,17,14,11],target:82},{d:24,cards:[35,29,17,13,7],target:71},{d:30,cards:[47,37,23,17,11],target:81},{d:8,cards:[19,13,9,7,3],target:35},{d:15,cards:[41,29,23,11,7],target:59},{d:20,cards:[53,37,29,17,11],target:99},{d:24,cards:[71,53,31,23,17],target:125}];
 P.storiesArithmetic=expressions(12,'chain').map(t=>{const {a,b,c,pattern}=t.meta,d=t.d,texts=[`Для декора приготовили ${R(a,d)} м шнура, затем принесли ещё ${R(b,d)} м и ${R(c,d)} м. Сколько шнура стало?`,`В двух ёмкостях было ${R(a,d)} л и ${R(b,d)} л воды. На полив израсходовали ${R(c,d)} л. Сколько осталось?`,`В мастерской было ${R(a,d)} л краски. Израсходовали ${R(b,d)} л, затем добавили ${R(c,d)} л. Сколько стало?`,`Из рулона длиной ${R(a,d)} м отрезали ${R(b,d)} м и ${R(c,d)} м. Сколько осталось?`];return{...t,q:texts[pattern]}});
 // Reuse the established pair renderer and its multiple-valid-answer validation.
 const pair=(a,b,c,d,D)=>({kind:'pair',a,b,c,d,...(D?{D}:{}),q:`${F(a,b)} <span class="nx-and">и</span> ${F(c,d)}`});
 const one=[[2,4],[3,6],[4,8],[5,10],[3,12],[6,12],[4,16],[5,15],[7,14],[8,24],[9,18],[10,20],[6,18],[4,20],[12,24],[7,21],[8,16],[9,27],[10,30],[12,36],[15,30],[16,32],[18,36],[20,40]];
 const both=[[2,3],[3,4],[4,6],[4,10],[6,8],[3,5],[5,6],[4,9],[6,9],[8,12],[5,8],[6,10],[9,12],[8,10],[10,15],[12,18],[8,18],[12,16],[10,12],[15,20],[9,15],[14,21],[12,20],[16,24]];
 P.onePair=one.map(([b,d],i)=>pair(i%(b-1)+1,b,(i*3+2)%(d-1)+1,d,d));
 P.bothPair=both.map(([b,d],i)=>pair((i*3+1)%(b-1)+1,b,(i*5+2)%(d-1)+1,d,b*d/P.gcd(b,d)));
 P.choosePair=both.map(([b,d],i)=>{if(i%4===2)[b,d]=one[Math.floor(i/4)*3];return pair((i*5+2)%(b-1)+1,b,(i*7+1)%(d-1)+1,d)});
 P.doublePair=both.slice(0,12).map(([b,d],i)=>({...pair(i%(b-1)+1,b,(i*3+1)%(d-1)+1,d),kind:'doublePair'}));
 P.commonDenominatorChoices=both.map(([b,d],i)=>{const l=b*d/P.gcd(b,d),options=[b,d,l,2*l,l+b,l+d].filter((v,j,a)=>v<=96&&a.indexOf(v)===j).sort((a,b)=>a-b);return{kind:'multiples',b,d,options,q:`Для знаменателей <strong>${b}</strong> и <strong>${d}</strong> выбери все подходящие общие знаменатели.`}});
 const dockPairs=both.slice(0,12);P.commonDock=dockPairs.map(([b,d],i)=>{const a=i%(b-1)+1,c=(i+1)%(d-1)+1,D=b*d/P.gcd(b,d);return{a,b,c,d,left:[[a*D/b,D],[a*2*D/b,2*D],[a*D/b+1,D]],right:[[c*2*D/d,2*D],[c*D/d+1,D],[c*D/d,D]]}});
 P.audits12=P.bothPair.slice(0,12).map((t,i)=>({...t,D:null,kind:'auditPair',N:t.a*t.D/t.b+(i%3===0?1:0),D1:t.D,K:t.c*t.D/t.d,D2:t.D,valid:i%3!==0}));
 P.comparePairs=P.choosePair.slice(0,12).map(t=>({...t,kind:'comparePair',q:`Два ученика прошли ${F(t.a,t.b)} и ${F(t.c,t.d)} одного маршрута. Приведи дроби к общему знаменателю и сравни.`}));
 P.commonPaint=P.bothPair.filter(t=>t.D<=24).slice(0,8);
 P.triple=[[[1,2],[1,3],[1,4]],[[2,3],[3,4],[5,6]],[[3,5],[7,10],[2,3]],[[1,4],[3,8],[5,12]],[[2,3],[5,9],[7,6]],[[3,4],[7,12],[5,8]]].map(fractions=>({kind:'triple',fractions,q:fractions.map(x=>F(...x)).join(' ; ')}));
 P.paintWalkthrough=[{a:1,b:2,c:3,d:4,D:4},{a:2,b:3,c:3,d:4,D:12},{a:3,b:5,c:7,d:10,D:10},{a:3,b:4,c:5,d:6,D:12},{a:5,b:6,c:7,d:9,D:18},{a:5,b:8,c:7,d:12,D:24}];

 // Topic 11: least common denominators, with separate sets of fractions.
 const least=(b,d)=>b/P.gcd(b,d)*d;
 const specs=[[1,4,5,6],[4,5,7,10],[7,8,11,12],[5,9,1,6],[9,10,7,15],[11,12,5,18],[3,7,5,14],[7,9,11,12],[5,6,9,10],[7,15,11,20],[3,8,7,16],[11,14,10,21],[7,12,13,16],[8,15,11,25],[5,9,7,15],[11,18,13,24],[9,20,7,30],[5,16,11,24],[11,15,13,18],[7,10,17,30],[7,18,11,27],[9,14,5,7],[13,20,17,25],[11,24,17,36]];
 P.choosePair=specs.map(([a,b,c,d])=>({...pair(a,b,c,d),minimum:true,solution:'<p>Наименьший общий знаменатель: '+least(b,d)+'.</p><div class="mx-equation">'+F(a,b)+' = '+F(a*least(b,d)/b,least(b,d))+'; '+F(c,d)+' = '+F(c*least(b,d)/d,least(b,d))+'</div>'}));
 P.commonDenominatorChoices=[[4,6],[6,10],[8,12],[6,9],[10,15],[12,18],[8,20],[9,15],[14,21],[12,16],[15,20],[18,24],[5,7],[7,9],[5,12],[8,9],[6,18],[7,28],[12,36],[15,30],[16,24],[18,30],[20,25],[24,36]].map(([b,d])=>({kind:'minimumDen',b,d,q:'Найди наименьший общий знаменатель для знаменателей <b>'+b+'</b> и <b>'+d+'</b>.',solution:'<p>Наименьшее число, которое делится и на '+b+', и на '+d+': '+least(b,d)+'.</p>'}));
 const chooseN=(d,seed)=>{const ns=Array.from({length:d-2},(_,i)=>i+2).filter(n=>P.gcd(n,d)===1);return ns[seed%ns.length]};
 P.commonPaint=[[2,3,3,4],[5,6,1,4],[7,8,5,12],[7,9,5,6],[4,5,3,10],[5,8,11,12],[7,12,5,6],[3,8,7,16]].map(([a,b,c,d])=>({a,b,c,d,D:least(b,d)}));
 const dockDen=[[5,6],[7,8],[6,7],[8,9],[9,10],[10,12],[7,12],[9,12],[8,20],[10,14],[12,15],[14,21]];
 P.commonDock=dockDen.map(([b,d],i)=>{const a=chooseN(b,i+1),c=chooseN(d,i+3),D=least(b,d);return{a,b,c,d,left:[[a*D/b,D],[a*D/b+1,D],[a,b===D?D-1:b]],right:[[c,d===D?D-1:d],[c*D/d+1,D],[c*D/d,D]]}});
 P.comparePairs=[[5,7,7,10],[7,8,9,10],[8,9,13,15],[9,14,13,21],[11,12,17,18],[11,15,13,20],[13,16,17,24],[13,18,19,30],[17,20,19,25],[11,21,17,28],[17,24,23,36],[19,30,29,45]].map(([a,b,c,d])=>({...pair(a,b,c,d),minimum:true,kind:'comparePair',q:'Приведи к наименьшему общему знаменателю и сравни: '+F(a,b)+' и '+F(c,d)}));
 P.audits12=specs.slice(0,12).map(([,b,,d],i)=>{const a=chooseN(b,i+3),c=chooseN(d,i+5),D=least(b,d),scale=i%3===2?2:1,valid=i%3===0;return{...pair(a,b,c,d),minimum:true,kind:'auditPair',N:a*D/b*scale+(i%3===1?1:0),D1:D*scale,K:c*D/d*scale,D2:D*scale,valid}});
 P.triple=[[[2,3],[3,4],[5,6]],[[3,5],[7,10],[11,15]],[[3,4],[5,8],[7,12]],[[4,9],[5,6],[7,18]],[[5,6],[7,10],[11,15]],[[7,12],[11,18],[17,24]]].map(fractions=>({kind:'triple',minimum:true,fractions,q:'Приведи к наименьшему общему знаменателю: '+fractions.map(x=>F(...x)).join(' ; ')}));
 P.paintWalkthrough=[{a:3,b:4,c:5,d:6,D:12},{a:2,b:5,c:3,d:10,D:10},{a:5,b:8,c:7,d:12,D:24},{a:4,b:9,c:5,d:6,D:18},{a:7,b:10,c:11,d:15,D:30},{a:5,b:12,c:7,d:18,D:36}];
})();