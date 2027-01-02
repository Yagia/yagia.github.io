#!/usr/bin/env python3
"""Builds yagia.github.io (this folder) and the sites of the apps in _sites/. Run from the repository root: python3 _apps/build.py"""
import datetime, glob, html, json, os, re, shutil, sys
sys.path.insert(0, os.path.dirname(__file__))
import content as C
import content2 as C2
import klarbeleg
import qibla
import content_i18n
import ramadan
import sites as S

BASE = 'https://yagia.github.io'
TODAY = datetime.date.today().isoformat()
e = lambda s: html.escape(s, quote=True)
NAMES = {'en':'English','tr':'Türkçe','ar':'العربية','es':'Español','pt':'Português','ja':'日本語','zh-Hans':'简体中文','ru':'Русский','de':'Deutsch','fr':'Français','id':'Bahasa Indonesia','it':'Italiano','ms':'Bahasa Melayu','el':'Ελληνικά','hr':'Hrvatski','nl':'Nederlands','no':'Norsk','pl':'Polski','sv':'Svenska','uk':'Українська','en-GB':'English (UK)','es-MX':'Español (México)','ko':'한국어','da':'Dansk','bs':'Bosanski'}
# App Store button, FAQ heading, privacy, all apps
UI = {
 'en':('Download on the App Store','Questions and answers','Privacy policy','All apps'),
 'tr':('App Store\'dan indir','Sorular ve yanıtlar','Gizlilik politikası','Tüm uygulamalar'),
 'ar':('التنزيل من App Store','أسئلة وأجوبة','سياسة الخصوصية','كل التطبيقات'),
 'es':('Descargar en App Store','Preguntas y respuestas','Política de privacidad','Todas las apps'),
 'pt':('Baixar na App Store','Perguntas e respostas','Política de privacidade','Todos os apps'),
 'ja':('App Storeでダウンロード','よくある質問','プライバシーポリシー','すべてのアプリ'),
 'zh-Hans':('在 App Store 下载','常见问题','隐私政策','所有 App'),
 'ru':('Загрузить в App Store','Вопросы и ответы','Политика конфиденциальности','Все приложения'),
 'de':('Im App Store laden','Fragen und Antworten','Datenschutz','Alle Apps'),
 'fr':('Télécharger dans l’App Store','Questions et réponses','Politique de confidentialité','Toutes les apps'),
 'id':('Unduh di App Store','Tanya jawab','Kebijakan privasi','Semua aplikasi'),
 'it':('Scarica su App Store','Domande e risposte','Informativa sulla privacy','Tutte le app'),
 'ms':('Muat turun di App Store','Soal jawab','Dasar privasi','Semua apl'),
 'el':('Λήψη από το App Store','Ερωτήσεις και απαντήσεις','Πολιτική απορρήτου','Όλες οι εφαρμογές'),
 'hr':('Preuzmi u App Storeu','Pitanja i odgovori','Pravila privatnosti','Sve aplikacije'),
 'nl':('Download in de App Store','Vragen en antwoorden','Privacybeleid','Alle apps'),
 'no':('Last ned i App Store','Spørsmål og svar','Personvern','Alle apper'),
 'pl':('Pobierz z App Store','Pytania i odpowiedzi','Polityka prywatności','Wszystkie aplikacje'),
 'sv':('Hämta i App Store','Frågor och svar','Integritetspolicy','Alla appar'),
 'uk':('Завантажити в App Store','Запитання й відповіді','Політика конфіденційності','Усі застосунки'),
 'en-GB':('Download on the App Store','Questions and answers','Privacy policy','All apps'),
 'es-MX':('Descargar en App Store','Preguntas y respuestas','Política de privacidad','Todas las apps'),
 'ko':('App Store에서 다운로드','자주 묻는 질문','개인정보 처리방침','모든 앱'),
 'da':('Hent i App Store','Spørgsmål og svar','Privatlivspolitik','Alle apps'),
 'bs':('Preuzmi u App Storeu','Pitanja i odgovori','Politika privatnosti','Sve aplikacije'),
}
from guides_i18n import ui
NAMES = ui.NAMES | content_i18n.NAMES | NAMES; UI = ui.UI | content_i18n.UI | UI
NAMES['nb'], UI['nb'] = NAMES['no'], UI['no']
TF = 'https://www.termsfeed.com/live/'
APPS = [
 dict(slug='kranq', id=6850888691, name='Kranq: AI Car Mechanic & OBD2', cat='UtilitiesApplication', ios='17.0', store='kranq', faq=C.KRANQ_FAQ, shots=4, local_shots=True, privacy=BASE+'/kranq-privacy/', short='Check engine light or a strange noise? Kranq shows likely causes, how urgent it is and an estimated repair cost from symptoms, photos, engine sound and an optional Bluetooth LE OBD2 reader. First result free, in 12 languages.'),
 dict(slug='sinefilm', id=1332276607, name='SineFilm: Movie & TV Tracker', cat='EntertainmentApplication', ios='17.0', store='sinefilm', faq=json.load(open('_apps/store/sinefilm_faq.json', encoding='utf-8')), shots=4, local_shots=True, privacy='https://www.iubenda.com/privacy-policy/31308433', short='Where to watch any movie or series: streaming, rental and purchase options for more than 100 countries, plus a watchlist, a watched diary with ratings, trailers and critic scores. Free with ads, no account, in 12 languages.'),
 dict(slug='ramadan-prayer-times', id=1508874827, name='Ramadan 2027: Prayer Times', cat='LifestyleApplication', ios='15.0', store='ramadan', faq=C.RAMADAN_FAQ, shots=4, privacy=TF+'c8dfd31a-1fef-4e77-864c-9db4821c043e', short='Prayer times with a countdown to Iftar and Imsak, qibla compass, adhan notifications and the Quran with translation and tafsir. Free, no account.'),
 dict(slug='qibla-compass', id=6446994772, name='Qibla Compass - Direction Find', cat='UtilitiesApplication', ios='15.0', text=qibla.TEXT, extra=qibla.table, shots=4, privacy='https://www.freeprivacypolicy.com/live/e9fb92d9-4e9f-4954-a74b-34c695fc4db7', short='Qibla compass based on your location, a daily dua from the Quran and a digital tasbih. The page lists the qibla in degrees for about 100 cities. Free, with ads, no account.'),
 dict(slug='patmos-bible', id=6755334476, name='Patmos: Holy Bible Audio & KJV', cat='ReferenceApplication', ios='15.0', store='patmos', faq=C.PATMOS_FAQ, shots=4, privacy=BASE+'/holybible/privacy/', short='Read and listen to the KJV and 1,500+ Bible translations, offline too, with Verse of the Day widgets, one-minute Bible stories and study plans.'),
 dict(slug='holy-quran-english', id=6472057204, name='The Holy Quran English Audio', cat='ReferenceApplication', ios='15.0', text=C.QURAN, shots=0, short='Arabic Quran recitation followed by the English translation read aloud. Audio app for iPhone and iPad.'),
 dict(slug='yagia-radio', id=1542085235, name='Yagia Radio - FM & AM Stations', cat='MusicApplication', ios='15.0', text=C.RADIO, shots=0, privacy=TF+'5e22900e-47ad-4c40-9f0c-069524457ef2', short='Live FM and AM radio stations by country and genre, song identification on air, CarPlay and a sleep timer.'),
 dict(slug='iptv-player', id=6761670598, name='IPTV Player: Smart M3U, Xtream', cat='MultimediaApplication', ios='16.0', text=C.IPTV, shots=0, short='Player for your own M3U, M3U8 or Xtream Codes playlist on iPhone, iPad and Apple TV. No channels are included.'),
 dict(slug='wallpapers-4k', id=1544306914, name='Art Wallpapers HD: Lock Screen', cat='UtilitiesApplication', ios='15.0', text=C.WALL4K, art=['The Artist’s Garden at Vétheuil, Claude Monet', 'Vase of Flowers, Odilon Redon', 'Orchid Blossoms, Martin Johnson Heade', 'Jerusalem Artichoke Flowers, Claude Monet', 'Poppies, Isles of Shoals, Childe Hassam'], privacy=TF+'65714e71-bf4f-4434-80a1-dcf48a19e47a', short='12,800+ museum paintings, flowers and landscapes as iPhone wallpapers. 12 free pictures every day.'),
 dict(slug='anime-wallpaper', id=6758163402, name='Japanese Wallpapers: Ukiyo-e', cat='EntertainmentApplication', ios='15.0', text=C.ANIME, art=['Asakusa Kinryūzan Temple, Tsuchiya Kōitsu', 'Tokyo Views: Ducks, Tsuchiya Kōitsu', 'Eight Scenes of Cherry Blossom: Arashiyama, Yoshida Hiroshi', 'Dancing Fox, Ohara Koson', 'Sudden Shower over Shin-Ōhashi Bridge and Atake, Utagawa Hiroshige'], privacy=TF+'1924800a-1144-4bc8-b939-12044bd703a5', short='Japanese art (ukiyo-e, samurai, sakura) as iPhone wallpapers. 12 free pictures every day.'),
 dict(slug='vibrator', id=1544076802, name='Vibrator: Vibrating Massager', cat='UtilitiesApplication', ios='16.0', text=C.VIBRATOR, shots=4, local_shots=True, privacy=BASE+'/vibrator/privacy.html', short='Vibrating massager for the iPhone: 50+ vibration patterns, rain and thunder you can feel, and rhythms you record yourself.'),
 dict(slug='klarbeleg', id=6849450722, shop='de/', name='Klarbeleg: E-Rechnung öffnen', cat='BusinessApplication', ios='17.0', text=klarbeleg.TEXT, support='https://klarbeleg.web.app/support/', privacy='https://klarbeleg.web.app/privacy/', short='Opens German e-invoices (XRechnung, ZUGFeRD) as readable invoices.'),
 dict(slug='mecca-finder', id=6471604928, name='Qibla Compass: Mecca Finder', cat='UtilitiesApplication', ios='14.0', text=C2.QIBLA2, shots=1, short='Qibla finder with one arrow that turns green, with a vibration, when you face the Kaaba.'),
 dict(slug='quran-tafsir', id=6758482829, name='Quran: Read, Listen & Tafsir', cat='ReferenceApplication', ios='15.0', text=C2.QURANAPP, shots=4, privacy=TF+'83091cbb-d0b3-417d-bfc9-a58376c6c43e', short='The Quran by surah, juz, hizb or manzil, with translations in 48 languages, recitation and tafsir.'),
 dict(slug='kuran-meali', root='tr', id=6472047686, name='Kur\'an-ı Kerim Türkçe Meali', cat='ReferenceApplication', ios='10.0', text=C2.MEAL, shots=3, short='The Turkish meaning of all 114 surahs, read aloud. In Turkish.'),
 dict(slug='vibration-massager', id=6471592984, name='Strong Vibration Body Massager', cat='UtilitiesApplication', ios='15.0', text=C2.VIB2, shots=3, short='16 vibration patterns for the iPhone, a speed slider and your own recorded rhythm.'),
 dict(slug='haberkopter', root='tr', id=1462407259, name='Haberkopter', cat='NewsApplication', ios='9.0', text=C2.HABER, shots=0, short='Turkish news by category: breaking news, sports, economy, culture and health. In Turkish.'),
]
# Pages that already exist on the site and belong in the sitemap.
EXISTING = ['/', '/molo/support/']

def path(a, l): return f"/apps/{a['slug']}/" + ('' if l == a.get('root', 'en') else l + '/')
def store(a): return f"https://apps.apple.com/{a.get('shop', '')}app/id{a['id']}"
def cut(s, n):
    s = ' '.join(s.split())
    return s if len(s) <= n else s[:n - 1].rsplit(' ', 1)[0].rstrip(',;:–-') + '…'

def calm(x, l):
    """A heading in capitals, as the store texts have them, in normal letters (English and Turkish)."""
    if not x.isupper(): return x
    if l == 'en': return x.capitalize()
    if l == 'tr': return ' '.join(w[0] + w[1:].replace('İ', 'i').replace('I', 'ı').lower() for w in x.split())
    return x

def pages(a):
    if 'text' in a:
        return {l: dict(title=t[0], desc=t[1], h1=t[2], lead=t[3], body='<ul class="facts">\n' + ''.join(f'<li>{e(x)}</li>\n' for x in t[4]) + '</ul>' + (a['extra'](l, e) if 'extra' in a else ''), faq=t[5]) for k, t in a['text'].items() for l in ['nb' if k == 'no' else k]}
    out = {}
    for l, s in {**json.load(open(f"_apps/store/{a['store']}.json", encoding='utf-8')), **content_i18n.STORE.get(a['store'], {})}.items():
        parts, lead = [], None
        for block in re.split(r'\n\s*\n', s['description'].strip()):
            lines = [x.strip() for x in block.split('\n') if x.strip() and not re.search(r'https?://', x)]
            items = []
            for n, x in enumerate(lines):
                if x.startswith('•'): items.append(x[1:].strip()); continue
                if items: parts.append('<ul>\n' + ''.join(f'<li>{e(i)}</li>\n' for i in items) + '</ul>'); items = []
                if n == 0 and len(lines) > 1: parts.append(f'<h2>{e(calm(x, l))}</h2>')
                elif lead is None: lead = x
                else: parts.append(f'<p>{e(x)}</p>')
            if items: parts.append('<ul>\n' + ''.join(f'<li>{e(i)}</li>\n' for i in items) + '</ul>')
        out['nb' if l == 'no' else l] = dict(title=cut(f"{s['name']} – {s['subtitle']}", 70), desc=cut(s['promo'] or s['description'], 158), h1=s['name'], lead=lead, body='\n'.join(parts), faq=a['faq'].get(l, []))
    return out

def head(title, desc, url, lang, alts, image, ld, app_id=None, home=False):
    site = S.where(url)[0]
    if site: return S.head(site, title, desc, url, lang, alts, image, ld, app_id, NAMES, home)
    links = ''.join(f'<link rel="alternate" hreflang="{l}" href="{BASE}{p}">\n' for l, p in alts)
    if alts: links += f'<link rel="alternate" hreflang="x-default" href="{BASE}{alts[0][1]}">\n'
    ld = json.dumps(ld, ensure_ascii=False).replace('</', '<\\/')
    return f'''<!doctype html>
<html lang="{lang}"{' dir="rtl"' if lang == 'ar' else ''}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(title)}</title>
<meta name="description" content="{e(desc)}">
<link rel="canonical" href="{BASE}{url}">
{links}<meta property="og:type" content="website">
<meta property="og:title" content="{e(title)}">
<meta property="og:description" content="{e(desc)}">
<meta property="og:url" content="{BASE}{url}">
<meta property="og:image" content="{BASE}{image}">
<meta name="twitter:card" content="summary">
{f'<meta name="apple-itunes-app" content="app-id={app_id}">' if app_id else ''}
<link rel="stylesheet" href="/apps/style.css">
<script type="application/ld+json">{ld}</script>
</head>
<body>
<main>
'''

# A page keeps its date until its content changes: search engines stop trusting dates that always say today.
OLD = {u: d for f in glob.glob('sitemap.xml') + glob.glob('_sites/*/sitemap.xml') for u, d in re.findall(r'<loc>([^<]*)</loc><lastmod>([^<]*)', open(f, encoding='utf-8').read())}
DATES = {}
undated = lambda s: re.sub(r'"dateModified": "[^"]*"', '', s)
WRITTEN = set()

def put(f, s):
    os.makedirs(os.path.dirname(f) or '.', exist_ok=True); WRITTEN.add(os.path.normpath(f))
    open(f, 'w', encoding='utf-8').write(s)

def write(p, s):
    """Writes the page with the (old) address p to the site it lives on."""
    site, q = S.where(p); u = S.host(site) + q
    f = (f'_sites/{site}' if site else '.') + q + ('index.html' if q.endswith('/') else '')
    s = S.move(s, site)
    if p.endswith('/'):
        same = os.path.exists(f) and undated(open(f, encoding='utf-8').read()) == undated(s)
        DATES[u] = OLD[u] if same and u in OLD else TODAY
        s = s.replace(f'"dateModified": "{TODAY}"', f'"dateModified": "{DATES[u]}"')
    put(f, s)

sitemap = [(p, []) for p in EXISTING]
author = {'@type': 'Person', '@id': BASE + '/#person', 'name': 'Yağız Akdeniz', 'url': BASE + '/'}
def height(f, width):
    """Height a picture gets at this width, read from its header, so that the page does not jump while pictures load."""
    b = open(f, 'rb').read(); i = 2
    if b[:4] == b'RIFF': w, h = (int.from_bytes(b[k:k + 2], 'little') & 0x3fff for k in (26, 28))
    else:
        while b[i + 1] not in (0xC0, 0xC1, 0xC2): i += 2 + int.from_bytes(b[i + 2:i + 4], 'big')
        w, h = int.from_bytes(b[i + 7:i + 9], 'big'), int.from_bytes(b[i + 5:i + 7], 'big')
    return round(width * h / w)

import guides
GUIDES = {s: t for s, t in guides.GUIDES}
for slug, t in GUIDES.items():
    site = S.HOME[slug][0]
    for l, x in t.items(): S.GUIDE[x[0]] = site, S.pre(site, l) + x[0].split('/')[2] + '/'
# Card text on a question page where the store text is cut off or speaks in another tone.
CARD = {('patmos-bible', 'en'): 'Read and listen to the King James Version and 1,500+ other translations, offline too, and watch one-minute Bible stories.',
        ('sinefilm', 'tr'): 'Aradığınız film ya da dizinin hangi platformda olduğunu görün. İzlediklerinizi işaretleyin, puanlayın, listenizi oluşturun.', **ui.CARD}
def block(b):
    if isinstance(b, str): return f'<p>{e(b)}</p>\n'
    if b[0] == 'h': return f'<h2>{e(b[1])}</h2>\n'
    if b[0] in ('ol', 'ul'): return f'<{b[0]}>' + ''.join(f'<li>{e(x)}</li>' for x in b[1]) + f'</{b[0]}>\n'
    return f'<div class="scroll{" text" if any(len(c) + sum(x > "⺀" for x in c) > 30 for r in b[2] for c in r) else ""}"><table>\n<thead><tr>' + ''.join(f'<th scope="col">{e(c)}</th>' if c else '<td></td>' for c in b[1]) + '</tr></thead>\n<tbody>\n' + ''.join('<tr>' + ''.join(f'<th scope="row">{e(c)}</th>' if i == 0 else f'<td>{e(c)}</td>' for i, c in enumerate(r)) + '</tr>\n' for r in b[2]) + '</tbody></table></div>\n'

def pictures(a, l):
    """[(address, file)] of the store pictures for a page in language l."""
    if a['slug'] not in S.HOME: return [(f"/apps/{a['slug']}/{d}{n}.jpg", f"apps/{a['slug']}/{d}{n}.jpg") for d in [l + '/' if a.get('local_shots') and l != a.get('root', 'en') else ''] for n in range(1, a['shots'] + 1)] if l == a.get('root', 'en') or a.get('local_shots') else []
    d = next(d for d in (l, 'en') if os.path.isdir(f"_apps/assets/{a['slug']}/{d}"))
    return [(f"/apps/{f[13:]}", f) for f in sorted(glob.glob(f"_apps/assets/{a['slug']}/{d}/*"))]

def ask(a, l):
    """(address, heading, one line, language) of the question and table pages that belong to an app, for its home page in language l."""
    if a['slug'] == 'ramadan-prayer-times':
        index = ('/ramadan-2027/', *ramadan.index(e)[2:4], 'en')
        own = [(f'/ramadan-2027/{v[0]}/', v[3], v[4], l) for v in ramadan.C.values() if v[1] == l]
        if l == 'tr': return [('/imsakiye-2027/', *next(imsakiye.pages(e))[1:3], 'tr')] + own
        return [index] + own if l == 'en' else own or [index]
    g = GUIDES.get('qibla-compass' if a['slug'] == 'mecca-finder' else a['slug'], {}).get(l)
    return [(g[0], g[3], g[2], l)] if g else []

for a in APPS:
    if a['slug'] in S.HOME and not S.HOME[a['slug']][1]: S.LANGS[S.HOME[a['slug']][0]] |= set(pages(a))
import imsakiye
SISTER = {'mecca-finder': 'qibla-compass', 'qibla-compass': 'mecca-finder'}
for a in APPS:
    P = pages(a); root = a.get('root', 'en'); order = [root] + sorted(l for l in P if l != root); alts = [(l, path(a, l)) for l in order]
    icon = f"/apps/{a['slug']}/icon.jpg"; site = S.HOME.get(a['slug'], (None, ''))[0]
    for l in order:
        p = P[l]; u = path(a, l); btn, qa, priv, allapps = UI[l]
        app = {'@type': 'MobileApplication', '@id': f"{BASE}/apps/{a['slug']}/#app", 'name': a['name'], 'description': p['desc'], 'operatingSystem': f"iOS {a['ios']} or later", 'applicationCategory': a['cat'], 'url': BASE + u, 'inLanguage': l, 'image': BASE + icon, 'downloadUrl': store(a), 'installUrl': store(a), 'sameAs': store(a), 'author': author, 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'USD'}}
        shots = pictures(a, l)
        if shots and 'art' not in a: app['screenshot'] = [BASE + x for x, _ in shots]
        img = lambda n, width, more='': f'<img src="{shots[n][0]}" alt="{e(a["art"][n] if "art" in a else a["name"] + f", {n + 1}")}" width="{width}" height="{height(shots[n][1], width)}"{more}>'
        strip = lambda first: '<div class="shots">' + ''.join((f'<figure>{img(n, 230, " loading=" + chr(34) + "lazy" + chr(34))}<figcaption lang="en">{e(a["art"][n])}</figcaption></figure>' if 'art' in a else img(n, 230, ' loading="lazy"')) for n in range(first, len(shots))) + '</div>\n' if len(shots) > first else ''
        button = f'<p><a class="button" href="{store(a)}">{e(btn)}</a></p>'
        crumbs = [] if site and not S.HOME[a['slug']][1] else [{'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': S.brand(site, l) if site else 'Apps', 'item': S.host(site) + S.pre(site, l) if site else BASE + '/apps/'}, {'@type': 'ListItem', 'position': 2, 'name': p['h1'], 'item': BASE + u}]}]
        graph = [app, *crumbs]
        if site and S.where(u)[1] == '/': graph.append({'@type': 'WebSite', '@id': S.host(site) + '/#site', 'url': S.host(site) + '/', 'name': S.SITES[site]['name'], 'alternateName': S.SITES[site]['other'], 'inLanguage': l, 'publisher': author})
        if p['faq']: graph.append({'@type': 'FAQPage', 'inLanguage': l, 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': t}} for q, t in p['faq']]})
        s = head(p['title'], p['desc'], u, l, alts, f"/apps/{a['slug']}/og.jpg" if os.path.exists(f"_apps/assets/{a['slug']}/og.jpg") else icon, {'@context': 'https://schema.org', '@graph': graph}, a['id'], True)
        faq = f'<h2>{e(qa)}</h2>\n' + ''.join(f'<h3>{e(q)}</h3>\n<p>{e(t)}</p>\n' for q, t in p['faq']) if p['faq'] else ''
        if site:
            s += f'<section class="hero"><div><div><h1>{e(p["h1"].replace(" - ", ": "))}</h1>\n<p class="lead">{e(p["lead"])}</p>\n{button}\n<small><bdi dir="ltr">iPhone · iOS {a["ios"].removesuffix(".0")}+</bdi></small></div>' + (f'<div class="peek">{img(0, 300)}</div>' if shots else '') + '</div></section>\n<div class="wrap">\n'
            cards = ask(a, l)
            if cards: s += '<nav class="ask">' + ''.join(f'<a href="{x}"{f""" lang="{k}" """.rstrip() if k != l else ""}>{e(h)}<span>{e(d)}</span></a>' for x, h, d, k in cards) + '</nav>\n'
            if a['slug'] == 'ramadan-prayer-times' and l == 'tr': s += '<p class="places">' + ' '.join(f'<a href="/imsakiye-2027/{x[1]}/">{x[0]}</a>' for x in sorted((imsakiye.N[c['city']] for c in imsakiye.D), key=lambda x: x[0].translate(str.maketrans('ÇĞİÖŞÜI', 'CGIOSUH')))) + '</p>\n'
            s += f'<div class="text">\n{p["body"]}\n</div>\n{strip(1)}<div class="text">\n{faq}{button}\n</div>\n'
        else: s += f'<header class="hero"><img src="{icon}" alt="" width="96" height="96"><h1>{e(p["h1"])}</h1></header>\n{button}\n<p class="lead">{e(p["lead"])}</p>\n{p["body"]}\n{strip(0)}{faq}{button}\n'
        s += '<footer>\n'
        if a['slug'] in SISTER:
            other = next(x for x in APPS if x['slug'] == SISTER[a['slug']]); o = pages(other); k = l if l in o else 'en'
            s += f'<p><a href="{path(other, k)}" hreflang="{k}">{e(o[k]["h1"])}</a></p>\n'
        if len(order) > 1: s += '<p>' + ' · '.join(f'<a href="{path(a, x)}" hreflang="{x}" lang="{x}">{NAMES[x]}</a>' for x in order if x != l) + '</p>\n'
        s += '<p>' + (f'<a href="{a["support"]}">Support</a> · ' if a.get('support') else '') + (f'<a href="{a["privacy"]}">{e(priv)}</a> · ' if a.get('privacy') else '') + f'<a href="/apps/">{e(allapps)}</a></p>\n</footer>\n' + ('</div>\n' if site else '') + '</main>\n</body>\n</html>\n'
        write(u, s); sitemap.append((u, alts))

import home
by = {a['slug']: a for a in APPS}
assert sorted(x for _, xs in home.GROUPS for x in xs if isinstance(x, str)) == sorted(by), 'home.py must name every app once'
def entry(x):
    """(name, link, icon, one line, language) of an app in home.py."""
    if isinstance(x, tuple): return x[0], x[1], f'/apps/icons/{x[2]}.jpg', x[3]
    a = by[x]; site = S.HOME.get(x, (None,))[0]
    return a['name'], (S.host(site) if site else '') + S.where(path(a, 'en' if site else a.get('root', 'en')))[1], f'/apps/icons/{x}.jpg' if site else f'/apps/{x}/icon.jpg', a['short']
full = lambda u: u if u.startswith('http') else BASE + u
every = [entry(x) for _, xs in home.GROUPS for x in xs]
itemlist = {'@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': n + 1, 'name': x[0], 'url': full(x[1])} for n, x in enumerate(every)]}
person = {**author, 'sameAs': ['https://apps.apple.com/us/developer/yagiz-akdeniz/id1448250649', 'https://github.com/Yagia']}

s = head(f'All {len(every)} apps by Yağız Akdeniz, sorted by topic', 'Apps for iPhone, iPad and the web: study room, citizenship and driving tests, job applications, meal plans, prayer times, qibla, Bible, radio and darts.', '/apps/', 'en', [], '/apps/icons/molo.jpg', {'@context': 'https://schema.org', **itemlist})
s += f'<h1>All {len(every)} apps, sorted by topic</h1>\n'
for g, xs in home.GROUPS:
    s += f'<h2>{e(g)}</h2>\n' + ''.join(f'<section class="card"><img src="{i}" alt="" width="64" height="64" loading="lazy"><div><h3><a href="{u}">{e(n)}</a></h3><p>{e(d)}</p></div></section>\n' for n, u, i, d in map(entry, xs))
s += '<footer><p><a href="/ramadan-2027/">Ramadan 2027 timetables</a> · <a href="/">Contact</a></p></footer>\n</main>\n</body>\n</html>\n'
write('/apps/', s); sitemap.insert(1, ('/apps/', []))

s = head('Yağız Akdeniz: apps for iPhone, iPad and the web', f'{len(every)} apps by one independent developer: MOLO study room, Mappe, Chefonomy, prayer times, qibla, radio, IPTV, Bible, darts and citizenship tests.', '/', 'en', [], '/apps/icons/molo.jpg', {'@context': 'https://schema.org', '@graph': [{'@type': 'WebSite', '@id': BASE + '/#site', 'url': BASE + '/', 'name': 'Yağız Akdeniz – Apps', 'publisher': {'@id': BASE + '/#person'}}, person, itemlist]})
s += f'<h1>Yağız Akdeniz – Apps</h1>\n<p class="lead">I am an independent developer. I make {len(every)} apps for iPhone, iPad and the web. Each one does one job, and most need no account.</p>\n'
for g, xs in home.GROUPS:
    s += f'<h2>{e(g)}</h2>\n<ul>' + ''.join(f'<li><a href="{u}">{e(n)}</a>: {e(d)}</li>' for n, u, i, d in map(entry, xs)) + '</ul>\n'
s += '<h2>Answers and tables</h2>\n<ul><li><a href="/ramadan-2027/">Ramadan 2027: suhoor and iftar times by country</a></li><li lang="tr"><a href="/imsakiye-2027/">2027 Ramazan imsakiyesi: il il imsak ve iftar saatleri</a></li>' + ''.join(f'<li><a href="{t["en"][0]}">{e(t["en"][3])}</a></li>' for _, t in guides.GUIDES) + '</ul>\n'
s += '<h2>Contact and privacy</h2>\n<p><a href="mailto:yagizakdeniz0@gmail.com">yagizakdeniz0@gmail.com</a></p>\n<p>İmsakiye · Prayer Times: <a href="/imsakiye/privacy/">Privacy policy</a> · <a href="/imsakiye/privacy/tr/" lang="tr">Gizlilik politikası</a></p>\n</main>\n</body>\n</html>\n'
write('/', s)


for slug, t in guides.GUIDES:
    a = next(x for x in APPS if x['slug'] == slug); alts = [(l, x[0]) for l, x in t.items()] if len(t) > 1 else []
    icon = f'/apps/{slug}/icon.jpg'
    for l, (u, title, desc, h1, answer, blocks, faq) in t.items():
        P = pages(a); al = l if l in P else a.get('root', 'en'); p = P[al]; btn, qa, priv, allapps = UI[l]; faq = [(h1, answer)] + faq   # al: the app page to link, in the root language if the app does not speak l
        graph = [{'@type': 'Article', 'headline': h1, 'description': desc, 'url': BASE + u, 'mainEntityOfPage': BASE + u, 'inLanguage': l, 'image': BASE + icon, 'datePublished': '2027-01-02', 'dateModified': TODAY, 'author': author, 'publisher': author, 'about': {'@type': 'MobileApplication', '@id': f'{BASE}/apps/{slug}/#app', 'name': a['name']}},
                 {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': S.brand(S.HOME[slug][0], al), 'item': BASE + path(a, al)}, {'@type': 'ListItem', 'position': 2, 'name': h1, 'item': BASE + u}]},
                 {'@type': 'FAQPage', 'inLanguage': l, 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': x}} for q, x in faq]}]
        s = head(title, desc, u, l, alts, icon, {'@context': 'https://schema.org', '@graph': graph}, a['id'])
        s += f'<h1>{e(h1)}</h1>\n<p class="lead">{e(answer)}</p>\n' + ''.join(map(block, blocks)) + f'<h2>{e(qa)}</h2>\n' + ''.join(f'<h3>{e(q)}</h3>\n<p>{e(x)}</p>\n' for q, x in faq[1:])
        s += f'<section class="card"><img src="{icon}" alt="" width="64" height="64"><div><p>{e(CARD.get((a["slug"], l), p["desc"]))}</p><p><a class="button" href="{path(a, al)}">{e(p["h1"])}</a> <a class="button" href="{store(a)}">{e(btn)}</a></p></div></section>\n<footer>\n'
        if len(t) > 1: s += '<p>' + ' · '.join(f'<a href="{x[0]}" hreflang="{k}" lang="{k}">{NAMES[k]}</a>' for k, x in t.items() if k != l) + '</p>\n'
        s += f'<p>' + (f'<a href="{a["privacy"]}">{e(priv)}</a> · ' if a.get('privacy') else '') + f'<a href="/apps/">{e(allapps)}</a></p>\n</footer>\n</main>\n</body>\n</html>\n'
        write(u, s); sitemap.append((u, alts))

for u, l, title, desc, body, faq in [ramadan.index(e), *ramadan.country_pages(e)]:
    graph = [{'@type': 'WebPage', 'name': title, 'description': desc, 'url': BASE + u, 'inLanguage': l, 'dateModified': TODAY, 'author': author, 'about': {'@type': 'MobileApplication', '@id': BASE + '/apps/ramadan-prayer-times/#app', 'name': 'Ramadan 2027: Prayer Times'}}, {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Ramadan 2027', 'item': BASE + '/ramadan-2027/'}, {'@type': 'ListItem', 'position': 2, 'name': title, 'item': BASE + u}]}]
    graph.append({'@type': 'FAQPage', 'inLanguage': l, 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': t}} for q, t in faq]})
    alts = ramadan.ALTS.get(u, [])
    write(u, head(title, desc, u, l, alts, '/apps/ramadan-prayer-times/icon.jpg', {'@context': 'https://schema.org', '@graph': graph}, 1508874827) + body + '</main>\n</body>\n</html>\n'); sitemap.append((u, alts))

for u, title, desc, body, faq, src in imsakiye.pages(e):
    graph = [{'@type': 'WebPage', 'name': title, 'description': desc, 'url': BASE + u, 'inLanguage': 'tr', 'dateModified': TODAY, 'author': author, 'isBasedOn': src, 'about': {'@type': 'MobileApplication', '@id': BASE + '/apps/ramadan-prayer-times/#app', 'name': 'İmsakiye 2027 Namaz Ezan Vakti'}},
             {'@type': 'FAQPage', 'inLanguage': 'tr', 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': x}} for q, x in faq]}]
    if u != '/imsakiye-2027/': graph.append({'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'İmsakiye 2027', 'item': BASE + '/imsakiye-2027/'}, {'@type': 'ListItem', 'position': 2, 'name': title, 'item': BASE + u}]})
    write(u, head(title, desc, u, 'tr', [], '/apps/ramadan-prayer-times/icon.jpg', {'@context': 'https://schema.org', '@graph': graph}, 1508874827) + body + '</main>\n</body>\n</html>\n'); sitemap.append((u, []))

# Help and privacy policy of Klarbeleg: the app and the store link to them
for x in ('support', 'privacy'): write(f'/klarbeleg/{x}/', open(f'_apps/klarbeleg/{x}.html', encoding='utf-8').read())
put('_sites/klarbeleg/stil.css', open('_apps/klarbeleg/stil.css', encoding='utf-8').read())
sitemap += [('/klarbeleg/support/', []), ('/klarbeleg/privacy/', [])]

def sitemap_of(site):
    x = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
    for p, alts in sitemap:
        where, q = S.where(p); u = S.host(where) + q
        if where == site: x += f'<url><loc>{u}</loc>' + (f'<lastmod>{DATES.get(u) or OLD.get(u)}</lastmod>' if u in DATES or u in OLD else '') + ''.join(f'<xhtml:link rel="alternate" hreflang="{l}" href="{S.host(site)}{S.where(k)[1]}"/>' for l, k in alts) + '</url>\n'
    return x + '</urlset>\n'
write('/sitemap.xml', sitemap_of(None))
bots = ['OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot']
robots = 'User-agent: *\nAllow: /\n\n' + ''.join(f'User-agent: {b}\n' for b in bots) + 'Allow: /\n\n'
write('/robots.txt', robots + f'Sitemap: {BASE}/sitemap.xml\n')
at = lambda p: S.host(S.where(p)[0]) + S.where(p)[1]
def facts(a):
    faq = (a['text'] if 'text' in a else {k: [v] for k, v in a['faq'].items()})[a.get('root', 'en')][-1]
    return f'### {a["name"]}\n\n' + ''.join(f'- {q} {r}\n' for q, r in faq) + '\n'
here = [a for a in APPS if a['slug'] not in S.HOME]
t = f'# Apps by Yağız Akdeniz\n\n> {len(every)} apps for iPhone, iPad and the web by one independent developer. Each page below says what the app does, what it does not do and what is free.\n\n- All apps: {BASE}/apps/\n- App Store: {person["sameAs"][0]}\n\n## Apps with a site of their own\n\n'
t += ''.join(f'- [{x[0]}]({full(x[1])}): {x[3]}\n' for _, xs in home.GROUPS for x in xs if isinstance(x, tuple))
t += ''.join(f'- [{a["name"]}]({at(path(a, "en"))}): {a["short"]}\n' for a in APPS if a not in here)
t += '\n## Apps on this site\n\n' + ''.join(f'- [{a["name"]}]({at(path(a, a.get("root", "en")))}): {a["short"]} App Store: {store(a)}\n' for a in here)
write('/llms.txt', t + '\n## Facts\n\n' + ''.join(map(facts, here)))

# The files around the pages of each site
KEYS = ['021fd0130a8f6f867a8629e753689022.txt', 'google91d89b7f1b4dcb17.html', 'BingSiteAuth.xml']   # IndexNow key, ownership files for Search Console and Bing
for site, v in S.SITES.items():
    d = f'_sites/{site}/'; own = [by[x] for x in v['apps']]
    put(d + 'sitemap.xml', sitemap_of(site)); put(d + 'robots.txt', robots + f'Sitemap: {S.host(site)}/sitemap.xml\n'); put(d + 'style.css', S.css(site)); put(d + '404.html', S.not_found(site))
    put(d + 'app-ads.txt', 'google.com, pub-2906577605051434, DIRECT, f08c47fec0942fa0\n')
    for k in KEYS: put(d + k, open(k, encoding='utf-8').read())
    for x in v['apps']:
        for f in glob.glob(f'_apps/assets/{x}/**/*.*', recursive=True):
            g = d + ('icon.png' if f.endswith('.png') else f'img/{f[13:]}')
            if f.endswith('.png') and v['apps'][x]: continue
            os.makedirs(os.path.dirname(g), exist_ok=True); shutil.copyfile(f, g); WRITTEN.add(os.path.normpath(g))
    t = f'# {v["name"]}\n\n' + ''.join(f'> {a["short"]}\n' for a in own) + '\n## App\n\n' + ''.join(f'- [{pages(a)[l]["h1"]} ({NAMES[l]})]({at(path(a, l))})\n' for a in own for l in pages(a)) + ''.join(f'- App Store, {a["name"]}: {store(a)}\n' for a in own)
    g = [x for a in own for x in GUIDES.get(a['slug'], {}).values()]
    if g: t += '\n## Questions\n\n' + ''.join(f'- [{x[3]}]({at(x[0])}): {x[4]}\n' for x in g)
    if site == 'imsakiye': t += '\n## Ramadan 2027 timetables (Fajr and iftar for every day, by city)\n\n' + ''.join(f'- [{x[2]}]({at(x[0])})\n' for x in ramadan.country_pages(e)) + ''.join(f'- [{x[1]}]({at(x[0])})\n' for x in imsakiye.pages(e))
    put(d + 'llms.txt', t + '\n## Facts\n\n' + ''.join(map(facts, own)))
    for f in glob.glob(d + '**/*', recursive=True):
        if os.path.isfile(f) and os.path.normpath(f) not in WRITTEN: os.remove(f)
put('_sites/firebase.json', json.dumps({'hosting': [{'site': s, 'public': s, 'trailingSlash': True, 'redirects': [{'source': f'/{S.SITES[s]["root"]}{x}', 'destination': '/', 'type': 301} for x in ('', '/')], 'ignore': ['**/.*'], 'headers': [{'source': '**/*.@(webp|jpg|png|css)', 'headers': [{'key': 'Cache-Control', 'value': 'public, max-age=86400'}]}]} for s in S.SITES]}, indent=1) + '\n')

# Old addresses that were once live keep a page that forwards to the new one
for p in json.load(open('_apps/moved.json')):
    put('.' + p + 'index.html', S.moved('https://yagia.github.io/' if p == '/guides/' else at(p)))
print(len(sitemap), 'pages;', ', '.join(f'{s} {open(f"_sites/{s}/sitemap.xml").read().count("<loc>")}' for s in S.SITES))
