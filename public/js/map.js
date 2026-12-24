/* Loads Leaflet only when a map is really wanted. Exposes window.kmap(id) -> Promise<{filter, add}>. */
(function(){
var ui=JSON.parse(document.getElementById('ui').textContent),lib,maps={};
function load(){return lib||(lib=new Promise(function(ok,no){var c=document.createElement('link');c.rel='stylesheet';c.href=ui.base+'/vendor/leaflet.css';document.head.appendChild(c);var s=document.createElement('script');s.src=ui.base+'/vendor/leaflet.js';s.onload=ok;s.onerror=no;document.head.appendChild(s)}))}
window.kmapSlow=function(){var n=navigator.connection;return !!n&&(n.saveData||/2g|3g/.test(n.effectiveType||''))};
window.kmap=function(id){return maps[id]||(maps[id]=load().then(function(){
  var d=JSON.parse(document.getElementById(id+'-data').textContent),st={},ms=[],box=document.getElementById(id);
  d.statuses.forEach(function(s){st[s.id]=s});
  var m=L.map(box,{scrollWheelZoom:false,zoomControl:true}).setView(d.center,d.zoom);m.attributionControl.setPrefix('');
  var t=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:17,attribution:'© OpenStreetMap'}).addTo(m),bad;
  t.on('tileerror',function(){if(bad)return;bad=1;var p=document.createElement('p');p.className='small';p.textContent=ui.off;box.parentNode.after(p)});
  function pin(r,cls){var s=st[r.status],i=document.createElement('div');i.style.setProperty('--c',s.color);var g=document.createElement('span');g.textContent=s.mark;i.appendChild(g);
    var k=L.marker([r.lat,r.lng],{icon:L.divIcon({className:'pin '+(cls||''),html:i,iconSize:[34,42],iconAnchor:[17,40],popupAnchor:[0,-38]}),title:r.quartier+', '+r.text,alt:r.quartier+', '+s.label}).addTo(m);
    var p=document.createElement('div'),b=document.createElement('b');b.textContent=r.quartier+' · '+s.label+' ('+d.sample+')';p.append(b,document.createElement('br'),r.text);k.bindPopup(p);
    k.bindTooltip(r.quartier,{permanent:true,direction:r.label||'bottom',offset:r.label==='left'?[-16,-22]:r.label==='top'?[0,-42]:[0,0],className:'plabel'});ms.push([r,k]);return k}
  d.reports.forEach(function(r){pin(r)});
  return {m:m,filter:function(f){ms.forEach(function(x){!f||x[0].status===f?x[1].addTo(m):x[1].remove()})},
    add:function(){var o=ms.filter(function(x){return x[0].id===d.extra.id})[0];m.invalidateSize();m.setView([d.extra.lat,d.extra.lng],14);if(!o)pin(d.extra,'drop').openPopup()}};
}))};
})();
