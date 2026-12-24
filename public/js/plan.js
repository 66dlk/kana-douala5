(function(){
var g=JSON.parse(document.getElementById('game').textContent),$=function(i){return document.getElementById(i)},b=[].slice.call(document.querySelectorAll('.projects button'));
function up(){var on=b.filter(function(x){return x.getAttribute('aria-pressed')==='true'}),s=on.reduce(function(n,x){return n+ +x.dataset.cost},0),l=g.budget-s;
$('left').textContent=(l<0?g.over:g.left)+' '+Math.abs(l)+' '+g.unit;$('bar').style.width=Math.min(100,s/g.budget*100)+'%';$('bar').parentNode.classList.toggle('over',l<0);
$('reveal').disabled=!on.length||l<0;return on.map(function(x){return x.dataset.id})}
b.forEach(function(x){x.addEventListener('click',function(){x.setAttribute('aria-pressed',x.getAttribute('aria-pressed')!=='true');$('list').hidden=true;up()})});
$('reveal').addEventListener('click',function(){var on=up();$('cmp').textContent=on.sort().join()===g.list.slice().sort().join()?g.same:g.different;$('list').hidden=false;$('list').scrollIntoView({block:'nearest'})});up();
})();
