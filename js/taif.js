/* Taif only: the fruit stall on the home page and the tola counter on rose.html */
(function(){
'use strict';
var d=document,$=function(i){return d.getElementById(i)},w=$('when');
if(w){var M=JSON.parse(w.dataset.months),bs=[].slice.call(w.querySelectorAll('[data-m]')),cr=[].slice.call(w.querySelectorAll('[data-in]')),
 set=function(n){$('wx-d').textContent=M[n][0]+'°';$('wx-n').textContent=M[n][1]+'°';$('wx-t').textContent=M[n][2]+(M[n][3]?' '+M[n][3]:'');
  cr.forEach(function(c){c.classList.toggle('on',c.dataset.in.split(' ').indexOf(String(n))>-1)});w.classList.toggle('bare',!cr.some(function(c){return c.classList.contains('on')}));
  bs.forEach(function(b,i){b.setAttribute('aria-pressed',String(i===n))})};
 bs.forEach(function(b,i){b.addEventListener('click',function(){set(i)})});set(new Date(Date.now()+108e5).getUTCMonth())}
var t=$('tola');
if(t){var h=[].slice.call(d.querySelectorAll('.heap i')),N=['','تولة وحدة','تولتان','3 تولات','4 تولات','5 تولات','6 تولات'],f=function(n){return n.toLocaleString('en-US')},
 go=function(){var n=+t.value;$('c-t').textContent=N[n];$('c-f').textContent=f(n*12000);$('c-p').textContent=f(n*360000);$('c-k').textContent=n;$('c-kw').textContent=n===1?'طبخة في قدر النحاس':n===2?'طبختان في قدر النحاس':'طبخات في قدر النحاس';if(n===2)$('c-k').textContent='';$('c-w').textContent=n*25;h.forEach(function(x,i){x.classList.toggle('on',i<n*12)})};
 t.addEventListener('input',go);go()}
})();
