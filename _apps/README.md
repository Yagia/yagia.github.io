# App pages

`python3 _apps/build.py` (from the repository root) writes two things:

1. This site: the home page, `apps/`, `sitemap.xml`, `robots.txt`, `llms.txt`.
2. The sites of twelve apps in `_sites/`, each on Firebase Hosting in the app's own project: imsakiye, qiblacompass (both qibla apps), yagia-radio, yagia-iptv, patmos-bible, sinefilm, kranq, holy-quran-english, art-wallpapers (`wallpapers-4k`), ukiyoe-wallpapers (`anime-wallpaper`), vibrating-massager-app (`vibrator`), klarbeleg (`.web.app`). GitHub Pages does not serve folders that begin with `_`.

Publish them with `sh _apps/deploy.sh` (all) or `sh _apps/deploy.sh imsakiye` (one), then push this repository.

A page keeps its `lastmod` until its text changes. In the code every page keeps its old address (`/apps/…`, `/guides/…`, `/ramadan-2027/…`); `sites.py` maps it to the site it lives on and rewrites all links. Addresses that were once live here are listed in `moved.json` and forward to the new ones: never delete them.

- `sites.py`, `site.css`: addresses, colours and page frame of the sites.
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

### Pages in the language of the country

The texts of 23 more pages are in `ramadan_world.py` and their rows in `store/ramadan2027_world.json`, read or exported on 2 January 2027. `ramadan.py` builds them and offers `ALTS` (hreflang pairs: Germany de/tr, Belgium fr/nl, Morocco ar/fr, Algeria ar/fr) and `OWN` (pages per language). `python3 _apps/ramadan_check.py` checks every table against the sunset that `sun.py` calculates: iftar is never earlier.

- Germany, France, Netherlands, Belgium, Austria, United Kingdom, Sweden, Denmark, Norway, Switzerland, Italy, Spain: the times Diyanet publishes (`id` is the place number on namazvakitleri.diyanet.gov.tr). Never change or compute them.
- Albania: the 2027 calendar of KMSH for Tirana, with the minutes it prints for other towns. Diyanet's Tirana is the same on all 30 days; its other towns differ from the printed minutes by up to 3.
- Bosnia and Herzegovina, Kosovo: the app's printed tables, equal to vaktija.ba (8 towns, 8 February to 10 March) and takvimibik.com (7 days).
- Azerbaijan: the Caucasus Muslims Board's tables, equal to its 2027 sheets of Baku for the whole month. The table shows both the printed sunset and the Məğrib azanı, because the Board announced the first for iftar in 2026 and the second in 2025.
- Russia: Kazan, Naberezhnye Chelny, Nizhnekamsk and Almetyevsk are the 2027 rows of DUM RT. Moscow is the app's calculation, equal to DUM RF on 2 January 2027. Compare it with DUM RF's February sheet when it is out.
- Indonesia: Kemenag's rows for each city, through api.myquran.com. The column holds imsak; subuh is always 10 minutes later.
- Morocco: the ministry publishes month by month and February was not out. The rows are its method, fitted to its tables of October and November 2026 (at most one minute off). Run `python3 _apps/habous.py` at the start of February and of March: it puts the official rows in. Then change the texts of `MA` and `MA-fr`.
- Algeria in French uses the rows of `store/ramadan2027.json`; Algiers equals the ministry's 1448 calendar on all 30 days.
- Uzbekistan is left out: the app's sunrise was 5 minutes from muslim.uz on 2 January 2027 and no 2027 calendar was out.

## İmsakiye 2027, Türkiye

`imsakiye.py` builds `imsakiye.web.app/imsakiye-2027/` and one page for each of the 30 metropolitan provinces from `store/imsakiye2027.json`: the times Diyanet publishes on namazvakitleri.diyanet.gov.tr, read on 2 January 2027. Never change or compute them. Replace the file for the next Ramadan.

## SineFilm

The texts, questions and pictures come from the SineFilm repository: run `python3 docs/aso/site.py <this folder>` there, then `python3 _apps/build.py` here. Edit them there, not in `store/sinefilm*.json`.

## Klarbeleg and SuppTempo

`klarbeleg.web.app`: the home page (German, English) comes from `klarbeleg.py`, the help page and the privacy policy are written by hand in `_apps/klarbeleg/`. Klarbeleg and its store entry link to `/klarbeleg/privacy/` and `/klarbeleg/support/` on yagia.github.io, so those addresses must keep forwarding.

`supptempo.web.app` is built and published from the SuppTempo repository (`site/build.py`, `site/firebase.json`). `supptempo/` here holds only pages that forward to it. Do not copy the site here again.
