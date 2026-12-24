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