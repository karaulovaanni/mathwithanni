/* Two coherent lessons: addition/basic subtraction, then exchanging a whole. */
(()=>{
 const M=MixedModels,L=LessonBoard,D=FractionLessonData,B=MixedBanks,V=MixedLessonVisuals,P=MixedCourseParts;
 const section=(id,title,nav,body)=>`<section id="${id}" data-nav="${nav}" class="course-section"><h2>${title}</h2>${body}</section>`;
 const notes1=[
 `Вычисли: ${M.mixed(6,4,11)} + 7; 9 + ${M.mixed(2,5,11)}.`,
 `Найди суммы: ${M.mixed(5,3,10)} + ${M.frac(4,10)}; ${M.frac(2,7)} + ${M.mixed(8,1,7)}.`,
 `Вычти: ${M.mixed(12,8,11)} − ${M.mixed(4,3,11)}; ${M.mixed(14,2,9)} − 8.`,
 `Вычисли: ${M.mixed(6,7,11)} − ${M.frac(7,11)}; ${M.mixed(4,3,8)} − ${M.mixed(4,3,8)}.`,
 `Выдели целое в сумме: ${M.mixed(5,8,9)} + ${M.mixed(2,5,9)}; ${M.mixed(7,4,11)} + ${M.frac(7,11)}.`,
 `Составь две разные суммы смешанных чисел со знаменателем 7, равные 6.`,
 `Проверь, верна ли запись: ${M.mixed(4,5,8)} − ${M.frac(5,8)} = 4. Объясни.`];
 const notes2=[
 `Вычисли: 6 − ${M.frac(4,10)}; 1 − ${M.frac(7,12)}; 9 − ${M.frac(8,13)}.`,
 `Вычисли: 13 − ${M.mixed(5,4,9)}; 8 − ${M.mixed(3,5,11)}.`,
 `Разменяй одно целое: ${M.mixed(9,2,13)} − ${M.mixed(3,8,13)}; ${M.mixed(4,2,11)} − ${M.frac(9,11)}.`,
 `Вычисли по порядку: ${M.mixed(3,4,9)} + ${M.frac(5,9)} − ${M.mixed(1,7,9)}.`,
 `Найди значение: 7 − (${M.mixed(2,3,8)} + ${M.frac(4,8)}).`,
 `Вставь пропуск: ${M.mixed(4,2,7)} = 3 + ${M.frac('□',7)}. Объясни, почему число не изменилось.`,
 `Составь пример, где нужно разменять целое, и похожий пример, где размен не нужен. Реши оба.`];
 function build(id,data,advanced){
 const prefix=advanced?'mixedAdvanced':'mixedOperations',host=document.getElementById(id);
 const rule=g=>g.rule||(g.id==='add'?'Целые складываем с целыми, дробные части — с дробными.':g.id==='carry'?'Из неправильной дробной части выделяем целое и прибавляем к целым.':'Вычитаем целые части и дробные части отдельно.');
 const formula=g=>g.id==='natural'?M.eq('1',M.frac(5,5)):g.id==='borrow'?M.eq(M.mixed(3,1,5),`2 + ${M.frac(6,5)}`):'';
 host.innerHTML=data.groups.map(g=>section(advanced&&g.id==='borrow'?'mixedOperations-borrow':prefix+'-'+g.id,g.title,g.nav,`<div class="split-rule"><p>${rule(g)}</p>${formula(g)}</div><p class="course-lead">${g.note}</p><div class="course-case-tabs" id="${prefix}Tabs-${g.id}"></div><div id="${prefix}Case-${g.id}"></div>`)).join('')
 +(advanced?section(prefix+'-decide','Нужен ли размен?','Выбери способ',`<div id="${prefix}DecisionDeck"></div>`):'')
 +section(prefix+'-practice','Общая тренировка','Тренировка',`<div id="${prefix}TrainingModes" class="tap-choices"></div><div id="${prefix}TrainingDeck"></div>`)
 +section(prefix+'-rule','Проверь знаменатели','Знаменатели',`<div id="${prefix}RuleDeck"></div>`)
 +section(prefix+'-matching','Соедини пример и результат','Соедини',`<div id="${prefix}Matching"></div>`)
 +section(prefix+'-audits','Проверь запись','Проверка',`<div id="${prefix}Audits"></div>`)
 +section(prefix+'-notebook','Реши в тетради','В тетрадь',`<ol class="notebook">${(advanced?notes2:notes1).map(x=>`<li>${x}</li>`).join('')}</ol>`)
 +section(prefix+'-stories','Задачи','Задачи',`<p class="course-lead">Составь выражение по условию и найди ответ.</p><div id="${prefix}Stories"></div>`);
 data.groups.forEach(g=>{
 let current=0;const tabs=document.getElementById(prefix+'Tabs-'+g.id),card=document.getElementById(prefix+'Case-'+g.id);
 tabs.innerHTML=g.cases.map((c,i)=>`<button data-case="${i}" aria-pressed="${i===0}">${c[0]}</button>`).join('');
 function draw(){const [title,t,practice]=g.cases[current];if(advanced&&!t.chain){const sec=document.getElementById(g.id==='borrow'?'mixedOperations-borrow':prefix+'-'+g.id),box=sec.querySelector('.split-rule .mx-equation'),{A,d}=t.meta;if(box)box.outerHTML=g.id==='natural'?M.eq('1',M.frac(d,d)):M.eq(M.from(A,d),`${Math.floor(A/d)-1} + ${M.frac(d+A%d,d)}`)}card.innerHTML=`<article class="course-example"><h3>${title}</h3>${M.eq((t.chain?t.expression:L.expression(t))+' = ?')}${!t.chain?'<details class="course-model-toggle"><summary>Посмотреть на долях</summary><div class="course-cake-model"></div></details>':''}<details class="course-solution"><summary>Решение по действиям</summary>${t.chain?t.solution:L.steps(t)}${advanced&&!t.chain?'<p class="cake-caption">Проверяем вычитание сложением.</p>'+M.eq(`${M.from(...t.answer)} + ${M.from(t.meta.B,t.meta.d)}`,M.from(t.meta.A,t.meta.d)):''}</details><details class="course-self"><summary>Попробуй самостоятельно</summary><div class="course-self-board"></div></details></article>`;if(!t.chain)V.mount(card.querySelector('.course-cake-model'),t);L.list(card.querySelector('.course-self-board'),practice.map(x=>({...x,solution:x.chain?x.solution:L.steps(x)})));tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.case===current)))}
 tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{current=+b.dataset.case;draw()});draw();
 });
 const banks=advanced?{natural:data.practice.natural,borrow:data.practice.borrow,chain:data.practice.chain}: {add:[...data.practice.add,...data.practice.carry],subtract:data.practice.subtract};banks.all=data.groups.flatMap(g=>data.practice[g.id]);
 const modes=advanced?[['natural','Из натурального'],['borrow','С разменом'],['chain','Несколько действий'],['all','Все случаи']]:[['add','Сложение'],['subtract','Без размена'],['all','Все случаи']];
 fractionChoices(document.getElementById(prefix+'TrainingModes'),modes,key=>typesPractice(document.getElementById(prefix+'TrainingDeck'),banks[key]));document.querySelector('#'+prefix+'TrainingModes button').setAttribute('aria-pressed','true');typesPractice(document.getElementById(prefix+'TrainingDeck'),banks[modes[0][0]]);
 typesPractice(document.getElementById(prefix+'RuleDeck'),D.eligibility);L.matching(document.getElementById(prefix+'Matching'),data.pairs);typesPractice(document.getElementById(prefix+'Stories'),data.stories);typesPractice(document.getElementById(prefix+'Audits'),data.audits);if(advanced)typesPractice(document.getElementById(prefix+'DecisionDeck'),data.decisions);
 if(!advanced){
 const aliases={'courseTrainingModes':prefix+'TrainingModes','courseTrainingDeck':prefix+'TrainingDeck','courseMatching':prefix+'Matching','courseStories':prefix+'Stories','courseAudits':prefix+'Audits','mixedRuleDeck':prefix+'RuleDeck'};
 data.groups.forEach(g=>{aliases['courseTabs-'+g.id]=prefix+'Tabs-'+g.id;aliases['courseCase-'+g.id]=prefix+'Case-'+g.id});
 Object.entries(aliases).forEach(([old,id])=>{const a=document.createElement('span');a.id=old;a.className='legacy-course-anchor';document.getElementById(id).before(a)});
 }
 }
 build('mixedOperationsLesson',P.first,false);build('mixedAdvancedLesson',P.second,true);
 ['Tabs','Case'].forEach(kind=>{const a=document.createElement('span');a.id='course'+kind+'-borrow';a.className='legacy-course-anchor';document.getElementById('mixedAdvanced'+kind+'-borrow').before(a)});
 // Understanding the notation comes before either conversion algorithm.
 const ray=document.getElementById('mixed-ray');document.getElementById('mixed-parts').after(ray);
 const notation=document.createElement('section');notation.id='mixed-notation';notation.dataset.nav='Запись числа';notation.innerHTML='<h2>Целое и дробь — одно число</h2>'+V.intro()+'<div id="mixedNotationDeck"></div>';document.getElementById('mixed-meaning').after(notation);
 typesPractice(document.getElementById('mixedNotationDeck'),[[3,2,7],[5,4,9],[1,5,8],[4,1,6],[7,3,11],[2,5,12]].map(([w,n,d],i)=>i%2?{kind:'mixed',answer:[w*d+n,d],q:`Запиши смешанным числом.${M.eq(`${w} + ${M.frac(n,d)}`)}`}:{kind:'choice',instant:true,answer:0,options:[`${w} + ${M.frac(n,d)}`,`${w} · ${M.frac(n,d)}`,M.frac(w+n,d)],q:`Какая сумма равна числу?${M.eq(M.mixed(w,n,d))}`}));
 const recipes=[['mixed-extract','Раздели числитель на знаменатель с остатком. Частное — целая часть, остаток — числитель. Знаменатель тот же.',M.eq('17 : 5 = 3 (ост. 2)',`${M.frac(17,5)} = ${M.mixed(3,2,5)}`)],['mixed-pack','Целую часть умножь на знаменатель, прибавь числитель. Получится новый числитель; знаменатель оставь прежним.',M.eq(M.mixed(3,2,5),M.frac(`${M.whole(3)} · 5 + 2`,5),M.frac(17,5))]];
 recipes.forEach(([id,text,example])=>document.getElementById(id).querySelector('h2').insertAdjacentHTML('afterend',`<details open class="conversion-recipe"><summary>Как переводить</summary><p>${text}</p>${example}</details>`));
 window.dispatchEvent(new Event('hashchange'));window.refreshFractionOutline?.();
})();
