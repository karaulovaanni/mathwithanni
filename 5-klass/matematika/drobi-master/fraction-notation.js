/* Additional multiplier written above the numerator, behind an angled bar. */
(function(root){
function mark(fraction,value){const input=String(value).includes('<input');return '<span class="fraction-with-factor">'+fraction+'<span class="dm-mark" '+(input?'':'role="note" aria-label="Дополнительный множитель '+value+'"')+'><svg viewBox="0 0 56 46" aria-hidden="true"><path d="M3 4L34 43" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg><span class="dm-value">'+value+'</span></span></span>'}
root.FractionNotation={mark};
})(typeof window==='undefined'?globalThis:window);