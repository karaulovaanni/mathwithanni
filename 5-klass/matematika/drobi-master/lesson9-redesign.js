/* Lesson 09 only. Reusable stage navigation, bank decks and exact sector model. */
(() => {
  'use strict';
  const root = document.getElementById('equivalenceLesson');
  if (!root || root.dataset.redesign) return;
  root.dataset.redesign = '9';
  const P = window.FractionProperty, V = window.PropertyVisuals, F = window.MixedModels.frac;
  const $ = id => document.getElementById(id);
  const fraction = (n,d) => F(n,d);
  const field = (name,label) => '<input type="number" step="1" min="0" inputmode="numeric" autocomplete="off" data-l9-field="'+name+'" aria-label="'+label+'">';
  const pair = (prefix='answer') => '<span class="frac l9-entry"><span>'+field(prefix+'n','Числитель')+'</span><span>'+field(prefix+'d','Знаменатель')+'</span></span>';
  const equal = (a,b,c,d) => Number.isSafeInteger(a)&&Number.isSafeInteger(b)&&a>=0&&b>0&&a*d===b*c;
  function verdict(t, values, choice) {
    const n=values.answern,d=values.answerd,k=values.factor;
    if(t.audit) return choice==='valid'?t.auditValid:choice==='error'&&!t.auditValid&&equal(n,d,...t.answer);
    if(t.kind==='property') {
      if(!Number.isSafeInteger(k)||k<=0) return false;
      if(t.anyDivisor) return k>1&&t.n%k===0&&t.d%k===0&&n===t.n/k&&d===t.d/k;
      return k===t.factor&&n===t.answer[0]&&d===t.answer[1];
    }
    if(t.kind==='choice') return choice===String(t.answer);
    if(t.kind==='fractionChain') return t.answer.every((v,i)=>values['chain'+i]===v);
    if(t.kind==='fraction') return t.strict?n===t.answer[0]&&d===t.answer[1]:equal(n,d,...t.answer);
    return Number.isSafeInteger(values.number)&&values.number===t.answer;
  }
  // Bank deck: ordered questions, free navigation, local answer memory, no automatic hints.
  function mountDeck(host, bank) {
    let index=0, choice='', solved=new Set(), answers=new Map();
    const render=()=>{
      const t=bank[index], remembered=answers.get(index)||{};
      choice=remembered.choice||'';
      let content='';
      if(t.kind==='property'){
        const source=fraction(t.n,t.d), factor=field('factor',t.operation==='multiply'?'Дополнительный множитель':'Общий делитель');
        content='<div class="l9-math l9-transform">'+(t.operation==='multiply'?FractionNotation.mark(source,factor):source+'<span class="l9-divide-factor"> : '+factor+'</span>')+'<span>=</span>'+pair()+'</div>';
        if(t.operation==='divide') content='<p class="l9-field-note">Общий делитель и результат</p>'+content;
      } else if(t.kind==='numeratorBlank') content='<div class="l9-math">'+fraction(...t.source)+'<span>=</span>'+fraction(field('number','Пропущенный числитель'),t.targetDen)+'</div>';
      else if(t.kind==='fractionChain'){
        let c=0;content='<div class="l9-math">'+t.cells.map(p=>fraction(...p.map((v,j)=>v===null?field('chain'+c++,j?'Знаменатель':'Числитель'):v))).join('<span>=</span>')+'</div>';
      } else if(t.audit) content='<div class="l9-choice-group"><button data-l9-choice="valid">Всё верно</button><button data-l9-choice="error">Есть ошибка</button></div><div class="l9-audit-answer" '+(choice==='error'?'':'hidden')+'><p>Исправленная правая дробь</p>'+pair()+'</div>';
      else if(t.kind==='choice') content='<div class="l9-choice-group">'+t.options.map((x,i)=>'<button data-l9-choice="'+i+'">'+x+'</button>').join('')+'</div>';
      else if(t.kind==='fraction') content='<div class="l9-math">'+pair()+'</div>';
      else content='<div class="l9-math">'+field('number','Ответ')+'</div>';
      host.className='l9-deck types-trainer';
      host.innerHTML='<div class="l9-deck-top"><span>Задание '+(index+1)+' из '+bank.length+'</span><span>'+solved.size+' / '+bank.length+' верно</span></div><div class="l9-number-grid">'+bank.map((_,i)=>'<button data-l9-index="'+i+'" aria-label="Задание '+(i+1)+'" aria-current="'+(i===index?'step':'false')+'" class="'+(solved.has(i)?'task-solved':'')+'">'+(i+1)+'</button>').join('')+'</div><div class="l9-deck-task"><div class="practice-question">'+t.q+'</div>'+(t.visual?'<div class="practice-visual">'+t.visual+'</div>':'')+content+'<button class="primary l9-check">Проверить</button><p class="feedback" aria-live="polite"></p></div><div class="practice-navigation"><button class="l9-prev" '+(index===0?'disabled':'')+'>Назад</button><button class="l9-next" '+(index===bank.length-1?'disabled':'')+'>Следующее →</button></div>';
      const answerFields=[...host.querySelectorAll('[data-l9-field]')];
      answerFields.forEach(el=>{if(remembered[el.dataset.l9Field]!==undefined)el.value=remembered[el.dataset.l9Field]});
      const save=()=>answers.set(index,{choice,...Object.fromEntries(answerFields.map(el=>[el.dataset.l9Field,el.value]))});
      const syncChoice=()=>host.querySelectorAll('[data-l9-choice]').forEach(b=>b.setAttribute('aria-pressed',String(choice===b.dataset.l9Choice)));
      syncChoice();
      const clear=()=>{host.querySelector('.feedback').textContent='';host.querySelector('.feedback').className='feedback'};
      host.querySelectorAll('[data-l9-choice]').forEach(b=>b.onclick=()=>{choice=b.dataset.l9Choice;syncChoice();const a=host.querySelector('.l9-audit-answer');if(a)a.hidden=choice!=='error';clear();save()});
      const check=()=>{
        save();
        const active=answerFields.filter(el=>!el.closest('[hidden]')), out=host.querySelector('.feedback');
        if(active.some(el=>el.value.trim()==='')||((t.audit||t.kind==='choice')&&choice==='')){out.className='feedback';out.textContent='Заполни ответ.';return}
        const values=Object.fromEntries(answerFields.map(el=>[el.dataset.l9Field,el.value.trim()===''?NaN:Number(el.value)]));
        const ok=verdict(t,values,choice);
        out.className='feedback '+(ok?'l9-correct':'l9-wrong');out.textContent=ok?'Верно!': 'Пока неверно. Проверь запись и попробуй ещё раз.';
        if(ok){solved.add(index);host.querySelector('[data-l9-index="'+index+'"]').classList.add('task-solved');host.querySelector('.l9-deck-top span:last-child').textContent=solved.size+' / '+bank.length+' верно'}
      };
      answerFields.forEach(el=>{el.addEventListener('input',()=>{clear();save()});el.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();check()}})});
      host.querySelector('.l9-check').onclick=check;
      const go=i=>{save();index=i;render()};
      host.querySelectorAll('[data-l9-index]').forEach(b=>b.onclick=()=>go(+b.dataset.l9Index));
      host.querySelector('.l9-prev').onclick=()=>go(index-1);host.querySelector('.l9-next').onclick=()=>go(index+1);
    };render();
  }
  function mountModes(nav, host, modes) {
    nav.className='l9-mode-nav';
    const panels=modes.map(([key,label,bank],i)=>{
      const p=document.createElement('div');p.hidden=i!==0;p.dataset.mode=key;host.append(p);mountDeck(p,bank);return p;
    });
    nav.innerHTML=modes.map(([key,label],i)=>'<button data-mode-key="'+key+'" aria-pressed="'+(i===0)+'">'+label+'</button>').join('');
    nav.querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{panels.forEach((p,j)=>p.hidden=j!==i);nav.querySelectorAll('button').forEach((x,j)=>x.setAttribute('aria-pressed',String(i===j)))});
  }
  function replaceModes(navId,hostId,modes){const host=$(hostId);host.innerHTML='';host.className='';mountModes($(navId),host,modes)}
  // Existing banks, consolidated by the actual mathematical operation.
  replaceModes('propertyRuleModes','propertyRuleDeck',[
    ['multiply','Домножение',P.multiply],['target','Нужная запись',P.apply.filter(t=>t.operation==='multiply')],['given','Знаменатель известен',P.givenDen.filter(t=>t.targetDen>t.source[1])],['missing','Пропуски и x',P.missing],['chains','Цепочки',P.chains]
  ]);
  const worked=root.querySelector('.property-worked');
  worked.querySelector('summary').textContent='Разобранный пример';
  $('propertyWorkedExample').innerHTML='<div class="l9-math">'+FractionNotation.mark(F(3,7),'4')+'<span>=</span>'+F('3 · 4','7 · 4')+'<span>=</span>'+F(12,28)+'</div>';
  $('propertyRuleModes').addEventListener('click',()=>worked.open=false);
  replaceModes('propertyReduceModes','propertyReduceDeck',[
    ['divide','На заданное число',P.divide],['single','Один шаг',P.singleStep],['target','Нужная запись',P.apply.filter(t=>t.operation==='divide')],['full','До несократимой',P.reduction],['given','Пропущенный числитель',P.givenDen.filter(t=>t.targetDen<t.source[1])]
  ]);
  $('propertyFinishDeck').closest('.property-finish-practice').remove();
  replaceModes('propertyKindModes','propertyKindDeck',[['kinds','Вид дроби',P.kinds],['divisors','Общий делитель',P.divisors]]);
  mountDeck($('propertyAuditDeck'),P.audits);
  mountDeck($('propertyStoryDeck'),P.stories);
  const mix=$('propertyMixDeck');mix.innerHTML='';mix.className='';
  const mixNav=document.createElement('div');mix.before(mixNav);
  mountModes(mixNav,mix,[['all','Вся тема',P.mix],['operations','Вычисли и сократи',P.operations],['products','Произведения',P.products]]);
  // The original explanatory lab stays live. Add school-style diagonal notation without altering its state.
  const scene=$('propertyModelEquation');
  function markTrace(){
    const story=scene.querySelector('.property-number-story');if(!story||story.querySelector('.l9-trace'))return;
    const phase=Number(story.dataset.phase), operation=$('propertyModelOperations').querySelector('[aria-pressed=true]')?.textContent;
    if(!phase||!operation?.includes('Умнож'))return;
    const origin=story.querySelector('.property-number-origin .frac'),k=$('propertyModelFactor').value;
    if(origin){const wrapper=document.createElement('span');wrapper.className='l9-trace';wrapper.innerHTML=FractionNotation.mark(origin.outerHTML,k);origin.replaceWith(wrapper)}
  }
  new MutationObserver(markTrace).observe(scene,{childList:true});markTrace();
  $('property-law').querySelector('.property-law-statement').textContent='Если числитель и знаменатель дроби умножить или разделить на одно и то же натуральное число, то получится равная ей дробь.';
  $('property-law').querySelector('.property-law-examples > div:first-child .mx-equation').innerHTML=FractionNotation.mark(F(2,5),'3')+'<span>=</span>'+F('2 · 3','5 · 3')+'<span>=</span>'+F(6,15);
  // Bakery: each cake is a circle with congruent sectors. Drag or tap; the bank supplies every order.
  const orders=P.paint, names=['Клубничный','Ванильный','Черничный','Малиновый','Фисташковый','Медовый','Персиковый','Ягодный'];
  function cake(n,d,chosen,interactive){
    const R=91,cx=120,cy=114,point=(r,a)=>[cx+r*Math.cos(a),cy+r*Math.sin(a)].map(x=>x.toFixed(5)).join(' ');
    return '<svg class="l9-cake" viewBox="0 0 240 248" role="'+(interactive?'group':'img')+'" aria-label="Торт: '+n+' из '+d+' равных долей"><ellipse cx="120" cy="216" rx="108" ry="17" fill="#dcc6bb" opacity=".5"/><circle cx="120" cy="126" r="104" fill="#c58665"/><circle cx="120" cy="119" r="103" fill="#f3bf97"/><circle cx="120" cy="114" r="104" fill="#fff1d7"/><circle cx="120" cy="114" r="97" fill="#ffd7b2"/>'+Array.from({length:d},(_,i)=>{
      const a=-Math.PI/2+2*Math.PI*i/d,b=-Math.PI/2+2*Math.PI*(i+1)/d,m=(a+b)/2,on=chosen?chosen.has(i):i<n;
      const path='M'+cx+' '+cy+'L'+point(R,a)+' A'+R+' '+R+' 0 '+(d<2?1:0)+' 1 '+point(R,b)+' Z';
      return '<g '+(interactive?'tabindex="0" role="button" aria-label="Кусочек '+(i+1)+'" aria-pressed="'+on+'" data-cake-piece="'+i+'"':'')+'><path d="'+path+'" fill="'+(on?'#e98e9e':'#f8e4ba')+'" stroke="#fff9ee" stroke-width="'+(d>20?1:2)+'" stroke-linejoin="round"/>'+(d<=16?'<circle cx="'+(cx+R*.72*Math.cos(m))+'" cy="'+(cy+R*.72*Math.sin(m))+'" r="'+(d<=8?6:3.5)+'" fill="'+(on?'#a53f61':'#e6bd8b')+'" pointer-events="none"/>':'')+'</g>';
    }).join('')+'<circle cx="120" cy="114" r="4" fill="#fff9ee" pointer-events="none"/></svg>';
  }
  const bakery=$('property-paint');bakery.querySelector('h2').textContent='Пекарня · равные порции';
  const box=$('propertyPaintDeck');let orderIndex=0, selected=new Set(), completed=new Set();
  function drawBakery(){
    const t=orders[orderIndex];
    box.className='l9-bakery';
    box.innerHTML='<div class="l9-awning" aria-hidden="true"></div><div class="l9-bakery-inner"><div class="l9-bakery-head"><div><strong>Заказ № '+(orderIndex+1)+'</strong><span>'+names[orderIndex]+' торт</span></div><span class="l9-order-count">Готово '+completed.size+' из '+orders.length+'</span></div><div class="l9-number-grid">'+orders.map((_,i)=>'<button data-order="'+i+'" aria-current="'+(i===orderIndex?'step':'false')+'" class="'+(completed.has(i)?'task-solved':'')+'">'+(i+1)+'</button>').join('')+'</div><p>Собери такую же порцию второго торта. Торты одинаковые по размеру, но разрезаны по-разному.</p><div class="l9-cake-grid"><figure><figcaption>Заказ покупателя</figcaption>'+cake(t.n,t.d,null,false)+'<div class="l9-math">'+F(t.n,t.d)+'</div></figure><figure><figcaption>Торт на витрине</figcaption><div class="l9-interactive-cake">'+cake(selected.size,t.D,selected,true)+'</div><div class="l9-math l9-cake-record">'+F(selected.size,t.D)+'</div><small>Нажми на кусочки или перетащи их в коробку.</small></figure><div class="l9-cake-tray" tabindex="0" aria-label="Коробка для заказа"><span class="l9-box-icon" aria-hidden="true"></span><strong>Коробка заказа</strong><span class="l9-tray-count">'+selected.size+' кусочков</span><button class="l9-cake-clear">Очистить</button></div></div><div class="l9-bakery-actions"><button class="primary l9-order-check">Проверить заказ</button><button class="l9-order-next" '+(orderIndex===orders.length-1?'disabled':'')+'>Следующий заказ →</button></div><p class="feedback" aria-live="polite"></p><div class="l9-order-proof"></div></div>';
    const feedback=box.querySelector('.feedback'),proof=box.querySelector('.l9-order-proof');
    function sync(){
      box.querySelector('.l9-interactive-cake').innerHTML=cake(selected.size,t.D,selected,true);
      box.querySelector('.l9-cake-record').innerHTML=F(selected.size,t.D);
      box.querySelector('.l9-tray-count').textContent=selected.size+' кусочков';
      feedback.textContent='';proof.innerHTML='';bindPieces();
    }
    function toggle(i){selected.has(i)?selected.delete(i):selected.add(i);sync()}
    function bindPieces(){box.querySelectorAll('[data-cake-piece]').forEach(el=>{
      const i=+el.dataset.cakePiece;
      el.onclick=()=>toggle(i);el.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();toggle(i);box.querySelector('[data-cake-piece="'+i+'"]')?.focus()}};
      // Native HTML drag from SVG through pointer-independent drag source.
      el.setAttribute('draggable','true');el.addEventListener('dragstart',e=>{e.dataTransfer?.setData('text/plain',String(i));if(e.dataTransfer)e.dataTransfer.effectAllowed='copy'});
    })}
    const tray=box.querySelector('.l9-cake-tray');
    tray.ondragover=e=>{e.preventDefault();tray.classList.add('l9-drag-over')};tray.ondragleave=()=>tray.classList.remove('l9-drag-over');
    tray.ondrop=e=>{e.preventDefault();tray.classList.remove('l9-drag-over');const raw=e.dataTransfer?.getData('text/plain');if(raw&&/^\d+$/.test(raw)){const i=+raw;if(i>=0&&i<t.D){selected.add(i);sync()}}};
    // Pointer drag also works for SVG and touch; tapping remains the accessible fallback.
    let drag=null;
    const cakeHost=box.querySelector('.l9-interactive-cake');
    cakeHost.onpointerdown=e=>{const el=e.target.closest('[data-cake-piece]');if(el)drag={i:+el.dataset.cakePiece,x:e.clientX,y:e.clientY}};
    const up=e=>{if(!drag)return;const d=drag;drag=null;const r=tray.getBoundingClientRect();if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>12&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom){selected.add(d.i);sync()}};
    box.onpointerup=up;box.onpointercancel=()=>{drag=null};
    bindPieces();
    box.querySelector('.l9-cake-clear').onclick=()=>{selected.clear();sync()};
    box.querySelector('.l9-order-check').onclick=()=>{
      const ok=selected.size*t.d===t.n*t.D;feedback.className='feedback '+(ok?'l9-correct':'l9-wrong');
      feedback.textContent=ok?'Заказ готов! Порции равны.':'Порция пока не совпадает. Можно изменить количество кусочков.';
      if(ok){completed.add(orderIndex);box.querySelector('[data-order="'+orderIndex+'"]').classList.add('task-solved');box.querySelector('.l9-order-count').textContent='Готово '+completed.size+' из '+orders.length;proof.innerHTML='<div class="l9-math">'+FractionNotation.mark(F(t.n,t.d),t.D/t.d)+'<span>=</span>'+F(selected.size,t.D)+'</div>'}
    };
    const go=i=>{orderIndex=i;selected=new Set();drawBakery()};
    box.querySelectorAll('[data-order]').forEach(b=>b.onclick=()=>go(+b.dataset.order));box.querySelector('.l9-order-next').onclick=()=>go(orderIndex+1);
  }
  drawBakery();
  // Compact freely switchable lesson stages, preserving all legacy section IDs and URL hashes.
  const stages=[
    ['Разобраться',['equivalence','property-law','property-clock-story']],
    ['Пекарня',['property-paint','property-matching']],
    ['Домножение',['property-rule','property-invent']],
    ['Сокращение',['property-reduce','property-kinds']],
    ['Числовая прямая',['property-ray']],
    ['Закрепление',['property-practice','property-audits','property-stories']],
    ['В тетрадь',['property-sheets','property-notebook']]
  ];
  const cover=root.querySelector('.property-cover');
  cover.innerHTML='<div class="l9-title-line"><div><span class="l9-eyebrow">Дроби · Тема 9</span><h1>Основное свойство дроби.<br>Сокращение дробей</h1></div><div class="l9-title-art" aria-hidden="true">'+F(1,2)+'<span>=</span>'+F(2,4)+'</div></div>';
  const route=document.createElement('nav');route.className='l9-stage-nav';route.setAttribute('aria-label','Разделы темы 9');
  route.innerHTML=stages.map(([label,ids],i)=>'<a href="#'+ids[0]+'" data-stage="'+i+'">'+label+'</a>').join('');cover.after(route);
  const footer=document.createElement('div');footer.className='l9-stage-footer';root.append(footer);
  const sections=[...root.querySelectorAll(':scope > section')];
  let active=0;
  function showStage(i){
    active=i;
    const ids=stages[i][1];
    sections.forEach(s=>s.classList.toggle('l9-inactive',!ids.includes(s.id)));
    ids.forEach(id=>footer.before($(id)));
    route.querySelectorAll('a').forEach((a,j)=>{if(j===i)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
    footer.innerHTML=(i>0?'<a href="#'+stages[i-1][1][0]+'">← '+stages[i-1][0]+'</a>':'<span></span>')+(i<stages.length-1?'<a class="l9-next-stage" href="#'+stages[i+1][1][0]+'">'+stages[i+1][0]+' →</a>':'<a class="l9-next-stage" href="#topics">Все темы</a>');
  }
  function sync(){
    const activePanel=!root.hidden;document.body.classList.toggle('l9-active',activePanel);
    if(!activePanel)return;
    const hash=decodeURIComponent(location.hash.slice(1)),target=$(hash),section=target?.closest('section');
    const i=stages.findIndex(([,ids])=>ids.includes(section?.id||hash));
    showStage(i>=0?i:0);
  }
  route.addEventListener('click',e=>{const a=e.target.closest('a');if(a){showStage(+a.dataset.stage);if(location.hash===a.hash){e.preventDefault();$(stages[active][1][0]).scrollIntoView({block:'start'})}}});
  addEventListener('hashchange',sync);sync();
  // Export pure functions for subsequent lessons and arithmetic regression tests.
  window.Lesson9Components={verdict,mountDeck,mountModes,cake,stages};
})();
