(()=>{
const requested=new URLSearchParams(location.search).get('topic');const topic=['comparison','operations','mixed','mixedOperations','mixedAdvanced'].includes(requested)?requested:'types';
$('#reviewTopic').textContent={types:'Правильные и неправильные дроби',comparison:'Сравнение дробей',operations:'Сложение и вычитание дробей',mixed:'Смешанные числа',mixedOperations:'Смешанные числа · часть 1',mixedAdvanced:'Вычитание с разменом · часть 2'}[topic];
$('#reviewBack').href='index.html?v=nov29course#'+topic;
document.title='Всё ли усвоено? · '+$('#reviewTopic').textContent;
mountFractionReview(topic);
})();
