(function(){
var $=function(i){return document.getElementById(i)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var calm=matchMedia('(prefers-reduced-motion: reduce)').matches,sb=calm?'auto':'smooth';
/* ---- tour ---- */
var steps=$$('.step'),links=$$('.stepnav a'),cur=-1;document.body.classList.add('js');
function show(i,focus){if(i<0||i>=steps.length||i===cur)return;cur=i;steps.forEach(function(s,k){s.hidden=k!==i});
 links.forEach(function(a,k){k===i?a.setAttribute('aria-current','step'):a.removeAttribute('aria-current')});
 var ol=links[i].closest('ol');ol.scrollLeft=links[i].offsetLeft-ol.clientWidth/2+links[i].offsetWidth/2;
 $('pbar').style.width=(i+1)/steps.length*100+'%';document.querySelector('.prog').setAttribute('aria-valuenow',i+1);
 document.body.classList.toggle('first',!i);$('cap').textContent=(i+1)+'/'+steps.length;$('prev').disabled=!i;$('next').hidden=i===steps.length-1;
 if(focus){scrollTo(0,0);var h=steps[i].querySelector('h1');h&&h.focus({preventScroll:true})}
 if(steps[i].id==='whatsapp')kmap('dmap').then(function(m){m.m.invalidateSize()}).catch(function(){})}
function fromHash(f){var k=steps.findIndex(function(s){return '#'+s.id===location.hash});show(k<0?0:k,f)}
function go(i){if(steps[i])location.hash=steps[i].id}
addEventListener('hashchange',function(){fromHash(true)});
$('next').onclick=function(){go(cur+1)};$('prev').onclick=function(){go(cur-1)};$$('[data-next]').forEach(function(b){b.onclick=function(){go(1)}});
document.addEventListener('keydown',function(e){if(e.target.closest('.feed,.fbscroll,.chat,.map,.car,input,dialog'))return;if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});

/* ---- WhatsApp ---- */
var W=JSON.parse($('wa').textContent),lang=W.l,chat=$('chat'),keys=$('keys'),run=0,stopped=false;
function T(o,l){return o[l||lang]||(W.l==='en'?o.en:o.fr)||o.fr}
function P(o){return o[W.l]||o.fr}
function rich(el,s){s=s.replace(/« /g,'«\u00a0').replace(/ (»|[:;?!%])/g,'\u00a0$1').replace(/Dr Abel/g,'Dr\u00a0Abel');s.split(/(\[\[.+?\]\])/).forEach(function(x){var m=x.match(/^\[\[(.+)\]\]$/);if(m){var p=document.createElement('span');p.className='ph';p.textContent=m[1];el.appendChild(p)}else el.appendChild(document.createTextNode(x))})}
function bub(me,s,tag){var b=document.createElement('div');b.className='b '+(me?'me':'');if(tag){var t=document.createElement('small');t.textContent=tag;b.appendChild(t)}if(s)rich(b,s);chat.appendChild(b);chat.scrollTop=chat.scrollHeight;return b}
function wait(ms){return new Promise(function(r){setTimeout(r,calm?0:ms)})}
function team(txt,tag,stop){$('curt').textContent=txt;$('curg').textContent=tag;$('cur').className=stop?'stop':'on'}
function voice(b,m){var v=document.createElement('button');v.type='button';v.className='voice';v.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4l13 8-13 8z" fill="currentColor"/></svg><span class="wv"><i></i></span><span>0:'+m.seconds+'</span>';var s=document.createElement('small');s.textContent=P(W.actions.transcript);var p=document.createElement('p');rich(p,T(m));if(lang==='pid')p.lang='pcm';v.onclick=function(){v.classList.remove('go');void v.offsetWidth;v.style.setProperty('--d',m.seconds+'s');v.classList.add('go')};v.setAttribute('aria-label',T(m));b.append(v,s,p)}
async function reply(id){var me=++run;setKeys([]);await wait(300);var ty=bub(false,'…');ty.classList.add('typing');await wait(650);ty.remove();if(me!==run)return false;
 for(var m of W.flows[id]){var b;if(m.type==='text')b=bub(false,T(m),P(W.quick));
  if(m.type==='voice'){b=bub(false,'',P(W.quick));voice(b,m)}
  if(m.type==='cards'){b=bub(false,'',P(W.quick));W.programme.forEach(function(c){var a=document.createElement('a');a.href=c.u;a.target='_blank';a.className='pcard';a.textContent=c.t;b.appendChild(a)})}
  chat.scrollTop=chat.scrollHeight;await wait(500);if(me!==run)return false}
 return true}
async function greet(){var me=++run;stopped=false;setKeys([]);await wait(400);if(me!==run)return;var b=bub(false,W.greeting[lang],P(W.auto));if(lang==='pid')b.lang='pcm';var ol=document.createElement('ul');W.menu.forEach(function(m){var li=document.createElement('li');li.textContent=m.id+'. '+m[lang];ol.appendChild(li)});b.appendChild(ol);var f=document.createElement('small');f.textContent=W.footer[lang];b.appendChild(f);chat.scrollTop=chat.scrollHeight;team('BONJOUR',P(W.team.active));menu()}
function setKeys(a){keys.textContent='';a.forEach(function(k){var b=document.createElement('button');b.type='button';b.textContent=k[0];if(k[2])b.className=k[2];if(k[3])b.setAttribute('aria-label',k[3]);b.onclick=k[1];keys.appendChild(b)})}
function menu(){var a=W.menu.map(function(m){return [m.id,function(){pick(m)},'n',m.id+'. '+m[lang]]});['fr','en','pid'].filter(function(x){return x!==lang}).forEach(function(x){a.push([x.toUpperCase(),function(){bub(true,x.toUpperCase());lang=x;greet()}])});
 a.push(['STOP',async function(){bub(true,'STOP');if(await reply('stop')){stopped=true;team('STOP',P(W.team.optedOut),true);start()}},'st']);setKeys(a)}
function start(){setKeys([['BONJOUR',function(){bub(true,'BONJOUR');greet()},'go']])}
async function pick(m){bub(true,m.id);team(m.id+'. '+P(m),P(W.team.active));if(!await reply(m.id))return;
 if(m.id==='5')setKeys([[P(W.actions.photo),photo,'go'],[P(W.actions.menu),menu]]);
 else if(m.id==='6')setKeys(W.roles.map(function(r){return [r,function(){role(r)}]}));else menu()}
async function photo(){var b=bub(true,'');b.classList.add('phb');b.insertAdjacentHTML('afterbegin',W.photo);b.append(P(W.actions.photoText));chat.scrollTop=chat.scrollHeight;if(!await reply('5b'))return;
 menu();await wait(900);if(cur!==1)return;$('wamap').scrollIntoView({behavior:sb,block:'center'});await wait(700);kmap('dmap').then(function(m){m.add()}).catch(function(){})}
async function role(r){bub(true,r);if(!await reply('6b'))return;if(!$('nv')){var li=document.createElement('li');li.id='nv';li.className='new';$('vols').prepend(li)}$('nv').innerHTML='<b></b><span></span>';$('nv').firstChild.textContent=P(W.team.newVol);$('nv').lastChild.textContent=r;menu()}
start();

/* ---- Facebook ---- */
$('rum').onclick=function(){var o=$('rep').hidden;$('rep').hidden=!o;this.setAttribute('aria-expanded',o)};
/* ---- TikTok ---- */
var feed=$('feed');function clip(){return Math.round(feed.scrollTop/feed.clientHeight)}
function to(i){feed.scrollTo({top:Math.max(0,Math.min(7,i))*feed.clientHeight,behavior:sb})}
$('cu').onclick=function(){to(clip()-1)};$('cd').onclick=function(){to(clip()+1)};
$$('[data-go]').forEach(function(b){b.onclick=function(){to(+b.dataset.go);feed.closest('.phone').scrollIntoView({behavior:sb,block:'center'})}});
feed.addEventListener('scroll',function(){var i=clip();$$('[data-go]').forEach(function(b,k){k===i?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current')})},{passive:true});
$$('[data-clip]').forEach(function(b){b.onclick=function(){openDlg(b.closest('.clip').querySelector('h3').textContent,$('clip'+b.dataset.clip).content.cloneNode(true))}});
/* ---- Outage ---- */
$('sw').checked=false;$('sw').onchange=function(){var o=this.checked;$('cut').classList.toggle('off',o);$('relay').hidden=!o;$$('[data-on]',$('cut')).forEach(function(x){x.textContent=o?x.dataset.off:x.dataset.on})};
/* ---- War room: days counted in Douala time (UTC+1, no DST) ---- */
var today=Math.floor((Date.now()+36e5)/864e5);
$$('[data-date]').forEach(function(p){var n=Date.parse(p.dataset.date+'T00:00:00Z')/864e5-today,b=p.firstChild;b.textContent=n>1?n+' '+p.dataset.days:n===1?'1 '+p.dataset.day:n===0?p.dataset.today:p.dataset.under});
var rd=$('qread');function rq(b){$$('.q31 [aria-pressed]').forEach(function(x){x.removeAttribute('aria-pressed')});b.setAttribute('aria-pressed','true');rd.textContent=b.dataset.q+' : '+(+b.dataset.v?b.dataset.v+' '+rd.dataset.unit:rd.dataset.none)}
$$('.q31 button').forEach(function(b){b.onclick=function(){rq(b)};b.onmouseenter=function(){rq(b)};b.setAttribute('aria-label',b.dataset.q)});rq($$('.q31 button').sort(function(a,b){return b.dataset.v-a.dataset.v})[0]);
fromHash(false);
})();
