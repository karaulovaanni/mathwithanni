(function(){
'use strict';const M=window.LetterMath;
// A simplified answer contains one term for each whole letter part.
function isCollected(source){try{const ast=M.parse(source),terms=[];function term(a){if(a.op==='num')return {c:a.v,k:'',n:1};if(a.op==='var')return {c:1,k:a.v,n:0};if(a.op==='neg'){const t=term(a.a);return {...t,c:-t.c};}if(a.op==='*'){const x=term(a.a),y=term(a.b);if(x.n+y.n>1)throw Error('Вычисли числовой коэффициент.');return {c:x.c*y.c,k:(x.k+y.k).split('').sort().join(''),n:x.n+y.n};}if(a.op==='/'){if(a.b.op!=='num'||a.b.v===0)throw Error('Нужен числовой делитель.');const x=term(a.a);return {...x,c:x.c/a.b.v,n:1};}if(a.op==='^'&&a.a.op==='var'&&a.n>1)return {c:1,k:a.a.v.repeat(a.n),n:0};throw Error('Вычисли действия внутри слагаемого.');}function split(a,sign=1){if(a.op==='+'||a.op==='-'){split(a.a,sign);split(a.b,sign*(a.op==='-'?-1:1));}else{const t=term(a);terms.push({...t,c:t.c*sign});}}split(ast);const seen=new Set();for(const t of terms){if(!Number.isFinite(t.c)||seen.has(t.k)||Math.abs(t.c)<1e-10&&(terms.length!==1||t.k!==''))return false;seen.add(t.k);}return true;}catch{return false;}}
window.LikeTerms={isCollected};
const D=window.LetterData,C=window.LetterContent,N=window.LetterNotebook;if(!D||!C||!N)return;
const F=s=>'<div class="formula">'+s.split('=').map(x=>M.fmt(x.trim())).join(' = ')+'</div>';
const example=(label,expr,caption)=>'<div class="single-example"><span class="mini-label">'+label+'</span>'+(expr.length>30?expr.split('=').map((part,i)=>'<div class="formula like-step">'+(i?'= ':'')+M.fmt(part.trim())+'</div>').join(''):F(expr))+'<p class="caption">'+caption+'</p></div>';
function bank(key,items){D.groups[key]=items.map((t,i)=>({...t,skill:key,id:key+'-'+i}));}
const choice=(expr,yes,why)=>({kind:'choice',prompt:'Можно ли объединить оба слагаемых в одно, сложив их коэффициенты?',expr,options:['Можно объединить','Нельзя объединить'],answer:yes?0:1,level:2,hints:['Сравни буквенную часть целиком, не только первую букву.'],why});
bank('like-identify',[
 choice('4a+7a',true,'В обоих слагаемых буквенная часть a. Числа перед ней можно сложить.'),
 choice('4a+7b',false,'Буквенные части a и b разные. Остаётся сумма двух слагаемых.'),
 choice('2ab+5a',false,'Буквенные части ab и a различаются: буква b есть только у первого слагаемого.'),
 choice('3ab+2ba',true,'ab и ba — одно произведение: от перестановки множителей оно не меняется.'),
 choice('6x+6',false,'У числа 6 нет буквенной части x. Коэффициенты этих слагаемых объединять нельзя.')
]);
const combine=(expr,answer,why,level=2)=>({kind:'expr',prompt:'Упрости: объедини слагаемые с одинаковой буквенной частью.',expr,answer,collected:true,level,hints:['Отметь одинаковые буквенные части вместе со знаками перед слагаемыми.','Вычисли коэффициенты. Каждую буквенную часть запиши один раз, числа собери отдельно.'],why});
bank('like-basic',[
 combine('14k+9k','23k','14 + 9 = 23; буквенная часть k сохраняется.'),
 combine('35k-k','34k','У одиночной k коэффициент 1: 35 − 1 = 34.'),
 combine('a+8a','9a','a — это 1a. Складываем 1 и 8.'),
 combine('12m-5m+m','8m','Коэффициенты считаем вместе со знаками: 12 − 5 + 1 = 8.'),
 combine('6t-6t','0','Одинаковые выражения взаимно вычитаются: остаётся число 0.')
]);
bank('like-groups',[
 combine('7a+4b+2a','9a+4b','Объединили только 7a и 2a. Слагаемое 4b сохраняется.'),
 combine('9x+6-4x+3','5x+9','Слагаемые с x дают 5x; числа 6 и 3 дают 9.'),
 combine('6a+3b-2a+5b+7','4a+8b+7','Отдельно собраны a, b и число 7.',3),
 combine('2.4m+1.6m-0.5m','3.5m','2,4 + 1,6 − 0,5 = 3,5.',3),
 combine('(3/4)t+(1/2)t-(1/4)t','t','3/4 + 1/2 − 1/4 = 1. Коэффициент 1 можно не писать.',3),
 combine('3ab+4a+2ab','5ab+4a','Буквенная часть ab отличается от a. Объединяются только 3ab и 2ab.',3)
]);
const error=(shown,correct,answer,why)=>({kind:'error',prompt:'Проверь упрощение. Если есть ошибка, запиши правильное выражение.',shown,correct,answer,collected:true,level:2,hints:['Проверь: одинаковы ли буквенные части? Не потерялась ли буква?'],why});
bank('like-terms',[
 error('5a+2b=7ab',false,'5a+2b','Буквенные части a и b различаются. Умножение букв не заменяет сложение слагаемых.'),
 error('9x-x=9',false,'8x','Вычитается 1x, а не число 1. 9x − 1x = 8x.'),
 error('3m+4m=7m',true,'7m','Коэффициенты сложены, общая буквенная часть сохранена.'),
 error('4a+3+2a=9a',false,'6a+3','Число 3 нельзя присоединять к коэффициенту при a.'),
 error('a+a=a*a',false,'2a','Два одинаковых слагаемых дают 2a. Сложение и умножение — разные действия.')
]);
D.skills['like-identify']='Сравниваем буквенные части';D.skills['like-basic']='Складываем и вычитаем коэффициенты';D.skills['like-groups']='Собираем группы';D.skills['like-terms']='Сложение и вычитание';
D.topicSkills[1].push('like-identify','like-basic','like-groups','like-terms');
const tiles=Array.from({length:4},(_,i)=>'<rect x="'+(30+i*54)+'" y="30" width="44" height="44" rx="8" fill="#c7b4df"/><text x="'+(52+i*54)+'" y="59">a</text>').join('')+'<text x="263" y="61" class="sign">+</text>'+Array.from({length:3},(_,i)=>'<rect x="'+(300+i*54)+'" y="30" width="44" height="44" rx="8" fill="#c7b4df"/><text x="'+(322+i*54)+'" y="59">a</text>').join('')+'<text x="490" y="61" class="sign">=</text><text x="555" y="61" class="answer">7a</text><text x="135" y="106" class="tile-label">4 группы по a</text><text x="378" y="106" class="tile-label">3 группы по a</text>';
const body='<div class="brief-rule"><p>В одно слагаемое объединяем <strong>только слагаемые с одинаковой буквенной частью</strong>. Складываем или вычитаем их коэффициенты, а буквенную часть сохраняем.</p></div>'+ 
'<p class="caption">Числовой множитель перед буквами — <strong>коэффициент</strong>. В 5a это 5, а буквенная часть — a. Слагаемые с одинаковой буквенной частью называют <strong>подобными</strong>.</p><div class="like-contrast"><div><span class="mini-label">Одинаковая буквенная часть</span>'+F('5a+3a=8a')+'<p>Пять групп по a и ещё три такие же группы — восемь групп по a.</p></div><div><span class="mini-label">Разные буквенные части</span>'+F('5a+3b')+'<p>a и b — разные буквенные части. Сохраняем два слагаемых.</p></div></div>'+ 
'<p class="caption"><strong>Сложить как сумму можно любые слагаемые.</strong> Но объединить их в одно по правилу коэффициентов — только при одинаковой буквенной части.</p>'+ 
'<div class="like-whole"><p>Сравниваем буквенную часть целиком:</p>'+F('2ab+5ab=7ab')+'<p><span class="like-letter">ab</span> и <span class="like-letter">a</span> — разные части. В записи 2ab + 5a объединять коэффициенты нельзя. А ab и ba — одна буквенная часть: ab = ba.</p></div>'+ 
'<div data-practice="like-identify"></div>'+ 
'<h3 class="like-subheading">Почему складываем числа перед буквой</h3><div class="like-tiles"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 125" role="img" aria-label="Четыре одинаковые группы a и ещё три группы a: всего семь групп a">'+tiles+'</svg></div>'+ 
example('Сложение','4a+3a=(4+3)*a=7a','Одинаковый множитель a сохраняется. Это распределительное свойство умножения, записанное справа налево.')+ 
example('Вычитание','11x-4x=(11-4)*x=7x','Из одиннадцати одинаковых групп убрали четыре — осталось семь.')+ 
'<div class="like-small-rules"><div>'+F('a=1a')+'<p>Если числа перед буквой нет, коэффициент равен 1.</p></div><div>'+F('6t-6t=0')+'<p>Если коэффициенты взаимно вычлись, остаётся 0.</p></div></div><div data-practice="like-basic"></div>'+ 
'<h3 class="like-subheading">Каждую буквенную часть собираем отдельно</h3>'+ 
example('Несколько групп','4a+2b+7a-b+5=(4+7)*a+(2-1)*b+5=11a+b+5','Слагаемые с a собрали в одну группу, с b — в другую. Число 5 осталось отдельно. Знак перед слагаемым учитываем вместе с коэффициентом.')+ 
'<div data-practice="like-groups"></div>'+ 
'<h3 class="like-subheading">Проверь: нельзя менять сложение на умножение</h3>'+ 
'<div class="like-counter"><p>Запись <strong>5a + 3b = 8ab</strong> неверна как общее правило. Проверим при a = 2, b = 3:</p>'+F('5*2+3*3=19')+F('8*2*3=48')+'<p>19 и 48 — разные числа. Значит, такой заменой мы изменили выражение.</p></div>'+ 
'<p class="caption">Подобные слагаемые могут иметь разные коэффициенты. Важно совпадение всей буквенной части.</p>';
C[1].sections.push(['like-terms','Сложение и вычитание с одинаковой буквенной частью',body]);
for(const [i,set] of N[1].entries())set.push(i===0?['Упрости: 18a − 7a + a; 5x + 2y + 4x; 3,2m + 0,8m − m.','']:['Объясни, что можно объединить: 7ab + 2ba; 7ab + 2a; 7a + 2. Исправь запись 6x + 4 = 10x.','']);
})();
