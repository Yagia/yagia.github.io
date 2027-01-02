# App pages

`python3 _apps/build.py` (from the repository root) writes the home page, `apps/`, `guides/`, `ramadan-2027/`, `imsakiye-2027/`, `sitemap.xml`, `robots.txt` and `llms.txt`. A page keeps its `lastmod` until its text changes.

- `content.py`: page texts and questions. Keep every statement true for the version that is live on the App Store. The Radio (1.1.4), Wallpapers 4K (1.0.6) and Anime (1.0.2) pages describe the versions sent to App Review on 2026-12-29.
- `content2.py`: the same for Mecca Finder, Quran, Türkçe Meal, Strong Vibration and Haberkopter.
- `home.py`: every app by topic, for the home page and `/apps/`. The build stops if an app is missing.
- `guides.py`: question pages under `/guides/`. Tables are computed there; compass deviation comes from `store/declination2027.json` (World Magnetic Model 2025, geomag.bgs.ac.uk).
- `store/*.json`: live App Store texts of Ramadan 2027 and Patmos.
- Marketing URLs in App Store Connect point to these pages. AdMob reads `/app-ads.txt` from the same host, so do not move or delete that file.

## Ramadan 2027 timetables

`ramadan.py` builds `/ramadan-2027/` and one page per country from `store/ramadan2027.json`. The times are exported from the app's own calculation (`PrayerTimesCore`, version 2.8.1), with the method the app uses by default in that country. Nigeria and Ghana have no local method in the app, so their pages use Muslim World League and say so.

Pakistan and India can begin a day after Saudi Arabia, so their tables have 31 dated rows and no day numbers.

After a new export run `python3 _apps/sun.py`. For Pakistan, India, the United States and Canada it checks every row against the sun and moves Fajr down and Maghrib up where the app is late or early (up to 1.3 minutes in western Canada).

## İmsakiye 2027, Türkiye

`imsakiye.py` builds `/imsakiye-2027/` and one page for each of the 30 metropolitan provinces from `store/imsakiye2027.json`: the times Diyanet publishes on namazvakitleri.diyanet.gov.tr, read on 2 January 2027. Never change or compute them. Replace the file for the next Ramadan.

## SineFilm

The texts, questions and pictures come from the SineFilm repository: run `python3 docs/aso/site.py <this folder>` there, then `python3 _apps/build.py` here. Edit them there, not in `store/sinefilm*.json`.
