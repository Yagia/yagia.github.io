// Downloads every narration file named in renders.json from Supabase (`vopull`, read-only) into public/.
import fs from 'node:fs';
import path from 'node:path';
const here = path.dirname(new URL(import.meta.url).pathname);
const SUPA = 'https://vhfatljhidhjmzrggrjl.supabase.co/functions/v1/vopull';
// Supabase publishable (anon) key — public by design; `vopull` only serves finished narration audio.
const ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZoZmF0bGpoaWRoam16cmdncmpsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY2NTE3MTgsImV4cCI6MjA4MjIyNzcxOH0.z9j9LGJSxmFAFebYougVG0kpW8RNhyTtenDO0k2XnI4';
for (const tg of JSON.parse(fs.readFileSync(path.join(here, 'renders.json'), 'utf8'))) {
  for (const [file, name] of Object.entries(tg.audio ?? {})) {
    const r = await fetch(`${SUPA}?name=${name}`, { headers: { Authorization: `Bearer ${ANON}` } });
    if (!r.ok) throw new Error(`${name}: HTTP ${r.status}`);
    const fp = path.join(here, 'public', file); fs.mkdirSync(path.dirname(fp), { recursive: true });
    fs.writeFileSync(fp, Buffer.from(await r.arrayBuffer())); console.log('fetched', name, '→', file);
  }
}
