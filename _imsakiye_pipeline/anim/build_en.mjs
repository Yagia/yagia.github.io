// English (TikTok) versions of the story reels. For every stories/<id>/en.js:
//   Kokoro TTS narration (tts_en.py) -> word timings with align.py (Whisper) -> render.mjs with REEL_LANG=en
//   -> imsakiye/reels/en/<id>.mp4 (+ <id>.txt = TikTok caption). Nothing is posted automatically: the user posts on TikTok.
//   node build_en.mjs [shard] [shards] [id ...]
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';

const here = path.dirname(new URL(import.meta.url).pathname);
const site = path.resolve(here, '../../imsakiye/reels/en');
fs.mkdirSync(site, { recursive: true });
const EN_VERSION = 'en-2';   // bump to re-render every English reel
const [shard = '0', shards = '1', ...only] = process.argv.slice(2);
const ids = fs.readdirSync(path.join(here, 'stories')).filter(id => fs.existsSync(path.join(here, 'stories', id, 'en.js'))).sort()
  .filter((id, i) => (only.length ? only.includes(id) : i % +shards === +shard));
const run = (cmd, args, env = {}) => execFileSync(cmd, args, { stdio: 'inherit', env: { ...process.env, ...env } });
// Kokoro comes out quiet: bring narration to the same loudness as the Turkish reels (~ -16 LUFS)
const loud = (src, dst) => run('ffmpeg', ['-v', 'error', '-y', '-i', src, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11', '-ar', '44100', dst]);

function englishStory(id) {
  const ctx = { window: { LANG: 'en' }, console }; vm.createContext(ctx);
  for (const f of ['engine/lib.js', 'engine/kit.js', `stories/${id}/story.js`, `stories/${id}/en.js`]) vm.runInContext(fs.readFileSync(path.join(here, f), 'utf8'), ctx);
  return ctx.window.STORY;
}
const outro = '/tmp/outro-en.wav';
let failed = 0;
for (const id of ids) {
  const dir = path.join(here, 'stories', id), mp4 = path.join(site, `${id}.mp4`);
  const hash = EN_VERSION + ':' + crypto.createHash('sha1').update(fs.readFileSync(path.join(dir, 'story.js'))).update(fs.readFileSync(path.join(dir, 'en.js'))).digest('hex').slice(0, 12);
  if (fs.existsSync(mp4) && fs.existsSync(mp4 + '.ver') && fs.readFileSync(mp4 + '.ver', 'utf8') === hash) continue;
  try {
    if (!fs.existsSync(outro)) { run('python3', [path.join(here, 'tts_en.py'), '--text', 'For more content like this, follow us. And if you want the app, just send us a DM for the link.', '/tmp/outro-raw.wav']); loud('/tmp/outro-raw.wav', outro); }
    const S = englishStory(id);
    const texts = S.segments.map(s => s.text);
    fs.writeFileSync(`/tmp/${id}.json`, JSON.stringify(texts));
    fs.writeFileSync(`/tmp/${id}.txt`, texts.join(' '));
    run('python3', [path.join(here, 'tts_en.py'), `/tmp/${id}.json`, `/tmp/${id}-raw.wav`]);
    loud(`/tmp/${id}-raw.wav`, `/tmp/${id}.wav`);
    run('python3', [path.join(here, 'align.py'), `/tmp/${id}.wav`, `/tmp/${id}.txt`, path.join(dir, 'words.en.txt'), 'en']);
    run('node', [path.join(here, 'render.mjs'), id, 'video', mp4, `/tmp/${id}.wav`], { REEL_LANG: 'en', OUTRO_MP3: outro });
    const d = +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', mp4]).toString().trim();
    fs.writeFileSync(mp4 + '.ver', hash);
    fs.writeFileSync(path.join(site, `${id}.txt`), S.caption + '\n');
    console.log(`rendered EN ${id} (${d.toFixed(1)}s)`);
  } catch (e) { failed++; console.error(`FAILED EN ${id}:`, e.message); }
}
process.exit(failed ? 1 : 0);
