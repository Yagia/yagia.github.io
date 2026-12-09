// Renders one animated story reel.
//   node render.mjs <storyId> video <out.mp4> [narration.mp3]
//   node render.mjs <storyId> stills <out.png> <t1,t2,...>
// Story folder: stories/<id>/{story.js, words.txt, meta.json}. Without words.txt the timing is estimated (preview only).
import puppeteer from 'puppeteer-core';
import { spawn, execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const [id, mode, out, extra] = process.argv.slice(2);
const here = path.dirname(new URL(import.meta.url).pathname);
const dir = path.join(here, 'stories', id);
const meta = fs.existsSync(path.join(dir, 'meta.json')) ? JSON.parse(fs.readFileSync(path.join(dir, 'meta.json'), 'utf8')) : {};
// REEL_LANG=en renders the English (TikTok) version: stories/<id>/en.js + words.en.txt
const LANG = process.env.REEL_LANG === 'en' ? 'en' : 'tr';
const tempo = LANG === 'en' ? (meta.tempo_en ?? 1) : (meta.tempo ?? 1);
const wordsFile = path.join(dir, LANG === 'en' ? 'words.en.txt' : 'words.txt');
const words = fs.existsSync(wordsFile) ? fs.readFileSync(wordsFile, 'utf8') : null;
const chrome = process.env.CHROME_PATH || ['/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].find(p => fs.existsSync(p));

const run = (cmd, args, opts = {}) => new Promise((res, rej) => { const p = spawn(cmd, args, { stdio: ['pipe', 'inherit', 'inherit'], ...opts }); p.on('close', c => c ? rej(new Error(`${cmd} exited ${c}`)) : res()); });

const browser = await puppeteer.launch({ executablePath: chrome, headless: true, args: ['--no-sandbox', '--allow-file-access-from-files', '--disable-gpu', '--font-render-hinting=none'] });
const page = await browser.newPage();
await page.setViewport({ width: 1080, height: 1920, deviceScaleFactor: 1 });
let pageErr = null;
page.on('pageerror', e => { pageErr = e; console.error('PAGE ERROR', e.message); });
await page.goto('file://' + path.join(here, 'engine/page.html') + '?story=' + encodeURIComponent(id) + (LANG === 'en' ? '&lang=en' : ''));
const outroMp3 = process.env.OUTRO_MP3 && fs.existsSync(process.env.OUTRO_MP3) ? process.env.OUTRO_MP3 : null;
const outroDur = outroMp3 ? +execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', outroMp3]).toString().trim() : 5.2;
const dur = await page.evaluate(async (words, tempo, outroDur) => {
  window.OUTRO_DUR = outroDur;
  window.TIMING = words ? buildTiming(words, tempo) : estimateTiming(STORY);
  await document.fonts.ready; renderFrame(0); await document.fonts.ready; return window.TIMING.dur;
}, words, tempo, outroDur);
if (pageErr) throw pageErr;
const narrEnd = await page.evaluate(() => { const w = window.TIMING.words; return w.length ? w[w.length - 1].e : 0; });
console.error(`${id}: ${dur.toFixed(2)}s`, words ? `(narration timing, tempo ${tempo})` : '(estimated timing)');

if (mode === 'stills') {
  const ts = extra.split(',').map(Number), files = [];
  for (const t of ts) { await page.evaluate(t => renderFrame(t), t); const fp = `/tmp/still_${id}_${t}.png`; await page.screenshot({ path: fp }); files.push(fp); }
  const filt = files.map((_, i) => `[${i}:v]scale=360:640,drawtext=text='${ts[i]}s':x=10:y=10:fontsize=28:fontcolor=yellow[v${i}]`).join(';') + ';' + files.map((_, i) => `[v${i}]`).join('') + `hstack=inputs=${files.length}[o]`;
  await run('ffmpeg', ['-y', '-loglevel', 'error', ...files.flatMap(f => ['-i', f]), '-filter_complex', files.length > 1 ? filt : filt.replace(/;\[v0\]hstack=inputs=1\[o\]$/, '').replace('[v0]', '[o]'), '-map', '[o]', out]);
} else {
  const audio = extra && fs.existsSync(extra) ? extra : null;
  const fps = 30, N = Math.ceil(dur * fps);
  const args = ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-i', '-'];
  if (audio) args.push('-i', audio);
  if (audio && outroMp3) args.push('-i', outroMp3);
  args.push('-map', '0:v', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '21', '-pix_fmt', 'yuv420p', '-r', String(fps));
  if (audio && outroMp3) {
    const ms = Math.round((narrEnd + 0.5) * 1000);
    args.push('-filter_complex', `[1:a]atempo=${tempo},apad[n];[2:a]adelay=${ms}|${ms},apad[o];[n][o]amix=inputs=2:normalize=0:duration=first,afade=t=out:st=${(dur - 0.5).toFixed(2)}:d=0.5[a]`, '-map', '[a]', '-c:a', 'aac', '-b:a', '160k');
  } else if (audio) args.push('-map', '1:a', '-c:a', 'aac', '-b:a', '160k', '-af', `atempo=${tempo},apad,afade=t=out:st=${(dur - 0.6).toFixed(2)}:d=0.6`);
  args.push('-t', dur.toFixed(2), '-movflags', '+faststart', out);
  const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });
  const done = new Promise((res, rej) => ff.on('close', c => c ? rej(new Error('ffmpeg ' + c)) : res()));
  const t0 = Date.now();
  for (let i = 0; i < N; i++) {
    await page.evaluate(t => renderFrame(t), i / fps);
    const buf = await page.screenshot({ type: 'jpeg', quality: 92 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
    if (i % 300 === 0) console.error(`  frame ${i}/${N} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
  }
  ff.stdin.end();
  await done;
  if (pageErr) throw pageErr;
  console.error(`wrote ${out} in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
await browser.close();
