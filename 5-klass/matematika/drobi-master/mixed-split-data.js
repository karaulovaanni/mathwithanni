/* Skills are separated by the need to exchange a whole; exact integer arithmetic. */
window.MixedCourseParts=(()=>{
 const M=MixedModels,L=LessonBoard,D=FractionLessonData,T=L.mixedTask,E=M.eq,F=M.frac,S=M.mixed;
 const isAdvanced=t=>{const{A,B,d,sign}=t.meta;return sign==='−'&&A%d<B%d};
 const withSolution=t=>({...t,solution:L.steps(t)});
 const story=(t,q)=>({...t,q,visual:'',level:1});
 const audit=(t,valid=false)=>FractionAudit.task(`${L.expression(t)} = ${M.from(t.answer[0]+(valid?0:t.answer[1]),t.answer[1])}`,'mixed',t.answer,valid);
 const pairs=ts=>ts.map(t=>({left:E(L.expression(t)),right:E(M.from(...t.answer)),task:t}));
 const chain=(A,B,C,d,first='+',second='−',bracket=false)=>{
 const inner=bracket?B+C:(first==='+'?A+B:A-B),N=bracket?A-inner:second==='+'?inner+C:inner-C;
 if(N<0)throw Error('Negative chain');const R=n=>M.from(n,d),expression=bracket?`${R(A)} − (${R(B)} + ${R(C)})`:`${R(A)} ${first} ${R(B)} ${second} ${R(C)}`;
 const intermediate=bracket?`${R(A)} − ${R(inner)}`:`${R(inner)} ${second} ${R(C)}`;
 const last=bracket?T(Math.floor(A/d),A%d,Math.floor(inner/d),inner%d,d,'−'):T(Math.floor(inner/d),inner%d,Math.floor(C/d),C%d,d,second);
 return{kind:'mixed',answer:[N,d],q:E(expression),chain:true,expression,solution:E(expression,intermediate)+L.steps(last),meta:{A,B,C,d,first,second,bracket,intermediate:inner,result:N}};
 };
 const firstGroups=['add','carry','subtract'].map(id=>D.groups.find(g=>g.id===id));
 const secondGroups=[
 {id:'natural',title:'Вычитаем из натурального числа',nav:'Из целого',note:'Разменяем одно целое: долей станет столько, сколько показывает знаменатель.',rule:'Одно целое заменяем равной ему дробью. Целых становится на 1 меньше.',cases:[
 ['Натуральное число минус дробь',T(3,0,0,2,5,'−'),[T(4,0,0,3,7,'−'),T(1,0,0,5,8,'−')]],
 ['Натуральное число минус смешанное',T(5,0,2,3,7,'−'),[T(8,0,3,4,9,'−'),T(6,0,2,5,11,'−')]]]},
 {id:'borrow',title:'Дробной части не хватает',nav:'Размен',note:'Сначала сравним дробные части. Если долей не хватает, разменяем одно целое и прибавим доли к уже имеющимся.',rule:'Уменьшаем целую часть на 1, к числителю прибавляем знаменатель. Затем вычитаем.',cases:[
 ['Смешанное число минус смешанное',T(3,1,1,3,5,'−'),[T(6,1,2,5,8,'−'),T(10,3,4,8,11,'−')]],
 ['Смешанное число минус дробь',T(2,1,0,4,5,'−'),[T(9,2,0,6,7,'−'),T(3,1,0,7,10,'−')]]]},
 {id:'chain',title:'Смешанные числа и обыкновенные дроби',nav:'Несколько действий',note:'Знаменатели одинаковые. Выполним действия по порядку; если есть скобки, начнём с них.',rule:'Сначала скобки, затем сложение и вычитание слева направо.',cases:[
 ['Сложение и вычитание подряд',chain(17,4,5,7),[chain(17,4,5,6),chain(17,4,1,5,'−','+')]],
 ['Вычитаем сумму из целого',chain(45,11,4,9,'+','−',true),[chain(40,19,1,8,'+','−',true),chain(77,38,4,11,'+','−',true)]]]}];
 const extraNatural=[T(2,0,0,5,6,'−'),T(12,0,4,7,10,'−'),T(9,0,0,8,13,'−'),T(10,0,6,3,8,'−')];
 const extraBorrow=[T(5,2,1,4,7,'−'),T(4,1,0,5,9,'−'),T(8,3,5,6,10,'−'),T(2,1,0,3,4,'−')];
 const practice1=Object.fromEntries(firstGroups.map(g=>[g.id,D.practice[g.id]]));
 const practice2=Object.fromEntries(secondGroups.map(g=>[g.id,[...g.cases.flatMap(c=>c[2]),...(g.id==='natural'?extraNatural:g.id==='borrow'?extraBorrow:[])].map(t=>t.chain?t:withSolution(t))]));
 const stories1=[
 story(T(3,2,1,4,7),'Для выставки приготовили '+S(3,2,7)+' м синей ленты и '+S(1,4,7)+' м белой. Сколько метров ленты приготовили всего?'),
 story(T(2,5,1,4,6),'Утром прошли '+S(2,5,6)+' км, вечером ещё '+S(1,4,6)+' км. Сколько километров прошли за день?'),
 story(T(7,6,2,3,9,'−'),'Было '+S(7,6,9)+' кг яблок. Продали '+S(2,3,9)+' кг. Сколько килограммов осталось?'),
 story(T(6,7,0,7,11,'−'),'Длина ленты '+S(6,7,11)+' м. Отрезали '+F(7,11)+' м. Сколько метров осталось?')];
 const stories2=[
 story(T(4,0,0,5,8,'−'),'В кувшине было 4 л воды. Отлили '+F(5,8)+' л. Сколько литров осталось?'),
 story(T(7,0,2,4,9,'−'),'Купили 7 м ткани. На занавески ушло '+S(2,4,9)+' м. Сколько метров ткани осталось?'),
 story(T(5,2,1,5,7,'−'),'Для похода приготовили '+S(5,2,7)+' кг крупы. Использовали '+S(1,5,7)+' кг. Сколько килограммов осталось?'),
 story(T(3,1,0,5,8,'−'),'Было '+S(3,1,8)+' л сока. Налили в стакан '+F(5,8)+' л. Сколько литров сока осталось?'),
 {...chain(36,15,2,6,'+','−',true),q:'От мотка длиной 6 м отрезали сначала '+S(2,3,6)+' м, затем ещё '+F(2,6)+' м. Сколько метров осталось?'},
 {...chain(20,6,1,5,'+','−',true),q:'В коробке было 4 кг орехов. Взяли '+S(1,1,5)+' кг для пирога и ещё '+F(1,5)+' кг для печенья. Сколько килограммов осталось?'}];
 const audits1=[audit(T(2,1,1,1,3),false),audit(T(3,4,0,4,7,'−'),true),audit(T(2,5,1,4,6),true),audit(T(7,3,2,1,8,'−'),false)];
 const audits2=[audit(T(4,0,0,3,7,'−'),true),audit(T(3,1,1,4,5,'−'),false),audit(T(6,0,2,5,9,'−'),false),audit(T(5,1,0,6,8,'−'),true)];
 const decisions=[T(3,4,1,2,5,'−'),T(3,1,1,4,5,'−'),T(6,0,2,3,7,'−'),T(5,6,0,6,11,'−'),T(1,0,0,3,4,'−'),T(7,2,0,5,9,'−')].map(t=>({q:`Нужно разменять одно целое?${t.q}`,kind:'choice',options:['Да, долей не хватает','Нет, долей хватает'],answer:isAdvanced(t)?0:1}));
 return{isAdvanced,chain,first:{groups:firstGroups,practice:practice1,stories:stories1,audits:audits1,pairs:pairs([T(2,1,3,0,5),T(4,3,2,0,5,'−'),T(1,4,2,3,5),T(6,4,0,4,5,'−')])},second:{groups:secondGroups,practice:practice2,stories:stories2,audits:audits2,decisions,pairs:pairs([T(4,0,0,3,7,'−'),T(7,0,3,4,7,'−'),T(3,1,1,5,7,'−'),T(5,2,0,5,7,'−')])}};
})();

/* Three disjoint banks: local skill practice, topical rehearsal, and a fresh mix. */
(()=>{
 const P=MixedCourseParts,T=LessonBoard.mixedTask,L=LessonBoard;
 const gcd=(a,b)=>b?gcd(b,a%b):a,rat=(n,d)=>{const g=gcd(n,d);return(n/g)+'/'+(d/g)};
 function key(t){const m=t.meta;if(!m)return null;const a=rat(m.A,m.d),b=rat(m.B,m.d);if(t.chain)return m.bracket?a+'−('+[b,rat(m.C,m.d)].sort().join('+')+')':a+m.first+b+m.second+rat(m.C,m.d);return m.sign==='+'?[a,b].sort().join('+'):a+'−'+b}
 const used=new Set();function remember(t){const k=key(t);if(k)used.add(k)}
 for(const data of[P.first,P.second]){data.groups.forEach(g=>g.cases.forEach(c=>[c[1],...c[2]].forEach(remember)));Object.values(data.practice).flat().forEach(remember);data.stories.forEach(remember);data.pairs.forEach(p=>remember(p.task))}
 const skills={add:['addMixed','addNatural','addFraction'],carry:['carry','wholeSum'],subtract:['subMixed','subNatural','subFraction'],natural:['naturalFraction','naturalMixed'],borrow:['borrowMixed','borrowFraction'],chain:['chainStraight','chainBracket']};
 let serial=1;
 function make(skill,k){const d=4+(k*7)%13,v=1+Math.floor(k/7)%5,w=2+(k*5)%14,a=1+k%(d-2),b=1+Math.floor(k/3)%(d-a-1),low=1+k%(d-2),high=low+1+Math.floor(k/4)%(d-low-1),W=v+2+k%7;
 switch(skill){
 case'addMixed':return T(w,a,v,b,d);
 case'addNatural':return k%2?T(v,0,w,a,d):T(w,a,v,0,d);
 case'addFraction':return k%2?T(0,b,w,a,d):T(w,a,0,b,d);
 case'carry':{const n=2+k%(d-2),m=d-n+1+Math.floor(k/3)%(n-1);return k%3?T(w,n,v,m,d):T(w,n,0,m,d)}
 case'wholeSum':return T(w,a,k%3?v:0,d-a,d);
 case'subMixed':return k%9===0?T(v,a,v,a,d,'−'):T(W,high,v,low,d,'−');
 case'subNatural':return T(W,a,v,0,d,'−');
 case'subFraction':return T(w,high,0,k%3?low:high,d,'−');
 case'naturalFraction':return T(w,0,0,high,d,'−');
 case'naturalMixed':return T(W,0,v,high,d,'−');
 case'borrowMixed':return T(W,low,v,high,d,'−');
 case'borrowFraction':return T(w,low,0,high,d,'−');
 case'chainStraight':return k%2?P.chain(w*d+low,high,b,d,'−','+'):P.chain(w*d+a,d-a,high,d);
 case'chainBracket':return P.chain((w+v+2)*d,v*d+a,b,d,'+','−',true);
 }}
 function fresh(skill,count,origin){const out=[];let attempts=0;while(out.length<count){if(++attempts>10000)throw Error('Insufficient unique fraction exercises');const t=make(skill,serial++),k=key(t);if(used.has(k))continue;used.add(k);out.push({...t,practiceOrigin:origin,practiceSkill:skill,solution:t.chain?t.solution:L.steps(t)})}return out}
 for(const data of[P.first,P.second]){
  data.groups.forEach(g=>g.cases.forEach((c,i)=>{c[2]=[...c[2].map(t=>({...t,practiceOrigin:'local',solution:t.chain?t.solution:L.steps(t)})),...fresh(skills[g.id][i],4,'local')]}));
  data.practice=Object.fromEntries(data.groups.map(g=>[g.id,skills[g.id].flatMap(s=>fresh(s,4,'topical'))]));
  data.mix=data.groups.flatMap(g=>skills[g.id].flatMap(s=>fresh(s,3,'mix')));
 }
 window.MixedCoursePractice={key,skills};
})();
