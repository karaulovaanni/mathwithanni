/* Topic-by-topic preparation. Counts follow the skill, never a fixed quota. */
window.mountFractionReview=function(topic){
 const M=MixedModels,L=LessonBoard,D=FractionLessonData,B=MixedBanks,O=fractionOperationBanks,{frac:F,mixed:S,from:R,eq:E}=M;
 const fraction=(q,n,d,extra={})=>({q,kind:'fraction',answer:[n,d],...extra});
 const mixed=(q,n,d,extra={})=>({q,kind:'mixed',answer:[n,d],...extra});
 const number=(q,answer)=>({q,kind:'number',answer});
 const compare=(a,b,c,d)=>({q:E(`${F(a,b)} ? ${F(c,d)}`),kind:'compare',answer:a*d<c*b?'<':a*d>c*b?'>':'='});
 const auditCompare=(a,b,c,d,correct)=>{const actual=a*d<c*b?'<':a*d>c*b?'>':'=',shown=correct?actual:actual==='<'?'>':'<';return FractionAudit.task(`${F(a,b)} ${shown==='<'?'&lt;':shown==='>'?'&gt;':'='} ${F(c,d)}`,'compare',actual,correct)};
 const fOp=(a,b,d,op)=>({q:E(`${F(a,d)} ${op} ${F(b,d)}`),kind:'fractionOrWhole',answer:[op==='+'?a+b:a-b,d]});
 const arithmeticEligibility=O.eligibility.filter((_,i)=>[0,6,12,18].includes(i)).map(t=>({q:t.q.replace('Можно сразу посчитать по правилу этой темы?','Можно применить правило одинаковых знаменателей сразу?'),kind:'choice',answer:t.permitted?0:1,options:['Да','Сначала нужны одинаковые знаменатели']}));
 const grouping=(title,tasks,intro='')=>({title,tasks:tasks.map(t=>({...t,level:1,instant:false})),intro});
 const plans={
 comparison:[
 grouping('По рисунку',[{...compare(2,5,3,5),visual:`<div class="review-model-pair">${M.pies(2,5)}${M.pies(3,5)}</div>`},{...compare(3,4,3,6),visual:`<div class="review-model-pair">${M.pies(3,4)}${M.pies(3,6)}</div>`}],'Сравни закрашенные части одинаковых целых: слева и справа.'),
 grouping('Одинаковые знаменатели',[compare(3,11,7,11),compare(8,13,5,13),compare(9,17,9,17)]),
 grouping('Одинаковые числители',[compare(3,5,3,8),compare(7,12,7,9),compare(0,3,0,7)]),
 grouping('Разные знаменатели',[number(`На что домножить числитель и знаменатель ${F(2,3)}, чтобы получить знаменатель 12?`,4),number(`На что домножить числитель и знаменатель ${F(3,4)}, чтобы получить знаменатель 12?`,3),compare(2,3,3,4),compare(3,5,5,8),compare(5,6,10,12)],'Сначала получи одинаковые знаменатели, затем сравни числители.'),
 grouping('Прямая и порядок',[fraction('Запиши координату точки.',3,4,{visual:M.ray(3,4,1),unitDen:4,strict:true}),{q:'Выбери порядок по возрастанию.',kind:'choice',answer:1,options:[`${F(7,9)} < ${F(2,9)} < ${F(5,9)}`,`${F(2,9)} < ${F(5,9)} < ${F(7,9)}`,`${F(5,9)} < ${F(7,9)} < ${F(2,9)}`]}]),
 grouping('Задачи',[{...compare(3,5,5,8),q:`Два одинаковых маршрута прошли на ${F(3,5)} и ${F(5,8)}. Сравни пройденные части: первую и вторую.`},{...compare(4,7,4,9),q:`Два одинаковых кувшина заполнены на ${F(4,7)} и ${F(4,9)}. Сравни количество воды в первом и втором.`}]),
 grouping('Проверь запись',[auditCompare(3,8,5,8,true),auditCompare(4,7,4,9,false),auditCompare(2,3,4,6,true)])],
 types:[
 grouping('Вид дроби',[[3,8],[8,8],[11,8],[17,6]].map(([n,d])=>({q:E(F(n,d)),kind:'choice',answer:n<d?0:1,options:['Правильная','Неправильная']}))),
 grouping('Сравнение с единицей',[[5,7],[9,9],[13,10]].map(([n,d])=>({q:E(`${F(n,d)} ? 1`),kind:'compare',answer:n<d?'<':n===d?'=':'>'}))),
 grouping('Рисунки и прямая',[fraction('Запиши показанную дробь и выбери её вид.',7,4,{visual:M.pies(7,4),strict:true,requireKind:true}),fraction('Запиши координату точки и выбери вид дроби.',5,3,{visual:M.ray(5,3,2),strict:true,unitDen:3,requireKind:true})]),
 grouping('Деление и запись числа',[fraction(`Запиши деление дробью.${E('7 : 5')}`,7,5,{strict:true}),{q:`Запиши дробь делением.${E(F(11,4))}`,kind:'division',answer:[11,4]},fraction('Представь 9 дробью со знаменателем 1.',9,1,{strict:true})]),
 grouping('По условию и по порядку',[number('Сколько правильных дробей с натуральным числителем и знаменателем 7?',6),number(`Числитель дроби ${F('n',6)} не больше 9. Сколько натуральных n дают неправильную дробь?`,4),{q:'Выбери порядок по убыванию.',kind:'choice',answer:0,options:[`${F(11,7)} > ${F(7,7)} > ${F(3,7)}`,`${F(3,7)} > ${F(7,7)} > ${F(11,7)}`]}]),
 grouping('Задачи',[fraction('Каждый пирог разрезали на 8 долей. На стол положили 11 долей. Какую часть одного пирога положили?',11,8,{strict:true}),number('В целом пироге 5 долей. Из 17 долей сколько полных пирогов можно собрать?',3)]),
 grouping('Проверь запись',[FractionAudit.types()[0],FractionAudit.types()[1],FractionAudit.types()[10]])],
 operations:[
 grouping('Сначала проверь знаменатели',arithmeticEligibility,'Здесь проверяем, подходит ли изученное правило сразу.'),
 grouping('Сложение',[fOp(2,3,9,'+'),fOp(4,7,11,'+'),fOp(8,5,9,'+'),fOp(3,0,7,'+')]),
 grouping('Вычитание',[fOp(8,3,11,'−'),fOp(7,2,7,'−'),fOp(5,5,8,'−'),fOp(13,4,9,'−')]),
 grouping('По моделям',[{...fOp(3,4,8,'+'),visual:FractionOperations.picture(3,4,8,'+','pies')},{...fOp(7,2,9,'−'),visual:FractionOperations.picture(7,2,9,'-','bars')}]),
 {title:'Соедини пары',pairs:[[1,2,7,'+'],[6,2,7,'−'],[5,3,7,'+'],[7,2,7,'−']].map(([a,b,d,op])=>({left:E(`${F(a,d)} ${op} ${F(b,d)}`),right:E(F(op==='+'?a+b:a-b,d))}))},
 grouping('Два действия и пропуски',[{q:E(`${F(8,13)} + ${F(3,13)} − ${F(5,13)}`),kind:'fractionOrWhole',answer:[6,13]},{q:E(`${F(11,15)} − (${F(4,15)} + ${F(3,15)})`),kind:'fractionOrWhole',answer:[4,15]},{q:`Найди x.${E(`x + ${F(3,11)} = ${F(8,11)}`)}`,kind:'fractionOrWhole',answer:[5,11]},{q:`Найди x.${E(`${F(13,17)} − x = ${F(5,17)}`)}`,kind:'fractionOrWhole',answer:[8,17]}]),
 grouping('Задачи',[O.stories[0],O.stories[19]]),grouping('Проверь запись',[O.errors[0],O.errors[1],O.errors[4]])],
 mixed:[
 grouping('Целая и дробная части',[number(`Назови целую часть.${E(S(2,3,7))}`,2),number(`Назови дробную часть.${E('6')}`,0),number(`Назови целую часть.${E(F(4,9))}`,0)]),
 grouping('По рисунку',[mixed('Запиши количество смешанным числом.',11,4,{visual:M.pies(11,4),strict:true}),mixed('Запиши количество смешанным числом.',8,3,{visual:M.pies(8,3,'bars'),strict:true})]),
 grouping('Выделяем целую часть',[mixed(`Выдели целую часть.${E(F(17,5))}`,17,5),mixed(`Выдели целую часть.${E(F(18,6))}`,18,6)]),
 grouping('В неправильную дробь',[fraction(`Запиши неправильной дробью.${E(S(3,2,7))}`,23,7,{strict:true}),fraction(`Запиши неправильной дробью.${E(S(5,3,8))}`,43,8,{strict:true})]),
 grouping('Целое с любым знаменателем',[fraction('Запиши 1 дробью со знаменателем 9.',9,9,{strict:true}),fraction('Запиши 4 дробью со знаменателем 7.',28,7,{strict:true})]),
 grouping('На числовой прямой',[mixed('Запиши координату точки смешанным числом.',13,5,{visual:M.ray(13,5,3),strict:true}),fraction('Запиши координату точки неправильной дробью.',11,4,{visual:M.ray(11,4,3),strict:true})]),
 grouping('Задачи',[B.stories[1],B.stories[14]]),grouping('Проверь запись',[B.errors[0],B.errors[1],B.errors[4]])],
 mixedOperations:[
 grouping('Одинаковые знаменатели',D.eligibility.slice(0,4)),
 ...MixedCourseParts.first.groups.map(g=>grouping(g.title,MixedCourseParts.first.practice[g.id])),
 {title:'Соедини пары',pairs:MixedCourseParts.first.pairs},
 grouping('Проверь запись',MixedCourseParts.first.audits),
 grouping('Задачи',MixedCourseParts.first.stories)],
 mixedAdvanced:[
 grouping('Нужен ли размен?',MixedCourseParts.second.decisions),
 ...MixedCourseParts.second.groups.map(g=>grouping(g.title,MixedCourseParts.second.practice[g.id])),
 {title:'Соедини пары',pairs:MixedCourseParts.second.pairs},
 grouping('Проверь запись',MixedCourseParts.second.audits),
 grouping('Задачи',MixedCourseParts.second.stories)]
 };
 const plan=plans[topic];window.reviewPlans=plans;document.getElementById('reviewDifficulty').textContent='Повторение по разделам. Выбирай нужный блок и работай со списком заданий.';
 const deck=document.getElementById('reviewDeck');deck.className='review-course';deck.innerHTML=`<nav class="review-course-nav" aria-label="Разделы повторения">${plan.map((g,i)=>`<a href="#review-block-${i}">${g.title}</a>`).join('')}</nav>${plan.map((g,i)=>`<section id="review-block-${i}" class="review-course-block"><h2>${g.title}</h2>${g.intro?`<p class="course-lead">${g.intro}</p>`:''}<div class="review-board"></div></section>`).join('')}`;
 plan.forEach((g,i)=>{const box=document.querySelector(`#review-block-${i} .review-board`);g.pairs?L.matching(box,g.pairs):L.list(box,g.tasks)});
};
