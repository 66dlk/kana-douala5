// Renders the PDFs and the link-preview image for the current CAMPAIGN_MODE. Needs Playwright (npm i -D playwright).
import { createRequire } from 'node:module'; import path from 'node:path'; import fs from 'node:fs';
import { root, content, MODE, h } from '../src/lib.mjs'; import { lagoon, wave } from '../src/art.mjs'; import { serve } from './serve.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
if (MODE === 'silence') { console.log('Mode silence : aucun document.'); process.exit(); }
const s = await serve(4399), b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 } }), U = 'http://localhost:4399';
fs.mkdirSync(path.join(root, 'public/pdf'), { recursive: true });
for (const l of ['fr', 'en']) for (const [slug, name, size] of [['flyer', 'flyer-a6', { width: '105mm', height: '148mm' }], ['faq', 'faq', { width: '210mm', height: '297mm' }], ['programme-digital', 'programme-digital', { width: '210mm', height: '297mm' }]]) {
  await p.goto(`${U}${l === 'en' ? '/en' : ''}/demo/${slug}/`); await p.evaluate(() => document.fonts.ready);
  await p.pdf({ path: path.join(root, `public/pdf/${MODE}-${l}-${name}.pdf`), ...size, printBackground: true });
}
const c = content('fr').site, v = content('fr').pourquoi.voteAppeal;
await p.goto(U); await p.setContent(`<base href="${U}/"><link rel="stylesheet" href="/css/site.css"><style>:root{--navy:#002853;--yellow:#FBD100;--g2:#019040;--green:#026A2E;--red:#C40D12}body{width:1200px;height:630px;overflow:hidden;position:relative;background:linear-gradient(#fff,#EDF4F9)}.lagoon{height:420px;bottom:100px}img.p{position:absolute;left:20px;bottom:92px;height:520px;width:auto}img.l{position:absolute;right:36px;top:32px;width:104px}.x{position:absolute;left:478px;top:${v ? 96 : 150}px}.x h1{font-size:78px;margin:0;background:var(--navy);color:#fff;padding:14px 40px 20px;border-radius:14px;transform:skewX(-8deg)}.x .vb{display:table;font-size:46px;margin:0 0 -6px 30px!important}.x .c{display:table;font-size:34px;margin:14px 0 0 20px!important;padding:12px 26px}.x p.r{margin:14px 0 0 20px;font-size:25px;font-weight:700;color:var(--navy);background:#fff;display:table;padding:6px 16px;border-radius:10px}.b{position:absolute;inset:auto 0 0}.b div{background:var(--navy);color:#fff;font:italic 800 33px/1.25 D;text-align:center;padding:0 60px 26px}</style><div class="tri"></div>${lagoon}<img class="p" src="/img/portrait.webp"><img class="l" src="/img/logo.webp"><div class="x">${v ? `<p class="vb">${h(v.word)}</p>` : ''}<h1>${h(c.name)}</h1><p class="commune c">${h(c.commune)}</p><p class="r">${h(c.listLead)} ${h(c.listHead)}</p></div><div class="b">${wave()}<div>« ${h(c.slogan)} »</div></div>`, { waitUntil: 'networkidle' });
await p.evaluate(() => document.fonts.ready); await p.screenshot({ path: path.join(root, `public/img/og-${MODE}.jpg`), type: 'jpeg', quality: 80 });
await b.close(); s.close(); console.log('PDF et aperçu de lien créés pour le mode', MODE);
