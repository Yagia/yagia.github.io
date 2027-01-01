#!/usr/bin/env python3
"""Builds /apps/, sitemap.xml, robots.txt and llms.txt. Run from the repository root: python3 _apps/build.py"""
import datetime, html, json, os, re, shutil, sys
sys.path.insert(0, os.path.dirname(__file__))
import content as C
import qibla
import ramadan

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
TF = 'https://www.termsfeed.com/live/'
APPS = [
 dict(slug='kranq', id=6850888691, name='Kranq: AI Car Mechanic & OBD2', cat='UtilitiesApplication', ios='17.0', store='kranq', faq=C.KRANQ_FAQ, shots=4, local_shots=True, privacy=BASE+'/kranq-privacy/', short='Check engine light or a strange noise? Kranq shows likely causes, how urgent it is and an estimated repair cost from symptoms, photos, engine sound and an optional Bluetooth LE OBD2 reader. First result free, in 12 languages.'),
 dict(slug='sinefilm', id=1332276607, name='SineFilm: Movie & TV Tracker', cat='EntertainmentApplication', ios='17.0', store='sinefilm', faq=json.load(open('_apps/store/sinefilm_faq.json', encoding='utf-8')), shots=4, local_shots=True, privacy='https://www.iubenda.com/privacy-policy/31308433', short='Where to watch any movie or series: streaming, rental and purchase options for more than 100 countries, plus a watchlist, a watched diary with ratings, trailers and critic scores. Free with ads, no account, in 12 languages.'),
 dict(slug='ramadan-prayer-times', id=1508874827, name='Ramadan 2027: Prayer Times', cat='LifestyleApplication', ios='15.0', store='ramadan', faq=C.RAMADAN_FAQ, shots=4, privacy=TF+'c8dfd31a-1fef-4e77-864c-9db4821c043e', short='Prayer times with a countdown to Iftar and Imsak, qibla compass, adhan notifications and the Quran with translation and tafsir. Free, no account.'),
 dict(slug='qibla-compass', id=6446994772, name='Qibla Compass - Direction Find', cat='UtilitiesApplication', ios='15.0', text=qibla.TEXT, extra=qibla.table, shots=4, privacy='https://www.freeprivacypolicy.com/live/e9fb92d9-4e9f-4954-a74b-34c695fc4db7', short='Qibla compass based on your location, a daily dua from the Quran and a digital tasbih. The page lists the qibla in degrees for about 100 cities. Free, with ads, no account.'),
 dict(slug='patmos-bible', id=6755334476, name='Patmos: Holy Bible Audio & KJV', cat='ReferenceApplication', ios='15.0', store='patmos', faq=C.PATMOS_FAQ, shots=4, privacy=BASE+'/holybible/privacy/', short='Read and listen to the KJV and 1,500+ Bible translations, offline too, with Verse of the Day widgets, one-minute Bible stories and study plans.'),
 dict(slug='holy-quran-english', id=6472057204, name='The Holy Quran: Listen English', cat='ReferenceApplication', ios='10.0', text=C.QURAN, shots=0, short='Arabic Quran recitation followed by the English translation read aloud. Audio app for iPhone and iPad.'),
 dict(slug='yagia-radio', id=1542085235, name='Yagia Radio - FM & AM Stations', cat='MusicApplication', ios='15.0', text=C.RADIO, shots=0, privacy=TF+'5e22900e-47ad-4c40-9f0c-069524457ef2', short='Live FM and AM radio stations by country and genre, song identification on air, CarPlay and a sleep timer.'),
 dict(slug='iptv-player', id=6761670598, name='IPTV Player: Smart M3U, Xtream', cat='MultimediaApplication', ios='16.0', text=C.IPTV, shots=0, short='Player for your own M3U, M3U8 or Xtream Codes playlist on iPhone, iPad and Apple TV. No channels are included.'),
 dict(slug='wallpapers-4k', id=1544306914, name='Art Wallpapers HD: Lock Screen', cat='UtilitiesApplication', ios='15.0', text=C.WALL4K, shots=0, privacy=TF+'65714e71-bf4f-4434-80a1-dcf48a19e47a', short='12,800+ museum paintings, flowers and landscapes as iPhone wallpapers. 12 free pictures every day.'),
 dict(slug='anime-wallpaper', id=6758163402, name='Japanese Wallpapers: Ukiyo-e', cat='EntertainmentApplication', ios='15.0', text=C.ANIME, shots=0, privacy=TF+'1924800a-1144-4bc8-b939-12044bd703a5', short='Japanese art (ukiyo-e, samurai, sakura) as iPhone wallpapers. 12 free pictures every day.'),
 dict(slug='vibrator', id=1544076802, name='Vibrator: Vibrating Massager', cat='UtilitiesApplication', ios='16.0', text=C.VIBRATOR, shots=4, local_shots=True, privacy=BASE+'/vibrator/privacy.html', short='Vibrating massager for the iPhone: 50+ vibration patterns, rain and thunder you can feel, and rhythms you record yourself.'),
]
# Pages that already exist on the site and belong in the sitemap.
EXISTING = ['/', '/klarbeleg/', '/klarbeleg/support/', '/molo/support/']

def path(a, l): return f"/apps/{a['slug']}/" + ('' if l == 'en' else l + '/')
def store(a): return f"https://apps.apple.com/app/id{a['id']}"
def cut(s, n):
    s = ' '.join(s.split())
    return s if len(s) <= n else s[:n - 1].rsplit(' ', 1)[0].rstrip(',;:–-') + '…'

def pages(a):
    if 'text' in a:
        return {l: dict(title=t[0], desc=t[1], h1=t[2], body=f'<p class="lead">{e(t[3])}</p>\n<ul>\n' + ''.join(f'<li>{e(x)}</li>\n' for x in t[4]) + '</ul>' + (a['extra'](l, e) if 'extra' in a else ''), faq=t[5]) for l, t in a['text'].items()}
    out = {}
    for l, s in json.load(open(f"_apps/store/{a['store']}.json", encoding='utf-8')).items():
        parts, first = [], True
        for block in re.split(r'\n\s*\n', s['description'].strip()):
            lines = [x.strip() for x in block.split('\n') if x.strip() and not re.search(r'https?://', x)]
            items = []
            for n, x in enumerate(lines):
                if x.startswith('•'): items.append(x[1:].strip()); continue
                if items: parts.append('<ul>\n' + ''.join(f'<li>{e(i)}</li>\n' for i in items) + '</ul>'); items = []
                if n == 0 and len(lines) > 1: parts.append(f'<h2>{e(x.capitalize() if x.isupper() and l == "en" else x)}</h2>')
                else: parts.append(f'<p{" class=lead" if first else ""}>{e(x)}</p>')
                first = False
            if items: parts.append('<ul>\n' + ''.join(f'<li>{e(i)}</li>\n' for i in items) + '</ul>')
        out[l] = dict(title=cut(f"{s['name']} – {s['subtitle']}", 70), desc=cut(s['promo'] or s['description'], 158), h1=s['name'], body='\n'.join(parts), faq=a['faq'].get(l, []))
    return out

def head(title, desc, url, lang, alts, image, ld, app_id=None):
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

def write(p, s):
    f = '.' + p + ('index.html' if p.endswith('/') else '')
    os.makedirs(os.path.dirname(f), exist_ok=True)
    open(f, 'w', encoding='utf-8').write(s)

sitemap = [(p, []) for p in EXISTING]
author = {'@type': 'Person', 'name': 'Yağız Akdeniz', 'url': BASE + '/'}
for a in APPS:
    P = pages(a); order = ['en'] + sorted(l for l in P if l != 'en'); alts = [(l, path(a, l)) for l in order]
    icon = f"/apps/{a['slug']}/icon.jpg"
    for l in order:
        p = P[l]; u = path(a, l); btn, qa, priv, allapps = UI[l]
        app = {'@type': 'MobileApplication', '@id': f"{BASE}/apps/{a['slug']}/#app", 'name': a['name'], 'description': p['desc'], 'operatingSystem': f"iOS {a['ios']} or later", 'applicationCategory': a['cat'], 'url': BASE + u, 'inLanguage': l, 'image': BASE + icon, 'downloadUrl': store(a), 'installUrl': store(a), 'sameAs': store(a), 'author': author, 'offers': {'@type': 'Offer', 'price': '0', 'priceCurrency': 'USD'}}
        shots = [(u if a.get('local_shots') else f"/apps/{a['slug']}/") + f'{n}.jpg' for n in range(1, a['shots'] + 1)] if l == 'en' or a.get('local_shots') else []
        button = f'<p><a class="button" href="{store(a)}">{e(btn)}</a></p>'
        if shots: app['screenshot'] = [BASE + s for s in shots]
        graph = [app, {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Apps', 'item': BASE + '/apps/'}, {'@type': 'ListItem', 'position': 2, 'name': p['h1'], 'item': BASE + u}]}]
        if p['faq']: graph.append({'@type': 'FAQPage', 'inLanguage': l, 'mainEntity': [{'@type': 'Question', 'name': q, 'acceptedAnswer': {'@type': 'Answer', 'text': t}} for q, t in p['faq']]})
        s = head(p['title'], p['desc'], u, l, alts, icon, {'@context': 'https://schema.org', '@graph': graph}, a['id'])
        s += f'<header class="hero"><img src="{icon}" alt="" width="96" height="96"><h1>{e(p["h1"])}</h1></header>\n{button}\n{p["body"]}\n'
        if shots: s += '<div class="shots">' + ''.join(f'<img src="{x}" alt="{e(a["name"])}, screenshot {n + 1}" width="230" loading="lazy">' for n, x in enumerate(shots)) + '</div>\n'
        if p['faq']: s += f'<h2>{e(qa)}</h2>\n' + ''.join(f'<h3>{e(q)}</h3>\n<p>{e(t)}</p>\n' for q, t in p['faq'])
        s += f'{button}\n<footer>\n'
        if a['slug'] == 'ramadan-prayer-times':
            own = {'ar': ['EG', 'DZ', 'SA', 'IQ'], 'ms': ['MY']}.get(l)
            s += '<p>' + ' · '.join(f'<a href="/ramadan-2027/{ramadan.C[k][0]}/">{e(ramadan.C[k][3])}</a>' for k in own) + '</p>\n' if own else '<p><a href="/ramadan-2027/">Ramadan 2027 timetables by country</a></p>\n'
        if len(order) > 1: s += '<p>' + ' · '.join(f'<a href="{path(a, x)}" hreflang="{x}" lang="{x}">{NAMES[x]}</a>' for x in order if x != l) + '</p>\n'
        s += '<p>' + (f'<a href="{a["privacy"]}">{e(priv)}</a> · ' if a.get('privacy') else '') + f'<a href="/apps/">{e(allapps)}</a></p>\n</footer>\n</main>\n</body>\n</html>\n'
        write(u, s); sitemap.append((u, alts))

ld = {'@context': 'https://schema.org', '@type': 'ItemList', 'itemListElement': [{'@type': 'ListItem', 'position': n + 1, 'name': a['name'], 'url': BASE + path(a, 'en')} for n, a in enumerate(APPS)]}
s = head('iPhone and iPad apps by Yağız Akdeniz', 'Car trouble, where to watch movies, prayer times, qibla compass, Bible, Quran audio, live radio, IPTV player and wallpaper apps for iPhone and iPad.', '/apps/', 'en', [], '/apps/ramadan-prayer-times/icon.jpg', ld)
s += '<h1>iPhone and iPad apps</h1>\n' + ''.join(f'<section class="card"><img src="/apps/{a["slug"]}/icon.jpg" alt="" width="64" height="64"><div><h2><a href="{path(a, "en")}">{e(a["name"])}</a></h2><p>{e(a["short"])}</p></div></section>\n' for a in APPS) + '<footer><p><a href="/">Contact</a></p></footer>\n</main>\n</body>\n</html>\n'
write('/apps/', s); sitemap.insert(1, ('/apps/', []))

for u, l, title, desc, body in [ramadan.index(e), *ramadan.country_pages(e)]:
    graph = [{'@type': 'WebPage', 'name': title, 'description': desc, 'url': BASE + u, 'inLanguage': l, 'dateModified': TODAY, 'author': author, 'about': {'@type': 'MobileApplication', '@id': BASE + '/apps/ramadan-prayer-times/#app', 'name': 'Ramadan 2027: Prayer Times'}}, {'@type': 'BreadcrumbList', 'itemListElement': [{'@type': 'ListItem', 'position': 1, 'name': 'Ramadan 2027', 'item': BASE + '/ramadan-2027/'}, {'@type': 'ListItem', 'position': 2, 'name': title, 'item': BASE + u}]}]
    write(u, head(title, desc, u, l, [], '/apps/ramadan-prayer-times/icon.jpg', {'@context': 'https://schema.org', '@graph': graph}, 1508874827) + body + '</main>\n</body>\n</html>\n'); sitemap.append((u, []))

x = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n'
for u, alts in sitemap:
    x += f'<url><loc>{BASE}{u}</loc>' + (f'<lastmod>{TODAY}</lastmod>' if u.startswith(('/apps/', '/ramadan-2027/')) or u == '/' else '') + ''.join(f'<xhtml:link rel="alternate" hreflang="{l}" href="{BASE}{p}"/>' for l, p in alts) + '</url>\n'
write('/sitemap.xml', x + '</urlset>\n')
bots = ['OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot']
write('/robots.txt', 'User-agent: *\nAllow: /\n\n' + ''.join(f'User-agent: {b}\n' for b in bots) + f'Allow: /\n\nSitemap: {BASE}/sitemap.xml\n')
t = '# Apps by Yağız Akdeniz\n\n> iPhone and iPad apps: car trouble, where to watch movies and series, prayer times, qibla compass, Bible, Quran audio, live radio, an IPTV player and wallpapers. Each page below lists what the app does, what it costs and answers common questions.\n\n## Apps\n\n'
t += ''.join(f'- [{a["name"]}]({BASE}{path(a, "en")}): {a["short"]} App Store: {store(a)}\n' for a in APPS)
t += '\n## Ramadan 2027 timetables (Fajr and iftar for 30 days, by city)\n\n' + ''.join(f'- [{v[3]}]({BASE}/ramadan-2027/{v[0]}/)\n' for v in ramadan.C.values())
t += '\n## Facts\n\n'
for a in APPS:
    faq = (a['text'] if 'text' in a else {k: [v] for k, v in a['faq'].items()})['en'][-1]
    t += f'### {a["name"]}\n\n' + ''.join(f'- {q} {r}\n' for q, r in faq) + '\n'
write('/llms.txt', t)
print(len(sitemap), 'pages')
