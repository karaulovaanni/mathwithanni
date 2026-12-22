(()=>{
 const pairs=[[2,3,3,4],[5,8,1,2],[3,5,7,10],[4,9,5,6],[3,4,9,12],[7,10,2,5],[5,12,3,8],[6,7,11,14],[7,15,2,3],[8,11,15,22],[5,6,13,18],[9,13,17,26],[4,7,8,14],[11,17,23,34],[13,20,7,10],[8,15,11,20],[19,24,7,8],[13,16,19,24]];
 const section=document.createElement('section');
 section.id='fraction-line';
 section.innerHTML='<h2>Две дроби на одной прямой</h2><p class="rule">Чем правее точка, тем больше её координата. Равные дроби попадают в одну точку. Переключай деления над и под прямой, чтобы увидеть обе шкалы.</p><div class="trainer axis-game"></div>';
 document.getElementById('notebook').before(section);
 const link=document.createElement('a');link.href='#fraction-line';link.textContent='Прямая';
 document.querySelector('#outline a[href="#notebook"]').before(link);
 const host=section.querySelector('.trainer');
 const F=(n,d)=>'<span class="frac"><span>'+n+'</span><span>'+d+'</span></span>';
 const input=(key,label)=>'<input class="ax-'+key+'" inputmode="numeric" maxlength="3" aria-label="'+label+'" autocomplete="off">';
 const gcd=(a,b)=>b?gcd(b,a%b):a;
 let pos=0;
 function draw(){
  const [a,b,c,d]=pairs[pos],D=b*d/gcd(b,d),want=[a*D/b,c*D/d],scale=[false,false],marks=[null,null];
  let step=0,active=0,sign=null;
  host.innerHTML='<div class="numbers">'+pairs.map((_,j)=>'<button aria-current="'+(j===pos?'step':'false')+'">'+(j+1)+'</button>').join('')+'</div><div class="ax-source"><span>A '+F(a,b)+'</span><span>B '+F(c,d)+'</span></div><div class="ax-tools"><button aria-pressed="false">Сверху • '+b+' дел.</button><button aria-pressed="false">Снизу • '+d+' дел.</button></div><div class="ax-scroll"><div class="ax-plane"><div class="ax-track"></div></div></div><form><div class="ax-stage"></div><div class="ax-status" role="status"></div><div class="ax-actions"><button type="button" class="prev" '+(!pos?'disabled':'')+'>Назад</button><button class="primary">Проверить</button><button type="button" class="next" '+(pos===pairs.length-1?'disabled':'')+'>Дальше</button></div><button type="button" class="clear-axis">Сначала</button></form>';
  const one=s=>host.querySelector(s),all=s=>host.querySelectorAll(s);
  const stage=one('.ax-stage'),msg=one('.ax-status'),track=one('.ax-track'),plane=one('.ax-plane');
  const status=(s,ok=false)=>{msg.textContent=s;msg.style.color=ok?'#216058':'#933b31'};
  const move=j=>{pos=j;draw()};
  all('.numbers button').forEach((el,j)=>el.onclick=()=>move(j));
  one('.prev').onclick=()=>move(pos-1);one('.next').onclick=()=>move(pos+1);one('.clear-axis').onclick=draw;
  function paint(){
   const count=step===2?D:1;
   plane.style.minWidth=(Math.max(count*26,scale[0]?b*12:0,scale[1]?d*12:0)+102)+'px';
   track.innerHTML='<span class="ax-zero">0</span><span class="ax-one">1</span>';
   const place=(tag,cls,x)=>{const el=document.createElement(tag);el.className=cls;el.style.left=(100*x)+'%';track.append(el);return el};
   for(let j=0;j<=count;j++)place('i','ax-tick',j/count);
   [b,d].forEach((n,i)=>{if(scale[i])for(let j=0;j<=n;j++)place('i','ax-guide g'+i,j/n)});
   if(step!==2)return;
   marks.forEach((v,i)=>{if(v!==null)place('span','ax-dot g'+i,v/D).textContent='AB'[i]});
   for(let j=0;j<=D;j++){
    const button=place('button','ax-pick',j/D);
    button.type='button';button.setAttribute('aria-label','Отметить деление '+j);
    button.onclick=()=>{
     marks[active]=j;status('');
     if(marks[1-active]===null)active=1-active;
     paint();highlight()
    }
   }
  }
  all('.ax-tools button').forEach((el,i)=>el.onclick=()=>{scale[i]=!scale[i];el.setAttribute('aria-pressed',scale[i]);paint()});
  function highlight(){all('.ax-select button').forEach((el,i)=>el.setAttribute('aria-pressed',active===i))}
  function show(){
   status('');one('.primary').textContent=step===0?'Проверить знаменатель':step===1?'Разметить прямую':'Проверить';
   if(!step)stage.innerHTML='<label>Найди наименьший общий знаменатель '+input('D','Наименьший общий знаменатель')+'</label>';
   if(step===1)stage.innerHTML='<p>Запиши обе дроби с новым знаменателем.</p><div class="ax-convert">'+[[a,b],[c,d]].map(([n,k],i)=>'<div>'+FractionNotation.mark(F(n,k),input('k'+i,'Множитель '+ 'AB'[i]))+' = '+F(input('n'+i,'Новый числитель '+ 'AB'[i]),D)+'</div>').join('')+'</div>';
   if(step===2){
    stage.innerHTML='<p>Выбери A или B и нажми на нужную отметку. Затем сравни дроби.</p><div class="ax-select"><button type="button">A '+F(want[0],D)+'</button><button type="button">B '+F(want[1],D)+'</button></div><div class="ax-compare">'+F(a,b)+'<div>'+['&lt;','=','&gt;'].map(x=>'<button type="button" aria-pressed="false">'+x+'</button>').join('')+'</div>'+F(c,d)+'</div>';
    all('.ax-select button').forEach((el,i)=>el.onclick=()=>{active=i;highlight()});
    all('.ax-compare button').forEach((el,i)=>el.onclick=()=>{sign=i-1;status('');all('.ax-compare button').forEach(x=>x.setAttribute('aria-pressed',x===el))});
    highlight()
   }
   paint();
  }
  one('form').oninput=()=>status('');
  one('form').onsubmit=e=>{
   e.preventDefault();
   const value=k=>{const s=one('.ax-'+k).value.trim();return /^\d+$/.test(s)?Number(s):NaN};
   if(!step){
    if(value('D')!==D)return status(value('D')>D&&value('D')%D===0?'Это общий знаменатель, но есть меньший.':'Проверь наименьший общий знаменатель.');
   }else if(step===1){
    for(let i=0;i<2;i++){
     if(value('k'+i)!==D/[b,d][i])return status('Проверь множитель для '+ 'AB'[i]+'.');
     if(value('n'+i)!==want[i])return status('Проверь новый числитель для '+ 'AB'[i]+'.')
    }
   }else{
    if(marks.includes(null))return status('Отметь обе точки.');
    if(marks.some((v,i)=>v!==want[i]))return status('Проверь положение точки '+ 'AB'[marks[0]!==want[0]?0:1]+'. Считай промежутки от нуля.');
    if(sign===null)return status('Выбери знак сравнения.');
    if(sign!==Math.sign(want[0]-want[1]))return status('Точки стоят верно. Проверь знак сравнения.');
    return status(sign===0?'Верно! Точки совпали.':'Верно! Точка '+(sign>0?'A':'B')+' правее.',true)
   }
   step++;show()
  };
  show()
 }
 draw();
 if(location.hash==='#fraction-line')section.scrollIntoView()
})();
