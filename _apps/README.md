# App pages

`python3 _apps/build.py` (from the repository root) writes `apps/`, `sitemap.xml`, `robots.txt` and `llms.txt`.

- `content.py`: page texts and questions. Keep every statement true for the version that is live on the App Store. The Radio (1.1.4), Wallpapers 4K (1.0.6) and Anime (1.0.2) pages describe the versions sent to App Review on 2026-12-29.
- `store/*.json`: live App Store texts of Ramadan 2027 and Patmos.
- Marketing URLs in App Store Connect point to these pages. AdMob reads `/app-ads.txt` from the same host, so do not move or delete that file.

## Ramadan 2027 timetables

`ramadan.py` builds `/ramadan-2027/` and one page per country from `store/ramadan2027.json`. The times are exported from the app's own calculation (`PrayerTimesCore`, version 2.8.1), with the method the app uses by default in that country. Nigeria and Ghana have no local method in the app, so their pages use Muslim World League and say so.

## SineFilm

The texts, questions and pictures come from the SineFilm repository: run `python3 docs/aso/site.py <this folder>` there, then `python3 _apps/build.py` here. Edit them there, not in `store/sinefilm*.json`.
