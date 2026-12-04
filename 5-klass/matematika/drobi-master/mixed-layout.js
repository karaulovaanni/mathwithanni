/* Clear lesson boundaries, following the first two fraction lessons. */
(()=>{
 const configs=[['mixedLesson','05','Смешанные числа','Целые и доли, запись числа и два способа перевода.',[
 ['mixed-meaning','Понимаем число','Модели и части числа'],['mixed-conversion','Переводим','В смешанное и обратно'],['mixed-ray','На прямой','Читаем и отмечаем'],['mixed-stories','Решаем задачи','Применяем изученное']]],
 ['mixedOperationsLesson','06 · часть 1','Сложение и вычитание смешанных чисел','Сложение с выделением целого. Вычитание — пока без размена.',[
 ['mixedOperations-add','Сложение','Целые к целым, доли к долям'],['mixedOperations-carry','Новое целое','Собираем из долей'],['mixedOperations-subtract','Вычитание','Когда долей хватает'],['mixedOperations-practice','Тренировка','Все случаи первой части']]],
 ['mixedAdvancedLesson','07 · часть 2','Вычитание с разменом целого','Из натурального и смешанного числа. Знаменатели остаются одинаковыми.',[
 ['mixedAdvanced-natural','Из натурального','Дробь и смешанное число'],['mixedOperations-borrow','Размен','Когда долей не хватает'],['mixedAdvanced-chain','Несколько действий','Смешанные числа и дроби'],['mixedAdvanced-stories','Задачи','Составляем выражения']]]];
 const names={
 'mixedAdvanced-natural':['Из натурального числа','Разбираем и пробуем','blue'],
 'mixedAdvanced-chain':['Несколько действий','Пример и практика','rose'],
 'mixedAdvanced-decide':['Выбираем способ','Нужен ли размен?','blue'],
 'mixedAdvanced-practice':['Вся вторая часть','Общая тренировка','green'],
 'mixedAdvanced-rule':['Проверяем условие','Знаменатели','green'],
 'mixedAdvanced-matching':['Находим равные значения','Соедини пары','green'],
 'mixedAdvanced-audits':['Проверяем решение','Есть ли ошибка?','rose'],
 'mixedAdvanced-notebook':['Самостоятельная работа','В тетрадь','white'],
 'mixedAdvanced-stories':['Применяем все способы','Задачи','rose'],
 'mixed-meaning':['Понимаем смешанное число','Модель','blue'], 'mixed-notation':['Запись смешанного числа','Пример и практика','blue'],
 'mixed-pictures':['Читаем рисунки','Тренажёр','blue'],'mixed-parts':['Части числа','Тренажёр','blue'],'mixed-ray':['Числовая прямая','Модель и тренажёр','blue'],
 'mixed-sort':['Различаем записи чисел','Игра','rose'],'types-whole':['Готовимся к переводу','Модель и тренажёр','rose'],
 'mixed-conversion':['Из неправильной дроби в смешанное','Модель по шагам','rose'],'mixed-extract':['Выделяем целую часть','Тренажёр','rose'],
 'mixed-improper':['Из смешанного в неправильную дробь','Модель по шагам','rose'],'mixed-pack':['Записываем неправильной дробью','Тренажёр','rose'],
 'mixed-practice':['Вся тема вместе','Общая тренировка','green'],
 'mixed-stories':['Применяем смешанные числа','Задачи','green'],'mixed-errors':['Проверяем рассуждение','Есть ли ошибка?','green'],'mixed-notebook':['Самостоятельная работа','В тетрадь','white'],
 'mixedOperations-add':['Сложение','Разбираем и пробуем','blue'],'mixedOperations-subtract':['Вычитание без размена','Разбираем и пробуем','blue'],
 'mixedOperations-carry':['Собираем новое целое','Следующий шаг','rose'],'mixedOperations-borrow':['Размениваем целое','Следующий шаг','rose'],
 'mixedOperations-practice':['Все изученные случаи','Общая тренировка','green'],'mixedOperations-rule':['Одинаковые знаменатели','Проверяем правило','green'],
 'mixedOperations-matching':['Находим равные значения','Соедини пары','green'],'mixedOperations-stories':['Применяем действия','Задачи','rose'],
 'mixedOperations-audits':['Проверяем решение','Есть ли ошибка?','rose'],'mixedOperations-notebook':['Самостоятельная работа','В тетрадь','white']};
 // One combined rehearsal before the word problems, with the same familiar task controls.
 const combined=document.createElement('section');combined.id='mixed-practice';combined.dataset.nav='Тренировка';combined.innerHTML='<h2>Общая тренировка</h2><p class="mixed-training-note">Рисунки, части числа, переводы и координаты.</p><div id="mixedCombinedModes" class="tap-choices"></div><div id="mixedCombinedDeck"></div>';document.getElementById('mixed-stories').before(combined);
 const B=MixedBanks,pools={pictures:B.pictures.slice(0,3),parts:[B.parts[0],B.parts[1],B.parts[3]],convert:[...B.toMixed.slice(0,3),...B.toFraction.slice(0,3)],line:B.line.slice(0,3)};pools.all=Object.values(pools).flat();
 fractionChoices(document.getElementById('mixedCombinedModes'),[['all','Вся тема'],['pictures','Рисунки'],['parts','Части числа'],['convert','Переводы'],['line','Прямая']],v=>typesPractice(document.getElementById('mixedCombinedDeck'),pools[v]));document.querySelector('#mixedCombinedModes button').setAttribute('aria-pressed','true');typesPractice(document.getElementById('mixedCombinedDeck'),pools.all);
 configs.forEach(([id,no,title,note,links])=>{
 const panel=document.getElementById(id);panel.classList.add('mixed-designed');
 const heading=document.createElement('div');heading.className='mixed-topic-cover';heading.innerHTML=`<span class="section-label">Тема ${no}</span><h1>${title}</h1><p>${note}</p><nav class="mixed-route" aria-label="Разделы темы ${no}">${links.map(([href,label,caption])=>`<a href="#${href}"><b>${label}</b><span>${caption}</span></a>`).join('')}</nav>`;if(id==='mixedOperationsLesson')heading.insertAdjacentHTML('beforeend','<a class="split-part-link" href="#mixedAdvanced">Часть 2 · Вычитание с разменом целого</a>');if(id==='mixedAdvancedLesson')heading.insertAdjacentHTML('beforeend','<a class="split-part-link" href="#mixedOperations">Часть 1 · Сложение и вычитание без размена</a>');panel.prepend(heading);
 panel.querySelectorAll(':scope > section').forEach(s=>{const meta=names[s.id];if(!meta)return;const [name,kind,tone]=meta;s.classList.add('mixed-block');s.dataset.tone=tone;const title=s.querySelector(':scope > h2');if(!title)return;
 const head=document.createElement('div');head.className='mixed-block-heading';head.innerHTML=`<span class="mixed-section-label">${name}</span><span class="mixed-section-kind">${kind}</span>`;s.prepend(head);
 });
 });
 // A topic switch must show the beginning of the new lesson, not an old scroll position.
 window.refreshFractionOutline?.();
 let scheduled=false;function highlight(){scheduled=false;const panel=document.querySelector('.mixed-designed:not([hidden])');document.querySelectorAll('.lesson-outline a[aria-current]').forEach(a=>a.removeAttribute('aria-current'));if(!panel)return;const sections=[...panel.querySelectorAll(':scope > section')],line=innerHeight*.28;const current=sections.filter(s=>s.getBoundingClientRect().top<=line).pop()||sections[0];if(current)document.querySelector(`.lesson-outline a[href="#${current.id}"]`)?.setAttribute('aria-current','location');}
 function schedule(){if(!scheduled){scheduled=true;requestAnimationFrame(highlight)}}addEventListener('scroll',schedule,{passive:true});addEventListener('hashchange',schedule);schedule();
})();
