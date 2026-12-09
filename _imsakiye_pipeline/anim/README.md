# Animated story reels (@imsakiye.social)

One animated story reel goes to the Instagram/Facebook feed **every morning** at **07:30 Istanbul**
(Supabase cron `imsakiye-morning-reel`, slot `main`). Everything else in the feed (occasion cards, the 14-day app
ad) takes the slot on its own days; Ramadan/kandil countdowns only go out when no reel is scheduled. The old daily rotation is off since 2026-12-04.

## How a reel gets made

1. **Story** — `stories/<id>/story.js` defines `STORY` (label, source, caption, segments, scenes).
   Each segment = one narrated paragraph + a title (2 lines, UPPERCASE, Turkish İ) + a scene function.
   Scenes are SVG drawn with `engine/lib.js` (figures, animals, lanterns, arches, sky, rain…) and the reusable
   settings in `engine/kit.js` (`nightExterior`, `caveMountain`, `caveInterior`, `warmRoom`, `ground`, `wt()`).
   `frame: 'arch'` shows a scene inside the gold mihrab arch (use it for flashbacks / memories).
   `wt(idx, 'word')` = when that word is spoken in segment idx → sync actions to the narration.
   No prophet (Hz. Muhammed s.a.v., Hz. Yûnus, Hz. İbrâhim…) is ever drawn as a figure: show them as a light (`orb()`).
   Sahabe and everyone else are faceless figures; women wear a scarf (`figure({ scarf: '#hex', beard: false, wrap: null })`).
2. **Narration** — ElevenLabs through the Supabase `eltts` function, voice `mF7tIc9VLrznhGooGjaT`, model
   `eleven_v3`, settings `{stability: 0.5, similarity_boost: 0.8, style: 0.35, use_speaker_boost: true}`.
   Text = the segment texts joined with blank lines. Name it `anim-<id>`:
   `select public.call_fn('eltts', jsonb_build_object('name','anim-<id>','voice_id','mF7tIc9VLrznhGooGjaT','model','eleven_v3','settings',…,'text',$q$…$q$), 140000);`
3. **Word timings** — once `anim-<id>.json` exists in `social_audio`, run the SQL in `words.sql` (replace the name)
   and save its single output string as `stories/<id>/words.txt` (`word|start|end word|start|end …`).
   The number of words must equal the words of the segment texts (render fails loudly otherwise).
4. **meta.json** — `{id, title, source, narration: "anim-<id>", voice, model, tempo, caption}`.
   `tempo` (1.0–1.08) speeds the narration up when muxing; keep the reel at 30–90 s.
5. **Preview** (no audio needed): `node render.mjs <id> stills /tmp/x.png 0,10,30,60` → contact sheet.
6. **Schedule** — `python3 slots.py N` prints the next N free posting dates; add `{date, id}` to `schedule.json`.
7. **Push** — the `imsakiye-anim` workflow downloads the narration (`vopull`), renders, checks the audio stream and
   commits `imsakiye/reels/anim/<id>.mp4`. Reels are pruned from the site 7 days after they went out.

## Ending
Every reel ends with the end card (follow + "Uygulamamız profil linkinde · App Store / Google Play") while the narrator
says the shared outro clip `anim-outro` ("Bu tarz içeriklerin devamı için takip etmeyi unutmayın. Uygulamamız iOS ve
Android'de, link profilde."). Do NOT repeat this in the story text. `build.mjs` mixes the clip in after the narration;
bump `ENGINE_VERSION` there when the look of every reel changes so the not-yet-posted reels are rendered again.

## Content rules
- Ideas: the weekly research note (`research/<date>.md`) first, then `topics.md` (mark used topics ✅).
- Keep `schedule.json` at least 7 days ahead at all times (two scheduled tasks top it up; see below).
- Every story needs a sound source (Kur'an âyeti, Buhârî/Müslim etc. with book + number, or a well-known
  menkıbe labelled as such). Put it in `source` (shown on screen) and in the caption.
- Topics: dürüstlük, kul hakkı, adalet, merhamet, sabır, anne-baba, tevekkül, şükür, practical duas with their hadith.
- Hook in the first 2 s: the title is on screen from frame 0 (it is the cover).

## Who keeps the queue full
- **Weekly (Friday 11:41, on the user's Mac):** Instagram niche research in the built-in browser + 4-5 new reels.
- **Backup (Tuesday and Saturday 05:23, cloud):** if fewer than 5 reels are scheduled from today on, it makes
  enough reels from `topics.md` / the latest research note to cover the next 10 days. Otherwise it stops at once.
