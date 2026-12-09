import json,re,sympy as S,subprocess
from pathlib import Path
from sympy.parsing.sympy_parser import parse_expr,standard_transformations,implicit_multiplication_application,convert_xor,rationalize
data_path=Path(__file__).resolve().parents[1]/'data.js'
D=json.loads(subprocess.check_output(['node','-e','console.log(JSON.stringify(require(process.argv[1])))',str(data_path)])); trans=standard_transformations+(convert_xor,implicit_multiplication_application,rationalize)
symbols={c:S.Symbol(c) for c in 'abcdefghijklmnopqrstuvwxyz'}
def P(s):return parse_expr(s.replace('−','-').replace(',','.'),local_dict=symbols,transformations=trans)
n=0
for topic in D['topics']:
 for sec in topic['sections']:
  for i,t in enumerate(sec['tasks']):
   if t.get('source') and t.get('mode')=='standard' and t.get('verify',True):
    assert S.expand(P(t['source'])-P(t['answer']))==0,(sec['id'],i,t['source'],t['answer']);n+=1
   if t.get('calc'):
    actual=P(t['calc']).subs({symbols[k]:S.Rational(str(v)) for k,v in t['values'].items()})
    assert S.simplify(actual-P(t['answer']))==0,(sec['id'],i,actual,t['answer']);n+=1
print('Independent SymPy checks:',n)
