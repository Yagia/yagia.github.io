"""Fetches the live App Store pictures of the apps that have a site of their own into _apps/assets/<app>/<language>/.

    python3 _apps/pictures.py <app slug> [...]        (needs Pillow)

Radio: the pictures with an album cover and song lyrics are left out. SineFilm's pictures come from the SineFilm repository (docs/aso/site.py).
Art Wallpapers and Japanese Wallpapers show works from the app's own list (`#best` in art_catalog.txt), free to use: Cleveland Museum of Art (CC0), National Gallery of Art.
"""
import concurrent.futures as f, io, json, os, re, sys, urllib.request
from PIL import Image
SHOP = {'en': 'us', 'tr': 'tr', 'ar': 'sa', 'de': 'de', 'fr': 'fr', 'es': 'es', 'it': 'it', 'pt': 'br', 'ru': 'ru', 'ms': 'my', 'id': 'id', 'ja': 'jp', 'uk': 'ua', 'hr': 'hr', 'pl': 'pl', 'nl': 'nl', 'sv': 'se', 'nb': 'no', 'el': 'gr', 'ko': 'kr', 'zh-Hans': 'cn', 'hi': 'in'}
LANG = {'pt': 'pt_br', 'zh-Hans': 'zh_cn', 'nb': 'no_no', 'en': 'en_us'}
# Radio: store picture 1 says 50,000+ stations, the catalogue has 30,000, so it is left out
APPS = {
    'ramadan-prayer-times': (1508874827, 'en tr ar de fr es it pt ru ms id', lambda l: (1, 2, 3, 4)),
    'qibla-compass': (6446994772, 'en tr ar de fr es it pt ru ms hi', lambda l: (1, 2, 3, 4)),
    'yagia-radio': (1542085235, 'en tr ar de es fr hi hr id it ja ms nb nl pl pt ru sv zh-Hans', lambda l: (1, 3, 4, 6) if l == 'tr' else (3, 5, 6)),
    'iptv-player': (6761670598, 'en tr ar de el es fr hr it ja ko nb nl pl pt sv', lambda l: (1, 2, 4, 5)),
    'holy-quran-english': (6472057204, 'en', lambda l: (1, 2, 3, 4)),
    'klarbeleg': (6849450722, 'de en', lambda l: (1, 2, 3, 4, 8)),
    'patmos-bible': (6755334476, 'en tr ar de el es fr hr it nb nl pl pt ru sv uk', lambda l: (3, 1, 2, 4)),
}
get = lambda u: urllib.request.urlopen(u, timeout=30).read()

def one(job):
    slug, app, l, order = job
    shop = 'de' if slug == 'klarbeleg' else SHOP[l]   # Klarbeleg is only in the German store
    r = json.loads(get(f'https://itunes.apple.com/lookup?id={app}&country={shop}&lang={"en_gb" if slug == "klarbeleg" and l == "en" else LANG.get(l, f"{l}_{shop}")}'))['results'][0]['screenshotUrls']
    os.makedirs(f'_apps/assets/{slug}/{l}', exist_ok=True)
    for n, i in enumerate(order, 1):
        im = Image.open(io.BytesIO(get(re.sub(r'/\d+x\d+bb\.(jpg|png)$', '/460x998bb.jpg', r[i - 1])))).convert('RGB')
        im.save(f'_apps/assets/{slug}/{l}/{n}.webp', quality=78, method=6)

if __name__ == '__main__':
    jobs = [(s, APPS[s][0], l, APPS[s][2](l)) for s in sys.argv[1:] for l in APPS[s][1].split()]
    with f.ThreadPoolExecutor(6) as pool: list(pool.map(one, jobs))
    print(len(jobs), 'languages')
