/* Small follow-up examples stay closed until the lesson needs them. */
(()=>{const M=MixedModels,V=FractionOperations,{frac:F,eq:E}=M;
function examples(rows,render,solution){return `<details class="case-practice course-self"><summary>Попробуй самостоятельно</summary>${rows.map(t=>`<div class="case-exercise">${render(t)}<details><summary>Шаги</summary>${solution(t)}</details></div>`).join('')}</details>`}
 // Equal-denominator fraction cases: two unworked examples under every worked row.
 const fractionRows=[...document.querySelectorAll('#operations .op-rule-pair article'),...document.querySelectorAll('#operations-cases .op-case-row')];
 const specs=[[[1,2,7,'+'],[2,3,9,'+']],[[6,2,7,'-'],[8,3,9,'-']],[[1,3,7,'+'],[2,4,9,'+']],[[2,5,7,'+'],[5,4,9,'+']],[[5,4,7,'+'],[7,5,9,'+']],[[3,0,7,'+'],[5,0,9,'+']],[[6,2,7,'-'],[8,3,9,'-']],[[7,2,7,'-'],[9,4,9,'-']],[[4,4,7,'-'],[6,6,9,'-']],[[4,0,7,'-'],[6,0,9,'-']]];
 fractionRows.forEach((row,i)=>row.insertAdjacentHTML('beforeend',examples(specs[i],t=>`<div class="op-equation">${i===7?`1 − ${V.frac(t[1],t[2])}`:i===5||i===9?`${V.frac(t[0],t[2])} ${i===5?'+':'−'} 0`:V.expression(...t)} = ?</div>`,t=>(i===7?`<div class="op-equation">1 − ${V.frac(t[1],t[2])} = ${V.frac(t[2],t[2])} − ${V.frac(t[1],t[2])}</div>`:'')+V.equation(...t))));
 // Definitions of proper/improper fractions get the same short independent practice.
 document.querySelectorAll('#types-definition .type-rules article').forEach((row,i)=>row.insertAdjacentHTML('beforeend',examples(i?[[8,8],[11,8]]:[[3,8],[5,9]],([n,d])=>E(`${F(n,d)} — какая дробь?`),([n,d])=>`<p>${n} ${n<d?'меньше':n===d?'равно':'больше'} ${d}. Дробь ${n<d?'правильная':'неправильная'}.</p>`)));
 document.querySelectorAll('.source-note').forEach(el=>el.remove());
window.dispatchEvent(new Event('hashchange'));window.refreshFractionOutline?.();})();
