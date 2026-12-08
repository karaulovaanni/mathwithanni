(function(){
'use strict';
const M=window.LetterMath;
function mixed(s){const match=String(s).trim().match(/^([+-]?)(\d+)\s+(\d+)\s*\/\s*(\d+)$/);return match?(match[1]==='-'?'-':'')+'('+match[2]+'+'+match[3]+'/'+match[4]+')':s;}
function numeric(s){return M.numeric(mixed(s));}
function linear(a){if(typeof a==='string')a=M.parse(a);if(a.op==='num')return [0,a.v];if(a.op==='var'){if(a.v!=='x')throw Error('В этом уравнении неизвестное — x.');return [1,0];}if(a.op==='neg'){const [x,y]=linear(a.a);return [-x,-y];}if(a.op==='^'){if(a.n===0)return [0,1];if(a.n===1)return linear(a.a);throw Error('Здесь решаем уравнения первой степени.');}const [x,y]=linear(a.a),[u,v]=linear(a.b);if(a.op==='+')return [x+u,y+v];if(a.op==='-')return [x-u,y-v];if(a.op==='*'){if(Math.abs(x*u)>1e-10)throw Error('Не умножай неизвестное на неизвестное.');return [x*v+u*y,y*v];}if(Math.abs(u)>1e-10)throw Error('В пошаговом тренажёре не вводи x в делитель.');if(Math.abs(v)<1e-12)throw Error('На ноль делить нельзя.');return [x/v,y/v];}
const near=(a,b)=>Math.abs(a-b)<1e-8*Math.max(1,Math.abs(a),Math.abs(b));
function solve(left,right){const [a,b]=linear(left),[c,d]=linear(right);if(near(a,c))return near(b,d)?'all':'none';return (d-b)/(a-c);}
function equation(s){const p=String(s).replace(/[＝]/g,'=').split('=');if(p.length!==2||!p.every(x=>x.trim()))throw Error('Запиши левую и правую части через знак =.');p.forEach(x=>M.parse(x));return p.map(x=>x.trim());}
function checkRoot(left,right,s){const x=numeric(s);return near(M.evaluate(M.parse(left),{x}),M.evaluate(M.parse(right),{x}));}
function display(n){if(!Number.isFinite(n))return '—';if(near(n,Math.round(n)))return String(Math.round(n));for(let d=2;d<=240;d++){const p=Math.round(n*d);if(near(n,p/d))return p+'/'+d;}return String(Number(n.toFixed(8))).replace('.',',');}
const prec=a=>a.op==='+'||a.op==='-'?1:a.op==='*'?2:3;
function fmtAst(a){
 if(a.op==='num')return M.esc(String(a.v).replace('.',','));
 if(a.op==='var')return '<span class="var">'+a.v+'</span>';
 if(a.op==='neg')return '−'+(prec(a.a)<3?'('+fmtAst(a.a)+')':fmtAst(a.a));
 if(a.op==='^')return '('+fmtAst(a.a)+')<sup>'+a.n+'</sup>';
 if(a.op==='+'){
  const b=a.b;if(a.a.op==='num'&&Number.isInteger(a.a.v)&&a.a.v>0&&b.op==='/'&&b.a.op==='num'&&b.b.op==='num'&&b.a.v>0&&b.a.v<b.b.v)return '<span class="mixed">'+fmtAst(a.a)+' '+fmtAst(b)+'</span>';
 }
 if(a.op==='/')return '<span class="frac"><span>'+fmtAst(a.a)+'</span><span>'+fmtAst(a.b)+'</span></span>';
 const wrap=(v,p)=>prec(v)<p?'('+fmtAst(v)+')':fmtAst(v);
 if(a.op==='*'){const b=a.b,implicit=b.op==='var'||prec(b)===1;return wrap(a.a,2)+(implicit?'':' · ')+wrap(b,2);}
 return fmtAst(a.a)+' '+(a.op==='-'?'−':'+')+' '+(prec(a.b)<=1?'('+fmtAst(a.b)+')':fmtAst(a.b));
}
function fmt(s){try{return fmtAst(M.parse(mixed(s)));}catch{return M.esc(s);}}
function eq(left,right){return '<span class="equation"><span>'+fmt(left)+'</span><b>=</b><span>'+fmt(right)+'</span></span>';}
function next(q,op,value,newLeft,newRight){
 let operand=value;if(op!=='simplify'){
  if(!String(value).trim())throw Error('Укажи число или выражение для действия.');
  if(op==='*'||op==='/'){const k=numeric(value);if(near(k,0))throw Error('Чтобы сохранить корни, умножаем и делим обе части только на ненулевое число.');operand=String(k);}
  else linear(value);
 }
 const l=op==='simplify'?q.left:'('+q.left+')'+op+'('+operand+')',r=op==='simplify'?q.right:'('+q.right+')'+op+'('+operand+')';
 linear(newLeft);linear(newRight);
 return {ok:M.equivalent(l,newLeft)&&M.equivalent(r,newRight),expectedLeft:l,expectedRight:r};
}
window.EquationMath={...M,numeric,linear,solve,near,display,fmt,eq,equation,checkRoot,next};
})();
