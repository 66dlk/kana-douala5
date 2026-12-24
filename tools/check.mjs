// Acceptance checks on dist/ (needs Playwright). SHOTS=folder also saves screenshots.
import { createRequire } from 'node:module'; import fs from 'node:fs'; import path from 'node:path';
import { root, MODE, DEMO } from '../src/lib.mjs'; import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const only = process.argv[2] || ''; // pages | fr360 | fr1280 | en360 | en1280 ; vide = tout
let bad = 0; const ok = (t, c, x = '') => { console.log(`${c ? '✓' : '✗'} ${t}${x ? ' : ' + x : ''}`); if (!c) bad++; };
const dist = path.join(root, 'dist'), html = fs.readdirSync(dist, { recursive: true }).filter(f => f.endsWith('.html')).map(f => [f, fs.readFileSync(path.join(dist, f), 'utf8')]);
const all = fs.readdirSync(dist, { recursive: true }).filter(f => /\.(html|js|css|txt)$/.test(f)).map(f => [f, fs.readFileSync(path.join(dist, f), 'utf8')]);
const has = re => all.filter(([f, t]) => !f.startsWith('vendor') && re.test(t)).map(x => x[0]);
if (MODE !== 'live') ok('Aucun appel au vote', !has(/votez|votons|votre voix|voter pour|vote for|>VOTE</i).length, has(/votez|votons|votre voix|voter pour|vote for|>VOTE</i).join(', '));
else ok('Appel au vote présent (live)', has(/VOTEZ/).length > 0);
if (MODE === 'silence') ok('Silence : aucun nom de candidat', !has(/\bAbel\b|Dzongang/).length, has(/\bAbel\b|Dzongang/).join(', '));
if (DEMO) ok('noindex partout', html.every(x => x[1].includes('noindex,nofollow')));
if (DEMO && MODE !== 'silence') ok('Badge maquette partout', html.every(x => x[1].includes('class="badge"')));
const port = 4390 + ['', 'pages', 'fr360', 'fr1280', 'en360', 'en1280'].indexOf(only);
const s = await serve(port), U = `http://localhost:${port}`, b = await chromium.launch(), S = process.env.SHOTS;
const ctx = await b.newContext({ viewport: { width: 360, height: 740 }, hasTouch: true, isMobile: true, deviceScaleFactor: S ? 2 : 1 });
const ext = new Set(), errs = []; const p = await ctx.newPage();
await ctx.route(/openstreetmap/, r => r.fulfill({ status: 200, contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><path fill="#dfe9e2" stroke="#fff" d="M0 0h256v256H0z"/></svg>' }));
p.on('request', r => { const h = new URL(r.url()).host; if (!h.startsWith('localhost') && !r.url().startsWith('data:')) ext.add(h); });
p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()));
const over = () => p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
const shot = async (n, o) => S && p.screenshot({ path: `${S}/${n}.png`, ...o });
const pg = !only || only === 'pages';
if (pg) {
// Weight and speed of the hub on Chrome's "Slow 3G"-like and "Fast 3G" profiles
const cdp = await ctx.newCDPSession(p); let w = 0; await cdp.send('Network.enable'); cdp.on('Network.loadingFinished', e => (w += e.encodedDataLength));
await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 562.5, downloadThroughput: 1.44e6 / 8 * .9, uploadThroughput: 675e3 / 8 });
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
const t = Date.now(); await p.goto(U + '/', { waitUntil: 'load' }); const ms = Date.now() - t; await p.waitForTimeout(400);
ok('Accueil < 300 Ko', w < 300 * 1024, Math.round(w / 1024) + ' Ko'); ok('Accueil < 3 s (3G rapide Chrome, processeur ralenti ×4)', ms < 3000, ms + ' ms');
await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 0, downloadThroughput: -1, uploadThroughput: -1 }); await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 });
for (const l of ['', '/en']) for (const u of ['/', '/candidat/', '/programme/', '/plan/', '/pourquoi/', '/signale/', '/rejoindre/', '/vie-privee/']) { await p.goto(U + l + u); await p.waitForTimeout(150); const o = await over(); if (o > 0) ok(`360 px ${l}${u}`, false, `déborde de ${o}px`); if (!l) await shot('m' + u.replace(/\//g, '_'), { fullPage: true }); }
}
const small = async () => p.evaluate(() => [...document.querySelectorAll('button,a,summary,select,input:not([role=switch])')].filter(e => { const r = e.getBoundingClientRect(); return r.width && (r.height < 43.5 || r.width < 43.5) && !e.closest('.leaflet-container,.skip,.q31') && getComputedStyle(e).display !== 'inline'; }).map(e => e.className + ':' + e.textContent.slice(0, 20)));
if (DEMO && MODE !== 'silence' && only !== 'pages') {
  for (const l of ['', '/en']) for (const wd of [360, 1280]) {
    if (only && only !== (l ? 'en' : 'fr') + wd) continue;
    await p.setViewportSize({ width: wd, height: 800 }); await p.goto(U + l + '/demo/');  await p.reload();
    for (let i = 0; i < 7; i++) {
      const id = await p.evaluate(() => document.querySelector('.step:not([hidden])').id), o = await over(), sm = await small();
      ok(`Étape ${i + 1}/7 ${id} ${l || '/fr'} ${wd}px`, o <= 0 && !sm.length, [o > 0 ? `déborde ${o}` : '', ...sm].join(' '));
      const key = `d${wd}${l.replace('/', '-')}-${i + 1}`;
      if (id === 'whatsapp') {
        const k = async t => { await p.locator('#keys button', { hasText: new RegExp(`^${t}$`) }).click({ timeout: 8000 }); };
        await k('BONJOUR'); await k('1'); await k('2'); if (!l) await shot(key + 'a', { fullPage: true });
        await k('5'); await k(l ? 'Send the photo' : 'Envoyer la photo'); await p.waitForSelector('.pin.drop', { timeout: 9000 }); await p.waitForTimeout(1300); if (!l) await shot(key + 'map');
        await k('6'); await k(l ? 'Door to door' : 'Porte-à-porte'); await p.waitForSelector('#nv'); await k('PID'); await k('STOP'); await p.waitForSelector('#cur.stop');
        ok('  parcours WhatsApp complet (menu, photo, bénévole, pidgin, STOP)', true);
      }
      if (id === 'facebook') await p.click('#rum');
      if (id === 'tiktok') { for (let j = 0; j < 7; j++) { await p.click('#cd'); await p.waitForTimeout(600); } ok('  8 clips', await p.evaluate(() => Math.round(feed.scrollTop / feed.clientHeight)) === 7); await p.click('[data-clip="7"]'); await p.click('[data-close]'); await p.click('[data-go="2"]'); await p.waitForTimeout(900); }
      if (id === 'coupure') { await p.locator('.switch').click(); }
      if (!l) await shot(key, { fullPage: true });
      if (i < 6) { await p.click(i ? '#next' : '[data-next]'); await p.waitForFunction(id => document.getElementById(id).hidden, id); }
    }
  }
  ok('Réseau : aucun tiers sauf OpenStreetMap', [...ext].every(h => h === 'tile.openstreetmap.org'), [...ext].join(', '));
}
if (S && pg) { await p.setViewportSize({ width: 1280, height: 800 }); for (const u of ['/', '/programme/', '/plan/', '/signale/', '/pourquoi/']) { await p.goto(U + u); await p.waitForTimeout(500); await shot('w' + u.replace(/\//g, '_'), { fullPage: true }); } }
if (p.url() === 'about:blank') await p.goto(U);
ok('Aucun cookie ni stockage', !(await ctx.cookies()).length && await p.evaluate(() => localStorage.length + sessionStorage.length) === 0);
ok('Aucune erreur JavaScript', !errs.length, errs.slice(0, 4).join(' | '));
await b.close(); s.close(); process.exit(bad ? 1 : 0);
