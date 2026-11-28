/* Lesson first; focused practice afterwards. */
(()=>{
 const M=MixedModels,L=LessonBoard,D=FractionLessonData,B=MixedBanks,V=MixedLessonVisuals,host=document.getElementById('mixedOperationsLesson');
 const section=(id,title,nav,body)=>`<section id="${id}" data-nav="${nav}" class="course-section"><h2>${title}</h2>${body}</section>`;
 host.innerHTML=D.groups.map(g=>section('mixedOperations-'+g.id,g.title,g.nav,`<p class="course-lead">${g.note}</p><div class="course-case-tabs" id="courseTabs-${g.id}"></div><div id="courseCase-${g.id}"></div>`)).join('')
 +section('mixedOperations-practice','Тренировка','Тренировка',`<div id="courseTrainingModes" class="tap-choices"></div><div id="courseTrainingDeck"></div>`)
 +section('mixedOperations-rule','Проверь знаменатели','Знаменатели',`<div id="mixedRuleDeck"></div>`)
 +section('mixedOperations-matching','Соедини пример и результат','Соедини',`<div id="courseMatching"></div>`)
 +section('mixedOperations-stories','Задачи','Задачи',`<div id="courseStories"></div>`)
 +section('mixedOperations-audits','Проверь запись','Проверка',`<div id="courseAudits"></div>`)
 +section('mixedOperations-notebook','Реши в тетради','В тетрадь',`<ol class="notebook">${[
 `Вычисли: ${M.mixed(6,4,11)} + 7; 9 + ${M.mixed(2,5,11)}.`,
 `Вычисли: ${M.mixed(5,3,10)} + ${M.frac(4,10)}; ${M.frac(2,7)} + ${M.mixed(8,1,7)}.`,
 `Найди сумму: ${M.mixed(7,2,13)} + ${M.mixed(4,5,13)}.`,
 `Вычисли: ${M.mixed(14,2,9)} − 8; ${M.mixed(6,7,11)} − ${M.frac(7,11)}.`,
 `Найди разность: ${M.mixed(12,8,11)} − ${M.mixed(4,3,11)}.`,
 `Выдели целое в ответе: ${M.mixed(5,8,9)} + ${M.mixed(2,5,9)}; ${M.mixed(7,4,11)} + ${M.frac(7,11)}.`,
 `Разменяй целое: ${M.mixed(9,2,13)} − ${M.mixed(3,8,13)}; 13 − ${M.mixed(5,4,9)}.`,
 `Вычисли: 6 − ${M.frac(4,10)}; ${M.mixed(4,2,11)} − ${M.frac(9,11)}.`,
 `В первый день прошли ${M.mixed(5,7,10)} км, во второй — ${M.mixed(2,6,10)} км. Сколько прошли за два дня?`,
 `От ленты длиной ${M.mixed(8,2,7)} м отрезали ${M.mixed(3,5,7)} м. Сколько метров осталось?`,
 `Составь свой пример на сложение с выделением целого и свой пример на вычитание с разменом. Реши их.`
 ].map(x=>`<li>${x}</li>`).join('')}</ol>`);

 D.groups.forEach(g=>{
  let current=0;const tabs=document.getElementById('courseTabs-'+g.id),card=document.getElementById('courseCase-'+g.id);
  tabs.innerHTML=g.cases.map((c,i)=>`<button data-case="${i}" aria-pressed="${i===0}">${c[0]}</button>`).join('');
  function draw(){const [title,t,practice]=g.cases[current];card.innerHTML=`<article class="course-example"><h3>${title}</h3>${M.eq(L.expression(t)+' = ?')}<details class="course-model-toggle"><summary>Посмотреть на долях</summary><div class="course-cake-model"></div></details><details class="course-solution"><summary>Решение по действиям</summary>${L.steps(t)}</details><details class="course-self"><summary>Попробуй самостоятельно</summary><div class="course-self-board"></div></details></article>`;V.mount(card.querySelector('.course-cake-model'),t);L.list(card.querySelector('.course-self-board'),practice.map(x=>({...x,solution:L.steps(x)})));tabs.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.case===current)))}
  tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{current=+b.dataset.case;draw()});draw();
 });
 const all=D.groups.flatMap(g=>D.practice[g.id]);
 const modeBanks={add:[...D.practice.add,...D.practice.carry],subtract:[...D.practice.subtract,...D.practice.borrow],mix:all};
 fractionChoices(document.getElementById('courseTrainingModes'),[['add','Сложение'],['subtract','Вычитание'],['mix','Все случаи']],mode=>typesPractice(document.getElementById('courseTrainingDeck'),modeBanks[mode]));document.querySelector('#courseTrainingModes button').setAttribute('aria-pressed','true');typesPractice(document.getElementById('courseTrainingDeck'),modeBanks.add);
 typesPractice(document.getElementById('mixedRuleDeck'),D.eligibility);
 L.matching(document.getElementById('courseMatching'),D.pairs);
 typesPractice(document.getElementById('courseStories'),[B.opStories[0],B.opStories[1],B.opStories[12],B.opStories[15]].map(t=>({...t,level:1,visual:''})));
 typesPractice(document.getElementById('courseAudits'),[B.opErrors[0],B.opErrors[1],B.opErrors[4],B.opErrors[7]].map(t=>({...t,level:1})));
 // Understanding the notation comes before either conversion algorithm.
 const ray=document.getElementById('mixed-ray');document.getElementById('mixed-parts').after(ray);
 const notation=document.createElement('section');notation.id='mixed-notation';notation.dataset.nav='Запись числа';notation.innerHTML='<h2>Целое и дробь — одно число</h2>'+V.intro()+'<div id="mixedNotationDeck"></div>';document.getElementById('mixed-meaning').after(notation);
 typesPractice(document.getElementById('mixedNotationDeck'),[[3,2,7],[5,4,9],[1,5,8],[4,1,6],[7,3,11],[2,5,12]].map(([w,n,d],i)=>i%2?{kind:'mixed',answer:[w*d+n,d],q:`Запиши смешанным числом.${M.eq(`${w} + ${M.frac(n,d)}`)}`}:{kind:'choice',instant:true,answer:0,options:[`${w} + ${M.frac(n,d)}`,`${w} · ${M.frac(n,d)}`,M.frac(w+n,d)],q:`Какая сумма равна числу?${M.eq(M.mixed(w,n,d))}`}));
 const recipes=[['mixed-extract','Раздели числитель на знаменатель с остатком. Частное — целая часть, остаток — числитель. Знаменатель тот же.',M.eq('17 : 5 = 3 (ост. 2)',`${M.frac(17,5)} = ${M.mixed(3,2,5)}`)],['mixed-pack','Целую часть умножь на знаменатель, прибавь числитель. Получится новый числитель; знаменатель оставь прежним.',M.eq(M.mixed(3,2,5),M.frac(`${M.whole(3)} · 5 + 2`,5),M.frac(17,5))]];
 recipes.forEach(([id,text,example])=>document.getElementById(id).querySelector('h2').insertAdjacentHTML('afterend',`<details open class="conversion-recipe"><summary>Как переводить</summary><p>${text}</p>${example}</details>`));
 window.dispatchEvent(new Event('hashchange'));window.refreshFractionOutline?.();
})();
