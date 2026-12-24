(function(){
var b=document.querySelector('[data-loadmap]');function go(){b.hidden=true;kmap('map').catch(function(){b.hidden=false})}
b.addEventListener('click',go);
if(!kmapSlow()&&'IntersectionObserver'in window){var o=new IntersectionObserver(function(e){if(e[0].isIntersecting){o.disconnect();go()}});o.observe(document.getElementById('map'))}
document.querySelectorAll('[data-f]').forEach(function(x){x.addEventListener('click',function(){var f=x.dataset.f;document.querySelectorAll('[data-f]').forEach(function(y){y.setAttribute('aria-pressed',y===x)});
document.querySelectorAll('.reps li').forEach(function(r){r.hidden=!!f&&r.dataset.s!==f});if(b.hidden)kmap('map').then(function(m){m.filter(f)})})});
})();
