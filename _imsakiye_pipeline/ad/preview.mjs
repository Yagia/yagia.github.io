// node preview.mjs <out.png> <t1,t2,...>  — renders stills (seconds) into one contact sheet (no audio needed)
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
const [out, times, compId = 'Ad'] = process.argv.slice(2);
const serveUrl = await bundle({ entryPoint: path.resolve('src/index.ts') });
const opts = { serveUrl, browserExecutable: process.env.CHROME_PATH || '/usr/bin/google-chrome', chromiumOptions: { gl: 'swangle' } };
const comp = await selectComposition({ ...opts, id: compId });
console.error('duration', (comp.durationInFrames / comp.fps).toFixed(2) + 's');
const files = [];
for (const t of times.split(',').map(Number)) {
  const f = `/tmp/ad_${t}.png`;
  await renderStill({ ...opts, composition: comp, frame: Math.min(comp.durationInFrames - 1, Math.round(t * comp.fps)), output: f });
  files.push([f, t]);
}
const filt = files.map(([, t], i) => `[${i}:v]scale=360:640,drawtext=text='${t}s':x=10:y=10:fontsize=28:fontcolor=yellow[v${i}]`).join(';') + ';' + files.map((_, i) => `[v${i}]`).join('') + `hstack=inputs=${files.length}[o]`;
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', ...files.flatMap(([f]) => ['-i', f]), '-filter_complex', files.length > 1 ? filt : filt.replace(/;\[v0\]hstack=inputs=1\[o\]$/, '').replace('[v0]', '[o]'), '-map', '[o]', out]);
console.error('wrote', out);
