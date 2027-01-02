# App pages

`python3 _apps/build.py` (from the repository root) writes two things:

1. This site: the home page, `apps/`, `sitemap.xml`, `robots.txt`, `llms.txt`.
2. The sites of six apps in `_sites/`, each on Firebase Hosting in the app's own project: imsakiye, qiblacompass (both qibla apps), yagia-radio, yagia-iptv, patmos-bible, sinefilm (`.web.app`). GitHub Pages does not serve folders that begin with `_`.

Publish them with `sh _apps/deploy.sh` (all) or `sh _apps/deploy.sh imsakiye` (one), then push this repository.

A page keeps its `lastmod` until its text changes. In the code every page keeps its old address (`/apps/…`, `/guides/…`, `/ramadan-2027/…`); `sites.py` maps it to the site it lives on and rewrites all links. Addresses that were once live here are listed in `moved.json` and forward to the new ones: never delete them.

- `sites.py`, `site.css`: addresses, colours and page frame of the six sites.
- `assets/`: icons and store pictures per language; `pictures.py` fetches them again from the App Store.
- `content.py`: page texts and questions. Keep every statement true for the version that is live on the App Store. The Radio (1.1.4), Wallpapers 4K (1.0.6) and Anime (1.0.2) pages describe the versions sent to App Review on 2026-12-29.
- `content2.py`: the same for Mecca Finder, Quran, Türkçe Meal, Strong Vibration and Haberkopter.
- `home.py`: every app by topic, for the home page and `/apps/`. The build stops if an app is missing.
- `content_i18n/<lang>.py`: the other languages of the app pages, one file per language, and `ui.py` with their button words. A language may appear only if the live app speaks it. Norwegian is `no` in these files and `nb` in every address.
- `guides_i18n/<lang>.py`: the question pages in the other languages, one file per language; each language names its own cities in the qibla table. `ui.py` holds the button words and the line about the app.
- `guides.py`: question pages. Tables are computed there; compass deviation comes from `store/declination2027.json` (World Magnetic Model 2025, geomag.bgs.ac.uk).
- `store/*.json`: live App Store texts of Ramadan 2027 and Patmos.
- AdMob reads `/app-ads.txt` from the same host, so do not move or delete that file.

## Ramadan 2027 timetables

`ramadan.py` builds `imsakiye.web.app/ramadan-2027/` and one page per country from `store/ramadan2027.json`. The times are exported from the app's own calculation (`PrayerTimesCore`, version 2.8.1), with the method the app uses by default in that country. Nigeria and Ghana have no local method in the app, so their pages use Muslim World League and say so.

Pakistan and India can begin a day after Saudi Arabia, so their tables have 31 dated rows and no day numbers.

After a new export run `python3 _apps/sun.py`. For Pakistan, India, the United States and Canada it checks every row against the sun and moves Fajr down and Maghrib up where the app is late or early (up to 1.3 minutes in western Canada).

## İmsakiye 2027, Türkiye

`imsakiye.py` builds `imsakiye.web.app/imsakiye-2027/` and one page for each of the 30 metropolitan provinces from `store/imsakiye2027.json`: the times Diyanet publishes on namazvakitleri.diyanet.gov.tr, read on 2 January 2027. Never change or compute them. Replace the file for the next Ramadan.

## SineFilm

The texts, questions and pictures come from the SineFilm repository: run `python3 docs/aso/site.py <this folder>` there, then `python3 _apps/build.py` here. Edit them there, not in `store/sinefilm*.json`.
