// Renders every target in renders.json whose sources changed (hash stored next to the output).
//   node render-all.mjs            (needs the narration files in public/, see fetch step in the workflow)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
const here = path.dirname(new URL(import.meta.url).pathname);
const site = path.resolve(here, '../../imsakiye/reels');
const targets = JSON.parse(fs.readFileSync(path.join(here, 'renders.json'), 'utf8'));
const hashDeps = (deps) => { const h = crypto.createHash('sha1'); const walk = (p) => { if (fs.statSync(p).isDirectory()) { for (const f of fs.readdirSync(p).sort()) walk(path.join(p, f)); } else h.update(path.relative(here, p) + fs.readFileSync(p)); }; for (const d of deps) walk(path.join(here, d)); return h; };
let failed = 0;
for (const tg of targets) {
  const out = path.join(site, tg.out), hashFile = out + '.hash';
  const h = hashDeps(tg.deps ?? ['src']); h.update(JSON.stringify(tg));
  const digest = h.digest('hex');
  if (fs.existsSync(out) && fs.existsSync(hashFile) && fs.readFileSync(hashFile, 'utf8') === digest && !process.env.FORCE) { console.log('up to date', tg.out); continue; }
  try {
    fs.mkdirSync(path.dirname(out), { recursive: true });
    const tmp = path.join(here, 'out', path.basename(tg.out));
    execFileSync('npx', ['remotion', 'render', 'src/index.ts', tg.comp, tmp, '--gl=swangle', '--codec=h264', '--crf=19', '--concurrency=4', '--log=info'],
      { cwd: here, stdio: 'inherit', env: { ...process.env, REMOTION_AUDIO: '1' } });
    const probe = JSON.parse(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration:stream=codec_type', '-of', 'json', tmp]).toString());
    if (!probe.streams.some((s) => s.codec_type === 'audio')) throw new Error('no audio stream');
    fs.copyFileSync(tmp, out); fs.writeFileSync(hashFile, digest);
    console.log('rendered', tg.out, (+probe.format.duration).toFixed(1) + 's');
  } catch (e) { failed++; console.error('FAILED', tg.out, e.message); }
}
process.exit(failed ? 1 : 0);
