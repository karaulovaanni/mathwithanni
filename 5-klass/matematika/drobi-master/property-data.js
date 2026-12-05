/* New part of the course: preserving a value while changing its notation. */
window.FractionProperty = (() => {
 const M=MixedModels,{frac:F,eq:E}=M;
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const transform=(n,d,k,operation='multiply',q='',extra={})=>({kind:'property',n,d,factor:k,operation,answer:operation==='multiply'?[n*k,d*k]:[n/k,d/k],q:q||`Заполни обе строки и новую дробь.`,...extra});
 const reduce=(n,d,extra={})=>transform(n,d,gcd(n,d),'divide',`Сократи до несократимой дроби.`,{reduced:true,...extra});
 const fraction=(q,n,d,extra={})=>({q,kind:'fraction',answer:[n,d],...extra});
 const choice=(q,options,answer)=>({q,kind:'choice',options,answer});
 const multiply=[[1,3,4],[2,5,3],[3,7,2],[5,8,4],[4,9,5],[7,6,3],[3,3,5],[5,11,2]].map(([n,d,k],i)=>transform(n,d,k,'multiply',i%2?`Получи равную дробь с числителем ${n*k}.`:`Получи равную дробь со знаменателем ${d*k}.`));
 const divide=[[6,10,2],[12,18,3],[15,25,5],[14,21,7],[24,32,4],[18,12,6]].map(([n,d,k])=>transform(n,d,k,'divide',`Раздели числитель и знаменатель на ${k}.`));
 const apply=[...[[3,8,4],[5,6,5],[7,10,3],[4,11,6]].map(([n,d,k])=>transform(n,d,k,'multiply',`Приведи ${F(n,d)} к знаменателю ${d*k}.`)),...[[18,30,6],[28,42,7],[36,48,4],[45,60,15]].map(([n,d,k])=>transform(n,d,k,'divide',`Приведи ${F(n,d)} к знаменателю ${d/k}.`))];
 const missing=[
 {q:E(`${F(4,7)} = ${F('?',35)}`),kind:'number',answer:20},
 {q:E(`${F(5,12)} = ${F(15,'?')}`),kind:'number',answer:36},
 {q:E(`${F(24,40)} = ${F('?',5)}`),kind:'number',answer:3},
 {q:E(`${F(21,49)} = ${F(3,'?')}`),kind:'number',answer:7},
 {q:`Найди x.${E(`${F('x + 2',24)} = ${F(3,8)}`)}`,kind:'number',answer:7},
 {q:`Найди x.${E(`${F(4,'x − 1')} = ${F(12,27)}`)}`,kind:'number',answer:10}
 ];
 const chains=[[2,7],[3,8],[4,9],[5,6]].map(([n,d])=>({kind:'fractionChain',q:'Восстанови цепочку равных дробей.',cells:[[n,d],[null,d*3],[n*5,null],[null,d*6]],answer:[n*3,d*5,n*6]}));
 const reduction=[[8,12],[15,35],[21,28],[18,30],[27,36],[35,14],[42,56],[48,72],[63,81],[84,126],[96,144],[75,75]].map(([n,d],i)=>reduce(n,d,{level:i<6?1:2}));
 const kinds=[[3,7],[8,15],[9,21],[12,7],[14,25],[11,11],[17,24],[25,35],[18,27],[1,16]].map(([n,d])=>choice(E(F(n,d)),['Сократимая','Несократимая'],gcd(n,d)>1?0:1));
 const divisors=[choice(`На какое число можно сократить ${F(18,24)}?`,['4','6','9'],1),choice(`На какое число можно сократить ${F(25,40)}?`,['5','10','8'],0),choice(`Какой общий делитель больше 1 есть у 8 и 15?`,['3','5','Такого делителя нет'],2),choice(`Сокращение ${F(24,36)} до ${F(12,18)} закончено?`,['Да, дробь несократима','Нет, есть общий делитель 6'],1)];
 const audits=[
 [2,5,3,'multiply',6,15,true],[3,7,2,'multiply',6,7,false],
 [12,20,4,'divide',3,5,true],[18,24,6,'divide',3,6,false],
 [4,9,3,'multiply',12,27,true],[5,8,2,'multiply',7,10,false],
 [16,24,8,'divide',2,3,true],[10,15,5,'divide',5,10,false]
 ].map(([n,d,k,operation,a,b,valid])=>transform(n,d,k,operation,`Проверь равенство. Если есть ошибка, исправь правую дробь.${E(`${F(n,d)} = ${F(a,b)}`)}`,{audit:true,auditValid:valid,kind:'fraction',strict:false}));
 const stories=[
 fraction(`Два одинаковых пирога разрезали на 5 и на 15 равных кусков. От первого взяли 2 куска. Какую часть второго нужно взять, чтобы порции были равны? Запиши со знаменателем 15.`,6,15,{strict:true,visual:M.pies(2,5)}),
 fraction(`В узоре закрашены 12 из 18 одинаковых плиток. Запиши закрашенную часть несократимой дробью.`,2,3,{strict:true,visual:M.strip(12,18)}),
 fraction(`На ленте выделили 3 из 8 частей. Затем каждую часть разделили ещё на 4 равные части. Запиши выделенную долю со знаменателем 32.`,12,32,{strict:true}),
 choice(`Маша съела ${F(4,10)} пирога, а Лев — ${F(6,15)} такого же пирога. Кто съел больше?`,['Маша','Лев','Поровну'],2),
 fraction(`Для браслета взяли 15 из 24 одинаковых бусин. Запиши использованную часть несократимой дробью.`,5,8,{strict:true}),
 fraction(`На двух одинаковых шкалах один и тот же уровень отмечен как ${F(5,6)} и как дробь со знаменателем 42. Запиши вторую дробь.`,35,42,{strict:true})
 ];
 const mix=[transform(3,11,4,'multiply','Приведи дробь к знаменателю 44.'),transform(32,48,8,'divide','Приведи дробь к знаменателю 6.'),reduce(54,90),reduce(44,66),choice(E(F(16,35)),['Сократимая','Несократимая'],1),choice(E(F(26,39)),['Сократимая','Несократимая'],0),{q:`Впиши пропущенный числитель.${E(`${F(7,12)} = ${F('?',60)}`)}`,kind:'number',answer:35},fraction(`Запиши несократимой дробью 18 закрашенных долей из 42.`,3,7,{strict:true}),{q:`Проверь запись. Если есть ошибка, исправь.${E(`${F(20,28)} = ${F(5,7)}`)}`,kind:'fraction',answer:[5,7],strict:false,audit:true,auditValid:true},{q:`Проверь запись. Если есть ошибка, исправь.${E(`${F(27,45)} = ${F(3,4)}`)}`,kind:'fraction',answer:[3,5],strict:false,audit:true,auditValid:false}];
 // More practice, with fresh values reserved for the mixed review.
 multiply.push(...[[2,9,4],[5,7,3],[4,5,6],[7,8,2],[1,6,5],[8,11,3],[5,4,4],[6,13,2]].map(([n,d,k])=>transform(n,d,k,'multiply',`Получи равную дробь со знаменателем ${d*k}.`)));
 divide.push(...[[20,28,4],[27,45,9],[32,40,8],[36,54,6],[42,63,7],[30,18,3]].map(([n,d,k])=>transform(n,d,k,'divide',`Раздели оба числа дроби на ${k}.`)));
 apply.push(...[[5,9,4],[7,12,2]].map(([n,d,k])=>transform(n,d,k,'multiply',`Нужен числитель ${n*k}.`)),...[[40,56,8],[54,72,9]].map(([n,d,k])=>transform(n,d,k,'divide',`Нужен знаменатель ${d/k}.`)));
 reduction.push(...[[10,16],[16,28],[22,33],[24,40],[54,72],[66,90],[72,108],[108,144]].map(([n,d],i)=>reduce(n,d,{level:i<4?1:2})));
 kinds.push(...[[1,1],[12,25],[21,35],[27,16],[36,49],[24,42]].map(([n,d])=>choice(E(F(n,d)),['Сократимая','Несократимая'],gcd(n,d)>1?0:1)));
 missing.push(...[[7,9,5],[8,13,3]].map(([n,d,k])=>({q:E(`${F(n,d)} = ${F('?',d*k)}`),kind:'number',answer:n*k})),...[[30,42,6],[48,80,16]].map(([n,d,k])=>({q:E(`${F(n,d)} = ${F(n/k,'?')}`),kind:'number',answer:d/k})));
 chains.push(...[[5,11],[7,10]].map(([n,d])=>({kind:'fractionChain',q:'Восстанови цепочку равных дробей.',cells:[[n,d],[null,d*2],[n*3,null],[null,d*5]],answer:[n*2,d*3,n*5]})));
 mix.push(transform(5,13,3,'multiply','Получи дробь со знаменателем 39.'),transform(42,70,14,'divide','Получи дробь со знаменателем 5.'),reduce(52,78),reduce(45,105),choice(E(F(33,28)),['Сократимая','Несократимая'],1),{kind:'fractionChain',q:'Восстанови цепочку равных дробей.',cells:[[4,11],[null,22],[12,null]],answer:[8,33]});
 const rayRead=[[1,2,8],[2,3,12],[3,4,16],[2,5,15],[5,6,18],[3,7,21],[4,6,3],[6,8,4],[8,12,3],[6,10,5],[9,15,5],[4,12,3]].map(([n,d,D])=>({n,d,D,N:n*D/d}));
 const rayPlace=[[1,3,9],[3,5,10],[2,7,14],[3,8,24],[5,9,18],[4,5,20],[2,4,8],[3,6,12],[4,8,2],[6,9,3],[10,15,6],[8,10,5]].map(([n,d,D])=>({n,d,D,N:n*D/d}));
 return {gcd,transform,reduce,multiply,divide,apply,missing,chains,reduction,kinds,divisors,audits,stories,mix,rayRead,rayPlace};
})();
