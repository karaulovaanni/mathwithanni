const assert=require('node:assert/strict'),A=require('../engine'),D=require('../data');
let count=0;
for(const topic of D.topics)for(const sec of D.flattenSections(topic))for(const t of sec.tasks){count++;if(t.kind==='input')assert(A.accept(t.answer,t.answer,t.mode),t.answer);if(t.kind==='fields')for(const [,a] of t.fields)assert(A.accept(a,a));if(t.kind==='audit'){assert.equal(A.equal(t.expr.replace(/<sup>(.*?)<\/sup>/g,'^$1').split('=')[0],t.answer),true);assert.equal(A.equal(t.expr.replace(/<sup>(.*?)<\/sup>/g,'^$1').split('=')[1],t.answer),t.valid);}}
for(const s of ['6x^2+4x-5','-5+4x+6x^2','(4/3)a^2b-(1/2)ab^2','0','-x^2+1/2','3','-a^2b+7ba^3'])assert(A.polynomialStandard(s),s);
for(const s of ['4x^2+2x^2+4x-5','2*(3x^2+2x)-5','6xx+4x-5','6x^2+4x-5+0','x-x','(2+3)x','x^(-2)+1','x^2+x^2','0x+1'])assert(!A.polynomialStandard(s),s);
assert(A.equal('4x^2+2x^2+4x-5','6x^2+4x-5'));
assert.throws(()=>A.accept('4x^2+2x^2+4x-5','6x^2+4x-5','standard'));
assert(!A.accept('6x^2-4x-5','6x^2+4x-5','standard'));
assert(A.equal('3/4x^2-(1/2)x','0,75x²−0,5x'));
assert.throws(()=>A.parse('alert(1);'));
assert.throws(()=>A.parse('1/0'));
assert.throws(()=>A.parse('(x+1'));
assert.equal(count,148);
console.log('148 task definitions; answer parsing, audits, exact equivalence, standard-form goal and invalid inputs passed.');

