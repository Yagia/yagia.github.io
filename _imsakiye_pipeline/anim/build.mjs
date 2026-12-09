// Workflow driver: renders every scheduled story reel that is due soon and not rendered yet, then prunes old ones.
//   node build.mjs            (run from anywhere; paths are relative to this file)
// schedule.json: [{ "date": "YYYY-MM-DD", "id": "<story id>" }]   — one animated reel goes out on each listed date.
// Narration (ElevenLabs via `eltts`, or Google Gemini TTS via `gtts` when the ElevenLabs quota is out) is downloaded
// through the read-only `vopull` function. Gemini narration has no word timings: align.py makes words.txt here.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const here = path.dirname(new URL(import.meta.url).pathname);
const site = path.resolve(here, '../../imsakiye/reels/anim');
const SUPA = 'https://vhfatljhidhjmzrggrjl.supabase.co/functions/v1/vopull';
// Supabase publishable (anon) key — public by design; `vopull` only serves finished narration audio.
const ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZoZmF0bGpoaWRoam16cmdncmpsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY2NTE3MTgsImV4cCI6MjA4MjIyNzcxOH0.z9j9LGJSxmFAFebYougVG0kpW8RNhyTtenDO0k2XnI4';
const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Istanbul' }).format(new Date());
const addDays = (d, n) => { const x = new Date(d + 'T12:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };

fs.mkdirSync(site, { recursive: true });
// bump when the look/ending of every reel changes: future reels made with an older engine are rendered again
const ENGINE_VERSION = '2-outro';
const outro = '/tmp/anim-outro.mp3';
{ const r = await fetch(`${SUPA}?name=anim-outro`, { headers: { Authorization: `Bearer ${ANON}` } });
  if (r.ok) { fs.writeFileSync(outro, Buffer.from(await r.arrayBuffer())); process.env.OUTRO_MP3 = outro; } else console.error('outro clip missing: HTTP', r.status); }
const schedule = JSON.parse(fs.readFileSync(path.join(here, 'schedule.json'), 'utf8'));
let failed = 0, aligner = false;
for (const e of schedule) {
  const mp4 = path.join(site, `${e.id}.mp4`);
  const ver = mp4 + '.ver';
  const current = fs.existsSync(mp4) && fs.existsSync(ver) && fs.readFileSync(ver, 'utf8') === ENGINE_VERSION;
  if (e.date < today || e.date > addDays(today, 14) || current) continue;
  const meta = JSON.parse(fs.readFileSync(path.join(here, 'stories', e.id, 'meta.json'), 'utf8'));
  try {
    const r = await fetch(`${SUPA}?name=${encodeURIComponent(meta.narration)}`, { headers: { Authorization: `Bearer ${ANON}` } });
    // narration not made yet: only an error once the post is 2 days away (gives the weekly task time to voice it)
    if (r.status === 404 && e.date > addDays(today, 2)) { console.warn(`waiting for narration ${meta.narration} (${e.date})`); continue; }
    if (!r.ok) throw new Error(`narration ${meta.narration}: HTTP ${r.status}`);
    const mp3 = `/tmp/${e.id}.mp3`;
    fs.writeFileSync(mp3, Buffer.from(await r.arrayBuffer()));
    // Google/Gemini TTS fallback comes without word timings: recover them with speech recognition
    const wordsTxt = path.join(here, 'stories', e.id, 'words.txt');
    if (!fs.existsSync(wordsTxt)) {
      if (!meta.text) throw new Error('no words.txt and no meta.text to align');
      if (!aligner) { execFileSync('pip', ['install', '-q', '--break-system-packages', 'faster-whisper'], { stdio: 'inherit' }); aligner = true; }
      fs.writeFileSync('/tmp/script.txt', meta.text);
      execFileSync('python3', [path.join(here, 'align.py'), mp3, '/tmp/script.txt', wordsTxt], { stdio: 'inherit' });
    }
    const tmp = `/tmp/${e.id}.mp4`;
    execFileSync('node', [path.join(here, 'render.mjs'), e.id, 'video', tmp, mp3], { stdio: 'inherit' });
    // sanity: must have an audio stream and the expected length
    const probe = execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration:stream=codec_type', '-of', 'json', tmp]).toString();
    const pj = JSON.parse(probe);
    if (!pj.streams.some(s => s.codec_type === 'audio')) throw new Error('no audio stream');
    if (+pj.format.duration < 20) throw new Error('too short: ' + pj.format.duration);
    fs.copyFileSync(tmp, mp4); fs.writeFileSync(ver, ENGINE_VERSION);
    console.log(`rendered ${e.id} for ${e.date} (${(+pj.format.duration).toFixed(1)}s)`);
  } catch (err) { failed++; console.error(`FAILED ${e.id}: ${err.message}`); }
}
// prune reels that went out more than 7 days ago (Instagram keeps its own copy; keeps the Pages site small)
for (const e of schedule) {
  if (e.date >= addDays(today, -7)) continue;
  for (const f of [`${e.id}.mp4`, `${e.id}.mp4.ver`, `${e.id}-cover.jpg`]) { const p = path.join(site, f); if (fs.existsSync(p)) { fs.unlinkSync(p); console.log('pruned', f); } }
}
process.exit(failed ? 1 : 0);
