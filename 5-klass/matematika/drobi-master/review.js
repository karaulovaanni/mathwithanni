(()=>{
const requested=new URLSearchParams(location.search).get('topic');const topic=['comparison','operations','mixed','mixedOperations'].includes(requested)?requested:'types';
$('#reviewTopic').textContent={types:'Правильные и неправильные дроби',comparison:'Сравнение дробей',operations:'Сложение и вычитание дробей',mixed:'Смешанные числа',mixedOperations:'Сложение и вычитание смешанных чисел'}[topic];
$('#reviewBack').href='index.html?v=nov29course#'+topic;
document.title='Всё ли усвоено? · '+$('#reviewTopic').textContent;
mountFractionReview(topic);
})();
