import { config, MODE, DEMO, h, a } from './lib.mjs';
export const CSP = "default-src 'none'; script-src 'self' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://tile.openstreetmap.org; font-src 'self'; connect-src 'self' https://cloudflareinsights.com; form-action 'none'; base-uri 'none'";
export const base = (process.env.BASE_PATH || '').replace(/\/$/, '');
export const siteUrl = (process.env.SITE_URL || config.siteUrl || process.env.CF_PAGES_URL || '').replace(/\/$/, '');
export const url = (l, slug = '') => `${base}${l === 'en' ? '/en' : ''}/${slug ? slug + '/' : ''}`;
export const asset = p => `${base}/${p}`;
export const ex = c => `<span class="ex">${h(c.site.ui.sample)}</span>`;
export const badge = c => DEMO ? `<span class="badge">${h(c.site.ui.demoBadge)}</span>` : '';
export function wa(c, which, text, label, cls = 'btn wa') {
  const n = String(config[which] || '').replace(/\D/g, '');
  return n ? `<a class="${cls}" href="https://wa.me/${n}?text=${encodeURIComponent(text)}" rel="noopener">${label}</a>`
    : `<button type="button" class="${cls}" data-wa="${a(text)}">${label}</button>`;
}
export const pidgin = (c, key) => `<details class="pid"><summary>${h(c.site.ui.pidginLabel)}</summary><p lang="pcm">${h(c.site.pidgin[key])}</p>${DEMO ? `<p class="small"><span class="ph">${h(c.site.ui.nativeReview)}</span></p>` : ''}</details>`;
const { colors: k } = config;
const vars = `:root{--green:${k.green};--g2:${k.greenBright};--red:${k.red};--yellow:${k.yellow};--navy:${k.navy}}`;

export function layout(c, l, { slug = '', title, body, js = [], css = [], cls = '', print = false, chrome = true }) {
  const s = c.site, ui = s.ui, o = l === 'fr' ? 'en' : 'fr', full = slug ? `${a(title)} · ${a(s.nameText)}` : a(s.ogTitle);
  const quiet = MODE === 'silence';
  const og = quiet ? '' : `<meta name="description" content="${a(s.slogan)}"><meta property="og:type" content="website"><meta property="og:title" content="${a(s.ogTitle)}"><meta property="og:description" content="${a(s.slogan)}"><meta property="og:locale" content="${l === 'fr' ? 'fr_FR' : 'en_GB'}"><meta property="og:url" content="${siteUrl}${url(l, slug)}"><meta property="og:image" content="${siteUrl}${asset('img/og.jpg')}"><meta property="og:image:type" content="image/jpeg"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:image:alt" content="${a(s.nameText)}, ${a(s.slogan)}"><meta name="twitter:card" content="summary_large_image">`;
  return `<!DOCTYPE html>
<html lang="${l}"><head><meta charset="utf-8"><meta http-equiv="Content-Security-Policy" content="${CSP}"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${quiet ? a(s.silence.title) : full}</title>
${DEMO ? '<meta name="robots" content="noindex,nofollow">' : ''}${og}<meta name="theme-color" content="${k.navy}"><link rel="icon" href="${asset('img/logo.webp')}" type="image/webp">
<link rel="alternate" hreflang="${o}" href="${siteUrl}${url(o, slug)}"><link rel="preload" href="${asset('fonts/display.woff2')}" as="font" type="font/woff2" crossorigin>
<style>${vars}</style><link rel="stylesheet" href="${asset('css/site.css')}">${css.map(f => `<link rel="stylesheet" href="${asset(f)}">`).join('')}</head>
<body class="${cls}">${print ? body : `<a class="skip" href="#main">${h(ui.skip)}</a>
<div class="tri" aria-hidden="true"></div>${DEMO && !quiet ? `<div class="demobar">${badge(c)}${slug === 'demo' ? '' : `<a href="${url(l, 'demo')}">${h(ui.seeDemo)}</a>`}</div>` : ''}
${chrome ? `<header class="top"><a class="brand" href="${url(l)}" aria-label="${a(ui.home)}">${quiet ? '' : `<img src="${asset('img/logo.webp')}" width="48" height="50" alt="MRC"><span>${h(s.party)}</span>`}</a><a class="lang" lang="${o}" hreflang="${o}" href="${url(o, slug)}">${h(ui.otherLang)}</a></header>` : ''}
${DEMO && slug !== 'demo' && slug && body.includes('class="ph') ? `<p class="phnote">${h(ui.todoNote)}</p>` : ''}<main id="main">${body}</main>
${chrome && !quiet ? `<footer class="foot"><div class="in"><p>${h(s.official)}</p><nav><a href="${url(l)}">${h(ui.home)}</a><a href="${url(l, 'vie-privee')}">${h(ui.privacy)}</a><a lang="${o}" href="${url(o, slug)}">${h(ui.otherLang)}</a></nav>${DEMO ? `<a class="btn y" href="${url(l, 'demo')}">${h(ui.seeDemo)}</a>` : ''}</div></footer>` : ''}
<dialog id="dlg" aria-labelledby="dlgt"><h2 id="dlgt"></h2><div id="dlgb"></div><button type="button" class="btn" data-close>${h(ui.close)}</button></dialog>
<script type="application/json" id="ui">${JSON.stringify({ waT: ui.waMissingTitle, wa: ui.waMissing, base, off: ui.offlineMap }).replace(/</g, '\\u003c')}</script>
<script src="${asset('js/site.js')}" defer></script>${js.map(f => `<script src="${asset(f)}" defer></script>`).join('')}`}${config.cloudflareAnalyticsToken ? `<script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token":"${a(config.cloudflareAnalyticsToken)}"}'></script>` : ''}
</body></html>`;
}
