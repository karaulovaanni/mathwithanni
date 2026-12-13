/* One exercise at a time; validation is independent of the displayed formula. */
window.NextPractice=(()=>{
 const P=FractionNext,M=MixedModels,F=M.frac;
 const field=(key,label)=>`<label class="nx-field"><span>${label}</span><input type="number" inputmode="numeric" min="0" step="1" data-nx="${key}" aria-label="${label}"></label>`;
 const bare=(key,label)=>`<input type="number" inputmode="numeric" min="0" step="1" data-nx="${key}" aria-label="${label}">`;
 const fraction=(prefix,label,D)=>`<label class="nx-fraction"><span>${label}</span><span class="frac"><span>${bare(prefix+'n',label+': числитель')}</span><span>${D||bare(prefix+'d',label+': знаменатель')}</span></span></label>`;
 const final=()=>`<div class="nx-mixed-answer">${field('fw','Целая часть')}${fraction('f','Дробная часть')}</div><small class="nx-input-note">Нет целой части — оставь её пустой. Для целого ответа заполни только целую часть.</small>`;
 const choices=(key,items,multi=false)=>`<div class="nx-choices" data-pick="${key}" ${multi?'data-multiple="true"':''}>${items.map(([v,label])=>`<button type="button" data-pick-value="${v}" aria-pressed="false">${label}</button>`).join('')}</div>`;
 const verdict=()=>choices('verdict',[['valid','Всё верно'],['error','Есть ошибка']]);
 function pairEditor(t){return`<div class="nx-pair-fields">${t.D?`<p>Общий знаменатель: <b>${t.D}</b></p>`:field('D','Общий знаменатель')}<div class="nx-pair-row"><span>${F(t.a,t.b)}</span>${field('k1','Множитель первой')}${fraction('p1','Новая первая',t.D)}</div><div class="nx-pair-row"><span>${F(t.c,t.d)}</span>${field('k2','Множитель второй')}${fraction('p2','Новая вторая',t.D)}</div></div>`}
 function render(t){switch(t.kind){
 case'calculation':return`<div class="nx-two-answers"><div><h4>После действия</h4>${t.meta&&(t.meta.A>=t.d||t.meta.B>=t.d)?`<div class="nx-mixed-answer">${field('raww','Целая часть')}${fraction('raw','Дробная часть')}</div>`:fraction('raw','Результат действия')}</div><div><h4>Окончательный ответ</h4>${final()}</div></div>`;
 case'finishChoice':return'<p>Все три записи равны результату. Какая из них окончательная?</p>'+choices('choice',t.options.map((x,i)=>[i,x]));
 case'auditResult':return choices('verdict',[['valid','Готово и верно'],['unfinished','Верно, но не закончено'],['error','Ошибка в вычислении']])+`<div class="nx-correction" hidden><p>Запиши окончательный ответ.</p>${final()}</div>`;
 case'factorGoal':return`<p>Назови дополнительный множитель и получи новую дробь.</p><div class="nx-answer-line">${field('k','Множитель')}${fraction('goal','Новая дробь',t.D)}</div>`;
 case'reverse':return fraction('old','Исходная дробь');
 case'routeGoal':return`<div class="nx-route-fields"><div>${field('g','Общий делитель')}${fraction('reduced','После сокращения')}</div><div>${field('k','Дополнительный множитель')}${fraction('goal','Новая дробь',t.D)}</div></div>`;
 case'goal':return choices('possible',[['yes','Можно'],['no','Нельзя']])+`<div class="nx-goal-answer" hidden>${fraction('goal','Новая дробь',t.D)}</div>`;
 case'denSet':return choices('set',t.options.map(x=>[x,x]),true)+`<div class="nx-answer-line">${field('D','Один выбранный знаменатель')}${field('N','Соответствующий числитель')}</div>`;
 case'ownGoals':return`<div class="nx-own-goals">${[1,2,3].map(i=>fraction('own'+i,'Равная дробь '+i)).join('')}</div>`;
 case'auditGoal':return verdict()+`<div class="nx-correction" hidden>${Number.isInteger(t.n*t.D/t.d)?fraction('goal','Исправленный числитель',t.D):'<p>С натуральным числителем такой знаменатель получить нельзя. Объясни почему.</p>'}</div>`;
 case'pair':return pairEditor(t);
 case'multiples':return choices('set',t.options.map(x=>[x,x]),true);
 case'number':return field('number','Ответ');
 case'doublePair':return`<p>Выбери два разных общих знаменателя и преобразуй обе дроби для каждого.</p>${[1,2].map(i=>`<div class="nx-double-row">${field('D'+i,'Общий знаменатель '+i)}${field('N'+i+'a','Первый числитель')}${field('N'+i+'b','Второй числитель')}</div>`).join('')}`;
 case'triple':return field('D','Общий знаменатель')+t.fractions.map(([n,d],i)=>`<div class="nx-pair-row">${F(n,d)}${field('k'+i,'Множитель '+(i+1))}${field('N'+i,'Новый числитель '+(i+1))}</div>`).join('');
 case'auditPair':return verdict()+`<div class="nx-correction" hidden><p>Получи равные исходным дроби с одним знаменателем.</p>${pairEditor({...t,D:null})}</div>`;
 case'compose':return`<div class="nx-answer-line">${fraction('a','Первое слагаемое',t.d)}<b>+</b>${fraction('b','Второе слагаемое',t.d)}</div>`;
 default:throw Error('Unknown kind '+t.kind);
 }}
 function validate(t,a){
 const int=x=>Number.isSafeInteger(x),pos=x=>int(x)&&x>0,eq=(n,d,N,D)=>int(n)&&pos(d)&&n*D===N*d;
 const fail=message=>({ok:false,message}),pass=(message='Верно!')=>({ok:true,message});
 function finished(){const hasW=a.fw!=null,hasN=a.fn!=null,hasD=a.fd!=null;if(!hasW&&!hasN&&!hasD)return fail('Запиши ответ.');const w=a.fw??0,n=a.fn??0,d=a.fd??1;if(!int(w)||w<0||!int(n)||n<0||!pos(d)||hasN!==hasD)return fail('Проверь целую часть и оба поля дробной части.');if((w*d+n)*t.d!==t.n*d)return fail('Проверь результат вычисления.');if(n>=d)return fail('В дробной части ещё есть целое. Выдели его.');if(n&&P.gcd(n,d)!==1)return fail('Значение верное. Закончи сокращение дробной части.');if(!n&&hasD&&d!==1)return fail('Для целого ответа достаточно целой части. Очисти дробную часть.');return pass()}
 function checkPair(){const D=t.D||a.D;if(!pos(D)||D%t.b||D%t.d)return fail('Общий знаменатель должен делиться на оба исходных знаменателя.');if(a.k1!==D/t.b||a.k2!==D/t.d)return fail('Для каждой дроби найди свой дополнительный множитель.');if(a.p1n!==t.a*a.k1||a.p2n!==t.c*a.k2)return fail('Умножь числитель на множитель его дроби.');if(!t.D&&(a.p1d!==D||a.p2d!==D))return fail('У обеих новых дробей должен быть выбранный общий знаменатель.');return pass()}
 switch(t.kind){
 case'calculation':{const rw=a.raww??0,rn=a.rawn??0,rd=a.rawd??1;if(![a.raww,a.rawn,a.rawd].some(v=>v!=null)||!Number.isSafeInteger(rw)||rw<0||!Number.isSafeInteger(rn)||rn<0||(a.rawn!=null)!==(a.rawd!=null)||!eq(rw*rd+rn,rd,t.n,t.d))return fail('Сначала проверь результат действия.');return finished();}
 case'finishChoice':return a.choice===String(t.answer)?pass():fail('Окончательная запись: целые выделены, дробная часть несократима.');
 case'auditResult':if(a.verdict!==t.status)return fail('Проверь отдельно вычисление и завершённость ответа.');return t.status==='valid'?pass():finished();
 case'factorGoal':return a.k===t.factor&&a.goaln===t.n*t.factor?pass():fail('Раздели целевой знаменатель на исходный. Этим множителем измени оба числа.');
 case'reverse':return a.oldn===t.answer[0]&&a.oldd===t.answer[1]?pass():fail('Восстанови оба исходных числа, учитывая данный множитель.');
 case'routeGoal':if(!pos(a.g)||a.g<=1||t.n%a.g||t.d%a.g)return fail('Выбери общий делитель числителя и знаменателя больше 1.');if(a.reducedn!==t.n/a.g||a.reducedd!==t.d/a.g)return fail('Раздели оба числа на выбранный делитель.');if(!pos(a.k)||a.reducedd*a.k!==t.D||a.goaln!==a.reducedn*a.k)return fail('После сокращения подбери множитель именно к целевому знаменателю.');return pass();
 case'goal':if(a.possible!==(t.possible?'yes':'no'))return fail('Подумай, делится ли цель на знаменатель несократимой записи.');return !t.possible||a.goaln===t.n*t.D/t.d?pass():fail('Запиши соответствующий числитель.');
 case'denSet':{const right=t.options.filter(D=>Number.isInteger(t.n*D/t.d)).map(String);if(!Array.isArray(a.set)||a.set.length!==right.length||!right.every(x=>a.set.includes(x)))return fail('Нужны все подходящие знаменатели, без лишних.');return right.includes(String(a.D))&&a.N===t.n*a.D/t.d?pass():fail('Для одного выбранного знаменателя найди соответствующий числитель.');}
 case'ownGoals':{const pairs=[1,2,3].map(i=>[a['own'+i+'n'],a['own'+i+'d']]);if(!pairs.every(([n,d])=>pos(n)&&pos(d)&&n*t.d===t.n*d&&d!==t.d))return fail('Каждая запись должна быть равна исходной и отличаться от неё.');return new Set(pairs.map(p=>p[1])).size===3?pass():fail('Выбери три разных знаменателя.');}
 case'auditGoal':if(a.verdict!==(t.valid?'valid':'error'))return fail('Сравни значения дробей, а не только их знаменатели.');return t.valid||!Number.isInteger(t.n*t.D/t.d)||a.goaln===t.n*t.D/t.d?pass():fail('Исправь числитель, сохранив целевой знаменатель.');
 case'pair':return checkPair();
 case'multiples':{const right=t.options.filter(D=>D%t.b===0&&D%t.d===0).map(String);return Array.isArray(a.set)&&a.set.length===right.length&&right.every(x=>a.set.includes(x))?pass():fail('Общее кратное делится на каждое из двух чисел.');}
 case'number':return a.number===t.answer?pass():fail('Проверь связь двух равных записей.');
 case'doublePair':{const Ds=[a.D1,a.D2];return Ds.every(pos)&&Ds[0]!==Ds[1]&&[1,2].every(i=>{const D=a['D'+i];return D%t.b===0&&D%t.d===0&&a['N'+i+'a']*t.b===t.a*D&&a['N'+i+'b']*t.d===t.c*D})?pass():fail('Нужны два разных подходящих знаменателя и обе равные дроби для каждого.');}
 case'triple':return pos(a.D)&&t.fractions.every(([n,d],i)=>a.D%d===0&&a['k'+i]===a.D/d&&a['N'+i]===n*a['k'+i])?pass():fail('Знаменатель должен подходить всем трём дробям. У каждой свой множитель.');
 case'auditPair':if(a.verdict!==(t.valid?'valid':'error'))return fail('Проверь и равенство исходным, и общий знаменатель.');return t.valid?pass():checkPair();
 case'compose':{const n=a.an,m=a.bn;if(!pos(n)||!pos(m)||n>=t.d||m>=t.d)return fail('Оба слагаемых должны быть правильными дробями.');const s=n+m,ok=t.mode==='whole'?s===t.d:t.mode==='reduce'?s<t.d&&P.gcd(s,t.d)>1:s<t.d&&P.gcd(s,t.d)===1;return ok?pass():fail('Проверь, выполняется ли условие для твоей суммы.');}
 }
 }
 function question(t){if(t.kind==='auditGoal')return MixedModels.eq(F(t.n,t.d),F(t.N,t.D));if(t.kind==='auditPair')return`<p>Ученик утверждает: «Привёл к общему знаменателю».</p>${MixedModels.eq(F(t.a,t.b),F(t.N,t.D1))}${MixedModels.eq(F(t.c,t.d),F(t.K,t.D2))}`;return t.q}
 function deck(host,tasks){host.classList.add('types-trainer','nx-trainer');let index=0,solved=new Set();function draw(){const t=tasks[index];host.innerHTML=`<div class="focus-numbers numbers">${tasks.map((_,i)=>`<button type="button" data-index="${i}" aria-current="${index===i?'step':'false'}" class="${solved.has(i)?'task-solved':''}">${i+1}</button>`).join('')}</div><div class="nx-question">${question(t)}</div><div class="nx-editor">${render(t)}</div><button class="primary nx-check">Проверить</button><p class="feedback" aria-live="polite"></p><div class="practice-navigation"><button class="focus-prev" ${index===0?'disabled':''}>Назад</button><span>${index+1} из ${tasks.length}</span><button class="focus-next" ${index===tasks.length-1?'disabled':''}>Следующее</button></div>`;
 const picked={};host.querySelectorAll('[data-pick]').forEach(group=>group.querySelectorAll('button').forEach(b=>b.onclick=()=>{const key=group.dataset.pick;if(group.dataset.multiple){const s=new Set(picked[key]||[]);s.has(b.dataset.pickValue)?s.delete(b.dataset.pickValue):s.add(b.dataset.pickValue);picked[key]=[...s];b.setAttribute('aria-pressed',String(s.has(b.dataset.pickValue)))}else{picked[key]=b.dataset.pickValue;group.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))}host.querySelector('.feedback').textContent='';if(key==='verdict'){const correction=host.querySelector('.nx-correction');if(correction)correction.hidden=b.dataset.pickValue==='valid'}if(key==='possible')host.querySelector('.nx-goal-answer').hidden=b.dataset.pickValue!=='yes';}));
 host.querySelector('.nx-check').onclick=()=>{const a={...picked};host.querySelectorAll('input[data-nx]').forEach(el=>{a[el.dataset.nx]=el.value.trim()===''?null:Number(el.value)});const result=validate(t,a),feedback=host.querySelector('.feedback');feedback.className='feedback '+(result.ok?'ok':'bad');feedback.textContent=result.message;if(result.ok){solved.add(index);host.querySelector(`[data-index="${index}"]`).classList.add('task-solved')}};
 function choose(i){index=i;draw()}host.querySelectorAll('[data-index]').forEach(b=>b.onclick=()=>choose(+b.dataset.index));host.querySelector('.focus-prev').onclick=()=>choose(index-1);host.querySelector('.focus-next').onclick=()=>choose(index+1);
 }draw();return{tasks,select(i){index=i;draw()}}}
 return{deck,validate,render,question};
})();
