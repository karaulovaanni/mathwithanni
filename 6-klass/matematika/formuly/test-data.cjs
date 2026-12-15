const assert=require('node:assert/strict');
require('./arithmetic.js');require('./data.js');
const D=globalThis.FormulaData;
// Recomputed numerical keys, in task order. Independent of implementation expressions.
const expected={
geometryRecall:[48,14,8,5.4,109.9,.314],
geometryPractice:[123.25,7200,1.44,62,34,12,21.98,9],
geometryTrainer:[31.2,23,11.2,182.25,62.8,7.065,32,11,2.5,1.2246,28.26,26],
motionPractice:[260,12,4,144,12,36,150,16.8,2.1,18,72,24,150],
motionTrainer:[165,4,10.5,150,3.5,240,5,60,80,10,2.25,1.5,48,18,12,27],
shoppingPractice:[396,269.5,10,48,35,67.5,108,324],
shoppingTrainer:[132,66.5,1.75,740,8,143.5,128.5,210,537,144,800,84]
};
let n=0;for(const [key,answers] of Object.entries(expected)){
assert.equal(D[key].length,answers.length,key);
D[key].forEach((raw,i)=>{const q=raw.task||raw;assert.ok(Math.abs(q.answer-answers[i])<1e-8,`${key}[${i}] ${q.answer} ≠ ${answers[i]}`);assert.ok(q.text&&q.unit&&q.hint);assert.ok(Number.isFinite(q.answer)&&q.answer>0);n++;});
}
assert.equal(D.geometryCutouts.length,3);
assert.deepEqual(D.geometryCutouts.map(c=>c.kind),['upper','notch','bottom']);
for(const c of D.geometryCutouts){
  const {width:w,height:h,cutWidth:a,cutHeight:b}=c;
  assert.ok(w>a&&h>b&&a>0&&b>0);
  let poly;
  if(c.kind==='upper')poly=[[0,0],[w-a,0],[w-a,b],[w,b],[w,h],[0,h]];
  else if(c.kind==='notch'){
    assert.ok(c.offset>0&&c.offset+b<h);
    poly=[[0,0],[w,0],[w,c.offset],[w-a,c.offset],[w-a,c.offset+b],[w,c.offset+b],[w,h],[0,h]];
  }else poly=[[0,0],[w,0],[w,h],[(w+a)/2,h],[(w+a)/2,h-b],[(w-a)/2,h-b],[(w-a)/2,h],[0,h]];
  const edges=poly.map((p,i)=>[p,poly[(i+1)%poly.length]]);
  const area=Math.abs(edges.reduce((sum,[p,q])=>sum+p[0]*q[1]-q[0]*p[1],0))/2;
  const perimeter=edges.reduce((sum,[p,q])=>sum+Math.hypot(p[0]-q[0],p[1]-q[1]),0);
  assert.equal(c.area,area,c.title+' area');
  assert.equal(c.perimeter,perimeter,c.title+' perimeter');
  assert.ok(c.hintArea&&c.hintPerimeter);
}
const tableKeys={motion:[144,60,5,81,60,1.75,2,9,24,24,27],shopping:[185,67.5,.75,238,420,14]};
for(const key of Object.keys(tableKeys)){D.tables[key].forEach((r,i)=>{assert.equal(r.answer,tableKeys[key][i]);assert.equal(r.cells.filter(c=>c.includes('?')).length,1);n++;});}
for(const type of ['motion','shopping'])for(const q of D.choices[type]){assert.ok(q.correct>=0&&q.correct<q.options.length);assert.equal(new Set(q.options).size,q.options.length);n++;}
for(const [source,result] of [['1,75',1.75],['3/4',.75],['1+3/4',1.75],['0',0],['109,9',109.9]])assert.equal(LetterMath.numeric(source),result);
for(const source of ['','abc','<script>','1/0','2++','window.alert(1)'])assert.throws(()=>LetterMath.numeric(source));
const all=[...D.geometryRecall.map(c=>c.task),...D.geometryPractice,...D.geometryTrainer,...D.motionPractice,...D.motionTrainer,...D.shoppingPractice,...D.shoppingTrainer];
assert.equal(new Set(all.map(q=>q.text)).size,all.length,'Task texts must be distinct');
console.log(`${n} static tasks verified, safe arithmetic inputs checked.`);
