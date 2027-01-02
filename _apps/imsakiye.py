"""Ramadan 2027 timetables for 30 cities in Türkiye. Times: Diyanet İşleri Başkanlığı, read from namazvakitleri.diyanet.gov.tr on 2 January 2027 (store/imsakiye2027.json), never changed here."""
import datetime, json, os
D = json.load(open(os.path.join(os.path.dirname(__file__), 'store/imsakiye2027.json'), encoding='utf-8'))
# Diyanet's name: (name, slug, name with the ending "in")
N = {'İSTANBUL': ('İstanbul', 'istanbul', '’da'), 'ANKARA': ('Ankara', 'ankara', '’da'), 'İZMİR': ('İzmir', 'izmir', '’de'), 'BURSA': ('Bursa', 'bursa', '’da'), 'ANTALYA': ('Antalya', 'antalya', '’da'), 'KONYA': ('Konya', 'konya', '’da'), 'ADANA': ('Adana', 'adana', '’da'), 'ŞANLIURFA': ('Şanlıurfa', 'sanliurfa', '’da'), 'GAZİANTEP': ('Gaziantep', 'gaziantep', '’te'), 'KOCAELİ': ('Kocaeli', 'kocaeli', '’de'), 'MERSİN': ('Mersin', 'mersin', '’de'), 'DİYARBAKIR': ('Diyarbakır', 'diyarbakir', '’da'), 'HATAY': ('Hatay', 'hatay', '’da'), 'MANİSA': ('Manisa', 'manisa', '’da'), 'KAYSERİ': ('Kayseri', 'kayseri', '’de'), 'SAMSUN': ('Samsun', 'samsun', '’da'), 'BALIKESİR': ('Balıkesir', 'balikesir', '’de'), 'TEKİRDAĞ': ('Tekirdağ', 'tekirdag', '’da'), 'AYDIN': ('Aydın', 'aydin', '’da'), 'VAN': ('Van', 'van', '’da'), 'KAHRAMANMARAŞ': ('Kahramanmaraş', 'kahramanmaras', '’ta'), 'SAKARYA': ('Sakarya', 'sakarya', '’da'), 'MUĞLA': ('Muğla', 'mugla', '’da'), 'DENİZLİ': ('Denizli', 'denizli', '’de'), 'ESKİŞEHİR': ('Eskişehir', 'eskisehir', '’de'), 'MARDİN': ('Mardin', 'mardin', '’de'), 'TRABZON': ('Trabzon', 'trabzon', '’da'), 'ERZURUM': ('Erzurum', 'erzurum', '’da'), 'MALATYA': ('Malatya', 'malatya', '’da'), 'ORDU': ('Ordu', 'ordu', '’da')}
GUN = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar']; AY = {2: 'Şubat', 3: 'Mart'}
mn = lambda s: int(s[:2]) * 60 + int(s[3:])
sure = lambda r: f'{(mn(r[6]) - mn(r[2])) // 60} saat {(mn(r[6]) - mn(r[2])) % 60} dakika'  # r: date, hijri, imsak, güneş, öğle, ikindi, akşam, yatsı
KADIR = ('Kadir Gecesi 2027 ne zaman?', '5 Mart 2027 Cuma’yı 6 Mart Cumartesi’ye bağlayan gece (26 Ramazan’ı 27 Ramazan’a bağlayan gece).')
BAYRAM = ('Ramazan Bayramı 2027 ne zaman?', 'Bayramın ilk günü 9 Mart 2027 Salı’dır, son günü 11 Mart Perşembe. Arife 8 Mart Pazartesi’dir ve o gün oruç tutulur. Ramazan 2027’de 29 gün sürer.')
for c in D: assert len(c['rows']) == 29 and c['rows'][0][:2] == ['2027-02-08', '1 Ramazan 1448'] and c['rows'][-1][:2] == ['2027-03-08', '29 Ramazan 1448'], c['city']
assert sorted(c['city'] for c in D) == sorted(N)

def th(cells): return '<thead><tr>' + ''.join(f'<th scope="col">{c}</th>' for c in cells) + '</tr></thead>'
def card(e): return f'<section class="card"><img src="/apps/ramadan-prayer-times/icon.jpg" alt="" width="64" height="64"><div><p>{e("İmsakiye uygulaması iftar ve imsak vaktine geri sayar, sahur ve iftar için bildirim gönderir ve bütün ilçelerin vakitlerini gösterir.")}</p><p><a class="button" href="/apps/ramadan-prayer-times/tr/">İmsakiye 2027</a> <a class="button" href="https://apps.apple.com/app/id1508874827">App Store’dan indir</a></p></div></section>\n'
def pages(e):
    """Yields (path, title, description, html body, questions, source)."""
    ist = next(c for c in D if c['city'] == 'İSTANBUL')['rows']
    first, last = ist[0], ist[-1]
    faq = [('2027’de ilk sahur ne zaman?', '7 Şubat Pazar’ı 8 Şubat Pazartesi’ye bağlayan gece. İlk oruç 8 Şubat 2027 Pazartesi günü tutulur.'), KADIR, BAYRAM,
           ('İmsak vaktinde yemek kesilir mi?', 'Evet. Oruç imsak vaktinde başlar, akşam vaktinde biter. Tablodaki “İmsak” sahurun bittiği, “İftar” orucun açıldığı andır.')]
    lead = f'İlk oruç 8 Şubat 2027 Pazartesi, son oruç 8 Mart Pazartesi günüdür. İstanbul’da ilk imsak saat {first[2]}, ilk iftar saat {first[6]}.'
    b = f'<h1>2027 Ramazan imsakiyesi: 30 büyükşehrin imsak ve iftar saatleri</h1>\n<p class="lead">{e(lead)}</p>\n<div class="scroll"><table>\n{th(["Şehir", "İlk imsak (8 Şubat)", "İlk iftar (8 Şubat)", "Son imsak (8 Mart)", "Son iftar (8 Mart)"])}\n<tbody>\n'
    for c in D:
        r = c['rows']; b += f'<tr><th scope="row"><a href="/imsakiye-2027/{N[c["city"]][1]}/">{N[c["city"]][0]}</a></th><td>{r[0][2]}</td><td>{r[0][6]}</td><td>{r[-1][2]}</td><td>{r[-1][6]}</td></tr>\n'
    src = 'Kaynak: Diyanet İşleri Başkanlığı, Namaz Vakitleri (2 Ocak 2027’de okundu). Saatler il merkezi içindir; ilçelerde birkaç dakika değişebilir.'
    b += f'</tbody></table></div>\n<p>{e(src)} <a href="https://namazvakitleri.diyanet.gov.tr/">namazvakitleri.diyanet.gov.tr</a></p>\n' + card(e)
    b += '<h2>Sorular ve cevaplar</h2>\n' + ''.join(f'<h3>{e(q)}</h3>\n<p>{e(a)}</p>\n' for q, a in faq)
    b += '<footer><p><a href="/ramadan-2027/almanya/">Almanya 2027 Ramazan imsakiyesi</a> · <a href="/ramadan-2027/">Başka ülkeler (İngilizce)</a> · <a href="/apps/">Tüm uygulamalar</a></p></footer>\n'
    yield '/imsakiye-2027/', '2027 Ramazan imsakiyesi: il il imsak ve iftar saatleri', 'Ramazan 2027, 8 Şubat’ta başlar, 9 Mart bayramdır. 30 büyükşehrin Diyanet’e göre imsak ve iftar saatleri, her şehir için 29 günlük tam tabloyla.', b, faq, 'https://namazvakitleri.diyanet.gov.tr/'
    for c in D:
        ad, slug, ek = N[c['city']]; r = c['rows']; a, z = r[0], r[-1]
        fark = mn(a[6]) - mn(first[6])
        kar = '' if slug == 'istanbul' else (f'{ad}{ek} ilk oruç İstanbul’dan {abs(fark)} dakika {"sonra" if fark > 0 else "önce"} açılır.' if fark else f'{ad}{ek} ilk oruç İstanbul ile aynı dakikada açılır.')
        lead = f'{ad}{ek} ilk oruç 8 Şubat 2027 Pazartesi günüdür: imsak {a[2]}, iftar {a[6]}. Son oruç 8 Mart Pazartesi: imsak {z[2]}, iftar {z[6]}.'
        faq = [(f'{ad}{ek} ilk iftar saat kaçta?', f'8 Şubat 2027 Pazartesi günü saat {a[6]}. {kar}'.strip()),
               (f'{ad}{ek} ilk sahur ne zaman biter?', f'8 Şubat Pazartesi sabahı saat {a[2]}, imsak vaktinde.'), KADIR, BAYRAM]
        b = f'<h1>{ad} 2027 Ramazan imsakiyesi</h1>\n<p class="lead">{e(lead)}</p>\n<p>{e(f"Oruç ilk gün {sure(a)}, son gün {sure(z)} sürer. {kar}".strip())}</p>\n<div class="scroll"><table>\n{th(["Ramazan", "Gün", "İmsak", "İftar", "Güneş", "Öğle", "İkindi", "Yatsı"])}\n<tbody>\n'
        for i, x in enumerate(r):
            d = datetime.date.fromisoformat(x[0]); b += f'<tr><td>{i + 1}</td><th scope="row">{d.day} {AY[d.month]} {GUN[d.weekday()]}</th><td><b>{x[2]}</b></td><td><b>{x[6]}</b></td><td>{x[3]}</td><td>{x[4]}</td><td>{x[5]}</td><td>{x[7]}</td></tr>\n'
        b += f'</tbody></table></div>\n<p>{e(src)} <a href="{c["url"]}">{ad} sayfası</a></p>\n' + card(e)
        b += '<h2>Sorular ve cevaplar</h2>\n' + ''.join(f'<h3>{e(q)}</h3>\n<p>{e(t)}</p>\n' for q, t in faq)
        b += '<footer><p>' + ' · '.join(f'<a href="/imsakiye-2027/{N[o["city"]][1]}/">{N[o["city"]][0]}</a>' for o in D if o is not c) + '</p>\n<p><a href="/imsakiye-2027/">Bütün şehirler</a></p></footer>\n'
        yield f'/imsakiye-2027/{slug}/', f'{ad} imsakiye 2027: 29 günün imsak ve iftar saatleri', f'{ad} 2027 Ramazan imsakiyesi, Diyanet saatleriyle. İlk oruç 8 Şubat: imsak {a[2]}, iftar {a[6]}. 29 günün imsak, iftar ve yatsı vakitleri tabloda.', b, faq, c['url']
