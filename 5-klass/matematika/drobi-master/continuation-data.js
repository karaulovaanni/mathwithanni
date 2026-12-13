/* Themes 10–12: separate skills, fixed ordered banks, exact rational checks. */
window.FractionNext=(()=>{
 const M=MixedModels,F=M.frac,R=M.from,E=M.eq;
 const gcd=(a,b)=>{a=Math.abs(a);while(b)[a,b]=[b,a%b];return a||1};
 const norm=(n,d)=>{const g=gcd(n,d);return[n/g,d/g]};
 function calc(A,B,d,op='+'){const n=op==='+'?A+B:A-B;if(n<0)throw Error('Negative course result');return{kind:'calculation',q:E(`${R(A,d)} ${op==='-'?'−':'+'} ${R(B,d)}`),n,d,meta:{A,B,d,op}}}
 function multi(A,B,C,d){return{kind:'calculation',q:E(`${R(A,d)} − (${R(B,d)} + ${R(C,d)})`),n:A-B-C,d,meta:{A,B,C,d,op:'brackets'}}}
 const ordinary=[[2,7,15,'+'],[17,5,18,'-'],[11,7,24,'+'],[13,13,16,'-'],[11,7,18,'+'],[23,9,28,'-'],[9,15,32,'+'],[35,14,42,'-'],[31,17,60,'+'],[121,55,132,'-']].map(x=>calc(...x));
 const mixed=[[19,13,12,'+'],[73,31,18,'-'],[43,22,10,'+'],[97,46,15,'-'],[91,38,24,'+'],[209,65,36,'-']].map(x=>calc(...x));
 const carry=[[31,21,12],[29,19,10],[55,41,18],[79,53,24],[101,73,30],[187,131,48]].map(x=>calc(...x));
 const borrow=[[31,17,6,'-'],[41,23,10,'-'],[73,35,12,'-'],[127,71,18,'-'],[181,107,30,'-'],[289,179,48,'-']].map(x=>calc(...x));
 const brackets=[[103,20,45,18],[137,29,44,24],[163,35,48,30],[221,47,78,36],[305,71,90,48],[449,113,144,72]].map(x=>multi(...x));
 const mixedPractice=[[7,9,20,'+'],[27,3,36,'-'],[39,33,16,'+'],[89,47,20,'-'],[83,37,24,'+'],[157,91,36,'-'],[129,71,30,'+'],[217,139,42,'-']].map(x=>calc(...x));
 const finishChoices=[
 {kind:'finishChoice',q:E(`${F(5,18)} + ${F(7,18)}`),options:[F(12,18),F(4,6),F(2,3)],answer:2},
 {kind:'finishChoice',q:E(`${F(11,15)} + ${F(4,15)}`),options:[F(15,15),M.whole(1),F(30,30)],answer:1},
 {kind:'finishChoice',q:E(`${R(23,8)} + ${R(11,8)}`),options:[`${M.whole(3)} + ${F(10,8)}`,M.mixed(4,2,8),M.mixed(4,1,4)],answer:2},
 {kind:'finishChoice',q:E(`${F(9,13)} − ${F(4,13)}`),options:[F(10,26),F(5,13),F(15,39)],answer:1}];
 const audit=(q,n,d,status)=>({kind:'auditResult',q,n,d,status});
 const audits10=[audit(E(`${F(11,20)} + ${F(4,20)}`,F(15,20)),15,20,'unfinished'),audit(E(`${F(13,21)} − ${F(4,21)}`,F(3,7)),9,21,'valid'),audit(E(`${F(5,16)} + ${F(7,16)}`,F(12,32)),12,16,'error'),audit(E(`${R(41,12)} − ${R(17,12)}`,M.whole(2)),24,12,'valid'),audit(E(`${R(29,10)} + ${R(17,10)}`,M.mixed(4,6,10)),46,10,'unfinished'),audit(E(`${R(37,8)} − ${R(15,8)}`,M.mixed(3,6,8)),22,8,'error')];
 const stories10=[
 {...calc(43,27,12),q:`В одной корзине ${R(43,12)} кг яблок, в другой — ${R(27,12)} кг. Сколько килограммов яблок в двух корзинах? Сократи ответ.`},
 {...calc(31,17,10,'-'),q:`Для украшения приготовили ${R(31,10)} м ленты, использовали ${R(17,10)} м. Сколько метров осталось?`},
 {...calc(61,23,18),q:`Утром прошли ${R(61,18)} км, вечером — ${R(23,18)} км. Найди весь пройденный путь.`},
 {...multi(91,25,30,12),q:`В сосуде ${R(91,12)} л воды. Сначала отлили ${R(25,12)} л, затем ещё ${R(30,12)} л. Сколько воды осталось?`}];
 const goal=(n,d,D)=>({kind:'goal',n,d,D,q:E(F(n,d),F('?',D)),possible:Number.isInteger(n*D/d)});
 const direct=[[3,8,40],[5,11,66],[7,12,84],[11,18,144]].map(x=>({...goal(...x),kind:'factorGoal',factor:x[2]/x[1]}));
 const reverse=[[12,36,3],[28,44,4],[33,88,11],[65,104,13]].map(([n,d,k])=>({kind:'reverse',n,d,k,q:`Дробь ${F(n,d)} получили домножением на ${k}. Восстанови исходную дробь.`,answer:[n/k,d/k]}));
 const viaReduce=[[8,12,18],[10,15,6],[14,21,18],[18,24,20],[24,40,25],[42,63,30],[66,110,35],[126,210,90]].map(x=>({...goal(...x),kind:'routeGoal'}));
 const possible=[[3,4,10],[4,6,9],[5,8,12],[9,12,20],[14,21,15],[15,18,20],[35,49,28],[22,33,16]].map(x=>goal(...x));
 const denominatorSets=[{n:3,d:4,options:[8,10,12,20]},{n:4,d:6,options:[3,8,9,15]},{n:6,d:15,options:[5,9,20,25]},{n:7,d:12,options:[18,24,36,42]},{n:9,d:21,options:[14,21,28,30]}].map(t=>({...t,kind:'denSet',q:`Выбери все подходящие знаменатели для ${F(t.n,t.d)}. Затем запиши числитель для одного из выбранных знаменателей.`}));
 const ownGoals=[[2,5],[3,7],[6,9]].map(([n,d])=>({kind:'ownGoals',n,d,q:`Запиши три разные равные дроби для ${F(n,d)}. Знаменатели выбери сам; исходную запись не повторяй.`}));
 const audits11=[{kind:'auditGoal',n:2,d:7,D:28,N:8,valid:true},{kind:'auditGoal',n:3,d:5,D:20,N:3,valid:false},{kind:'auditGoal',n:6,d:9,D:12,N:8,valid:true},{kind:'auditGoal',n:5,d:8,D:12,N:10,valid:false},{kind:'auditGoal',n:9,d:15,D:25,N:15,valid:true},{kind:'auditGoal',n:7,d:10,D:35,N:21,valid:false}];
 const pair=(a,b,c,d,D=null)=>({kind:'pair',a,b,c,d,D,q:`${F(a,b)} <span class="nx-and">и</span> ${F(c,d)}`});
 const onePair=[[3,5,7,10,10],[3,4,5,8,8],[2,3,7,12,12],[5,6,11,18,18],[7,9,11,27,27],[11,12,17,36,36]].map(x=>pair(...x));
 const bothPair=[[1,4,1,6,12],[5,8,7,12,24],[7,9,5,12,36],[4,7,5,6,42],[7,10,11,15,30],[11,18,13,24,72]].map(x=>pair(...x));
 const choosePair=[[1,4,5,6],[2,5,1,3],[3,8,5,12],[7,10,4,15],[11,18,7,24],[13,20,11,30],[17,28,19,42],[23,45,17,60]].map(x=>pair(...x));
 const multiples=[[4,6,[8,12,16,24,30]],[3,5,[9,15,20,30,45]],[8,12,[16,24,36,48,60]],[9,15,[18,30,45,60,90]]].map(([b,d,options])=>({kind:'multiples',b,d,options,q:`Отметь все общие кратные чисел ${b} и ${d}.`}));
 const restorePair=[{kind:'number',q:E(F('?',5),F(12,20)),answer:3},{kind:'number',q:E(F(7,'?'),F(21,24)),answer:8},{kind:'number',q:E(F(5,9),F('?',36)),answer:20},{kind:'number',q:E(F(11,12),F(33,'?')),answer:36}];
 const doublePair=[[2,7,3,5],[3,8,1,6],[5,9,7,12]].map(x=>({...pair(...x),kind:'doublePair'}));
 const triple=[[[1,2],[1,3],[1,4]],[[2,3],[3,4],[5,6]],[[3,5],[7,10],[2,3]]].map(fractions=>({kind:'triple',fractions,q:fractions.map(x=>F(...x)).join('<span class="nx-and">;</span>')}));
 const audits12=[{...pair(2,3,3,4),kind:'auditPair',N:4,D1:6,K:6,D2:8,valid:false},{...pair(3,5,1,2),kind:'auditPair',N:6,D1:10,K:5,D2:10,valid:true},{...pair(3,4,5,6),kind:'auditPair',N:9,D1:12,K:5,D2:12,valid:false},{...pair(5,8,7,12),kind:'auditPair',N:15,D1:24,K:14,D2:24,valid:true},{...pair(4,9,7,15),kind:'auditPair',N:20,D1:45,K:21,D2:45,valid:true},{...pair(7,10,11,15),kind:'auditPair',N:14,D1:30,K:22,D2:30,valid:false}];
 const missingSteps=[{kind:'number',q:E(`${F(13,28)} − ${F(5,28)}`,F(8,28),F('?',7)),answer:2},{kind:'number',q:E(`${F(11,30)} + ${F(7,30)}`,F(18,30),F(3,'?')),answer:5},{kind:'number',q:E(`${M.mixed(2,5,16)} + ${M.mixed(1,7,16)}`,M.mixed(3,12,16),M.mixed(3,'?',4)),answer:3},{kind:'number',q:E(`${M.mixed(5,1,10)} − ${M.mixed(2,7,10)}`,M.mixed(2,4,10),M.mixed(2,2,'?')),answer:5}];
 const compose=[{kind:'compose',d:12,mode:'whole',q:'Составь сумму двух правильных дробей со знаменателем 12, которая равна целому.'},{kind:'compose',d:18,mode:'reduce',q:'Составь сумму двух правильных дробей со знаменателем 18, результат которой меньше 1 и нужно сократить.'},{kind:'compose',d:15,mode:'irreducible',q:'Составь сумму двух правильных дробей со знаменателем 15 с несократимым результатом меньше 1.'}];
 return{gcd,norm,calc,multi,ordinary,mixed,carry,borrow,brackets,mixedPractice,finishChoices,audits10,stories10,direct,reverse,viaReduce,possible,denominatorSets,ownGoals,audits11,onePair,bothPair,choosePair,multiples,restorePair,doublePair,triple,audits12,compose,missingSteps};
})();
