const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict'),path=require('path');
const root=path.join(__dirname,'..'),ctx={};vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root,'engine.js'),'utf8')+';globalThis.A=Algebra',ctx);
vm.runInContext(fs.readFileSync(path.join(root,'data.js'),'utf8')+';globalThis.D=MonoData',ctx);
const A=ctx.A,D=ctx.D;
assert(A.equal('0,75x^2y','(3/4)yx^2'));
assert(A.equal('2(k+1)','2+2k'));
assert(!A.equal('-x^2','(-x)^2'));
assert(A.equal('-x^3','(-x)^3'));
assert(!A.standard('2x*x'));
assert(A.standard('(-3/4)x^4y'));
assert.throws(()=>A.accept('2x*x','2x^2','standard'));
assert.throws(()=>A.accept('125a^6','(5a^2)^3','expr',3));
assert(A.accept('(-3a^4b^2)^2','(3a^4b^2)^2','expr',2));
assert.throws(()=>A.parse('1/0'));
assert.throws(()=>A.parse('1;alert(1)'));
let count=0,algebra=0,fields=0;
function text(html){return String(html).replace(/<sup>(.*?)<\/sup>/g,'^($1)').replace(/<span class="frac"><span>(.*?)<\/span><span>(.*?)<\/span><\/span>/g,'(($1)/($2))').replace(/<[^>]*>/g,'').trim();}
for(const topic of D.topics)for(const sec of D.flattenSections(topic)){assert(sec.tasks.length>0);assert(sec.body().length>0);for(const task of sec.tasks){count++;if(task.kind==='input'){assert(A.accept(task.answer,task.answer,task.mode,task.outer));let raw=text(task.expr);if(!['unknown-degree','division-type'].includes(sec.id)&&!/[а-яА-ЯёЁ=—]/.test(raw)){try{assert(A.equal(raw,task.answer),'Bad key: '+raw+' = '+task.answer);algebra++;}catch(e){console.error('Failed original expression:',raw);throw e;}}}if(task.kind==='fields')for(const [label,key]of task.fields){assert(A.equal(key,key),label);fields++;}if(task.kind==='transform-select'){assert(task.correct.length>0);task.options.forEach((option,i)=>{const raw=text(option),poly=A.parse(raw),monomial=poly.size<=1&&[...poly.keys()].every(k=>Object.values(A.vars(k)).every(n=>n>=0));assert.equal(monomial,task.answers[i]!==null,'Bad classification: '+raw);if(task.answers[i]!==null){assert(A.equal(raw,task.answers[i]),'Bad standard form: '+raw);assert(A.standard(task.answers[i]));}});}if(task.kind==='select'){assert(task.correct.length>0);assert(new Set(task.correct).size===task.correct.length);assert(task.correct.every(i=>i>=0&&i<task.options.length));}}}
// All numerical powers of the screenshot example and the parameter example.
assert(A.equal('(a^5b^5)^2*(b/2*c)^3*(2c^2a^2)^4','2a^18b^13c^11'));
assert(A.equal('(-58/3)*(1/5)*(-12/5)','232/25'));
assert(A.equal('(n+1)+2+(m+1)','m+n+4'));
assert(A.equal('3+2+n+5','n+10'));
console.log(JSON.stringify({tasks:count,originalExpressionsChecked:algebra,fieldKeysChecked:fields,topics:D.topics.map(t=>({id:t.id,tasks:D.flattenSections(t).reduce((n,s)=>n+s.tasks.length,0),notebook:t.notebook.length}))},null,2));
