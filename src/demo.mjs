import QRCode from 'qrcode';
import { h, a, json, forMode, raw, config, MODE } from './lib.mjs';
import { art, presenterSvg, lagoon, wave, icon } from './art.mjs';
import { url, asset, ex, wa, badge, siteUrl } from './layout.mjs';
import { map } from './pages.mjs';
const phone = (c, cls, inner) => `<div class="phone ${cls}"><div class="screen">${inner}</div>${badge(c)}</div>`;

const welcome = (c, l) => { const w = c.demo.tour.welcome; return `<div class="welcome">${lagoon}<img class="portrait" src="${asset('img/portrait.webp')}" width="640" height="776" alt=""><div class="say"><h1 tabindex="-1">${h(w.title)}</h1><p>${h(w.text)}</p><button type="button" class="btn y big" data-next>${h(w.start)}</button></div></div>`; };

const whatsapp = (c, l) => {
  const d = c.demo.whatsapp, t = d.team, live = forMode(raw.demo.whatsapp);
  return `<div class="cols">${phone(c, 'wa-p', `<div class="wahead"><img src="${asset('img/visage.webp')}" width="40" height="40" alt=""><p><b>${h(d.name)}</b><br><small>${h(d.status)}</small></p></div><div class="chat" id="chat" role="log" aria-live="polite" tabindex="0" aria-label="WhatsApp"></div><div class="keys" id="keys"></div>`)}
<div class="side"><section class="panel"><h2>${h(t.title)} ${ex(c)}</h2><p>${h(t.text)}</p><h3>${h(t.chatsTitle)}</h3><ul class="chats"><li id="cur"><b>Bépanda</b><span id="curt">${h(t.waiting)}</span><em id="curg">…</em></li>${t.chats.map(x => `<li${x.stop ? ' class="stop"' : ''}><b>${h(x.label)}</b><span>${h(x.text)}</span><em>${h(x.tag)}</em></li>`).join('')}</ul>
<h3>${h(t.quickTitle)}</h3><p class="qr">${t.quick.map(q => `<code>${h(q)}</code>`).join('')}</p><h3>${h(t.volTitle)}</h3><ul class="vols" id="vols">${t.volunteers.map(v => `<li><b>${h(v.name)}</b><span>${h(v.role)}</span></li>`).join('')}</ul></section><p class="note">${h(d.note)}</p></div></div>
<section class="panel wide" id="wamap"><h2>${h(d.mapTitle)} ${ex(c)}</h2>${map(c, 'dmap')}</section>
<script type="application/json" id="wa">${json({ ...live, l, programme: c.programme.pillars.map(p => ({ t: p.title, u: url(l, 'programme') + '#' + p.id })), roles: c.rejoindre.form.roles, sample: c.site.ui.sample, photo: art('rain') })}</script>`;
};

const facebook = (c, l) => {
  const d = c.demo.facebook, s = c.site, r = d.rumour, n = d.insights, max = Math.max(...n.least.map(x => x.n));
  const media = p => p.kind === 'card' ? `<div class="fbcard"><b>${h(p.card)}</b><small>${h(s.nameText)} · Douala Vᵉ</small></div>`
    : p.stats ? `<div class="fbstats">${p.stats.map(x => `<p><b>${x.n}</b>${h(x.label)}</p>`).join('')}</div>`
      : p.slides ? `<div class="car" tabindex="0" role="group" aria-label="${a(p.text)}">${p.slides.map(x => `<figure>${art(x.art)}<figcaption>${h(x.label)}</figcaption></figure>`).join('')}</div>`
        : p.kind === 'live' ? `<div class="livev">${presenterSvg}<p class="lt">${h(p.replay)}</p><p class="lname">${h(p.title)}</p><div class="qs" aria-hidden="true"><div>${[...p.questions, ...p.questions].map(q => `<p>${h(q)}</p>`).join('')}</div></div><p class="stand">${h(c.demo.tiktok.standIn)}</p></div>`
          : p.kind === 'team' ? `<div class="fbcard g">${icon('person')}<b>[[X]]</b></div>`.replace('[[X]]', h('[[X]]')) : `<div class="pic">${art(p.art)}</div>`;
  return `<div class="cols">${phone(c, 'fb', `<div class="fbscroll" tabindex="0" role="region" aria-label="Facebook"><div class="cover">${lagoon}<p>${h(s.slogan)}</p></div><div class="fbid"><img src="${asset('img/visage.webp')}" width="76" height="76" alt=""><div><b>${h(s.nameText)}</b><small>${h(d.category)}</small><small>${h(d.followers)} ${ex(c)}</small></div></div>${wa(c, 'campaignWhatsApp', c.rejoindre.waText, icon('wa') + h(d.button), 'btn wa')}
${d.posts.map(p => `<article><p class="ph1"><img src="${asset('img/visage.webp')}" width="32" height="32" alt=""><span><b>${h(s.nameText)}</b><small>${p.kind === 'pinned' ? h(d.pinned) + ' · ' : ''}${h(p.when)}</small></span></p><p>${h(p.text)}</p>${media(p)}<p class="react"><span>${p.likes} ${h(d.like)} · ${p.comments} ${h(d.comments)}</span>${ex(c)}</p></article>`).join('')}</div>`)}
<div class="side"><section class="panel rum"><h2>${h(r.title)} ${ex(c)}</h2><button type="button" class="rumour" id="rum" aria-expanded="false" aria-controls="rep">${h(r.text)}<span>${h(r.button)}</span></button><div id="rep" hidden><p class="reply"><b>${h(d.posts.length ? c.demo.whatsapp.name : '')}</b><br>${h(r.reply)}</p><p>${h(r.how)}</p></div></section>
<section class="panel"><h2>${h(n.title)} ${ex(c)}</h2><div class="tiles">${n.tiles.map(x => `<p><b>${h(x.n)}</b>${h(x.label)}</p>`).join('')}</div><h3>${h(n.leastTitle)}</h3><ul class="bars">${n.least.map(x => `<li><span>${h(x.name)}</span><i style="width:${Math.round(x.n / max * 55)}%"></i><b>${x.n}</b></li>`).join('')}</ul><p>${h(n.action)}</p></section></div></div>`;
};

const tiktok = (c, l) => {
  const d = c.demo.tiktok, x = c.demo.tour;
  return `<div class="cols">${phone(c, 'tt', `<div class="feed" id="feed" tabindex="0" role="region" aria-label="TikTok">${d.clips.map((k, i) => `<article class="clip ${k.type}">${art(k.art)}${k.type === 'ai' ? presenterSvg : ''}<div class="cinfo"><span class="kind">${h(k.type === 'ai' ? d.ai : d.field)}</span><h3>${h(k.title)}</h3><p>${k.type === 'ai' ? h(d.aiLabel) : h(d.fieldNote)}</p>${k.type === 'ai' ? `<p class="stand">${h(d.standIn)}</p>` : ''}<button type="button" class="btn y" data-clip="${i}">${h(d.seeScript)}</button></div><span class="num">${i + 1}/8</span></article>`).join('')}</div>`)}
<div class="side"><div class="updown"><button type="button" id="cu" aria-label="${a(c.site.ui.prev)}">${icon('up')}</button><button type="button" id="cd" aria-label="${a(c.site.ui.next)}">${icon('dn')}</button></div>
<ol class="clips">${d.clips.map((k, i) => `<li><button type="button" data-go="${i}"><span class="dot ${k.type}"></span><span>${h(k.title)}<small>${h(k.type === 'ai' ? d.ai : d.field)} · ${h(k.date)}</small></span></button></li>`).join('')}</ol><p class="note">${h(d.mix)} ${h(d.mixNote)}</p></div></div>
${d.clips.map((k, i) => `<template id="clip${i}"><p class="kind">${h(k.type === 'ai' ? d.ai : d.field)}</p><h3>${h(d.scriptLabel)}</h3><p>${h(k.script)}</p>${k.pidgin ? `<p lang="pcm"><b>Pidgin.</b> ${h(k.pidgin)}</p>` : ''}${k.review || k.pidgin ? `<p class="small"><span class="ph">${h(c.site.ui.nativeReview)}</span></p>` : ''}<dl class="meta"><dt>${h(d.langLabel)}</dt><dd>${h(k.versions)}</dd><dt>${h(d.dateLabel)}</dt><dd>${h(k.date)} ${ex(c)}</dd></dl><p class="small">${h(k.type === 'ai' ? `${d.aiLabel}. ${d.standIn}.` : d.fieldNote)}</p></template>`).join('')}`;
};

export const smsCheck = t => { const s = t.replace(/\[\[.+?\]\]/g, '6XXXXXXXX'); return { n: s.length, gsm: /^[A-Za-z0-9 \r\n@£$¥èéùìòÇØøÅåÆæßÉ!"#¤%&'()*+,\-./:;<=>?¡ÄÖÑÜ§¿äöñüà_]*$/.test(s) }; };
const coupure = (c, l) => {
  const d = c.demo.coupure, sms = smsCheck(d.sms.text), P = `pdf/${MODE}-${l}`;
  return `<div class="cut" id="cut"><label class="switch"><input type="checkbox" role="switch" id="sw"><i></i><b>${h(d.toggle)}</b></label><p id="cutmsg" role="status" data-on="${a(d.online)}" data-off="${a(d.offline)}">${h(d.online)}</p>
<div class="nets">${d.channels.map((x, i) => `<div><span class="pic">${art(i ? 'avatar' : 'people')}</span><b>${h(x.name)}</b><em data-on="${a(d.available)}" data-off="${a(d.unavailable)}">${h(d.available)}</em></div>`).join('')}</div>
<div class="relay" id="relay" hidden>
<section class="panel"><h2>${h(d.sms.title)} ${ex(c)}</h2><p class="smsb">${h(d.sms.text)}</p><p class="small">${sms.n} ${h(d.sms.count)}</p></section>
<section class="panel"><h2>${h(d.print.title)}</h2><p>${h(d.print.text)}</p><p class="row"><a class="btn" href="${asset(`${P}-flyer-a6.pdf`)}">${icon('down')}${h(d.print.flyer)}</a><a class="btn" href="${asset(`${P}-faq.pdf`)}">${icon('down')}${h(d.print.faq)}</a></p></section>
<section class="panel"><h2>${h(d.voice.title)} ${ex(c)}</h2><p>${h(d.voice.text)}</p><ul class="vn">${d.voice.notes.map(v => `<li>${icon('play')}<span>${h(v.title)}</span><small>${v.lang} · ${v.len}</small></li>`).join('')}</ul></section>
<section class="panel"><h2>${h(d.route.title)} ${ex(c)}</h2><ul class="route">${d.route.stops.map(r => `<li><b>${h(r.time)}</b><span><b>${h(r.place)}</b><br>${h(r.task)}</span></li>`).join('')}</ul></section></div>
<p class="note">${h(d.caption)}</p></div>`;
};

const step = n => n === 0 ? 0 : n < 20 ? 1 : n < 40 ? 2 : n < 70 ? 3 : 4;
const pilotage = (c, l) => {
  const d = c.demo.pilotage, m = d.map, q = m.quartiers.map(([n, v], i) => [n || `${m.unnamed} ${i + 1}`, v, !n]);
  return `<div class="wr"><div class="count">${d.countdowns.map(x => `<p data-date="${config[x.date]}" data-days="${a(d.days)}" data-day="${a(d.day)}" data-today="${a(d.today)}" data-under="${a(d.underway)}"><b>–</b><span>${h(x.label)}</span></p>`).join('')}</div>
<div class="kpis">${d.counters.map(x => `<p><span>${h(x.label)}</span><b>${h(x.n)}</b><small>${h(x.delta)}</small>${ex(c)}</p>`).join('')}</div>
<div class="cols even"><section class="panel"><h2>${h(m.title)} ${ex(c)}</h2><div class="q31">${q.map(([n, v, un], i) => `<button type="button" class="s${step(v)}${un ? ' un' : ''}" data-q="${a(n)}" data-v="${v}">${un ? i + 1 : h(n)}</button>`).join('')}</div><p class="read" id="qread" role="status" data-unit="${a(m.unit)}" data-none="${a(m.none)}">&nbsp;</p>
<p class="legend"><span>${h(m.none)}</span><i class="s0"></i><span>${h(m.low)}</span><i class="s1"></i><i class="s2"></i><i class="s3"></i><i class="s4"></i><span>${h(m.high)}</span></p><p class="small">${h(m.note)}</p>
<details><summary>${h(m.table)}</summary><table>${q.filter(x => x[1]).sort((x, y) => y[1] - x[1]).map(([n, v]) => `<tr><th scope="row">${h(n)}</th><td>${v}</td></tr>`).join('')}</table></details></section>
<section class="panel"><h2>${h(d.plan.title)} ${ex(c)}</h2><ul class="route">${d.plan.items.map(x => `<li${x.done ? ' class="done"' : ''}><b>${h(x.time)}</b><span>${h(x.text)}</span>${x.done ? icon('check') : ''}</li>`).join('')}</ul></section></div></div>`;
};

const execution = (c, l) => {
  const d = c.demo.execution;
  return `<div class="offer"><h2>${h(d.buildTitle)}</h2><ul class="build">${d.build.map(b => `<li><b>${h(b.title)}</b>${h(b.text)}</li>`).join('')}</ul>
<h2>${h(d.calendarTitle)}</h2><ol class="time">${d.calendar.map(t => `<li><b>${h(t.when)}</b><p>${h(t.text)}</p></li>`).join('')}</ol>
<h2>${h(d.rhythmTitle)}</h2><ul class="week">${d.rhythm.map(x => `<li><b>${h(x.day)}</b>${h(x.text)}</li>`).join('')}</ul>
<div class="rule"><h2>${h(d.guaranteeTitle)}</h2><p>${h(d.guarantee)}</p></div>
<h2>${h(d.nextTitle)}</h2><p>${h(d.next)}</p><p class="row">${wa(c, 'offerWhatsApp', d.ctaText, icon('wa') + h(d.cta), 'btn wa big')}<a class="btn big" href="${asset(`pdf/${MODE}-${l}-programme-digital.pdf`)}">${icon('down')}${h(d.pdf)}</a></p></div>`;
};

const views = [welcome, whatsapp, facebook, tiktok, coupure, pilotage, execution];
export function demoPage(c, l) {
  const t = c.demo.tour, ui = c.site.ui;
  return { title: t.title, cls: 'demo', chrome: true, css: ['css/demo.css'], js: ['js/map.js', 'js/demo.js'], body: `<div class="prog" role="progressbar" aria-label="${a(t.title)}" aria-valuemin="1" aria-valuemax="7" aria-valuenow="1"><i id="pbar"></i></div>
<nav class="stepnav" aria-label="${a(t.title)}"><ol>${t.steps.map(s => `<li><a href="#${s.id}">${h(s.name)}</a></li>`).join('')}</ol></nav>
${t.steps.map((s, i) => `<section class="step" id="${s.id}" data-cap="${a(s.caption)}">${i ? `<div class="shead"><h1 tabindex="-1">${h(s.title)}</h1><p>${h(s.caption)}</p></div>` : ''}${views[i](c, l)}</section>`).join('')}
<div class="ctl"><button type="button" class="btn ghost" id="prev">${h(ui.prev)}</button><p id="cap"></p><button type="button" class="btn y" id="next">${h(ui.next)}</button></div>` };
}

/* Print sheets: turned into PDF by tools/pdf.mjs */
const top = c => `<div class="tri"></div>`;
export const prints = {
  'demo/flyer': async (c, l) => {
    const s = c.site, v = c.pourquoi.voteAppeal;
    const qr = siteUrl ? await QRCode.toString(siteUrl + url(l), { type: 'svg', margin: 0 }) : `<span class="ph">QR</span>`;
    return { title: 'Flyer A6', print: true, css: ['css/print.css'], cls: 'a6', body: `${top(c)}<div class="fh"><img src="${asset('img/logo.webp')}" alt=""><p class="commune"><span>${h(s.commune)}</span></p>${badge(c)}</div><div class="fm">${lagoon}<img src="${asset('img/portrait.webp')}" alt=""></div><div class="fn">${v ? `<p class="vb">${h(v.word)}</p>` : ''}<h1>${h(s.name)}</h1><p>${h(s.role)}<br>${h(s.listLead)} <b>${h(s.listHead)}</b></p></div>${wave()}<div class="fs"><p>« ${h(s.slogan)} »</p><div class="qrc">${qr}</div></div>` };
  },
  'demo/faq': (c, l) => { const f = c.demo.coupure.faq; return { title: 'FAQ', print: true, css: ['css/print.css'], cls: 'a4', body: `${top(c)}<header><img src="${asset('img/logo.webp')}" alt=""><h1>${h(f.title)}</h1>${badge(c)}</header>${f.items.map(x => `<h2>${h(x.q)}</h2><p>${h(x.a)}</p>`).join('')}<footer>« ${h(c.site.slogan)} »</footer>` }; },
  'demo/programme-digital': (c, l) => {
    const d = c.demo.execution;
    return { title: d.sheetTitle, print: true, css: ['css/print.css'], cls: 'a4 of', body: `${top(c)}<header><div><h1>${h(d.sheetTitle)}</h1><p>${h(c.site.nameText)} · ${h(c.site.commune)} · ${h(d.agency)}</p></div>${badge(c)}</header><h2>${h(d.buildTitle)}</h2><ul class="build">${d.build.map(b => `<li><b>${h(b.title)}</b> ${h(b.text)}</li>`).join('')}</ul><h2>${h(d.calendarTitle)}</h2><ul class="cal">${d.calendar.map(t => `<li><b>${h(t.when)}</b><br>${h(t.text)}</li>`).join('')}</ul><h2>${h(d.rhythmTitle)}</h2><ul class="week">${d.rhythm.map(x => `<li><b>${h(x.day)}</b>${h(x.text)}</li>`).join('')}</ul><h2>${h(d.guaranteeTitle)}</h2><p>${h(d.guarantee)}</p><h2>${h(d.nextTitle)}</h2><p>${h(d.next)}</p><footer>${h(d.cta)} : ${config.offerWhatsApp ? '+' + h(config.offerWhatsApp) : h('[[numéro WhatsApp]]')}</footer>` };
  },
};
