/* Review of the seven studied lessons. Property/equivalence belongs to part two. */
window.FractionExam=(()=>{
 const M=MixedModels,L=LessonBoard,P=MixedCourseParts,{frac:F,mixed:S,eq:E}=M,T=L.mixedTask;
 const f=(q,n,d,extra={})=>({q,kind:'fraction',answer:[n,d],...extra}),num=(q,answer)=>({q,kind:'number',answer});
 const cmp=(a,b,c,d)=>({q:E(`${F(a,b)} ? ${F(c,d)}`),kind:'compare',answer:a*d<c*b?'<':a*d>c*b?'>':'='});
 const choice=(q,options,answer)=>({q,kind:'choice',options,answer});
 const set=(q,end)=>({q,kind:'integerSet',answer:Array.from({length:end},(_,i)=>i+1)});
 const op=(a,b,d,sign)=>({q:E(`${F(a,d)} ${sign} ${F(b,d)}`),kind:'fractionOrWhole',answer:[sign==='+'?a+b:a-b,d]});
 const review=[
 {id:'meaning',title:'Доли и числовая прямая',label:'Доли и прямая',topic:'01',reminder:'Знаменатель — сколько равных долей в одном целом. Числитель — сколько долей взяли.',example:E(F(4,7)),tasks:[
 f('Запиши закрашенную часть.',4,7,{visual:M.pies(4,7),strict:true}),f('Какая часть ленты закрашена?',5,8,{visual:M.pies(5,8,'bars'),strict:true}),
 f('Запиши координату точки. Сначала укажи одно деление.',7,10,{visual:M.ray(7,10,2),unitDen:10,strict:true}),
 f('Запиши координату точки.',11,6,{visual:M.ray(11,6,2),strict:true}),num(`Назови знаменатель.${E(F(9,14))}`,14),num(`Назови числитель.${E(F(8,15))}`,8)]},
 {id:'compare',title:'Сравнение дробей',label:'Сравнение',topic:'02',reminder:'При одинаковых знаменателях больше дробь с большим числителем. При одинаковых числителях больше та дробь, у которой меньше знаменатель.',example:E(`${F(3,8)} < ${F(5,8)}`),tasks:[
 cmp(7,19,11,19),cmp(5,8,5,13),cmp(4,7,4,7),cmp(3,15,7,15),
 {q:E(`${S(8,2,9)} ? ${S(8,5,9)}`),kind:'compare',answer:'<'},
 choice('Выбери порядок по возрастанию.',[`${F(8,11)} < ${F(3,11)} < ${F(6,11)}`,`${F(3,11)} < ${F(6,11)} < ${F(8,11)}`,`${F(6,11)} < ${F(8,11)} < ${F(3,11)}`],1)]},
 {id:'kinds',title:'Правильные и неправильные дроби',label:'Виды дробей',topic:'03',reminder:'Правильная дробь: числитель меньше знаменателя. Неправильная: больше или равен. В заданиях с буквой a рассматриваем натуральные числа: 1, 2, 3, …',example:E(`${F(5,9)} < 1`)+E(`${F(9,9)} = 1`)+E(`${F(13,9)} > 1`),tasks:[
 choice(E(F(14,9)),['Правильная','Неправильная'],1),choice(E(F(9,9)),['Правильная','Неправильная'],1),
 {q:E(`${F(8,13)} ? 1`),kind:'compare',answer:'<'},
 set(`a — натуральное число. Выпиши все a, при которых ${F('a',8)} — правильная дробь.`,7),
 set(`a — натуральное число. Выпиши все a, при которых ${F(11,'a')} — неправильная дробь.`,11),
 {q:`Запиши дробь делением.${E(F(17,6))}`,kind:'division',answer:[17,6]}]},
 {id:'ordinary',title:'Сложение и вычитание обыкновенных дробей',label:'Обыкновенные',topic:'04',reminder:'При одинаковых знаменателях складываем или вычитаем числители. Знаменатель сохраняется.',example:E(`${F(7,13)} − ${F(4,13)}`,F(3,13)),tasks:[
 op(5,6,17,'+'),op(7,8,15,'+'),op(9,7,11,'+'),op(14,5,19,'−'),op(6,6,13,'−'),op(11,4,11,'−'),
 {q:E(`${F(8,17)} + ${F(6,17)} − ${F(3,17)}`),kind:'fractionOrWhole',answer:[11,17]},
 num(`Найди пропущенный числитель.${E(`${F('?',14)} + ${F(3,14)} = ${F(11,14)}`)}`,8)]},
 {id:'mixed',title:'Смешанные числа и переводы',label:'Смешанные числа',topic:'05',reminder:'В неправильную дробь: целую часть умножаем на знаменатель и прибавляем числитель. Обратно — делим числитель на знаменатель с остатком.',example:E(S(2,4,7),F('2 · 7 + 4',7),F(18,7)),tasks:[
 num(`Назови целую часть.${E(S(7,5,12))}`,7),num('Назови дробную часть числа 9.',0),
 f(`Запиши неправильной дробью.${E(S(4,5,9))}`,41,9,{strict:true}),f(`Запиши неправильной дробью.${E(S(6,2,11))}`,68,11,{strict:true}),
 {q:`Выдели целую часть.${E(F(29,8))}`,kind:'mixed',answer:[29,8]},
 {q:'Запиши количество смешанным числом.',kind:'mixed',answer:[13,5],strict:true,visual:M.pies(13,5)}]},
 {id:'basic',title:'Действия со смешанными числами: часть 1',label:'Сложение и без размена',topic:'06',reminder:'Целые — с целыми, доли — с долями. В сумме выделяем новое целое, если дробная часть стала неправильной.',example:L.steps(T(2,4,1,3,5)),tasks:[
 T(5,3,2,4,11),T(4,7,3,5,9),T(6,5,0,3,8),T(3,2,7,0,13),
 T(9,8,4,3,11,'−'),T(7,4,0,4,9,'−'),T(8,2,3,0,7,'−'),T(5,3,5,3,10,'−')]},
 {id:'exchange',title:'Вычитание с разменом: часть 2',label:'Вычитание с разменом',topic:'07',reminder:'Если долей не хватает, заменяем одно целое равной дробью: целых становится на 1 меньше, числитель увеличивается на знаменатель.',example:L.steps(T(4,1,1,4,7,'−')),tasks:[
 T(8,0,0,7,15,'−'),T(11,0,4,5,12,'−'),T(6,2,2,7,11,'−'),T(5,1,0,8,13,'−'),
 P.chain(29,5,8,9),P.chain(56,17,3,8,'+','−',true)]}
 ];
 const configs=[
 {diff:[7,1,3,5,6],add:[5,4,2,7,9],natural:[13,7,16],simple:[11,17,5,7,24],compare:[[8,2,7,5,7],[12,3,8,5,8]],limits:[12,18],hay:[12,3,2,6,8],garden:[315,4,9]},
 {diff:[8,2,4,7,9],add:[4,5,3,6,13],natural:[9,5,12],simple:[10,13,3,5,18],compare:[[6,1,8,3,8],[11,2,9,7,9]],limits:[9,14],hay:[14,7,3,4,10],garden:[240,7,12]},
 {diff:[9,1,4,6,7],add:[7,8,2,6,11],natural:[15,9,20],simple:[13,19,6,9,28],compare:[[4,3,10,7,10],[10,4,9,5,9]],limits:[14,20],hay:[11,5,2,4,6],garden:[360,5,8]},
 {diff:[6,3,2,7,8],add:[8,7,1,4,15],natural:[11,8,17],simple:[14,21,5,13,32],compare:[[7,2,7,2,7],[9,3,8,7,8]],limits:[11,17],hay:[16,2,4,7,9],garden:[420,9,14]}
 ];
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 const variants=configs.map((c,i)=>{
 const [whole,n,more,m,d]=c.hay,X=whole*d+n,Y=more*d+m,[area,a,b]=c.garden;
 const calculations=[T(...c.diff,'−'),T(...c.add),T(c.natural[0],0,0,c.natural[1],c.natural[2],'−'),T(...c.simple,'−')];
 const comparisons=c.compare.flatMap(([w,n,d,m,e])=>{const D=d*e/gcd(d,e),A=w*D+n*(D/d),B=w*D+m*(D/e);return[
 {q:`Сравни числа.${E(`${S(w,n,d)} ? ${S(w,m,e)}`)}`,kind:'compare',answer:A<B?'<':A>B?'>':'=',meta:{A,B,d:D}},
 {q:`Найди их сумму.${E(`${S(w,n,d)} + ${S(w,m,e)}`)}`,kind:'mixed',answer:[A+B,D],meta:{A,B,d:D,sign:'+',result:A+B}}]});
 return{title:'Вариант '+(i+1),sections:[
 {title:'1. Выполни действия',tasks:calculations},
 {title:'2. Сравни числа и найди их сумму',tasks:comparisons},
 {title:'3. Найди все натуральные значения a',note:'Выпиши все значения через пробел, запятую или точку с запятой.',tasks:[set(`При каких натуральных a дробь ${F('a',c.limits[0])} будет правильной?`,c.limits[0]-1),set(`При каких натуральных a дробь ${F(c.limits[1],'a')} будет неправильной?`,c.limits[1])]},
 {title:'4. Реши задачу',tasks:[{q:`В одном мешке ${S(whole,n,d)} кг сена, а во втором — на ${S(more,m,d)} кг больше. Сколько килограммов сена в двух мешках?`,kind:'mixed',answer:[2*X+Y,d],meta:{X,Y,d,result:2*X+Y}}]},
 {title:'5. Реши задачу',tasks:[f(`За два дня пропололи ${area} м² огорода. В первый день пропололи ${F(a,b)} огорода. Какую часть огорода пропололи во второй день?`,b-a,b)]}
 ]};
 });
 function integerSetOK(raw,expected){const s=raw.trim();if(!/^\d+(?:[\s,;]+\d+)*$/.test(s))return false;const values=s.split(/[\s,;]+/).map(Number);return values.every(v=>Number.isSafeInteger(v)&&v>0)&&new Set(values).size===values.length&&values.length===expected.length&&expected.every(v=>values.includes(v))}
 variants.forEach(v=>v.sections.forEach(s=>s.tasks.forEach(t=>{if(t.kind==='mixed')t.allowImproper=true})));
 return{review,variants,integerSetOK};
})();
