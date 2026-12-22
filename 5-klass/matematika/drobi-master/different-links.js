/* Independent lessons are links, not hidden panels. */
(function(){
const files={'external-compare':'comparison-different.html','external-add':'addition-different.html','external-subtract':'subtraction-different.html'};
const select=document.querySelector('.lesson-page-bar select');if(!select)return;
const labels={'external-compare':'12 · Сравнение дробей с разными знаменателями','external-add':'13 · Сложение дробей с разными знаменателями','external-subtract':'14 · Вычитание дробей с разными знаменателями'};
for(const t of [{"label": "15 · Сложение и вычитание дробей с разными знаменателями", "url": "combine-fractions.html"}, {"label": "16.1 · Смешанные числа. Сложение и вычитание без перехода через целое", "url": "combine-mixed.html"}, {"label": "16.2 · Смешанные числа. Выделение целой части и размен единицы", "url": "mixed-and-fractions.html"}, {"label": "17 · Свойства сложения и вычитания. Удобные вычисления", "url": "smart-sums.html"}]){files[t.url]=t.url;labels[t.url]=t.label}
for(const [value,label] of Object.entries(labels)){const option=document.createElement('option');option.value=value;option.textContent=label;select.append(option)}
const previous=select.onchange;select.onchange=function(event){if(files[this.value])location.href=files[this.value];else previous?.call(this,event)};
})();