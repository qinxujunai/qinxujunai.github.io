// Refreshes src/signal.json with today's AI Signal issue, so the home page card is always the latest one.
// AI Signal publishes latest.json right after each 10:00 send (ai-signal/scripts/publish.js).
// Only plain fields are kept; the page renders them in its own type. Nothing changes if the fetch fails.
import fs from 'node:fs';

const URL_LATEST = 'https://qinxujunai.github.io/ai-signal/latest.json';
const FILE = new URL('../src/signal.json', import.meta.url);

try {
  const res = await fetch(URL_LATEST, { signal: AbortSignal.timeout(15000), headers: { 'User-Agent': 'qinxujunai.github.io' } });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const d = await res.json();
  const str = (v) => (typeof v === 'string' ? v.trim() : '');
  const before = fs.existsSync(FILE) ? fs.readFileSync(FILE, 'utf8') : '';
  const old = before ? JSON.parse(before) : {};
  const today = new Date(Date.now() + 28800000).toISOString().slice(0, 10);
  const zh = v => typeof v === 'string' && /[一-鿿]/.test(v);
  if (d.degraded !== false || !/^\d{4}-\d{2}-\d{2}$/.test(d.date) ||
      new Date(d.date).toISOString().slice(0, 10) !== d.date || d.date > today || d.date < old.date ||
      (d.date === old.date ? d.corrected !== true || d.number !== old.number : d.number <= old.number) ||
      ![d.number, d.scanned, d.picked, d.minutes].every(n => Number.isSafeInteger(n) && n > 0) || d.picked > d.scanned ||
      !zh(d.headline) || !zh(d.intro) || !Array.isArray(d.tldr) || d.tldr.length !== 3 ||
      !d.tldr.every(zh) || new Set(d.tldr.map(str)).size !== 3 ||
      d.url !== 'https://qinxujunai.github.io/ai-signal/archive/' + d.date + '.html') throw new Error('incomplete or outdated issue');
  const next = {
    number: d.number, date: d.date, dateLabel: str(d.dateLabel),
    scanned: d.scanned, picked: d.picked, minutes: d.minutes,
    headline: str(d.headline), intro: str(d.intro), tldr: d.tldr.map(str), url: d.url,
  };
  const after = JSON.stringify(next, null, 2) + '\n';
  if (before !== after) { fs.writeFileSync(FILE, after); console.log(`signal: issue ${next.number} (${next.date})`); }
  else console.log('signal: unchanged');
} catch (e) {
  console.log(`signal: kept the previous issue (${e.message})`);
}
