/* Ordered short worksheets: several answers on screen, one check per block. */
window.LessonBoard=(()=>{
 const M=()=>MixedModels;
 function mixedTask(w,n,v,m,d,sign='+'){const A=w*d+n,B=v*d+m,N=sign==='+'?A+B:A-B;if(N<0)throw Error('Negative result outside this course');return {kind:'mixed',answer:[N,d],q:M().eq(`${M().from(A,d)} ${sign} ${M().from(B,d)}`),meta:{A,B,d,sign,result:N}}}
 function expression(t){return `${M().from(t.meta.A,t.meta.d)} ${t.meta.sign} ${M().from(t.meta.B,t.meta.d)}`}
 function steps(t){const {A,B,d,sign,result}=t.meta,w=Math.floor(A/d),v=Math.floor(B/d),n=A%d,m=B%d,{eq:E,frac:F,from:R,whole:W}=M();
 if(n===0&&m===0||A===B&&sign!=='+' )return E(expression(t),R(result,d));
 if(sign==='+'){
  if(n===0||m===0)return E(expression(t),`(${w} + ${v}) + ${F(n+m,d)}`,R(result,d));
  if(n+m===d)return E(expression(t),`${W(w+v)} + ${F(d,d)}`,R(result,d));
  if(n+m<d)return E(expression(t),`(${w} + ${v}) + ${F(`${n} + ${m}`,d)}`,R(result,d));
  return E(expression(t),`${W(w+v)} + ${F(n+m,d)}`,`${W(w+v)} + ${W(1)} + ${F((n+m)%d,d)}`,R(result,d));
 }
 if(m===0)return E(expression(t),`(${w} − ${v}) + ${F(n,d)}`,R(result,d));
 if(n>=m)return E(expression(t),v?`(${w} − ${v}) + ${F(`${n} − ${m}`,d)}`:`${W(w)} + ${F(`${n} − ${m}`,d)}`,R(result,d));
 const subtrahend=v?`(${v} + ${F(m,d)})`:F(m,d);
 return E(expression(t),`${W(w-1)} + ${F(d+n,d)} − ${subtrahend}`,`${W(w-1-v)} + ${F(`${d+n} − ${m}`,d)}`,R(result,d));
 }
 function list(host,tasks){
 host.classList.add('lesson-list');host.innerHTML=tasks.map((t,i)=>`<article class="lesson-list-row" data-row="${i}"><div class="lesson-row-index">${i+1}</div><div class="lesson-row-body"><div class="lesson-row-question">${t.q}</div>${t.visual?`<div class="lesson-row-visual">${t.visual}</div>`:''}<div class="lesson-row-answer"></div>${t.solution?`<details class="lesson-row-steps"><summary>Шаги</summary>${t.solution}</details>`:''}<p class="feedback" aria-live="polite"></p></div></article>`).join('')+'<div class="lesson-list-check"><button class="primary">Проверить блок</button><p class="feedback" aria-live="polite"></p></div>';
 const checks=[];
 tasks.forEach((t,i)=>{const row=host.querySelector(`[data-row="${i}"]`),answer=row.querySelector('.lesson-row-answer');let picked='',kind='',format='mixed',verdict='';
 const field=(name,label,min=0)=>`<input type="number" min="${min}" step="1" inputmode="numeric" data-answer="${name}" aria-label="${label}">`;
 const frac=(name,label)=>`<label class="board-frac-label"><span>${label}</span><span class="frac"><span>${field(name+'N',label+': числитель')}</span><span>${field(name+'D',label+': знаменатель',1)}</span></span></label>`;
 const choice=(target,items,fn)=>{target.classList.add('board-choices');target.innerHTML=items.map(([v,label])=>`<button type="button" data-value="${v}" aria-pressed="false">${label}</button>`).join('');target.querySelectorAll('button').forEach(b=>b.onclick=()=>{target.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));fn(b.dataset.value);row.querySelector('.feedback').textContent=''})};
 if(t.audit){const audit=document.createElement('div');audit.className='board-audit';answer.before(audit);answer.hidden=true;choice(audit,[['valid','Всё верно'],['error','Есть ошибка']],v=>{verdict=v;answer.hidden=v!=='error'})}
 if(t.kind==='choice'||t.kind==='compare')choice(answer,t.kind==='choice'?t.options.map((x,j)=>[String(j),x]):[['<','<'],['=','='],['>','>']],v=>picked=v);
 else if(t.kind==='integerSet')answer.innerHTML='<label class="exam-set-field"><span>Все натуральные значения</span><input type="text" data-answer="integerSet" aria-label="Все натуральные значения" autocomplete="off"></label>';
 else if(t.kind==='fraction')answer.innerHTML=`<div class="board-pair">${t.unitDen?frac('unit','Одно деление'):''}${frac('answer',t.unitDen?'Координата':'Ответ')}</div>`;
 else if(t.kind==='division')answer.innerHTML=`<div class="board-division">${field('dividend','Делимое')} : ${field('divisor','Делитель',1)}</div>`;
 else if(t.kind==='mixed'||t.kind==='fractionOrWhole'){
  answer.innerHTML='<div class="board-answer-formats"></div><div class="board-number-fields"></div>';
  const formats=answer.firstElementChild,fields=answer.lastElementChild;format=t.kind==='mixed'?'mixed':'fraction';
  const paint=()=>{fields.innerHTML=format==='whole'?`<label>Целое число ${field('whole','Целое число')}</label>`:format==='fraction'?frac('answer','Ответ'):`<div class="board-mixed"><label><span>Целая часть</span>${field('whole','Целая часть')}</label>${frac('answer','Дробная часть')}</div>`};
  choice(formats,t.kind==='mixed'?[['mixed','Смешанное'],['fraction','Дробь'],['whole','Целое']]:[['fraction','Дробь'],['whole','Целое']],v=>{format=v;paint()});formats.querySelector('button').setAttribute('aria-pressed','true');paint();
 }else answer.innerHTML=field('number','Ответ');
 if(t.requireKind){const k=document.createElement('div');k.className='board-kind';answer.append(k);choice(k,[['proper','Правильная'],['improper','Неправильная']],v=>kind=v)}
 const val=name=>{const x=answer.querySelector(`[data-answer="${name}"]`);return x&&x.value.trim()!==''?Number(x.value):NaN};
 const pair=(name,expected,strict=false)=>{const n=val(name+'N'),d=val(name+'D');return Number.isInteger(n)&&n>=0&&Number.isInteger(d)&&d>0&&(strict?n===expected[0]&&d===expected[1]:n*expected[1]===expected[0]*d)};
 checks.push(()=>{let ok=false;if(t.kind==='choice'||t.kind==='compare')ok=picked!==''&&picked===String(t.answer);else if(t.kind==='integerSet')ok=FractionExam.integerSetOK(answer.querySelector('[data-answer=integerSet]').value,t.answer);else if(t.kind==='fraction')ok=pair('answer',t.answer,t.strict)&&(!t.unitDen||pair('unit',[1,t.unitDen],true));else if(t.kind==='division')ok=val('dividend')===t.answer[0]&&val('divisor')===t.answer[1];else if(t.kind==='mixed'||t.kind==='fractionOrWhole'){
  const[n,d]=t.answer;if(format==='whole')ok=Number.isInteger(val('whole'))&&val('whole')>=0&&val('whole')*d===n;
  else if(format==='fraction'){ok=pair('answer',t.answer,t.strict);if(t.kind==='mixed')ok=ok&&(t.allowImproper||val('answerN')<val('answerD'))}
  else{const w=val('whole'),a=val('answerN'),b=val('answerD');ok=Number.isInteger(w)&&w>=0&&Number.isInteger(a)&&a>0&&Number.isInteger(b)&&b>a&&(w*b+a)*d===n*b&&(!t.strict||b===d)}
 }else ok=Number.isFinite(val('number'))&&val('number')===t.answer;
 if(t.requireKind)ok=ok&&kind===(t.answer[0]<t.answer[1]?'proper':'improper');
 if(t.audit)ok=verdict==='valid'?t.auditValid:verdict==='error'&&!t.auditValid&&ok;
 feedback(row.querySelector('.feedback'),ok);if(ok&&t.audit&&verdict==='valid')row.querySelector('.feedback').textContent='Запись верна.';row.dataset.correct=String(ok);return ok});
 });
 host.querySelector('.lesson-list-check>button').onclick=()=>{const count=checks.map(f=>f()).filter(Boolean).length;const f=host.querySelector('.lesson-list-check .feedback');feedback(f,count===tasks.length);f.textContent=count===tasks.length?'Блок выполнен верно.':`Верно: ${count} из ${tasks.length}. Проверь остальные строки.`};
 }
 function matching(host,pairs){let selected=null,solved=new Set();const order=pairs.map((_,i)=>i).reverse();
 host.innerHTML='<p class="board-match-instruction">Выбери пример, затем его результат.</p><div class="board-match-columns"><div>'+pairs.map((p,i)=>`<button data-match-left="${i}">${p.left}</button>`).join('')+'</div><div>'+order.map(i=>`<button data-match-right="${i}">${pairs[i].right}</button>`).join('')+'</div></div><p class="feedback" aria-live="polite"></p><button class="board-match-reset">Сначала</button>';
 host.querySelectorAll('[data-match-left]').forEach(b=>b.onclick=()=>{selected=+b.dataset.matchLeft;host.querySelectorAll('[data-match-left]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))});
 host.querySelectorAll('[data-match-right]').forEach(b=>b.onclick=()=>{const ok=selected!==null&&selected===+b.dataset.matchRight;feedback(host.querySelector('.feedback'),ok);if(ok){solved.add(selected);const left=host.querySelector(`[data-match-left="${selected}"]`);left.disabled=b.disabled=true;left.classList.add('matched');b.classList.add('matched');selected=null;if(solved.size===pairs.length)host.querySelector('.feedback').textContent='Все пары найдены.'}});host.querySelector('.board-match-reset').onclick=()=>matching(host,pairs);
 }
 return {list,matching,mixedTask,expression,steps};
})();
