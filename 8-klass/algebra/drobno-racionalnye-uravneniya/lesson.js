(()=>{'use strict';const T=window.RATIONAL_TASKS,R=window.RootMath;const m=s=>R.math(s);const eq=s=>s.split('=').map(m).join('<span class="equals"> = </span>');const esc=s=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
document.querySelectorAll('[data-formula]').forEach(n=>n.innerHTML=eq(n.dataset.formula));
function open(id){if(!document.getElementById('tab-'+id))id='warmup';document.querySelectorAll('[data-tab]').forEach(b=>{let yes=b.dataset.tab===id;b.setAttribute('aria-selected',yes);b.tabIndex=yes?0:-1;document.getElementById(b.dataset.tab).hidden=!yes;});}open(location.hash.slice(1));window.addEventListener('hashchange',()=>open(location.hash.slice(1)));document.querySelectorAll('[data-tab]').forEach((b,i,a)=>{b.onclick=()=>{location.hash=b.dataset.tab;open(b.dataset.tab);};b.onkeydown=e=>{if(['ArrowRight','ArrowLeft','Home','End'].includes(e.key)){e.preventDefault();let j=e.key==='Home'?0:e.key==='End'?a.length-1:(i+(e.key==='ArrowRight'?1:-1)+a.length)%a.length;a[j].click();a[j].focus();}};});
const steps={numbers:['Числовой знаменатель 3.',['(x-2)/3=4','× 3','Умножаем обе части на 3.'],['3*((x-2)/3)=3*4','','Сокращаем числовой знаменатель.'],['x-2=12','+ 2','Прибавляем 2 к обеим частям.'],['x=14','','Проверка: (14 − 2) / 3 = 4.']],twoNumbers:['Общий знаменатель — 6.',['(x-1)/2+x/3=2','× 6','Домножаем каждое слагаемое и правую часть.'],['6*((x-1)/2)+6*(x/3)=6*2','','Сокращаем знаменатели.'],['3*(x-1)+2*x=12','','Раскрываем скобки и приводим подобные.'],['5*x-3=12','+ 3','Прибавляем 3 к обеим частям.'],['5*x=15',': 5','Делим обе части на 5.'],['x=3','','Проверка: 1 + 1 = 2.']],one:['ОДЗ: x ≠ 1.',['10/(x-1)=5','× (x − 1)','На ОДЗ множитель не равен нулю.'],['10=5*(x-1)','','Раскрываем скобки.'],['10=5*x-5','+ 5','Прибавляем 5 к обеим частям.'],['15=5*x',': 5','Делим обе части на 5.'],['x=3','','3 ≠ 1. Проверка: 10 / (3 − 1) = 5.']],same:['ОДЗ: x ≠ −3.',['(2*x+1)/(x+3)=(x-5)/(x+3)','× (x + 3)','Умножаем обе части на общий знаменатель.'],['2*x+1=x-5','− x − 1','Вычитаем x и 1 из обеих частей.'],['x=-6','','−6 ≠ −3; обе исходные дроби равны 11/3.']],opposite:['ОДЗ: x ≠ 4.',['(x+1)/(x-4)=2/(4-x)','× (x − 4)','Учти: 4 − x = −(x − 4).'],['x+1=-2','− 1','Вычитаем 1 из обеих частей.'],['x=-3','','−3 ≠ 4. Обе исходные дроби равны 2/7.']],common:['ОДЗ: x ≠ 2 и x ≠ −2.',['3/(x-2)=1/(x+2)','× (x − 2)(x + 2)','В каждой дроби сокращается свой знаменатель.'],['3*(x+2)=x-2','','Раскрываем скобки.'],['3*x+6=x-2','− x − 6','Вычитаем x и 6 из обеих частей.'],['2*x=-8',': 2','Делим обе части на 2.'],['x=-4','','Допустимо. Обе дроби равны −1/2.']],quadratic:['ОДЗ: x ≠ 1.',['12/(x-1)=x','× (x − 1)','На ОДЗ умножаем обе части.'],['12=x*(x-1)','','Раскрываем скобки; переносим всё в одну часть.'],['x^2-x-12=0','','Разлагаем на множители.'],['(x-4)*(x+3)=0','','Хотя бы один множитель равен нулю.'],['x=4','','Первый кандидат: 4 ≠ 1; 12 / 3 = 4.'],['x=-3','','Второй кандидат: −3 ≠ 1; 12 / (−4) = −3. Ответ: 4; −3.']]};
document.querySelectorAll('[data-stepper]').forEach(host=>{let i=0,s=steps[host.dataset.stepper],body=host.querySelector('.stepper-body');function draw(){body.innerHTML='<div class="condition-line">'+s[0]+'</div>'+s.slice(1,i+2).map((v,j)=>'<div class="step-row '+(j===i?'current':'past')+'"><div class="step-equation">'+eq(v[0])+(v[1]?'<span class="operation">│ '+esc(v[1])+'</span>':'')+'</div>'+(j===i?'<p class="caption">'+v[2]+'</p>':'')+'</div>').join('')+'<div class="controls"><button data-back '+(!i?'disabled':'')+'>← Назад</button><span>Шаг '+(i+1)+' из '+(s.length-1)+'</span><button data-next '+(i===s.length-2?'disabled':'')+'>Следующий шаг →</button><button data-reset>Сначала</button></div>';body.querySelector('[data-back]').onclick=()=>{i--;draw();};body.querySelector('[data-next]').onclick=()=>{i++;draw();};body.querySelector('[data-reset]').onclick=()=>{i=0;draw();};}draw();});
const val=s=>{if(/[a-z]/i.test(s.replace(/sqrt/gi,'')))throw Error();let v=R.value(R.parse(s));if(!Number.isFinite(v))throw Error();return v;};function values(s){if(/^\s*(нет|корней нет|нет корней|∅)\s*$/i.test(s))return [];if(!s.trim())throw Error();let a=s.replace(/−/g,'-').split(';').map(v=>val(v.trim()));if(a.some((v,i)=>a.slice(0,i).some(w=>Math.abs(v-w)<1e-8)))throw Error();return a;}function same(a,b){return a.length===b.length&&a.every(v=>b.some(w=>Math.abs(v-w)<1e-7));}
const groups={
 warmup:[['1 · Одна дробь',T.warmup.slice(0,10)],['2 · Две части и дроби',T.warmup.slice(10,20)],['3 · Скобки и несколько дробей',T.warmup.slice(20)]],
 meaning:[['1 · Вид уравнения',T.classify],['2 · Запрещённые значения',T.odz]],
 one:[['1 · Дробь равна числу',T.one],['2 · Дробь равна нулю',T.zero]],
 same:[['Реши 10 уравнений',T.same]],common:[['Реши 10 уравнений',T.common]],
 quadratic:[['Найди допустимые корни',T.quadratic]],
 traps:[['24 самостоятельных задания',window.RATIONAL_TRAP_PRACTICE]],
 practice:[['20 смешанных уравнений',T.mix],['10 решений: найди ошибку',T.errors]]
};
document.querySelectorAll('[data-deck]').forEach(host=>{
 let gs=groups[host.dataset.deck],g=0,i=0,stage=0,done=new Set();
 function draw(){
  const t=gs[g][1][i],warm=host.dataset.deck==='warmup',bank=gs[g][1];stage=warm?1:0;
  host.innerHTML=(gs.length>1?'<div class="group-buttons">'+gs.map((v,k)=>'<button data-group="'+k+'" aria-pressed="'+(k===g)+'">'+v[0]+'</button>').join('')+'</div>':'')+
   '<p class="task-counter">Задание '+(i+1)+' из '+bank.length+' <span data-progress></span></p>'+
   '<div class="task-numbers" aria-label="Номера заданий">'+bank.map((_,k)=>'<button data-number="'+k+'" aria-label="Задание '+(k+1)+'" aria-current="'+(k===i)+'">'+(k+1)+'</button>').join('')+'</div>'+
   '<p class="question">'+(t.q||(t.kind==='domain'?'Укажи запрещённые значения x.':warm?'Реши уравнение. Действия запиши справа за чертой.':'Запиши ОДЗ и реши уравнение.'))+'</p>'+
   '<div class="big-equation">'+eq(t.eq)+'</div><div class="answer-area"></div><p class="feedback" aria-live="polite"></p>'+
   '<div class="controls"><button data-prev '+(!i?'disabled':'')+'>← Предыдущее</button><button data-next '+(i===bank.length-1?'disabled':'')+'>Следующее →</button></div>'+
   '<div class="block-end" hidden></div>';
  const area=host.querySelector('.answer-area'),fb=host.querySelector('.feedback');
  function feedback(s,ok){fb.textContent=s;fb.className='feedback '+(ok?'good':'');}
  function progress(){
   let count=bank.filter((_,k)=>done.has(g+':'+k)).length;
   host.querySelector('[data-progress]').textContent='· решено '+count+' из '+bank.length;
   host.querySelectorAll('[data-number]').forEach(b=>{let yes=done.has(g+':'+b.dataset.number);b.classList.toggle('solved',yes);b.setAttribute('aria-label','Задание '+(+b.dataset.number+1)+(yes?', решено':''));});
   let end=host.querySelector('.block-end');end.hidden=count!==bank.length;
   if(count===bank.length){end.innerHTML='<strong>Блок выполнен: '+bank.length+' из '+bank.length+' ✓</strong><p>'+(g+1<gs.length?'Готово! Следующий блок — '+esc(gs[g+1][0])+'.':'Готово! Можно открыть задания списком или перейти к следующей теме.')+'</p>'+(g+1<gs.length?'<button data-next-group>Открыть следующий блок →</button>':'');let b=end.querySelector('button');if(b)b.onclick=()=>{g++;i=0;draw();};}
  }
  function finish(){done.add(g+':'+i);feedback('Верно! '+(t.explanation||'Решение принято. Следующее задание откроется по твоему нажатию.'),true);progress();}
  function field(){
   const domain=stage===0;
   area.innerHTML=(stage===1&&!warm?'<div class="condition-line">ОДЗ проверена: '+(t.excluded.length?t.excluded.map(v=>'x ≠ '+m(v)).join('; '):'все действительные x')+'</div>':'')+
    '<label>'+(domain?'Запрещённые значения x':t.kind==='simplify'?'Упрощённое выражение':'Все корни исходного уравнения')+'<input autocomplete="off" spellcheck="false" aria-label="'+(domain?'Запрещённые значения':t.kind==='simplify'?'Упрощённое выражение':'Корни уравнения')+'" placeholder="'+(!domain&&t.kind==='simplify'?'Например: x+2':warm?'Например: −2 или 1/3':'Например: −2; 1/3 или нет')+'"></label>'+
    '<p class="input-note">'+(!domain&&t.kind==='simplify'?'Используй x, скобки и знак / для дроби. Если сокращать нечего, запиши исходную дробь.':warm?'Дробь вводи через /, десятичную запятую тоже можно.':'Разделяй числа точкой с запятой. Если таких значений нет, напиши «нет». Корень: sqrt(13) или √13.')+'</p>'+
    '<button class="check-answer">'+(domain?'Проверить ОДЗ':'Проверить ответ')+'</button>';
   const input=area.querySelector('input');
   area.querySelector('button').onclick=()=>{
    if(!domain&&t.kind==='simplify'){if(!input.value.trim()){feedback('Запиши выражение для ответа.',false);return;}if(R.equal(input.value,t.simplified))finish();else feedback('Проверь: сокращаются общие множители, а не слагаемые. Учти знак противоположного знаменателя.',false);return;}
    let a;try{a=values(input.value);}catch{feedback('Введи числа без x и без знака ≠. Несколько чисел разделяй ;. Если значений нет, напиши «нет».',false);return;}
    const expected=(domain?t.excluded:t.answer).map(val);
    if(!same(a,expected)){feedback(domain?'Проверь каждый исходный знаменатель: при каких x он равен нулю?':warm?'Проверь: домножено ли каждое слагаемое в обеих частях? Учти минусы перед скобками, приведи подобные и подставь найденное число.':'Проверь вычисления, найди все кандидаты и исключи запрещённые значения.',false);return;}
    if(domain&&['solve','simplify'].includes(t.kind)){stage=1;feedback(t.kind==='simplify'?'ОДЗ верна. Теперь упрости выражение.':'ОДЗ верна. Теперь реши уравнение и введи допустимые корни.',true);field();area.querySelector('input').focus();}else finish();
   };
   input.onkeydown=e=>{if(e.key==='Enter')area.querySelector('button').click();};
  }
  if(t.kind==='choice'){
   area.innerHTML='<div class="choices">'+t.options.map((o,k)=>'<button data-choice="'+k+'">'+esc(o)+'</button>').join('')+'</div>';
   area.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{if(+b.dataset.choice===t.answer)finish();else feedback(host.dataset.deck==='meaning'?'Посмотри, есть ли переменная в знаменателе. Само наличие дробной черты ещё ничего не решает.':'Проверь домножение обеих частей, знаки и допустимость найденных корней.',false);});
  }else field();
  host.querySelectorAll('[data-group]').forEach(b=>b.onclick=()=>{g=+b.dataset.group;i=0;draw();});
  host.querySelectorAll('[data-number]').forEach(b=>b.onclick=()=>{i=+b.dataset.number;draw();});
  host.querySelector('[data-prev]').onclick=()=>{i--;draw();};host.querySelector('[data-next]').onclick=()=>{i++;draw();};progress();
 }
 draw();
});
document.querySelectorAll('[data-written]').forEach(n=>n.innerHTML=T[n.dataset.written].map(t=>'<li><div class="written-equation">'+eq(t.eq)+'</div></li>').join(''));
let filter=document.getElementById('candidateFilter');filter.innerHTML=[3,-1].map(x=>'<label class="candidate"><span>x = '+x+'</span><select aria-label="Решение для кандидата '+x+'"><option value="">Выбери</option><option value="keep">Включить в ответ</option><option value="exclude">Исключить</option></select></label>').join('')+'<button>Проверить отбор</button><p aria-live="polite"></p>';filter.querySelectorAll('math').forEach(n=>n.remove());filter.querySelector('button').onclick=()=>{let a=[...filter.querySelectorAll('select')].map(n=>n.value);filter.querySelector('p').textContent=a.some(v=>!v)?'Выбери решение для обоих кандидатов.':a[0]==='exclude'&&a[1]==='keep'?'Верно: при x = 3 знаменатель равен 0; при x = −1 он равен −4. Ответ: −1.':'Проверь значение знаменателя x − 3 при каждом кандидате.';};
})();
