(function(){
var ui=JSON.parse(document.getElementById('ui').textContent),d=document.getElementById('dlg');
window.openDlg=function(t,node){document.getElementById('dlgt').textContent=t;var b=document.getElementById('dlgb');b.textContent='';b.appendChild(node);d.showModal?d.showModal():d.setAttribute('open','')};
document.addEventListener('click',function(e){
  var w=e.target.closest('[data-wa]');
  if(w){var f=document.createDocumentFragment(),p=document.createElement('p'),q=document.createElement('p');p.textContent=ui.wa;q.className='bub';q.textContent=w.dataset.wa;f.append(p,q);openDlg(ui.waT,f)}
  if(e.target.closest('[data-close]')||e.target===d)d.close?d.close():d.removeAttribute('open')});
document.querySelectorAll('form[data-demo]').forEach(function(f){f.addEventListener('submit',function(e){e.preventDefault();f.querySelector('[role=status]').textContent=f.dataset.demo;f.reset()})});
function hash(){var x=location.hash&&document.getElementById(location.hash.slice(1));if(x&&x.tagName==='DETAILS')x.open=true}
addEventListener('hashchange',hash);hash();
})();
