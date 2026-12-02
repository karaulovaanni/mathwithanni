/* Complete, equally sized cakes: whole operands, regrouping, then result. */
window.MixedLessonVisuals=(()=>{
 const M=MixedModels,L=LessonBoard;
 const tray=(n,d,label)=>`<div class="cake-tray" style="--cake-units:${Math.max(1,Math.ceil(n/d))}"><div class="cake-tray-label">${label}</div>${n?M.pies(n,d):'<div class="cake-zero">0</div>'}</div>`;
 const pair=(a,b,d,sign,la,lb)=>`<div class="cake-operand-pair">${!b?tray(a,d,la):!a&&sign==='+'?tray(b,d,lb):tray(a,d,la)+'<b>'+sign+'</b>'+tray(b,d,lb)}</div>`;
 function mount(host,t){let step=0;const{A,B,d,sign,result}=t.meta,w=Math.floor(A/d),v=Math.floor(B/d),n=A%d,m=B%d,borrow=sign==='−'&&n<m;
 const names=sign==='+'?['Два количества','Целые и доли','Объединили']:['Было и убрали',borrow?'Разменяли целое':'Вычитаем по частям','Осталось'];
 function draw(){let visual='',formula='',caption='';
 if(step===0){visual=`<div class="cake-operand-pair">${tray(A,d,M.from(A,d))}<b>${sign}</b>${tray(B,d,M.from(B,d))}</div>`;formula=M.eq(L.expression(t)+' = ?');caption=sign==='+'?'Каждый целый пирог одного размера. Доли у обоих чисел одинаковые.':'Из первого количества убираем второе: и целые пироги, и доли.'}
 if(step===1){const leftWhole=borrow?w-1:w,leftPart=borrow?n+d:n;
 visual=`<div class="cake-parts-row"><article><h4>Целые части</h4>${pair(leftWhole*d,v*d,d,sign,M.whole(leftWhole),M.whole(v))}</article><article><h4>Дробные части</h4>${pair(leftPart,m,d,sign,M.frac(leftPart,d),M.frac(m,d))}</article></div>`;
 formula=borrow&&!n?M.eq(M.from(A,d),`${M.whole(w-1)} + ${M.frac(d,d)}`):borrow?M.eq(M.from(A,d),`${M.whole(w-1)} + ${M.frac(d+' + '+n,d)}`,`${M.whole(w-1)} + ${M.frac(d+n,d)}`):M.eq(`(${M.whole(w)} ${sign} ${M.whole(v)}) + ${M.frac(n+' '+sign+' '+m,d)}`);
 caption=borrow?`Один целый пирог заменили на ${d} долей. Количество не изменилось: целых стало на один меньше, долей — на ${d} больше.`:sign==='+'?'Собираем целые с целыми, доли с долями. Размер каждой доли сохраняется.':'Целые вычитаем из целых, доли — из долей.'}
 if(step===2){visual=tray(result,d,M.from(result,d));formula=L.steps(t);caption=sign==='+'&&n+m>=d?`Из ${n+m} долей собрали ещё один целый пирог. Добавили его к целым.`:sign==='+'?'Соединили два количества на одном блюде.':'Убрали второе количество. На блюде — остаток.'}
 host.innerHTML=`<div class="cake-stage-tabs" aria-label="Шаг модели">${names.map((x,i)=>`<button data-cake-step="${i}" aria-pressed="${i===step}">${x}</button>`).join('')}</div>${step?formula:''}<div class="cake-scene">${visual}</div><p class="cake-caption">${caption}</p><div class="cake-stage-controls"><button data-cake-prev ${step===0?'disabled':''}>Назад</button><button data-cake-next class="primary" ${step===2?'disabled':''}>${step===0?names[1]:names[2]}</button></div>`;
 host.querySelectorAll('[data-cake-step]').forEach(b=>b.onclick=()=>{step=+b.dataset.cakeStep;draw()});host.querySelector('[data-cake-prev]').onclick=()=>{step--;draw()};host.querySelector('[data-cake-next]').onclick=()=>{step++;draw()};}
 draw();
 }
 function intro(){return `<div class="mixed-intro-picture"><div class="cake-tray">${M.pies(11,4)}</div><div class="mixed-intro-labels"><span><b>2</b> целых пирога</span><span>и ещё ${M.frac(3,4)} пирога</span></div>${M.eq(`2 + ${M.frac(3,4)}`,M.mixed(2,3,4))}<p>В смешанной записи целая и дробная части стоят рядом. Знак «+» между ними не пишем.</p></div>`}
 return{mount,intro};
})();
