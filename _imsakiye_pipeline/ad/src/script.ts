// The ad's story: a character talks about a problem, finds the fix, the app is named only at the fix and the end.
// Each segment = one narrated paragraph (ElevenLabs `ad-v5`) + one 3D scene + the title shown on top.
import wordsRaw from './words.json';

export const FPS = 30;
export type Word = { w: string; s: number; e: number; seg: number };

export const SEGMENTS: { text: string; scene: string; title: [string, string] }[] = [
  { scene: 'office', title: ['NAMAZI HEP', 'SON DAKİKAYA...'], text: 'Yıllarca namazı hep son dakikaya bıraktım.' },
  { scene: 'city', title: ['NAMAZI HEP', 'SON DAKİKAYA...'], text: 'İş, telefon, trafik... Bir baktım, ikindi çıkmış.' },
  { scene: 'window', title: ['İÇİMDE', 'BİR BURUKLUK'], text: 'Her seferinde içimde aynı burukluk.' },
  { scene: 'hourglass', title: ['SORUN', 'VAKİT DEĞİLDİ'], text: 'Sonra fark ettim: Vaktim yok değildi. Vakti fark etmiyordum.' },
  { scene: 'phone', title: ['VAKTİ', 'GÖRMEYE BAŞLADIM'], text: 'Telefonu her açtığımda, sıradaki namaza ne kadar kaldığını görmeye başladım.' },
  { scene: 'prayer', title: ['BEŞ VAKTİN', 'BEŞİ DE VAKTİNDE'], text: 'Artık ezan okunmadan hazırım. Bu hafta beş vaktin beşi de vaktinde.' },
  { scene: 'cta', title: ['SEN DE', 'DENE'], text: "Sen de son dakikaya bırakıyorsan, İmsakiye'yi dene. Ücretsiz, profildeki bağlantıda." },
];

const raw = wordsRaw as { w: string; s: number; e: number }[];
export const TEMPO = 1.0;
export const WORDS: Word[] = (() => {
  const out: Word[] = [];
  let k = 0;
  SEGMENTS.forEach((sg, i) => {
    const n = sg.text.split(/\s+/).filter(Boolean).length;
    for (let j = 0; j < n; j++) { const r = raw[k++]; if (r) out.push({ ...r, s: r.s / TEMPO, e: r.e / TEMPO, seg: i }); }
  });
  if (k !== raw.length) console.warn(`word count mismatch: script ${k} vs narration ${raw.length}`);
  return out;
})();
export const SEG_TIMES = SEGMENTS.map((_, i) => {
  const ws = WORDS.filter((w) => w.seg === i);
  return { s: ws.length ? ws[0].s : 0, e: ws.length ? ws[ws.length - 1].e : 0 };
});
export const END_TAIL = 2.4;
export const DURATION = (WORDS.length ? WORDS[WORDS.length - 1].e : 30) + END_TAIL;
// scene windows: each scene starts 0.25 s before its narration
export const WINDOWS = SEGMENTS.map((_, i) => ({
  a: i === 0 ? 0 : SEG_TIMES[i].s - 0.25,
  b: i === SEGMENTS.length - 1 ? DURATION : SEG_TIMES[i + 1].s - 0.25,
}));
const norm = (s: string) => s.toLocaleLowerCase('tr').replace(/[^\p{L}\p{N}']/gu, '');
// when `word` (prefix) is spoken in segment i (global seconds)
export const wt = (i: number, word: string, nth = 0) => {
  let c = 0;
  for (const w of WORDS) if (w.seg === i && norm(w.w).startsWith(norm(word))) { if (c === nth) return w.s; c++; }
  return SEG_TIMES[i]?.s ?? 0;
};
