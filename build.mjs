import fs from 'node:fs'; import path from 'node:path';
import { root, content, raw, config, MODE, DEMO, h } from './src/lib.mjs';
import { layout, siteUrl } from './src/layout.mjs';
import { pages } from './src/pages.mjs';
import { demoPage, prints, smsCheck } from './src/demo.mjs';
const out = path.join(root, 'dist');
fs.rmSync(out, { recursive: true, force: true });
fs.cpSync(path.join(root, 'public'), out, { recursive: true });
const rm = p => fs.rmSync(path.join(out, p), { recursive: true, force: true });
// Files of the other campaign modes must never be served.
fs.mkdirSync(path.join(out, 'pdf'), { recursive: true });
for (const f of fs.readdirSync(path.join(out, 'pdf'))) if (!DEMO || !f.startsWith(MODE + '-')) rm('pdf/' + f);
const og = path.join(out, `img/og-${MODE}.jpg`);
if (fs.existsSync(og)) fs.renameSync(og, path.join(out, 'img/og.jpg'));
for (const m of ['pre', 'live']) rm(`img/og-${m}.jpg`);
if (MODE === 'silence') for (const f of ['pdf', 'js/demo.js', 'img/portrait.webp', 'img/visage.webp', 'img/dzongang.webp']) rm(f);

let n = 0;
for (const l of ['fr', 'en']) {
  const c = content(l), all = { ...pages, ...(DEMO ? { demo: demoPage, ...prints } : {}) };
  const sms = smsCheck(c.demo.coupure.sms.text);
  if (sms.n > 160 || !sms.gsm) throw new Error(`SMS (${l}) : ${sms.n} caractères, alphabet SMS ${sms.gsm ? 'ok' : 'non respecté (ê, ç, ᵉ… font passer le message à 70 caractères)'}`);
  for (const [slug, fn] of Object.entries(all)) {
    const p = MODE === 'silence'
      ? { title: c.site.silence.title, body: `<section class="quiet"><h1>${h(c.site.silence.title)}</h1><p>${h(c.site.silence.text)}</p></section>` } : await fn(c, l);
    const html = layout(c, l, { slug, ...p });
    if (!DEMO && html.includes('class="ph')) { console.error(`✗ ${l}/${slug} contient encore des champs à compléter : impossible de publier avec demoMode=false.`); process.exitCode = 1; }
    const f = path.join(out, l === 'en' ? 'en' : '', slug, 'index.html');
    fs.mkdirSync(path.dirname(f), { recursive: true }); fs.writeFileSync(f, html); n++;
  }
}
fs.copyFileSync(path.join(out, 'vie-privee/index.html'), path.join(out, '404.html'));
fs.writeFileSync(path.join(out, 'robots.txt'), DEMO ? 'User-agent: *\nDisallow:\n' : `User-agent: *\nAllow: /\n`);
// CSP: the browser itself refuses any call to Meta, TikTok or WhatsApp. Referrer stays on because OpenStreetMap requires it.
fs.writeFileSync(path.join(out, '_headers'), `/*
  Content-Security-Policy: default-src 'none'; script-src 'self' https://static.cloudflareinsights.com; style-src 'self' 'unsafe-inline'; img-src 'self' data: https://tile.openstreetmap.org; font-src 'self'; connect-src 'self' https://cloudflareinsights.com; form-action 'none'; base-uri 'none'; frame-ancestors 'none'
  Referrer-Policy: strict-origin-when-cross-origin
  X-Content-Type-Options: nosniff
  Permissions-Policy: camera=(), microphone=(), geolocation=()
${DEMO ? '  X-Robots-Tag: noindex, nofollow\n' : ''}
/fonts/*
  Cache-Control: public, max-age=31536000, immutable
`);
// Keep the placeholder list in the README in step with content/.
const found = [];
(function walk(v, p) { if (typeof v === 'string') { for (const m of v.matchAll(/\[\[(.+?)\]\]/g)) found.push([p.replace(/\.fr$/, ''), m[1].replace(/^!/, 'à valider : ')]); } else if (v && typeof v === 'object') for (const k in v) if (k !== 'en') walk(v[k], Array.isArray(v) ? `${p}[${+k + 1}]` : p ? `${p}.${k}` : k); })(raw, '');
const rows = [...['siteUrl', 'campaignWhatsApp', 'offerWhatsApp'].filter(k => !config[k]).map(k => [`config.${k}`, 'à remplir']), ...found];
const rd = path.join(root, 'README.md');
if (fs.existsSync(rd)) { const t = fs.readFileSync(rd, 'utf8'); const x = t.replace(/(<!-- placeholders -->)[\s\S]*(<!-- \/placeholders -->)/, `$1\n| Où (dans \`content/\`) | À fournir |\n|---|---|\n${rows.map(r => `| \`${r[0]}\` | ${r[1]} |`).join('\n')}\n$2`); if (x !== t) try { fs.writeFileSync(rd, x); } catch {} }
console.log(`${n} pages · mode ${MODE} · maquette ${DEMO ? 'oui' : 'non'} · ${rows.length} champs à compléter`);
if (!siteUrl) console.warn('! SITE_URL absent : l\'aperçu WhatsApp a besoin d\'une adresse complète (automatique sur Cloudflare Pages).');
