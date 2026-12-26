// Weekly link check (.github/workflows/links.yml): every outside link on the built pages, plus the film's play and
// download addresses on both hosts, must still open; and this site must play from the same host as the film site. A failure fails the workflow, and GitHub emails the owner.
import { probe, verified, pending } from './probe.mjs';
import fs from 'node:fs';
import { CASES } from '../src/cases.mjs';
import { FILM } from '../src/content.mjs';

const pages = ['index.html', ...CASES.map((c) => `work/${c.slug}/index.html`)].flatMap(p => [p, `en/${p}`]);
const urls = new Set(Object.values(FILM.hosts).flatMap((h) => [h.play, h.download]));
for (const p of pages) for (const m of fs.readFileSync(p, 'utf8').matchAll(/href="(https:\/\/[^"]+)"/g)) urls.add(m[1].replace(/&amp;/g, '&'));
for (const u of [...urls]) if (/^https:\/\/qinxujunai\.github\.io\/?$/.test(u)) urls.delete(u);

// A single unconfirmed 412 is a warning. On the next weekly check the same
// inconclusive result fails. Use the previous job record, no PAT or writes.
async function previouslyPending() {
  const {GITHUB_TOKEN, GITHUB_REPOSITORY} = process.env;
  if (!GITHUB_TOKEN || !GITHUB_REPOSITORY) return true;
  async function read(path) {
    const r = await fetch('https://api.github.com/repos/' + GITHUB_REPOSITORY + '/actions/' + path, {
      headers: { Authorization: 'Bearer ' + GITHUB_TOKEN }, signal: AbortSignal.timeout(12000), redirect: 'error',
    });
    if (!r.ok) throw new Error('cannot read link-check history');
    return r.json();
  }
  const history = await read('workflows/links.yml/runs?status=completed&per_page=5&branch=' + encodeURIComponent(process.env.GITHUB_REF_NAME));
  const last = history.workflow_runs.find(r => ['success', 'failure'].includes(r.conclusion) &&
    r.head_branch === process.env.GITHUB_REF_NAME && String(r.id) !== process.env.GITHUB_RUN_ID);
  if (!last) return false;
  const {jobs} = await read('runs/' + last.id + '/jobs');
  return jobs.some(j => j.steps?.some(s => s.name === pending && s.conclusion === 'success'));
}
const bad = [];
try {
  const live = await (await fetch(`https://qinxujunai.github.io/too-late-to-love-you/hosts.json?t=${Date.now()}`)).json();
  if (live.active !== FILM.active || live.hosts?.[live.active]?.play !== FILM.play) bad.push(`the film site plays from ${live.active}, this site from ${FILM.active}: run npm run ship here`);
} catch (e) { bad.push(`film site hosts.json: ${e.message}`); }
let warnings = 0;
for (const u of urls) {
  const result = await probe(u);
  if (result === pending) {
    if (process.env.GITHUB_OUTPUT) fs.appendFileSync(process.env.GITHUB_OUTPUT, 'pending=true\n');
    console.warn('::warning::' + pending + ' ' + u);
    if (!(await previouslyPending().catch(() => true))) { warnings++; continue; }
  }
  console.log(verified(result) ? '✓' : '✗', result, u);
  if (!verified(result)) bad.push(result + ' ' + u);
}
if (bad.length) { console.error('\nLink checks failed:\n' + bad.join('\n')); process.exitCode = 1; }
console.log(urls.size + ' links checked, ' + warnings + ' unconfirmed, ' + bad.length + ' failed');
