# App pages

`python3 _apps/build.py` (from the repository root) writes `apps/`, `sitemap.xml`, `robots.txt` and `llms.txt`.

- `content.py`: page texts and questions. Keep every statement true for the version that is live on the App Store. Update the IPTV, Radio and wallpaper pages when their new versions are released.
- `store/*.json`: live App Store texts of Ramadan 2027 and Patmos.
- Marketing URLs in App Store Connect point to these pages. AdMob reads `/app-ads.txt` from the same host, so do not move or delete that file.
