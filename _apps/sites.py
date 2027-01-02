"""The apps that have a site of their own: addresses, colours and page frame.

build.py writes every page under its old address on yagia.github.io (/apps/…, /guides/…, /ramadan-2027/…).
where() says on which site and at which address the page really lives; move() rewrites all links in a finished page.
"""
import html, json, re
e = lambda s: html.escape(s, quote=True)
BASE = 'https://yagia.github.io'
# band: colour behind the app name, the same as the background of the app's store pictures. Accent: links, light and dark.
SITES = {
 'imsakiye': dict(project='cami-90dcb', root='tr', name='İmsakiye', other=['Ramadan 2027 Prayer Times'], brand={'tr': 'İmsakiye 2027', 'en': 'Ramadan 2027'}, apps={'ramadan-prayer-times': ''},
                  band='#1b4637', band2='#0e2b21', text='#fff', button='#cdf3df', on='#0e2b21', accent='#17674a', dark='#86dcb4'),
 'qiblacompass': dict(project='qiblafinder-5f9d0', root='en', name='Qibla Compass', other=['Kıble Pusulası'], brand={'tr': 'Kıble Pusulası', 'en': 'Qibla Compass'}, apps={'qibla-compass': '', 'mecca-finder': 'mecca-finder/'},
                  band='#0f4b3a', band2='#14634c', text='#fff', button='#e6b94a', on='#1d1600', accent='#0f6b50', dark='#7fd6b4'),
 'yagia-radio': dict(project='radio-yagia', root='en', name='Yagia Radio', other=['Yagia Radyo'], brand={'tr': 'Yagia Radyo', 'en': 'Yagia Radio'}, apps={'yagia-radio': ''},
                  band='#121a46', band2='#3b1f63', text='#fff', button='#ffc24b', on='#171a3c', accent='#4b3fb5', dark='#b8adff'),
 'yagia-iptv': dict(project='iptv-e6d6a', root='en', name='Yagia IPTV Player', other=['IPTV Player: Smart M3U, Xtream'], brand={'en': 'IPTV Player'}, apps={'iptv-player': ''},
                  band='#ffb916', band2='#ff8a0a', text='#1a1200', button='#1a1200', on='#ffd98a', accent='#a84300', dark='#ffb648'),
 'patmos-bible': dict(project='the-holy-bible-a8969', root='en', name='Patmos Bible', other=['Patmos: Holy Bible Audio & KJV'], brand={'en': 'Patmos'}, apps={'patmos-bible': ''},
                  band='#143a63', band2='#0d2746', text='#fff', button='#f2c14e', on='#14253c', accent='#1d5691', dark='#9cc6f5'),
 'sinefilm': dict(project='sinefilm-app', root='en', name='SineFilm', other=['SineFilm: Movie & TV Tracker'], brand={'en': 'SineFilm'}, apps={'sinefilm': ''},
                  band='#131018', band2='#0a080d', text='#fff', button='#e9ae2a', on='#17120a', accent='#875c00', dark='#f0b93a'),
 'kranq': dict(project='kranq-app', root='en', name='Kranq', other=['Kranq: AI Car Mechanic & OBD2'], brand={'en': 'Kranq'}, apps={'kranq': ''},
                  band='#0a66d6', band2='#084fa8', text='#fff', button='#fff', on='#0a4da3', accent='#0a5fd0', dark='#7db8ff'),
 'holy-quran-english': dict(project='englishquran-2bd1e', root='en', name='The Holy Quran: English Audio', other=['The Holy Quran English Audio'], brand={'en': 'The Holy Quran'}, apps={'holy-quran-english': ''},
                  band='#0a211b', band2='#071712', text='#fff', button='#e8c35a', on='#14210f', accent='#17614a', dark='#8fd3b6'),
 'art-wallpapers': dict(project='wallpaperextreme-be357', root='en', name='Art Wallpapers HD', other=['Art Wallpapers HD: Lock Screen'], brand={'en': 'Art Wallpapers HD'}, apps={'wallpapers-4k': ''},
                  band='#313226', band2='#1e1f17', text='#fff', button='#e3c88c', on='#23200f', accent='#8a4a12', dark='#e6c388'),
 'ukiyoe-wallpapers': dict(project='wallpaperanime-7e9a9', root='en', name='Japanese Wallpapers', other=['Japanese Wallpapers: Ukiyo-e'], brand={'en': 'Japanese Wallpapers'}, apps={'anime-wallpaper': ''},
                  band='#faecd2', band2='#f1debe', text='#2a1512', button='#b61e20', on='#fff', accent='#a81c1e', dark='#ff9d92'),
 'klarbeleg': dict(project='klarbeleg-app', root='de', name='Klarbeleg', other=['Klarbeleg: E-Rechnung öffnen'], brand={'en': 'Klarbeleg'}, apps={'klarbeleg': ''},
                  band='#e7ebec', band2='#f6f8f9', text='#0b2530', button='#0e4a5c', on='#fff', accent='#0e4a5c', dark='#8cc7d8'),
 'vibrating-massager-app': dict(project='vibrator2', root='en', name='Vibrator', other=['Vibrator: Vibrating Massager'], brand={'en': 'Vibrator'}, apps={'vibrator': ''},
                  band='#3d0f34', band2='#1c0a24', text='#fff', button='#ff5c7a', on='#2a0620', accent='#b0215f', dark='#ff9dbb'),
}
HOME = {a: (s, base) for s, v in SITES.items() for a, base in v['apps'].items()}
GUIDE = {}   # old address of a question page → (site, address there); filled by build.py
host = lambda s: f'https://{s}.web.app' if s else BASE
pre = lambda s, l: '/' if l == SITES[s]['root'] else f'/{l}/'
brand = lambda s, l: SITES[s]['brand'].get(l, SITES[s]['brand']['en'])

def where(p):
    """Old address → (site or None, address on that site)."""
    if p in GUIDE: return GUIDE[p]
    if p.startswith(('/ramadan-2027/', '/imsakiye-2027/')): return 'imsakiye', p
    if p.startswith('/klarbeleg/'): return 'klarbeleg', p[10:]
    m = re.match(r'/apps/([\w-]+)/(.*)$', p)
    if not m or m[1] not in HOME: return None, p
    s, base = HOME[m[1]]
    if re.search(r'\.\w+$', m[2]): return s, f'/img/{m[1]}/{m[2]}'
    return s, pre(s, {'': 'en', 'no': 'nb'}.get(m[2].strip('/'), m[2].strip('/'))) + base

LINK = re.compile(r'"(' + re.escape(BASE) + r')?(/(?:apps|guides|ramadan-2027|imsakiye-2027)/[^"#?\s<>\\]*)')
def move(page, site):
    """Points every link of a page that is served from `site` to where its target lives now."""
    def one(m):
        s, q = where(m[2])
        return '"' + ('' if s == site and not m[1] else host(s)) + q
    return LINK.sub(one, page)

LANGS = {x: set() for x in SITES}   # languages that have a home page, filled by build.py
def head(site, title, desc, url, lang, alts, image, ld, app_id, names, home=False):
    links = ''.join(f'<link rel="alternate" hreflang="{l}" href="{BASE}{p}">\n' for l, p in alts)
    if alts: links += f'<link rel="alternate" hreflang="x-default" href="{BASE}{alts[0][1]}">\n'
    start = pre(site, lang) if lang in LANGS[site] else '/'
    langs = ''.join(f'<li><a href="{p}" hreflang="{l}" lang="{l}">{names[l]}</a></li>' for l, p in alts if l != lang)
    return f'''<!doctype html>
<html lang="{lang}"{' dir="rtl"' if lang in ('ar', 'fa', 'ur') else ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{BASE}{url}">
{links}<meta property="og:type" content="{'website' if home else 'article'}">
<meta property="og:site_name" content="{e(brand(site, lang))}">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{BASE}{url}">
<meta property="og:image" content="{BASE}{image}">
<meta name="twitter:card" content="{'summary_large_image' if image.endswith('/og.jpg') else 'summary'}">
<meta name="theme-color" content="{SITES[site]['band']}">
<meta name="apple-itunes-app" content="app-id={app_id}">
<link rel="icon" href="/icon.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="/icon.png">
<link rel="stylesheet" href="/style.css">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False).replace('</', '<' + chr(92) + '/')}</script>
</head>
<body>
<header class="bar"><div><a class="brand" href="{start}"><img src="/icon.png" alt="" width="36" height="36">{e(brand(site, lang))}</a>{f'<details class="langs"><summary>{names[lang]}</summary><ul>{langs}</ul></details>' if langs else ''}</div></header>
<main{'' if home else ' class="article"'}>
'''

def css(site):
    v = SITES[site]
    return f''':root {{ color-scheme: light dark; --band: {v['band']}; --band2: {v['band2']}; --band-text: {v['text']}; --button: {v['button']}; --on: {v['on']}; --accent: {v['accent']}; }}
@media (prefers-color-scheme: dark) {{ :root {{ --accent: {v['dark']}; }} }}
''' + open('_apps/site.css', encoding='utf-8').read()

def not_found(site):
    v = SITES[site]
    return f'''<!doctype html>
<html lang="{v['root']}">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>404 – {e(v['name'])}</title><link rel="icon" href="/icon.png"><link rel="stylesheet" href="/style.css"></head>
<body><header class="bar"><div><a class="brand" href="/"><img src="/icon.png" alt="" width="36" height="36">{e(brand(site, v['root']))}</a></div></header>
<main class="article"><h1>404</h1><p><a class="button" href="/">{e(brand(site, v['root']))}</a></p></main></body></html>
'''

def moved(new):
    """What stays at an old address of yagia.github.io. GitHub Pages has no 301; search engines treat an instant refresh as one."""
    return f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>{e(new)}</title><link rel="canonical" href="{e(new)}"><meta http-equiv="refresh" content="0; url={e(new)}"></head>
<body><p><a href="{e(new)}">{e(new)}</a></p></body></html>
'''
