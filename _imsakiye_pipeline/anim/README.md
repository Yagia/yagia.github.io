# Animated story reels (@imsakiye.social)

One animated story reel goes to the Instagram/Facebook feed **every morning**: **07:30 Istanbul on weekdays, 09:30 on
weekends** (Supabase crons `imsakiye-morning-reel` / `imsakiye-weekend-reel`, slot `main`). Everything else in the feed (occasion cards, the 14-day app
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
   Check the quota first: `call_fn('eltts','{"action":"me"}')` → `character_limit - character_count` (10 000/month,
   resets mid-month). **When the ElevenLabs quota is out, use Google Gemini TTS instead** (the user asked for this):
   `select public.call_fn('gtts', jsonb_build_object('name','anim-<id>','voice','Charon','text',$q$…$q$), 180000);`
   (needs the `GEMINI_API_KEY` Supabase secret). Gemini gives no word timings: skip step 3, and put the exact narration
   text in `meta.json` as `"text"`, plus `"voice": "gemini:Charon"`. The workflow then makes `words.txt` itself with
   `align.py` (faster-whisper) and commits it. Don't mix voices inside one reel.
3. **Word timings** — once `anim-<id>.json` exists in `social_audio`, run the SQL in `words.sql` (replace the name)
   and save its single output string as `stories/<id>/words.txt` (`word|start|end word|start|end …`).
   The number of words must equal the words of the segment texts (render fails loudly otherwise).
4. **meta.json** — `{id, title, source, narration: "anim-<id>", voice, model, tempo, caption}`.
   `tempo` (1.0–1.08) speeds the narration up when muxing; keep the reel at 30–90 s.
5. **Preview** (no audio needed): `node render.mjs <id> stills /tmp/x.png 0,10,30,60` → contact sheet.
6. **Schedule** — `python3 slots.py N` prints the next N free posting dates; add `{date, id}` to `schedule.json`.
   A reel whose narration is not made yet is skipped quietly until 2 days before its date, then the build fails loudly.
7. **Push** — the `imsakiye-anim` workflow downloads the narration (`vopull`), renders, checks the audio stream and
   commits `imsakiye/reels/anim/<id>.mp4`. Reels are pruned from the site 7 days after they went out.

## List format (from @pencereden_nur, Dec 2026)
Numbered "X things" reels do very well there ("Uyumadan önce 4 sünnet" 39K likes, "Günah sandığımız 5 şey" 15K).
Same engine: one segment per item, title `['1 · ABDEST AL', '']`, `listBadge(n, total, …)` from kit.js for the gold
number medallion, `stamp()`-style verdicts; see `stories/uyku-sunnetleri` and `stories/gunah-sanilan`.

## Ending
Every reel ends with the end card (follow + "Uygulamamız profil linkinde · App Store / Google Play") while the narrator
says the shared outro clip `anim-outro` ("Bu tarz içeriklerin devamı için takip etmeyi unutmayın. Uygulamamız iOS ve
Android'de, link profilde."). Do NOT repeat this in the story text. `build.mjs` mixes the clip in after the narration;
bump `ENGINE_VERSION` there when the look of every reel changes so the not-yet-posted reels are rendered again.

## Content rules
- Ideas: the weekly research note (`research/<date>.md`) first, then `topics.md` (mark used topics ✅).
  What works best (user, Dec 2026): remakes of the **most-viewed / most-liked reels** of the reference channels
  (duatutkum, tarihvekuran, isiklipencere, bir_kissa, pencereden_nur) told our way — practical duas with their hadith, short ibretlik
  kıssalar with a twist, "the secret meaning of a word/dua we say every day". Check view/like counts, not just recency.
- Keep `schedule.json` at least 7 days ahead at all times (two scheduled tasks top it up; see below).
- Every story needs a sound source (Kur'an âyeti, Buhârî/Müslim etc. with book + number, or a well-known
  menkıbe labelled as such). Put it in `source` (shown on screen) and in the caption.
- Topics: dürüstlük, kul hakkı, adalet, merhamet, sabır, anne-baba, tevekkül, şükür, practical duas with their hadith.
- Hook in the first 2 s: the title is on screen from frame 0 (it is the cover).

## Who keeps the queue full
- **Weekly (Friday 11:41, on the user's Mac):** Instagram niche research in the built-in browser + 4-5 new reels.
- **Backup (Tuesday and Saturday 05:23, cloud):** if fewer than 5 reels are scheduled from today on, it makes
  enough reels from `topics.md` / the latest research note to cover the next 10 days. Otherwise it stops at once.

## Narration still to make (as of 2026-12-09)
`giybet` (12-26), `estagfirullah` (12-28), `rabbena-dualari` (12-29), `uyku-sunnetleri` (12-30), `gunah-sanilan` (01-01),
`peygamber-dualari` (01-02): stories, captions and meta (with `text`) are ready;
voice them with `gtts` once `GEMINI_API_KEY` is set, or with `eltts` after the ElevenLabs quota resets (~12-16).
For `eltts`, drop `text`/`gemini` from meta.json and add `words.txt` as usual.

## English versions (TikTok) — `stories/<id>/en.js`
The user posts English versions on a separate TikTok page (different name), so the English end card only says
"For more content like this · FOLLOW" and "Want the app? Send us a DM for the link" — no handle, no store badges, and
the @handle footer is hidden. Nothing is posted automatically: outputs go to `imsakiye/reels/en/<id>.mp4` with the
TikTok caption in `<id>.txt`.

- `en.js` calls `applyEN({label, source, caption, segments: [{title, text}], wt, str})`. Segment count must match.
  `wt` maps the Turkish sync words used in story.js to English words of the same segment
  (`'ısırdı': 'bit'`, `'kulum#1': ['my', 1]`, per segment `'2:miğfer': 'helmet'`); `str` translates on-screen words
  shown through `loc('…')` in the scenes. Arabic stays Arabic; transliterate duas without apostrophes so TTS reads them.
- Workflow `imsakiye-anim-en.yml` (5 parallel shards): Kokoro-82M TTS (`tts_en.py`, voice am_michael) → loudnorm →
  `align.py … en` (Whisper) → `words.en.txt` → `REEL_LANG=en render.mjs`. Bump `EN_VERSION` in build_en.mjs to
  re-render everything.
- Check a story's English sync words before pushing: every `wt()` word must exist in the English text of its segment.
