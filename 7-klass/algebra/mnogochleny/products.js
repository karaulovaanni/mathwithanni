(()=>{
const hues=['#7650b2','#167d87','#b76032'];
const math=s=>String(s).replace(/\((-?\d+)\/(\d+)\)/g,(_,a,b)=>'<span class="frac"><span>'+a+'</span><span>'+b+'</span></span>').replace(/\^(\d+)/g,'<sup>$1</sup>').replace(/\*/g,' · ').replace(/-/g,'−');
const task=(source,answer,solution)=>({kind:'input',expr:math(source),source,answer,solution,mode:'standard'});
const field=(expr,fields,solution)=>({kind:'fields',expr:math(expr),fields,solution});
const pick=(expr,options,correct,solution)=>({kind:'select',expr:math(expr),options:options.map(math),correct,solution});
const section=(id,title,body,tasks)=>({id,title,body,tasks});
const rule=(title,body,formula,note='')=>'<div class="rule"><h3>'+title+'</h3><p>'+body+'</p><div class="formula">'+math(formula)+'</div><small>'+note+'</small></div>';
const signed=(a,i)=>i===0?a.replace(/^\+/,''):(/^[+−-]/.test(a)?a:'+'+a);
function diagram(left,right,rows,final,caption){
 const a=left.length,b=right.length,W=100*(a+b)+140, start=70, rstart=start+100*a+40;
 const x=i=>start+i*100, y=j=>rstart+j*100, baseline=178;
 const arcs=left.map((_,i)=>right.map((_,j)=>{
  const from=x(i),to=y(j),h=19+i*38+j*8,mid=(from+to)/2;
  return '<path data-arc-group="'+i+'" d="M '+from+' 146 Q '+from+' '+h+' '+mid+' '+h+' Q '+to+' '+h+' '+to+' 146" stroke="'+hues[i]+'" stroke-width="3.3" fill="none" stroke-linecap="round"/><circle data-arc-group="'+i+'" cx="'+to+'" cy="146" r="4" fill="'+hues[i]+'"/>';
 }).join('')).join('');
 const tx=(v,cx,color,attr='')=>'<text x="'+cx+'" y="'+baseline+'" text-anchor="middle" fill="'+color+'" '+attr+'>'+v+'</text>';
 const label='('+left.map(signed).join(' ')+')('+right.map(signed).join(' ')+')';
 return '<div class="arc-demo" data-arc-active="all"><div class="arc-visual"><svg viewBox="0 0 '+W+' 208" role="img" aria-label="'+label+'; дуги показывают, какие члены перемножаются"><g>'+arcs+'</g><g font-family="Georgia, serif" font-size="35">'+tx('(',22,'#35324c')+left.map((v,i)=>tx(signed(v,i),x(i),hues[i],'font-weight="bold" data-arc-term="'+i+'"')).join('')+tx(')',x(a-1)+44,'#35324c')+tx('(',rstart-48,'#35324c')+right.map((v,j)=>tx(signed(v,j),y(j),'#35324c')).join('')+tx(')',y(b-1)+52,'#35324c')+'</g></svg></div><div class="arc-buttons" role="group" aria-label="Выбери член первой скобки">'+left.map((v,i)=>'<button type="button" class="arc-choice" data-arc-select="'+i+'" style="--arc-color:'+hues[i]+'" aria-pressed="false">Умножаем '+v.replace(/^\+/,'')+'</button>').join('')+'<button type="button" class="arc-choice all" data-arc-select="all" aria-pressed="true">Все дуги</button></div><div class="arc-rows">'+rows.map((r,i)=>'<div class="arc-row" data-arc-row="'+i+'" style="--arc-color:'+hues[i]+'"><span class="arc-row-label">'+left[i].replace(/^\+/,'')+' умножаем на каждый член</span><div class="arc-line">'+math(r)+'</div></div>').join('')+'</div><div class="arc-final"><span>Складываем произведения и приводим подобные</span><div class="arc-line">'+math(final)+'</div></div><p class="caption">'+caption+'</p></div>';
}
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-arc-select]');if(!button)return;
 const root=button.closest('.arc-demo'),v=button.dataset.arcSelect;root.dataset.arcActive=v;
 root.querySelectorAll('[data-arc-select]').forEach(x=>x.setAttribute('aria-pressed',String(x===button)));
 root.querySelectorAll('[data-arc-group]').forEach(x=>x.style.opacity=v==='all'||x.dataset.arcGroup===v?'1':'.07');
 root.querySelectorAll('[data-arc-term]').forEach(x=>x.style.opacity=v==='all'||x.dataset.arcTerm===v?'1':'.35');
 root.querySelectorAll('[data-arc-row]').forEach(x=>x.hidden=v!=='all'&&x.dataset.arcRow!==v);
 root.querySelector('.arc-final').hidden=v!=='all';
});
PolyData.topics.push({
 id:'binomial-product',title:'Умножение двучлена на многочлен',short:'Двучлен × многочлен',subtitle:'От двух скобок к распределительному свойству и стандартному виду',
 sections:[
 section('binomial-arcs','Два члена — две группы произведений',()=>rule('Из уже знакомого правила','Двучлен — это многочлен из двух членов. Обозначим вторую скобку буквой M. Тогда умножаем сначала первый член двучлена на M, а затем второй.','(a+b)M=aM+bM','В каждой группе снова применяем распределительное свойство.')+
 '<h3>Разбираем по дугам</h3>'+diagram(['x','+2'],['x','+3'],['x*x+x*3=x^2+3x','2*x+2*3=2x+6'],'x^2+3x+2x+6=x^2+5x+6','Четыре дуги — четыре произведения. Нажми на цветную кнопку, чтобы отдельно увидеть умножение каждого члена.')+
 rule('Правило умножения двучленов','Каждый член первой скобки умножаем на каждый член второй. Полученные произведения складываем.','(a+b)(c+d)=ac+ad+bc+bd','Затем приводим подобные члены. Если в обеих скобках по два члена, до упрощения записываем четыре произведения.'),[
 task('(x+1)(x+4)','x^2+5x+4','x²+4x+x+4 = x²+5x+4.'),
 task('(a+2)(a+5)','a^2+7a+10','a²+5a+2a+10 = a²+7a+10.'),
 task('(x-3)(x+2)','x^2-x-6','x²+2x−3x−6 = x²−x−6.'),
 task('(2m-1)(m-4)','2m^2-9m+4','2m²−8m−m+4 = 2m²−9m+4.')
 ]),
 section('binomial-trinomial','Если во второй скобке три члена',()=>'<h3>Минус — часть члена многочлена</h3>'+diagram(['x','−2'],['x²','+3x','−1'],['x*x^2+x*3x+x*(-1)=x^3+3x^2-x','(-2)*x^2+(-2)*3x+(-2)*(-1)=-2x^2-6x+2'],'x^3+3x^2-x-2x^2-6x+2=x^3+x^2-7x+2','Умножаем x и −2 на все три члена. Особенно следи за последней парой: (−2) · (−1) = +2.')+
 '<div class="special"><p><strong>Как оформить в тетради:</strong> сначала запиши все произведения, затем вычисли их и собери подобные.</p><div class="formula">'+math('(a+b)(c+d+e)=ac+ad+ae+bc+bd+be')+'</div><p>Две группы по три произведения: 2 · 3 = 6. Знаки уже входят в члены.</p></div>',[
 task('(x+1)(x^2+x+2)','x^3+2x^2+3x+2','x³+x²+2x+x²+x+2 = x³+2x²+3x+2.'),
 task('(a-2)(a^2+2a+3)','a^3-a-6','a³+2a²+3a−2a²−4a−6 = a³−a−6.'),
 task('(2x+3)(x^2-x+1)','2x^3+x^2-x+3','2x³−2x²+2x+3x²−3x+3 = 2x³+x²−x+3.'),
 field('(m-4)(2m^2+m-3)',[['Сколько произведений до упрощения?','6'],['Произведение (−4) · (−3)','12']],'2·3=6; два минуса дают плюс.'),
 pick('(a-3)(b-2)',['ab-2a-3b+6','ab-3b+6','ab-2a-3b-6'],[0],'Нужны все четыре пары: a·b, a·(−2), (−3)·b, (−3)·(−2).')
 ])],
 notebook:['Раскрой скобки устно: '+math('(x+2)(x-5)')+'.','Упрости: '+math('(3a-2)(a^2+a-4)')+'.','Представь в стандартном виде: '+math('(2x-3y)(x+y)')+'.']
},{
 id:'polynomial-product',title:'Умножение многочлена на многочлен',short:'Многочлен × многочлен',subtitle:'Любое число членов: раскрытие скобок, знаки и приведение подобных',
 sections:[
 section('polynomial-arcs','Каждый на каждый',()=>rule('Общее правило','Чтобы перемножить два многочлена, умножаем каждый член первого на каждый член второго. Все произведения складываем и приводим многочлен к стандартному виду.','(a+b+c)(d+e)=ad+ae+bd+be+cd+ce','Если в первой скобке m членов, а во второй n, до приведения подобных получается m · n произведений.')+
 diagram(['x²','+x','−2'],['x','+3'],['x^2*x+x^2*3=x^3+3x^2','x*x+x*3=x^2+3x','(-2)*x+(-2)*3=-2x-6'],'x^3+3x^2+x^2+3x-2x-6=x^3+4x^2+x-6','Три цвета: по одному для каждого члена первой скобки. Смена порядка множителей не меняет произведение.')+
 '<div class="special"><p><strong>Алгоритм:</strong></p><ol><li>Отметь члены обеих скобок вместе с их знаками.</li><li>Перемножь все пары, не пропуская ни одной.</li><li>Перемножь коэффициенты, сложи показатели одинаковых букв.</li><li>Приведи подобные члены и запиши стандартный вид.</li></ol></div>',[
 task('(x^2+2x+1)(x+2)','x^3+4x^2+5x+2','x³+2x²+2x²+4x+x+2 = x³+4x²+5x+2.'),
 task('(a^2-a+2)(a-1)','a^3-2a^2+3a-2','a³−a²−a²+a+2a−2 = a³−2a²+3a−2.'),
 field('(a+b+c)(x+y+z)',[['Число произведений до упрощения','9']],'3·3=9. Каждый член первой скобки умножается на три члена второй.')
 ]),
 section('three-by-three','Трёхчлен на трёхчлен',()=>diagram(['x²','+x','+1'],['x²','−x','+2'],['x^2*x^2+x^2*(-x)+x^2*2=x^4-x^3+2x^2','x*x^2+x*(-x)+x*2=x^3-x^2+2x','1*x^2+1*(-x)+1*2=x^2-x+2'],'x^4-x^3+2x^2+x^3-x^2+2x+x^2-x+2=x^4+2x^2+x+2','Девять произведений до упрощения. Члены −x³ и +x³ уничтожаются, а члены с x² и x объединяются.')+
 '<div class="special"><p><strong>Проверка:</strong> сколько произведений должно получиться из двух трёхчленов? Не путай число произведений до упрощения с числом членов в окончательном ответе.</p><div class="formula">'+math('3*3=9')+'</div></div>',[
 task('(x^2+x+1)(x^2-x+1)','x^4+x^2+1','x⁴−x³+x²+x³−x²+x+x²−x+1 = x⁴+x²+1.'),
 task('(x^2-2x+1)(x^2+x-1)','x^4-x^3-2x^2+3x-1','x⁴+x³−x²−2x³−2x²+2x+x²+x−1 = x⁴−x³−2x²+3x−1.'),
 task('(a+b-1)(a-b+2)','a^2-b^2+a+3b-2','a²−ab+2a+ab−b²+2b−a+b−2 = a²−b²+a+3b−2.'),
 task('(x^2+x+1)(x-1)+3x','x^3+3x-1','Первое произведение x³−1; добавляем 3x.')
 ])],
 notebook:['Упрости: '+math('(x^2+2x-1)(x^2-x+1)')+'.','Упрости: '+math('(a^2+ab+b^2)(a-b)')+'.','Раскрой скобки: '+math('(2x^2-x+3)(x^2+2x-1)')+'.']
});
})();

/* Extended practice: advanced seventh-grade tasks, using the existing exact checker. */
(()=>{
const math=s=>String(s).replace(/\((-?\d+)\/(\d+)\)/g,(_,a,b)=>'<span class="frac"><span>'+a+'</span><span>'+b+'</span></span>').replace(/\^(\d+)/g,'<sup>$1</sup>').replace(/\*/g,' · ').replace(/-/g,'−');
const E=(source,answer,solution,instruction='Приведи к стандартному виду.')=>({kind:'input',source,expr:math(source),answer,solution,mode:'standard',instruction,advanced:true});
const N=(source,answer,solution,instruction)=>({...E(source,answer,solution,instruction),mode:'expr'});
const F=(source,fields,solution)=>({kind:'fields',expr:math(source),source,fields,solution,advanced:true});
const A=(id,items)=>{const section=PolyData.topics.flatMap(t=>PolyData.flattenSections(t)).find(s=>s.id===id);if(!section)throw Error('Missing practice: '+id);section.tasks.push(...items);};
A('standard-form',[
 E('(-3/4)a^2b*8ab^2+(5/6)ab^2*6a^2b-2a^3b^3+7a^2b','-3a^3b^3+7a^2b','Коэффициент при a³b³: −6+5−2=−3; член 7a²b неподобен.'),
 E('0,8x^2y*5xy^2-3y^2*2x^3y+2yx^2xy^2-4x^2y','-4x^2y','Коэффициенты при x³y³: 4−6+2=0.'),
 E('-2a^2b*3ab^3+4ba^3b^3+2a^3b^4-(3/8)ab^2+(5/12)ab^2','(1/24)ab^2','Старшие члены исчезают: −6+4+2=0. Дробные коэффициенты: −9/24+10/24=1/24.')
]);
A('degree',[
 F('7x^4y^2-3x^2y*2x^2y-x^4y^2+5xy^3-2yxy^2+4',[['Число членов','2'],['Степень результата','4'],['Коэффициент при xy³','3']],'Старшие члены сокращаются. Остаётся 3xy³+4.'),
 F('(5/8)a^2b*8ab^2-5a^3b^3-2a^2b^2+3abab-7',[['Число членов','2'],['Степень результата','4'],['Свободный член','-7']],'Получаем a²b²−7: два члена, степень 4.')
]);
A('simplify-value',[
 N('7a^2b*3ab^2-21a^3b^3+(3/4)ab-2ba; a=-4, b=(2/5)','2','Старшие члены исчезают; (3/4−2)ab=−5ab/4; значение 2.','Упрости и вычисли.'),
 N('5xy^2x^2-2x^3*3y^2+x^3y^2+0,75xy-2; x=-8, y=(1/3)','-4','Остаётся 0,75xy−2. Подстановка даёт −2−2=−4.','Упрости и вычисли.')
]);
A('two-variables',[
 N('(3/8)x^2y^3-(5/4)xy^2+2; x=-2, y=(-2/3)','8/3','Первый член −4/9, второй 10/9, плюс 2 = 8/3.','Вычисли точное значение.'),
 N('0,4a^3b^2-(3/5)a^2b+1; a=-2, b=(1/2)','-1','−0,8−1,2+1=−1.','Вычисли точное значение.')
]);
A('inverse-value',[
 N('15x^2-2(6x^2-3x+4)-3(x^2+2x-5)+4x=9','1/2','Квадратные члены исчезают, 6x−6x=0; остаётся 4x+7=9.','Реши уравнение.'),
 N('(3/4)(8a^2-4a+12)-2(3a^2+a-1)=1','2','6a²−3a+9−6a²−2a+2=1; −5a+11=1.','Реши уравнение.')
]);
A('addition',[
 E('(3/4)x^2y-(5/8)xy^2+4+((-1/6)x^2y+(7/8)xy^2-9)','(7/12)x^2y+(1/4)xy^2-5','3/4−1/6=7/12; −5/8+7/8=1/4; 4−9=−5.'),
 E('(2a^3-5a^2b+3ab^2)+(4a^2b-2a^3-7ab^2)+(a^2b+6ab^2-8)','2ab^2-8','a³ и a²b сокращаются; 3−7+6=2.')
]);
A('subtraction',[
 E('(5x^3-2x^2+7x-3)-(3x^3-(2x^2-4x+1))+(-2x^3+x^2)','x^2+3x-2','Вычитаем всю вторую скобку: −3x³+2x²−4x+1. После объединения x³ и часть x² исчезают.'),
 E('((3/4)a^2-(5/8)ab+2)-((1/2)a^2+(3/8)ab-4)-((1/4)a^2-ab+6)','0','a²: 3/4−1/2−1/4=0; ab: −5/8−3/8+1=0; числа: 2+4−6=0.'),
 E('-(2a^2-3ab-(4b^2-a^2))+(a^2-5ab-6b^2)','-2a^2-2ab-2b^2','Первая часть −3a²+3ab+4b²; прибавляем вторую.')
]);
A('missing',[
 E('P-(3x^2-5x+7)=-2x^2+4x-9','x^2-x-2','К правой части прибавляем 3x²−5x+7.','Восстанови многочлен P.'),
 E('(3a^2-2ab+5b^2)-P=(1/2)a^2+4ab-3b^2','(5/2)a^2-6ab+8b^2','P равен первой скобке минус правая часть.','Восстанови многочлен P.')
]);
A('distribute',[
 E('(-3/8)a^2b*(16ab^2-8a^2b+12b^3-4a)','-6a^3b^3+3a^4b^2-(9/2)a^2b^4+(3/2)a^3b','Умножаем каждое из четырёх слагаемых на −3a²b/8.'),
 E('-0,6x^2y*(5xy^2-2,5x^2y+10y^3-5)','-3x^3y^3+1,5x^4y^2-6x^2y^4+3x^2y','Коэффициенты: −3; 1,5; −6; 3. Показатели одинаковых букв складываются.')
]);
A('combine-products',[
 E('3x(2x^2-x+4)-2x^2(3x-5)-4(2x^2+3x-1)','-x^2+4','Получаем 6x³−3x²+12x−6x³+10x²−8x²−12x+4.'),
 E('(3/4)ab*(8a^2-4ab+12b^2)-(5/6)a*(6a^2b-12ab^2+6b^3)','a^3b+7a^2b^2+4ab^3','Первая группа 6a³b−3a²b²+9ab³, вторая −5a³b+10a²b²−5ab³.'),
 E('-2x(3x^2-4x+1)+3x(2x^2-x-4)-5x(2x-3)','-5x^2+x','Кубы сокращаются; x²: 8−3−10=−5; x: −2−12+15=1.'),
 E('2a(3a-2b)-3b(4a-b)+2(5ab-3a^2)','-6ab+3b^2','a²: 6−6=0; ab: −4−12+10=−6.')
]);
A('reverse',[
 E('-3a^2b*P=12a^4b^2-9a^3b^3+6a^2b','-4a^2b+3ab^2-2','Делим каждый член справа на −3a²b.','Восстанови многочлен P.'),
 E('(3/4)x^2*P=6x^5-3x^3+(9/8)x^2','8x^3-4x+3/2','Делим каждый член на 3x²/4.','Восстанови многочлен P.')
]);
A('binomial-arcs',[
 E('(3x-5)(2x+7)','6x^2+11x-35','6x²+21x−10x−35.'),
 E('(4a-3b)(2a+5b)','8a^2+14ab-15b^2','8a²+20ab−6ab−15b².'),
 E('((3/4)x-2y)(4x+(1/2)y)','3x^2-(61/8)xy-y^2','3x²+3xy/8−8xy−y².'),
 E('(2x+3)(2x-3)-(x-4)(x+4)','3x^2+7','Первое произведение 4x²−9, второе x²−16; вычитаем.'),
 E('(a^2-2b)(3a^2+b)','3a^4-5a^2b-2b^2','3a⁴+a²b−6a²b−2b².'),
 E('(0,5m-4n)(6m+2n)','3m^2-23mn-8n^2','3m²+mn−24mn−8n².')
]);
A('binomial-trinomial',[
 E('(3x-2)(2x^2-5x+4)','6x^3-19x^2+22x-8','6x³−15x²+12x−4x²+10x−8.'),
 E('(2a-3b)(a^2+2ab-4b^2)','2a^3+a^2b-14ab^2+12b^3','2a³+4a²b−8ab²−3a²b−6ab²+12b³.'),
 E('((1/2)x-3)(4x^2+6x-8)','2x^3-9x^2-22x+24','2x³+3x²−4x−12x²−18x+24.'),
 E('(x-2)(x^2+2x+4)+(x+1)(x-1)','x^3+x^2-9','Первое произведение x³−8, второе x²−1.'),
 E('(2m+1)(m^2-3m+2)-(m-2)(2m^2+m-1)','-2m^2+4m','Первое произведение 2m³−5m²+m+2, второе 2m³−3m²−3m+2.'),
 E('(a^2-b)(2a^2+3b-1)','2a^4+a^2b-a^2-3b^2+b','2a⁴+3a²b−a²−2a²b−3b²+b.')
]);
A('polynomial-arcs',[
 E('(2x^2-3x+4)(3x-2)','6x^3-13x^2+18x-8','6x³−4x²−9x²+6x+12x−8.'),
 E('(a^2-ab+3b^2)(2a-4b)','2a^3-6a^2b+10ab^2-12b^3','2a³−4a²b−2a²b+4ab²+6ab²−12b³.'),
 E('((1/2)x^2-3x+4)(2x+5)','x^3-(7/2)x^2-7x+20','x³+5x²/2−6x²−15x+8x+20.'),
 E('(x^3-x^2+2x-3)(x+2)','x^4+x^3+x-6','x⁴+2x³−x³−2x²+2x²+4x−3x−6.'),
 E('(2a^2-a+3)(a-4)-a(2a^2-9a+2)','5a-12','Первое произведение 2a³−9a²+7a−12, вычитаем 2a³−9a²+2a.')
]);
A('three-by-three',[
 E('(2x^2-x+3)(x^2+2x-1)','2x^4+3x^3-x^2+7x-3','Три группы: 2x⁴+4x³−2x²; −x³−2x²+x; 3x²+6x−3.'),
 E('(a^2+2ab-b^2)(a^2-ab+2b^2)','a^4+a^3b-a^2b^2+5ab^3-2b^4','После девяти произведений объединяем a³b: −1+2=1, a²b²: 2−2−1=−1, ab³: 4+1=5.'),
 E('(x^2-2x+3)(x^2+2x+3)','x^4+2x^2+9','Кубические и линейные члены исчезают; x²: 3−4+3=2.'),
 E('((1/2)x^2-x+2)(2x^2+2x-3)','x^4-x^3+(1/2)x^2+7x-6','x⁴+x³−3x²/2−2x³−2x²+3x+4x²+4x−6.'),
 E('(x^2+x-2)(x^2-x+2)-(x^2+1)(x^2-1)','-x^2+4x-3','Первое произведение x⁴−x²+4x−4, второе x⁴−1.'),
 E('(a+b+1)(a-b-1)-(a-b)(a+b)','-2b-1','Первое произведение a²−b²−2b−1; второе a²−b².'),
 E('(x^2-3x+2)(x^2+x-4)-(x^2-2x)(x^2-3)','-2x^2+8x-8','Первое произведение x⁴−2x³−5x²+14x−8; второе x⁴−2x³−3x²+6x.'),
 N('(x+3)(x-2)-(x-1)(x+4)=8','-5','Первое произведение x²+x−6, второе x²+3x−4; −2x−2=8.','Раскрой скобки и реши уравнение.')
]);
})();
