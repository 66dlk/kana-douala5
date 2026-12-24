import fs from 'node:fs'; import path from 'node:path';
export const root = path.resolve(import.meta.dirname, '..');
const read = f => JSON.parse(fs.readFileSync(path.join(root, 'content', f), 'utf8'));
export const config = read('config.json');
export const MODE = process.env.CAMPAIGN_MODE || config.CAMPAIGN_MODE;
if (!['pre', 'live', 'silence'].includes(MODE)) throw new Error(`CAMPAIGN_MODE inconnu : ${MODE}`);
export const DEMO = config.demoMode !== false;

// Keep only what the current campaign mode allows: {pre,live} picks a branch, {modes:[…]} hides the block elsewhere.
export function forMode(v, mode = MODE) {
  if (Array.isArray(v)) return v.map(x => forMode(x, mode)).filter(x => x !== undefined);
  if (v && typeof v === 'object') {
    if (v.modes && !v.modes.includes(mode)) return undefined;
    if ('pre' in v && 'live' in v) return forMode(v[mode === 'live' ? 'live' : 'pre'], mode);
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, forMode(x, mode)]).filter(([, x]) => x !== undefined));
  }
  return v;
}
// {fr,en} becomes one string; {fr,en,pid} stays as is because the WhatsApp screen switches language live.
export function forLang(v, l) {
  if (Array.isArray(v)) return v.map(x => forLang(x, l));
  if (v && typeof v === 'object') {
    const k = Object.keys(v);
    if (k.length === 2 && 'fr' in v && 'en' in v) return v[l];
    return Object.fromEntries(k.map(x => [x, forLang(v[x], l)]));
  }
  return v;
}
const files = ['site', 'candidat', 'programme', 'plan', 'pourquoi', 'signale', 'rejoindre'];
const demo = ['tour', 'whatsapp', 'facebook', 'tiktok', 'coupure', 'pilotage', 'execution'];
export const raw = { ...Object.fromEntries(files.map(f => [f, read(f + '.json')])), demo: Object.fromEntries(demo.map(f => [f, read(`demo/${f}.json`)])) };
export const content = l => forLang(forMode(raw), l);

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const nb = s => s.replace(/« /g, '«\u00a0').replace(/ »/g, '\u00a0»').replace(/ ([:;?!%])/g, '\u00a0$1').replace(/(\d) (\d{3})/g, '$1\u00a0$2').replace(/Dr Abel/g, 'Dr\u00a0Abel').replace(/Douala V/g, 'Douala\u00a0V');
/** Visible text: escapes, marks [[placeholders]], sets the Vᵉ superscript. */
export const h = s => nb(esc(s ?? '')).replace(/\[\[!(.+?)\]\]/g, '<span class="ph ok">$1</span>').replace(/\[\[(.+?)\]\]/g, '<span class="ph">$1</span>').replace(/bien-être/gi, '<span class="nb">$&</span>').replace(/ᵉ/g, '<sup>e</sup>');
/** Attribute / plain text. */
export const a = s => esc(s ?? '').replace(/\[\[!?(.+?)\]\]/g, '[$1]');
export const json = o => JSON.stringify(o).replace(/</g, '\\u003c');
