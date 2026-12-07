(() => {
'use strict';
const M=s=>s.split('=').map(RootMath.math).join(' <span class="equals">=</span> ');
const rows=[[3,-8,2],[-1,6,0],[1,0,-9],[5,0,0],[1,7,12],[3,-6,0],[-2,0,8],[1,0,0],[4,12,9],[1,-2,-8]];
const polynomial=([a,b,c])=>`${a}*x^2${b<0?'':'+'}${b}*x${c<0?'':'+'}${c}=0`;
// Display absent terms as absent, so students identify the zero coefficient themselves.
const clean=([a,b,c])=>`${a===1?'':a===-1?'-':a+'*'}x^2${b?(b<0?'-':'+')+(Math.abs(b)===1?'':Math.abs(b)+'*')+'x':''}${c?(c<0?'':'+')+c:''}=0`;
const choice=(q,ex,answer,options,note='')=>({q,ex,answer,options,note,kind:'choice'});
const number=(q,ex,answer,note='')=>({q,ex,answer,note,kind:'number'});
const roots=(ex,answer)=>({q:'Запиши все действительные корни',ex,answer,kind:'roots',note:'Разделяй корни точкой с запятой. Корень: sqrt(5) или √5. Если корней нет, напиши «нет».'});
const banks={
coeff:[['Все коэффициенты',rows.map(r=>({q:'Укажи a, b и c с их знаками',ex:clean(r),answer:r,kind:'coeff',note:'Если слагаемого нет, его коэффициент равен нулю.'}))],['Кто есть кто?',rows.slice(0,8).map((r,i)=>{const j=i%3;return number(['Найди старший коэффициент a','Найди второй коэффициент b','Найди свободный член c'][j],clean(r),r[j])})]],
types:[['Полное или неполное?',rows.map(r=>choice('Определи вид уравнения',clean(r),r[1]!==0&&r[2]!==0?'Полное':'Неполное',['Полное','Неполное']))],['Приведённое?',rows.map(r=>choice('Является ли уравнение приведённым?',clean(r),r[0]===1?'Да':'Нет',['Да','Нет'],'Смотри только на старший коэффициент a.'))],['Оба признака',rows.map(r=>choice('Выбери точное описание',clean(r),(r[0]===1?'Приведённое':'Неприведённое')+' · '+(r[1]&&r[2]?'полное':'неполное'),['Приведённое · полное','Приведённое · неполное','Неприведённое · полное','Неприведённое · неполное']))]],
incomplete:[['Выбери первый шаг',[choice('Как удобнее начать?','3*x^2-12=0','Выразить x²',['Выразить x²','Вынести x']),choice('Как удобнее начать?','2*x^2+7*x=0','Вынести x',['Выразить x²','Вынести x']),choice('Как удобнее начать?','-4*x^2+9=0','Выразить x²',['Выразить x²','Вынести x']),choice('Как удобнее начать?','5*x^2=10*x','Вынести x',['Выразить x²','Вынести x'],'Сначала перенеси всё в левую часть.')]],['Найди корни',[roots('x^2=16',['-4','4']),roots('3*x^2-15=0',['-sqrt(5)','sqrt(5)']),roots('4*x^2+3=0',[]),roots('2*x^2+6*x=0',['0','-3']),roots('5*x^2=0',['0']),roots('4*x^2-10*x=0',['0','5/2']),roots('x^2=0.49',['-0.7','0.7'])]]],
disc:[['Вычисли D',[[3,-4,-4],[1,-10,25],[3,2,5],[2,7,3],[4,-4,1],[-1,3,2]].map(r=>number('Вычисли дискриминант D',clean(r),r[1]**2-4*r[0]*r[2]))],['Сколько корней?',[[3,-4,-4],[1,-10,25],[3,2,5],[1,1,1],[-1,0,9],[3,6,3]].map(r=>{const d=r[1]**2-4*r[0]*r[2];return choice('Сколько различных действительных корней?',clean(r),d>0?'Два':d===0?'Один':'Ни одного',['Два','Один','Ни одного'])})],['Реши уравнение',[roots('3*x^2-4*x-4=0',['2','-2/3']),roots('x^2-10*x+25=0',['5']),roots('3*x^2+2*x+5=0',[]),roots('x^2-2*x-1=0',['1-sqrt(2)','1+sqrt(2)']),roots('2*x^2-7*x+3=0',['3','1/2'])]]],
square:[['Допиши квадрат',[[6,9],[8,16],[-10,25],[-4,4],[2,1],[-12,36]].map(([b,n])=>number('Какое число нужно добавить к x² + bx, чтобы получить квадрат двучлена?',`x^2${b<0?'':'+'}${b}*x`,n))],['Квадрат скобки',[roots('(x-4)^2=16',['0','8']),roots('(2*x+1)^2=25',['-3','2']),roots('(x+3)^2=0',['-3']),roots('(x-2)^2=-5',[]),roots('(x-1)^2=3',['1-sqrt(3)','1+sqrt(3)'])]]],
even:[['Найди k',[[3,-10,3],[5,12,4],[2,-6,-1],[1,10,7]].map(r=>number('Второй коэффициент b = 2k. Найди k',clean(r),r[1]/2))],['Вычисли D₁',[[3,-10,3],[5,12,4],[2,-6,-1],[1,10,7],[3,6,7]].map(r=>number('Вычисли D₁ = k² − ac',clean(r),(r[1]/2)**2-r[0]*r[2]))],['Найди корни',[roots('3*x^2-10*x+3=0',['3','1/3']),roots('x^2+6*x+9=0',['-3']),roots('2*x^2+4*x+5=0',[])]]],
vieta:[['Сумма корней',[[1,-8,15],[1,5,6],[2,-7,3],[3,6,-9]].map(r=>number('Найди сумму корней, не решая уравнение',clean(r),-r[1]/r[0]))],['Произведение корней',[[1,-8,15],[1,5,6],[2,-7,3],[3,6,-9]].map(r=>number('Найди произведение корней, не решая уравнение',clean(r),r[2]/r[0]))],['Подбери пару',[roots('x^2-8*x+15=0',['3','5']),roots('x^2+7*x+12=0',['-3','-4']),roots('x^2-3*x-10=0',['5','-2']),roots('x^2+2*x-24=0',['4','-6']),roots('x^2-x-30=0',['6','-5'])]]],
prepare:[['Приведи к виду ax² + bx + c = 0',[{q:'Раскрой скобки и назови a, b, c',ex:'(x+3)^2=4*x+12',answer:[1,2,-3],kind:'coeff'},{q:'Умножь обе части на 2 и назови a, b, c',ex:'(x^2-3)/2=2*x',answer:[1,-4,-3],kind:'coeff'},{q:'Перенеси всё влево и назови a, b, c',ex:'2*x^2=5*x+3',answer:[3,-4,-4],kind:'coeff'}]],['Реши после преобразования',[roots('(x+3)^2=4*x+12',['-3','1']),roots('(x^2-3)/2=2*x',['2-sqrt(7)','2+sqrt(7)']),roots('(x+1)^2=13-2*x',['2','-6']),roots('(x-3)*(x+3)=4*x+3',['6','-2'])]]]
};
// Additional cases contrast parity, coefficient signs, and all possible root counts.
banks.incomplete.push(['Сколько корней?',[
 choice('Сколько различных действительных корней?','-3*x^2+27=0','Два',['Два','Один','Ни одного']),
 choice('Сколько различных действительных корней?','5*x^2+15=0','Ни одного',['Два','Один','Ни одного']),
 choice('Сколько различных действительных корней?','-7*x^2=0','Один',['Два','Один','Ни одного']),
 choice('Сколько различных действительных корней?','4*x^2-9*x=0','Два',['Два','Один','Ни одного']),
 choice('Сколько различных действительных корней?','x^2/3=-2','Ни одного',['Два','Один','Ни одного']),
 choice('Сколько различных действительных корней?','0.5*x^2=8','Два',['Два','Один','Ни одного'])
]],['Дроби и отрицательные коэффициенты',[
 roots('x^2/4=9',['-6','6']),roots('-3*x^2+12=0',['-2','2']),roots('5*x^2-15=0',['-sqrt(3)','sqrt(3)']),
 roots('0.2*x^2-5=0',['-5','5']),roots('x^2/3-x/2=0',['0','3/2']),roots('-5*x^2-7*x=0',['0','-7/5']),
 roots('7*x^2+21=0',[]),roots('-9*x^2=0',['0']),roots('3*x^2=5*x',['0','5/3']),roots('2*x^2+5*x=0',['0','-5/2'])
]],['Найди ошибку',[
 choice('Ученик разделил на x и получил только x = 3. Что потеряно?','x^2-3*x=0','Корень 0',['Корень 0','Корень −3','Ничего']),
 choice('Ученик записал только x = 5. Что надо исправить?','x^2=25','Добавить x = −5',['Добавить x = −5','Убрать x = 5','Ничего']),
 choice('Ученик записал x = ±3. Верно ли?','x^2=-9','Нет: корней нет',['Нет: корней нет','Да','Нет: только x = 3']),
 choice('Ученик записал x = 0 или x = −4. Верно ли?','2*x^2+8*x=0','Да',['Да','Нет: только x = −4','Нет: только x = 0'])
]]);
banks.disc.push(['Знаки и коэффициенты',[
 ...[[3,-7,2],[-2,3,2],[5,6,1],[2,-4,5],[9,12,4],[-3,-8,-4],[1/2,-3,4],[3,-5,-2]].map(r=>number('Вычисли D. Подставляй отрицательные коэффициенты в скобках',clean(r),r[1]**2-4*r[0]*r[2]))
]],['Корни с радикалом',[
 roots('x^2-4*x+1=0',['2-sqrt(3)','2+sqrt(3)']),roots('2*x^2-2*x-1=0',['(1-sqrt(3))/2','(1+sqrt(3))/2']),
 roots('-x^2+3*x+1=0',['(3-sqrt(13))/2','(3+sqrt(13))/2']),roots('3*x^2+5*x+1=0',['(-5-sqrt(13))/6','(-5+sqrt(13))/6']),
 roots('4*x^2+4*x+1=0',['-1/2']),roots('2*x^2-4*x+5=0',[])
]],['Поймай ошибку в формуле',[
 choice('В формулу корней подставили b = 5. Какое b верно?','2*x^2-5*x+1=0','−5',['−5','5','2']),
 choice('Какой знаменатель должен быть в формуле корней?','3*x^2-7*x+2=0','6',['2','3','6']),
 choice('Получили D = 0. Что можно сказать?','x^2+6*x+9=0','Один различный корень',['Два различных корня','Один различный корень','Корней нет']),
 choice('Получили D = −7. Что делать дальше?','2*x^2+x+1=0','Записать: действительных корней нет',['Вычислить √7','Записать: действительных корней нет','Приравнять D к 0'])
]]);

for(const host of document.querySelectorAll('[data-trainer]')){
 const groups=banks[host.dataset.trainer];let group=0,index=0;const values=new Map(),solved=new Set();
 function draw(){const tasks=groups[group][1],t=tasks[index],key=group+':'+index;
 host.innerHTML=`<div class="practice-modes">${groups.map(([name],i)=>`<button data-mode="${i}" aria-pressed="${i===group}">${name}</button>`).join('')}</div><div class="numbers" aria-label="Номер задания">${tasks.map((_,i)=>`<button data-index="${i}" aria-current="${index===i}" aria-label="Задание ${i+1}${solved.has(group+':'+i)?', решено':''}">${i+1}${solved.has(group+':'+i)?' ✓':''}</button>`).join('')}</div><article class="focus-task"><p class="task-question">${t.q}</p><div class="big-equation">${M(t.ex)}</div>${t.kind==='choice'?`<div class="choices">${t.options.map((o,i)=>`<button data-choice="${i}">${o}</button>`).join('')}</div>`:`<form class="answer-form ${t.kind==='coeff'?'coefficients':''}">${t.kind==='coeff'?['a','b','c'].map((v,i)=>`<label class="c${v}">${v} = <input name="${v}" type="text" inputmode="decimal" autocomplete="off" aria-label="Коэффициент ${v}"></label>`).join(''):`<label>${t.kind==='roots'?'x =':'Ответ'} <input name="answer" type="text" autocomplete="off" aria-label="Ответ" placeholder="${t.kind==='roots'?'Все корни через ;':''}"></label>`}<button class="primary" type="submit">Проверить</button></form>`}${t.note?`<p class="task-note">${t.note}</p>`:''}<p class="feedback" aria-live="polite"></p></article><div class="practice-navigation"><button data-prev ${index===0?'disabled':''}>Назад</button><span>${index+1} из ${tasks.length}</span><button data-next ${index===tasks.length-1?'disabled':''}>Следующее</button></div>`;
 const feedback=ok=>{const el=host.querySelector('.feedback');el.className='feedback '+(ok?'ok':'bad');el.textContent=ok?'Верно. Переходи к следующему примеру.':'Пока не совпало. Проверь знаки и способ решения.';if(ok)solved.add(key);};
 host.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>{group=+b.dataset.mode;index=0;draw()});host.querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>{index=+b.dataset.index;draw()});host.querySelector('[data-prev]').onclick=()=>{index--;draw()};host.querySelector('[data-next]').onclick=()=>{index++;draw()};
 host.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{const ok=t.options[+b.dataset.choice]===t.answer;feedback(ok);b.setAttribute('aria-pressed',String(ok))});
 const form=host.querySelector('form');if(form){const inputs=[...form.querySelectorAll('input')];inputs.forEach(i=>{i.value='';i.oninput=()=>{values.set(key+':'+i.name,i.value);host.querySelector('.feedback').textContent=''}});form.onsubmit=e=>{e.preventDefault();const raw=inputs.map(i=>i.value.trim());if(raw.some(v=>v==='')){const el=host.querySelector('.feedback');el.className='feedback bad';el.textContent='Сначала запиши ответ во все поля.';return;}let ok=false;if(t.kind==='coeff')ok=raw.every((v,i)=>v!==''&&RootMath.equal(v,String(t.answer[i])));else if(t.kind==='number')ok=raw[0]!==''&&RootMath.equal(raw[0],String(t.answer));else if(t.answer.length===0)ok=/^(нет|корней нет|нет корней)$/i.test(raw[0]);else {const parts=raw[0].split(';').map(s=>s.trim()).filter(Boolean),used=new Set();ok=parts.length===t.answer.length&&parts.every(p=>{const j=t.answer.findIndex((a,i)=>!used.has(i)&&RootMath.equal(p,a));if(j<0)return false;used.add(j);return true})}feedback(ok)};}
 }draw();
}
})();
