import { h, a, json, DEMO, MODE } from './lib.mjs';
import { art, visionWide, lagoon, wave, icon } from './art.mjs';
import { url, asset, ex, wa, pidgin } from './layout.mjs';
const head = (c, l, t, lead) => `<section class="phead"><div class="in"><a class="back" href="${url(l)}">${h(c.site.ui.back)}</a><h1>${h(t)}</h1><p>${h(lead)}</p></div>${wave('#fff')}</section>`;
const lazy = 'loading="lazy" decoding="async"';

export const map = (c, id, opts = {}) => `<div class="mapbox"><div class="map" id="${id}" role="region" aria-label="${a(c.signale.title)}"></div>${opts.button ? `<button type="button" class="btn y" data-loadmap>${h(c.signale.loadMap)}</button>` : ''}</div><script type="application/json" id="${id}-data">${json({ center: c.signale.center, zoom: c.signale.zoom, reports: c.signale.reports, extra: c.signale.newReport, statuses: c.signale.statuses, sample: c.site.ui.sample })}</script>`;
export const st = (c, id) => { const s = c.signale.statuses.find(x => x.id === id); return `<span class="st" data-st="${id}" style="--c:${s.color}"><i aria-hidden="true">${s.mark}</i>${h(s.label)}</span>`; };

const vision = (c, l) => { const v = c.site.vision; return `<section class="vision"><div class="in"><h2>${h(v.title)}</h2><p>${h(v.text)}</p><p>${h(v.people)}</p><p>${h(v.status)}</p><a href="${url(l, 'programme')}">${h(v.link)}</a></div>${visionWide}</section>`; };
export const pages = {
  '': (c, l) => {
    const s = c.site, u = s.hub, live = c.pourquoi.voteAppeal;
    return { title: s.ogTitle, cls: 'hub', body: `<section class="hero">${lagoon}<div class="in">
<img class="portrait" src="${asset('img/portrait.webp')}" width="640" height="776" alt="${a(s.nameText)}" fetchpriority="high">
<div class="plates"><p class="commune">${icon('pin')}<span>${h(s.commune)}</span></p>${live ? `<p class="vb">${h(live.word)}</p>` : ''}<h1>${h(s.name)}</h1><p class="role">${h(s.role)}</p><p class="lead">${h(s.listLead)} <b>${h(s.listHead)}</b></p></div></div>${wave()}</section>
<section class="slogan"><p class="in"><span aria-hidden="true">«</span> ${h(s.slogan)} <span aria-hidden="true">»</span></p></section>
<section class="band"><div class="in"><h2>${h(u.title)}</h2><nav class="six">${u.buttons.map(b => `<a href="${url(l, b.to)}">${icon(b.icon)}<b>${h(b.label)}</b><small>${h(b.sub)}</small></a>`).join('')}</nav>${pidgin(c, 'hub')}</div></section>
${vision(c, l)}
${live ? `<section class="appeal"><div class="in"><b>${h(live.word)}</b><p>${h(live.text)}</p></div></section>` : ''}
<section class="health"><div class="pic">${art('health')}</div><div class="in"><h2>${h(u.healthTitle)}</h2><ul>${u.health.map(x => `<li>${h(x)}</li>`).join('')}</ul></div></section>
${DEMO ? `<section class="promo"><div class="in"><div><h2>${h(u.demoTitle)}</h2><p>${h(u.demoText)}</p></div><a class="btn y big" href="${url(l, 'demo')}">${h(s.ui.seeDemo)}</a></div></section>` : ''}` };
  },
  candidat: (c, l) => {
    const d = c.candidat;
    return { title: d.title, body: `${head(c, l, d.title, d.lead)}<section class="band"><div class="in two"><div><div class="video"><img src="${asset('img/portrait.webp')}" width="640" height="776" alt=""><span class="playb">${icon('play')}</span></div><p><b>${h(d.videoTitle)}</b><br>${h(d.videoNote)}</p></div>
<div><div class="figs">${d.figures.map(f => `<p>${h(f.value)}<span>${h(f.label)}</span></p>`).join('')}</div><h2 class="sr">${h(d.figuresTitle)}</h2>${d.story.map(x => `<h2>${h(x.title)}</h2><p>${h(x.text)}</p>`).join('')}</div></div></section>${vision(c, l)}` };
  },
  programme: (c, l) => {
    const d = c.programme;
    return { title: d.title, body: `${head(c, l, d.title, d.lead)}<section class="band"><div class="in pillars">${d.pillars.map((p, i) => `<details class="pillar" id="${p.id}"${i ? '' : ' open'}><summary><span class="pic">${art(p.art)}</span><span><b>${h(p.title)}</b><small>${h(p.topics)}</small></span></summary><dl>${d.questions.map(q => `<div><dt>${h(q.label)}</dt><dd>${h(p[q.key])}${DEMO ? `<small>${h(q.hint)}</small>` : ''}</dd></div>`).join('')}</dl></details>`).join('')}</div></section>` };
  },
  plan: (c, l) => {
    const d = c.plan, g = d.game;
    return { title: d.title, js: ['js/plan.js'], body: `${head(c, l, d.title, d.lead)}<section class="band"><div class="in"><h2>${h(d.timelineTitle)}</h2><ol class="time">${d.timeline.map(t => `<li><b>${h(t.days)}</b><h3>${h(t.title)}</h3><p>${h(t.text)}</p></li>`).join('')}</ol></div></section>
<section class="game"><div class="in"><h2>${h(g.title)}</h2><p>${h(g.intro)}</p><p class="small">${ex(c)} ${h(g.note)}</p>
<div class="purse" aria-live="polite"><p id="left"></p><div class="bar"><i id="bar"></i></div></div>
<div class="projects">${g.projects.map(p => `<button type="button" aria-pressed="false" data-id="${p.id}" data-cost="${p.cost}"><span class="pic">${art(p.art)}</span><b>${h(p.label)}</b><span class="cost">${p.cost} ${h(g.unit)}</span></button>`).join('')}</div>
<button type="button" class="btn y" id="reveal" disabled>${h(g.reveal)}</button><div id="list" class="listc" hidden><h3>${h(g.listTitle)} ${ex(c)}</h3><ul>${g.listChoice.map(i => `<li>${h(g.projects.find(p => p.id === i).label)}</li>`).join('')}</ul><p id="cmp"></p><p>${h(g.listWhy)}</p></div>
<script type="application/json" id="game">${json({ budget: g.budget, unit: g.unit, left: g.left, over: g.over, list: g.listChoice, same: g.same, different: g.different })}</script></div></section>` };
  },
  pourquoi: (c, l) => {
    const d = c.pourquoi, v = d.voteAppeal;
    return { title: d.title, body: `${head(c, l, d.title, d.lead)}<section class="band"><div class="in reasons">${d.reasons.map(r => `<div><h2>${h(r.title)}</h2><p>${h(r.text)}</p>${r.to ? `<a href="${url(l, r.to)}">${h(c.site.hub.buttons.find(b => b.to === r.to).label)}</a>` : ''}</div>`).join('')}</div></section>
<section class="teamb"><div class="in"><h2>${h(d.teamTitle)}</h2><ul class="team">${d.team.map(t => `<li>${t.img ? `<img ${lazy} src="${asset('img/' + t.img)}" width="96" height="96" alt="">` : `<span class="noimg">${icon('person')}</span>`}<span><b>${h(t.name)}</b><br>${h(t.role)}</span></li>`).join('')}</ul></div></section>
<section class="band"><div class="in"><h2>${h(d.voteTitle)}</h2><ol class="steps">${d.voteSteps.map(x => `<li>${h(x)}</li>`).join('')}</ol><p class="small">${h(d.voteSource)}</p>${pidgin(c, 'voter')}</div></section>${v ? `<section class="appeal"><div class="in"><b>${h(v.word)}</b><p>${h(v.text)}</p></div></section>` : ''}` };
  },
  signale: (c, l) => {
    const d = c.signale;
    return { title: d.title, js: ['js/map.js', 'js/signale.js'], body: `${head(c, l, d.title, d.lead)}<section class="band"><div class="in"><div class="chips" role="group" aria-label="${a(d.title)}"><button type="button" aria-pressed="true" data-f="">${h(d.all)}</button>${d.statuses.map(x => `<button type="button" aria-pressed="false" data-f="${x.id}">${h(x.label)}</button>`).join('')}</div>
<div class="two">${`<div>${map(c, 'map', { button: true })}<p class="small">${ex(c)} ${h(d.note)}</p></div>`}<ul class="reps">${d.reports.map(r => `<li data-s="${r.status}"><b>${h(r.quartier)}</b> ${ex(c)}<br>${h(r.text)}<br>${st(c, r.status)}</li>`).join('')}</ul></div>
${wa(c, 'campaignWhatsApp', d.sendText, icon('wa') + h(d.send))}${pidgin(c, 'signale')}</div></section>` };
  },
  rejoindre: (c, l) => {
    const d = c.rejoindre, f = d.form;
    return { title: d.title, body: `${head(c, l, d.title, d.lead)}<section class="band"><div class="in">${wa(c, 'campaignWhatsApp', d.waText, icon('wa') + h(d.waButton), 'btn wa big')}
${DEMO ? `<h2>${h(d.socialTitle)}</h2><div class="social">${d.social.map(x => `<a href="${url(l, 'demo')}#${c.demo.tour.steps[x.step - 1].id}"><span class="pic">${art(x.art)}</span><b>${h(x.title)}</b><small>${h(x.text)}</small></a>`).join('')}</div>` : ''}</div></section>
<section class="game"><div class="in narrow"><h2>${h(f.title)}</h2>${DEMO ? `<p class="small">${h(f.note)}</p>` : ''}<form data-demo="${a(f.done)}"><label for="fn">${h(f.name)}</label><input id="fn" autocomplete="off" required><label for="fq">${h(f.quartier)}</label><input id="fq" autocomplete="off" required><label for="fr">${h(f.role)}</label><select id="fr">${f.roles.map(r => `<option>${h(r)}</option>`).join('')}</select><button class="btn y">${h(f.submit)}</button><p role="status"></p></form></div></section>` };
  },
  'vie-privee': (c, l) => ({ title: c.site.privacy.title, body: `<section class="band"><div class="in narrow"><a class="back" href="${url(l)}">${h(c.site.ui.back)}</a><h1>${h(c.site.privacy.title)}</h1><ul class="plain">${c.site.privacy.items.map(x => `<li>${h(x)}</li>`).join('')}</ul></div></section>` }),
};
