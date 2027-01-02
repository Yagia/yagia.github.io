"""Question pages: one question, one page, the answer first. Tables are our own arithmetic or name their source."""
import glob, json, os, runpy
from math import atan2, cos, degrees, radians, sin, asin, sqrt
KAABA = (21.422524, 39.826182)
DECL = json.load(open(os.path.join(os.path.dirname(__file__), 'store/declination2027.json'), encoding='utf-8'))  # city: ((lat, lon), declination), World Magnetic Model 2025 for 2 Jan 2027, read from geomag.bgs.ac.uk
TR = {'Istanbul': 'İstanbul', 'London': 'Londra', 'Karachi': 'Karaçi', 'Dhaka': 'Dakka', 'Jakarta': 'Cakarta', 'Cairo': 'Kahire', 'Casablanca': 'Kazablanka', 'Sydney': 'Sidney', 'Jeddah': 'Cidde', 'Delhi': 'Delhi'}

def bearing(la, lo):
    a, b, d = radians(la), radians(KAABA[0]), radians(KAABA[1] - lo)
    return degrees(atan2(sin(d) * cos(b), cos(a) * sin(b) - sin(a) * cos(b) * cos(d))) % 360
def km(la, lo):
    a, b = radians(la), radians(KAABA[0]); h = sin((b - a) / 2) ** 2 + cos(a) * cos(b) * sin(radians(KAABA[1] - lo) / 2) ** 2
    return 2 * 6371 * asin(sqrt(h))
def table(head, rows):
    return ('table', head, rows)
# Cities of the English and Turkish tables. The other languages name their own in guides_i18n/<language>.py.
WORLD = ('Istanbul', 'Berlin', 'London', 'Paris', 'New York', 'Chicago', 'Houston', 'Los Angeles', 'Toronto', 'Karachi', 'Delhi', 'Dhaka', 'Jakarta', 'Kuala Lumpur', 'Cairo', 'Casablanca', 'Lagos', 'Cape Town', 'Sydney')
# decimal mark, thousands separator
NUM = {'en': ('.', ','), 'ar': ('.', ''), 'tr': (',', '.'), 'de': (',', '.'), 'nl': (',', '.'), 'it': (',', '.'), 'pt': (',', '.'), 'id': (',', '.'), 'el': (',', '.'), 'bs': (',', '.'), 'es': (',', ''), 'pl': (',', ''), 'hr': (',', ''), 'sr': (',', ''), 'fr': (',', '\u202f'), 'ru': (',', '\xa0'), 'uk': (',', '\xa0'), 'sv': (',', '\xa0'), 'nb': (',', '\xa0')}
def num(l, s):
    d, t = NUM.get(l, ('.', ',')); return s.replace(',', '#').replace('.', d).replace('#', t)
# units where they are not km, kbit/s, MB, GB, Mbit/s
UNIT = {'ru': ('км', 'кбит/с', 'МБ', 'ГБ', 'Мбит/с'), 'ar': ('كم', 'كيلوبت/ث', 'ميجابايت', 'جيجابايت', 'ميجابت/ث'), 'hi': ('किमी', 'kbps', 'MB', 'GB', 'Mbps'), 'fr': ('km', 'kbit/s', 'Mo', 'Go', 'Mbit/s'), 'pl': ('km', 'kb/s', 'MB', 'GB', 'Mb/s'), **{l: ('km', 'kbps', 'MB', 'GB', 'Mbps') for l in ('es', 'pt', 'it', 'id', 'ms', 'ja', 'ko', 'zh-Hans', 'el')}}
unit = lambda l: UNIT.get(l, ('km', 'kbit/s', 'MB', 'GB', 'Mbit/s'))
# Words of the computed tables in English and Turkish.
WORDS = {
 ('qibla', 'en'): (('City', 'Qibla from true north', 'Compass deviation', 'Qibla on an uncorrected compass', 'Miss at Mecca if uncorrected'), ('E', 'W'), {c: c for c in WORLD}),
 ('qibla', 'tr'): (('Şehir', 'Gerçek kuzeye göre kıble', 'Pusula sapması', 'Düzeltilmemiş pusulada kıble', 'Düzeltilmezse Mekke’de kayma'), ('D', 'B'), {c: TR.get(c, c) for c in WORLD}),
 ('radio', 'en'): (('Stream', 'One hour', 'One hour a day for 30 days', 'Hours per GB'),),
 ('radio', 'tr'): (('Yayın', 'Bir saat', 'Günde bir saat, 30 gün', '1 GB kaç saat'),),
 ('iptv', 'en'): (('Picture', 'Stream speed, rule of thumb', 'Data per hour'), ('SD channel', 'HD channel', 'Full HD channel', '4K channel')),
 ('iptv', 'tr'): (('Görüntü', 'Yayın hızı, yaklaşık', 'Saatte veri'), ('SD kanal', 'HD kanal', 'Full HD kanal', '4K kanal')),
 ('bible', 'en'): (('What you read', 'Chapters'), '{} days', ('Whole Bible', 'Old Testament', 'New Testament', 'Four Gospels', 'Psalms'), ('1 every {} days', '1 every {} days')),
 ('books', 'en'): (('Part', 'Books', 'Chapters', 'Days at 3 to 4 chapters a day'), ('Law: Genesis to Deuteronomy', 'History: Joshua to Esther', 'Poetry: Job to Song of Solomon', 'Major prophets: Isaiah to Daniel', 'Minor prophets: Hosea to Malachi', 'Gospels: Matthew to John', 'Acts', 'Letters: Romans to Jude', 'Revelation')),
}
def qibla(l, head=None, side=None, cities=None):
    """cities: {name in declination2027.json: name on the page}"""
    if not head: head, side, cities = WORDS['qibla', l]
    rows = []
    for c, name in cities.items():
        (la, lo), d = DECL[c]; q = bearing(la, lo)
        rows.append((name, f'{q:.0f}°', f'{abs(d):.0f}° {side[d < 0]}' if abs(d) >= .5 else '0°', f'{(round(q) - round(d)) % 360}°', num(l, f'{6371 * asin(sin(km(la, lo) / 6371) * sin(radians(abs(d)))):,.0f}') + ' ' + unit(l)[0]))
    return table(head, rows)
def radio(l, head=None):
    _, kbit, mb, gb, _ = unit(l)
    return table(head or WORDS['radio', l][0], [(f'{k} {kbit}', f'{k * 3600 / 8 / 1000:.0f} {mb}', num(l, f'{k * 3600 / 8 / 1e6 * 30:.1f}') + ' ' + gb, f'{1e6 * 8 / k / 3600:.0f}') for k in (48, 64, 96, 128, 192, 320)])
def iptv(l, head=None, names=None):
    if not head: head, names = WORDS['iptv', l]
    return table(head, [(n, f'{m} {unit(l)[4]}', num(l, f'{int(m * 3600 / 8 / 100 + .5) / 10:.1f}') + ' ' + unit(l)[3]) for n, m in zip(names, (2, 5, 8, 25))])
def bible(l='en', head=None, days=None, names=None, every=None):
    """every: 'one chapter every {} days' for a whole number and for a fraction"""
    if not head: head, days, names, every = WORDS['bible', l]
    D = (30, 90, 180, 365)
    def f(c, d):
        if c / d >= .95: return num(l, f'{c / d:.1f}')
        n = f'{d / c:.1f}'.replace('.0', ''); return every['.' in n].replace('{}', num(l, n))
    return table((*head, *[days.replace('{}', str(d)) for d in D]), [(n, num(l, f'{c:,}') if l != 'en' else str(c), *[f(c, d) for d in D]) for n, c in zip(names, (1189, 929, 260, 89, 150))])
def books(l='en', head=None, names=None):
    if not head: head, names = WORDS['books', l]
    B = [(5, 187), (12, 249), (5, 243), (5, 183), (12, 67), (4, 89), (1, 28), (21, 121), (1, 22)]
    assert sum(b[0] for b in B) == 66 and sum(b[1] for b in B) == 1189 and len(names) == len(B)
    return table(head, [(n, str(k), str(c), str(round(c * 365 / 1189))) for n, (k, c) in zip(names, B)])

# slug of the app, then per language: (path, title, description, h1, answer, [blocks], faq). Blocks: str = paragraph, ('h', text), ('ol'|'ul', [..]), table(..)
GUIDES = [
('qibla-compass', {
'en': ('/guides/qibla-compass-wrong-direction/', 'Why does my qibla compass point the wrong way? 4 fixes', 'Magnets, a missing calibration or magnetic north can turn a qibla compass away from the Kaaba. Four fixes for iPhone and a table for 19 cities.',
 'Why does my qibla compass point the wrong way?', 'Usually because of a magnet near the phone, a compass that needs calibration, or an app that uses magnetic north instead of true north. Take the case off, move away from metal, and check that location access is on.',
 [('h', 'Four fixes, in this order'), ('ol', ['Take off a magnetic case or wallet and move away from cars, steel tables, speakers and laptops. Metal and magnets turn the needle.', 'Turn and tilt the phone slowly in all directions for a few seconds. That calibrates the sensor. Then hold it flat.', 'Open Settings, Privacy & Security, Location Services, System Services and turn on Compass Calibration.', 'Allow location access for your qibla app. The direction depends on where you stand, and without a location the app cannot correct magnetic north.']),
  ('h', 'How far off is a compass that uses magnetic north?'), 'A compass needle points to magnetic north. Qibla directions are given from true north. The gap between the two is called declination, and it is different in every city. An app that ignores it is wrong by the number in the third column.', qibla('en'),
  'Qibla: great-circle direction to the Kaaba (21.4225° N, 39.8262° E), our own calculation. Deviation: World Magnetic Model 2025 for 2 January 2027, from the British Geological Survey. E means the needle points east of true north, W means west.',
  ('h', 'Check the direction without a compass'), 'Twice a year the sun stands almost exactly above the Kaaba. In 2027 that is on 28 May at 09:18 UTC and on 16 July at 09:27 UTC (12:18 and 12:27 in Mecca). If the sun is up where you are, face it at that minute and you face the qibla. The day before and the day after work too.'],
 [('How do I know if my iPhone compass is accurate?', 'Stand by a long straight street, find its direction on a map and compare it with the compass. If they differ by more than about 5 degrees, remove the case, calibrate and try again a few metres away.'),
  ('Does a qibla compass work indoors?', 'Yes, but steel in walls and floors can turn the needle. Measure at two or three spots in the room. If the direction changes, trust the spot near a window or measure outside.'),
  ('Does the qibla app need internet?', 'Not for the direction: your location and the compass sensor are enough.')]),
'tr': ('/guides/kible-pusulasi-yanlis-gosteriyor/', 'Kıble pusulası neden yanlış gösteriyor? 4 çözüm', 'Mıknatıslı kılıf, kalibrasyon eksikliği ya da manyetik kuzey kıble pusulasını saptırır. iPhone için dört çözüm ve 19 şehir için sapma tablosu.',
 'Kıble pusulası neden yanlış gösteriyor?', 'Çoğunlukla üç nedenden: telefonun yakınında mıknatıs vardır, pusula kalibre değildir ya da uygulama gerçek kuzey yerine manyetik kuzeyi kullanır. Kılıfı çıkarın, metalden uzaklaşın ve konum iznini açın.',
 [('h', 'Sırayla dört çözüm'), ('ol', ['Mıknatıslı kılıfı ya da cüzdanı çıkarın; arabadan, çelik masadan, hoparlörden ve bilgisayardan uzaklaşın. Metal ve mıknatıs ibreyi çevirir.', 'Telefonu birkaç saniye her yöne yavaşça çevirip eğin. Sensör böyle kalibre olur. Sonra telefonu düz tutun.', 'Ayarlar, Gizlilik ve Güvenlik, Konum Servisleri, Sistem Servisleri yolunu açın ve Pusula Kalibrasyonu’nu etkinleştirin.', 'Kıble uygulamasına konum izni verin. Yön, durduğunuz yere bağlıdır; konum olmadan uygulama manyetik kuzeyi düzeltemez.']),
  ('h', 'Manyetik kuzey kullanan pusula ne kadar sapar?'), 'Pusula ibresi manyetik kuzeyi gösterir. Kıble açısı ise gerçek kuzeye göre verilir. Aradaki farka manyetik sapma denir ve her şehirde başkadır. Bunu hesaba katmayan uygulama üçüncü sütundaki kadar yanılır. İstanbul’da bu fark 6 derecedir.', qibla('tr'),
  'Kıble: Kâbe’ye (21,4225° K, 39,8262° D) giden en kısa yolun açısı, kendi hesabımız. Sapma: 2 Ocak 2027 için Dünya Manyetik Modeli 2025, kaynak British Geological Survey. D, ibrenin gerçek kuzeyin doğusunu; B, batısını gösterdiği anlamına gelir.',
  ('h', 'Pusulasız kontrol: güneş Kâbe’nin üstündeyken'), 'Güneş yılda iki kez neredeyse tam Kâbe’nin tepesinde durur. 2027’de bu, 28 Mayıs’ta saat 12.18 ve 16 Temmuz’da saat 12.27’dir (Türkiye saati). O dakikada güneşe dönen kıbleye dönmüş olur. Bir gün öncesinde ve sonrasında da aynı saatte yapabilirsiniz.'],
 [('iPhone pusulamın doğru olduğunu nasıl anlarım?', 'Uzun ve düz bir caddede durun, caddenin yönünü haritadan bulup pusulayla karşılaştırın. Fark yaklaşık 5 dereceden fazlaysa kılıfı çıkarın, kalibre edin ve birkaç metre ötede yeniden deneyin.'),
  ('Kıble pusulası ev içinde çalışır mı?', 'Çalışır, ama duvar ve zemindeki demir ibreyi çevirebilir. Odanın iki üç noktasında ölçün. Yön değişiyorsa pencere kenarındaki ölçüme güvenin ya da dışarıda ölçün.'),
  ('Kıble uygulaması internet ister mi?', 'Yön için istemez: konumunuz ve pusula sensörü gerekir.')])}),
('yagia-radio', {
'en': ('/guides/fm-radio-on-iphone/', 'Can you listen to FM radio on an iPhone? Data use per hour', 'An iPhone has no FM tuner you can use, so radio apps play stations over the internet. How to listen, and how much mobile data one hour uses.',
 'Can you listen to FM radio on an iPhone?', 'Yes, but over the internet. An iPhone has no FM tuner that apps can use, so a radio app plays the live internet stream of the station. Headphones are not needed as an antenna. At 128 kbit/s one hour uses about 58 MB.',
 [('h', 'How much data does internet radio use?'), radio('en'), 'Our own arithmetic: bit rate × time. Most stations stream between 64 and 128 kbit/s. Real use is slightly higher, because the connection itself needs some data.',
  ('h', 'How to save data'), ('ul', ['Listen on Wi-Fi at home and use mobile data only on the road.', 'If a station offers two streams, pick the one with the lower bit rate. Speech sounds fine at 48 to 64 kbit/s.', 'Set a sleep timer, so that the stream does not run all night. Eight hours at 128 kbit/s are about 460 MB.']),
  ('h', 'Internet stream or FM set?'), table(('', 'Radio app', 'FM set'), [('Stations', 'From all over the world', 'Only those in reach of the antenna'), ('Needs', 'Internet', 'Antenna'), ('Delay', 'Usually 10 to 60 seconds behind', 'Almost none'), ('In a tunnel or a power cut', 'Stops without a connection', 'Keeps working on batteries')])],
 [('Can I listen to the radio on my iPhone without internet?', 'No. Without internet an iPhone cannot receive live radio. For emergencies keep a small battery FM set.'),
  ('Does listening to the radio drain the battery?', 'Less than video does, because the screen can stay off. Mobile data with a weak signal uses more battery than Wi-Fi.'),
  ('Can I listen in the car?', 'Yes, over Bluetooth, a cable or CarPlay.')]),
'tr': ('/guides/iphone-fm-radyo-dinleme/', 'iPhone’da FM radyo dinlenir mi? Saatte kaç MB harcar?', 'iPhone’da uygulamaların kullanabileceği bir FM alıcısı yoktur; radyo internetten çalar. Nasıl dinlenir, bir saat kaç MB harcar, tabloyla anlatıyoruz.',
 'iPhone’da FM radyo dinlenir mi?', 'Evet, ama internet üzerinden. iPhone’da uygulamaların kullanabileceği bir FM alıcısı yoktur; radyo uygulaması istasyonun canlı internet yayınını çalar. Anten olarak kulaklık gerekmez. 128 kbit/s yayın saatte yaklaşık 58 MB harcar.',
 [('h', 'İnternet radyosu ne kadar veri harcar?'), radio('tr'), 'Kendi hesabımız: yayın hızı × süre. İstasyonların çoğu 64 ile 128 kbit/s arasında yayın yapar. Bağlantının kendisi de biraz veri kullandığı için gerçek harcama az farkla yüksektir.',
  ('h', 'Veriden nasıl tasarruf edilir?'), ('ul', ['Evde Wi-Fi ile dinleyin, mobil veriyi yolda kullanın.', 'İstasyonun iki yayını varsa hızı düşük olanı seçin. Konuşma yayını 48-64 kbit/s ile de temiz duyulur.', 'Uyku zamanlayıcısı kurun, yayın bütün gece açık kalmasın. 128 kbit/s ile sekiz saat yaklaşık 460 MB eder.']),
  ('h', 'Radyo uygulaması mı, FM radyo mu?'), table(('', 'Radyo uygulaması', 'FM radyo'), [('İstasyonlar', 'Dünyanın her yerinden', 'Yalnız antenin çektiği istasyonlar'), ('Gereken', 'İnternet', 'Anten'), ('Gecikme', 'Çoğunlukla 10-60 saniye', 'Yok denecek kadar az'), ('Tünelde ya da elektrik kesilince', 'Bağlantı yoksa durur', 'Pille çalışmayı sürdürür')])],
 [('iPhone’da internetsiz radyo dinlenir mi?', 'Hayır. iPhone internet olmadan canlı radyo çekemez. Acil durumlar için evde pilli küçük bir FM radyo bulundurun.'),
  ('Radyo dinlemek pili çabuk bitirir mi?', 'Videodan daha az harcar, çünkü ekran kapalı kalabilir. Zayıf çeken mobil veri Wi-Fi’dan daha çok pil tüketir.'),
  ('Arabada dinleyebilir miyim?', 'Evet; Bluetooth, kablo ya da CarPlay ile.')])}),
('iptv-player', {
'en': ('/guides/iptv-playlist-not-loading/', 'IPTV playlist not loading? M3U and Xtream errors, fixed', 'Six checks for an M3U link or Xtream Codes login that will not open on iPhone, iPad or Apple TV, and the internet speed each picture quality needs.',
 'Why is my IPTV playlist not loading?', 'Most often the link was copied with a space or a missing part, the subscription behind it has ended, or too many devices are using it at once. Paste the link into a browser first: if no file opens there, the problem is probably the link or the account.',
 [('h', 'Six checks, in this order'), ('ol', ['Copy the whole link again from your provider’s message. Look for a space or a line break at either end.', 'Open the link in Safari. A working M3U link downloads a text file that starts with #EXTM3U.', 'Check http and https. Changing one letter there is enough to get an error.', 'For Xtream Codes, enter the server address with its port (for example :8080) and type the user name and password exactly. Capital letters count.', 'Close the list on other devices. Many accounts allow one connection at a time.', 'Ask your provider whether the account is still active. The player cannot see that for you.']),
  ('h', 'M3U link or Xtream Codes?'), table(('', 'M3U or M3U8 link', 'Xtream Codes'), [('You enter', 'One long link', 'Server address, user name, password'), ('Typing it on a TV', 'Tedious', 'Easier'), ('When the provider adds channels', 'Reload the list', 'Reload the list'), ('What you get', 'Channels, often also movies and series', 'Live TV, movies and series already sorted')]),
  ('h', 'It loads, but the picture stutters'), 'Then the list is fine and the connection is too slow or the server is busy. Compare your speed with the table, and try another channel: if only one stutters, the fault is on the provider’s side.', iptv('en'),
  'Speeds are rules of thumb, because every provider compresses differently. Data per hour is our own arithmetic: speed × time.'],
 [('Where do I get an M3U playlist?', 'From your own TV or internet provider, if it offers one, or from broadcasters that publish their free streams. A player app does not include channels. Use only playlists you have permission to watch.'),
  ('What is the difference between M3U and M3U8?', 'M3U8 is an M3U list saved with UTF-8 text, so letters such as ü, ş or é display correctly. Players open both.'),
  ('Why does the playlist work at home but not on mobile data?', 'Some providers tie a list to your home connection, and some mobile networks block unusual ports. Ask your provider which one applies.')]),
'tr': ('/guides/iptv-listesi-acilmiyor/', 'IPTV listesi neden açılmıyor? M3U ve Xtream çözümleri', 'iPhone, iPad ya da Apple TV’de açılmayan M3U bağlantısı ve Xtream Codes girişi için altı kontrol; görüntü kalitesine göre gereken internet hızı.',
 'IPTV listesi neden açılmıyor?', 'Çoğunlukla bağlantı boşlukla ya da eksik kopyalanmıştır, arkasındaki abonelik bitmiştir ya da aynı anda çok sayıda cihaz bağlıdır. Bağlantıyı önce tarayıcıya yapıştırın: orada dosya açılmıyorsa sorun büyük olasılıkla bağlantıda ya da hesaptadır.',
 [('h', 'Sırayla altı kontrol'), ('ol', ['Bağlantının tamamını sağlayıcınızın mesajından yeniden kopyalayın. Başında ya da sonunda boşluk veya satır sonu kalmasın.', 'Bağlantıyı Safari’de açın. Çalışan M3U bağlantısı #EXTM3U ile başlayan bir metin dosyası indirir.', 'http ve https yazımına bakın. Oradaki tek harf hataya yeter.', 'Xtream Codes için sunucu adresini port numarasıyla (örneğin :8080) girin; kullanıcı adını ve parolayı aynen yazın. Büyük küçük harf fark eder.', 'Listeyi öbür cihazlarda kapatın. Birçok hesap aynı anda tek bağlantıya izin verir.', 'Hesabın açık olup olmadığını sağlayıcınıza sorun. Oynatıcı bunu sizin yerinize göremez.']),
  ('h', 'M3U bağlantısı mı, Xtream Codes mu?'), table(('', 'M3U ya da M3U8 bağlantısı', 'Xtream Codes'), [('Girdiğiniz', 'Tek uzun bağlantı', 'Sunucu adresi, kullanıcı adı, parola'), ('Televizyonda yazması', 'Zahmetli', 'Daha kolay'), ('Sağlayıcı kanal ekleyince', 'Listeyi yenileyin', 'Listeyi yenileyin'), ('Gelen içerik', 'Kanallar, çoğu zaman film ve dizi de', 'Ayrılmış hâlde canlı TV, film ve dizi')]),
  ('h', 'Açılıyor ama görüntü takılıyor'), 'O zaman liste sağlamdır; bağlantı yavaştır ya da sunucu yoğundur. Hızınızı tabloyla karşılaştırın ve başka bir kanal deneyin: yalnız biri takılıyorsa sorun sağlayıcıdadır.', iptv('tr'),
  'Hızlar yaklaşıktır, çünkü her sağlayıcı görüntüyü farklı sıkıştırır. Saatlik veri kendi hesabımızdır: hız × süre.'],
 [('M3U listesi nereden alınır?', 'Sunuyorsa kendi TV ya da internet sağlayıcınızdan veya ücretsiz yayın bağlantısını kendisi yayımlayan kanallardan. Oynatıcı uygulamada kanal bulunmaz. Yalnız izleme hakkınız olan listeleri kullanın.'),
  ('M3U ile M3U8 arasındaki fark nedir?', 'M3U8, UTF-8 metinle kaydedilmiş M3U listesidir; ü, ş, ğ gibi harfler doğru görünür. Oynatıcılar ikisini de açar.'),
  ('Liste evde açılıyor, mobil veride neden açılmıyor?', 'Bazı sağlayıcılar listeyi ev bağlantınıza bağlar, bazı mobil şebekeler de alışılmadık portları engeller. Hangisi olduğunu sağlayıcınıza sorun.')])}),
('patmos-bible', {
'en': ('/guides/read-the-bible-in-a-year/', 'How many chapters a day to read the Bible in a year?', 'The Bible has 1,189 chapters, so a year takes 3 to 4 chapters a day. Tables for 30, 90, 180 and 365 days and for each part of the Bible.',
 'How many chapters a day do you need to read the Bible in a year?', 'Three to four. The Bible has 66 books and 1,189 chapters, and 1,189 divided by 365 is 3.3. For the New Testament alone, 260 chapters, one chapter on each weekday is enough for a year.',
 [('h', 'Chapters a day, by time and by part'), bible(), ('h', 'How long each part takes in a one-year plan'), books(), 'Counts are for the 66 books of the Protestant canon, as in the King James Version. Days are our own arithmetic at 1,189 chapters in 365 days.',
  ('h', 'A plan that survives a busy week'), ('ul', ['Plan six days and keep the seventh to catch up. That makes 3.8 chapters a day.', 'Mix the parts: two chapters of the Old Testament, one of the New Testament and one Psalm read more easily than Leviticus on its own. When the Psalms and the New Testament are finished, read Old Testament chapters in their place.', 'Listen when you cannot read, for example on the way to work.', 'Missed a week? Go on from today’s page and come back to the gap later.'])],
 [('How many chapters are in the Bible?', '1,189: 929 in the Old Testament and 260 in the New Testament.'), ('What is the longest book by chapters?', 'Psalms, with 150 chapters. Isaiah follows with 66. Obadiah, Philemon, 2 John, 3 John and Jude have one chapter each.'), ('Which book should I start with?', 'Many readers begin with one of the four Gospels. Mark is the shortest, with 16 chapters, and can be read in a week at two to three chapters a day.')])}),
('sinefilm', {
'en': ('/guides/movie-no-longer-on-streaming-service/', 'Why did a movie leave my streaming service? Find it again', 'Streaming services rent most movies for a limited time and country by country. Why a title disappears and how to find out where it went.',
 'Why did a movie disappear from my streaming service?', 'Usually because its licence ended. Streaming services rent most movies and series for a fixed time, often country by country. When the contract runs out, the title leaves, and another service in your country may have it next.',
 [('h', 'How to find where it is now'), ('ol', ['Search for the title in a where-to-watch app or site and set your own country.', 'Look at all three lists: included in a subscription, for rent and for sale. A title that left every subscription can usually still be rented.', 'Not listed at all? Put it on a watchlist and check again at the start of next month, when many contracts begin.']),
  ('h', 'Three reasons a title goes missing'), table(('Reason', 'What you see', 'What helps'), [('Licence ended', 'Gone for everyone in your country', 'Another service, rental or purchase'), ('You are abroad', 'Gone on your trip, there at home', 'Download before you leave, if the service allows it'), ('Profile with an age limit', 'Gone on one profile only', 'Look with an adult profile')])],
 [('Why is a movie available in one country and not in another?', 'Rights are sold per country. The same movie can belong to one service in Germany and to a different one in Turkey.'), ('Will the movie come back?', 'Often, yes. Titles move between services when contracts are renewed, but nobody publishes the dates far ahead.'), ('Does a movie I bought disappear too?', 'A purchase usually stays in your library, but it depends on the terms of the shop. If you may download it, keep a copy on your device.')]),
'tr': ('/guides/film-platformdan-neden-kalkti/', 'Film platformdan neden kalktı, şimdi nerede izlenir?', 'Platformlar filmlerin çoğunu belli bir süre ve ülke ülke kiralar. Bir film ya da dizi neden kaybolur, şimdi hangi platformda olduğu nasıl bulunur?',
 'Film platformdan neden kalktı?', 'Çoğunlukla lisansı bittiği için. Platformlar film ve dizilerin çoğunu belli bir süre için ve ülke ülke kiralar. Sözleşme dolunca yapım kalkar; ülkenizde bir sonraki adresi başka bir platform olabilir.',
 [('h', 'Şimdi nerede olduğu nasıl bulunur?'), ('ol', ['Adını bir “nerede izlenir” uygulamasında ya da sitesinde arayın ve ülkenizi seçin.', 'Üç listeye de bakın: aboneliğe dahil, kiralık, satılık. Bütün aboneliklerden kalkan film çoğu zaman kiralanabilir.', 'Hiç görünmüyor mu? İzleme listenize ekleyin ve ay başında yeniden bakın; birçok sözleşme o gün başlar.']),
  ('h', 'Bir yapımın kaybolmasının üç nedeni'), table(('Neden', 'Gördüğünüz', 'Ne yapmalı'), [('Lisans bitti', 'Ülkenizde kimse göremez', 'Başka platform, kiralama ya da satın alma'), ('Yurt dışındasınız', 'Yolculukta yok, evde var', 'Platform izin veriyorsa çıkmadan indirin'), ('Yaş sınırı olan profil', 'Yalnız bir profilde yok', 'Yetişkin profiliyle bakın')])],
 [('Bir film neden bir ülkede var, öbüründe yok?', 'Haklar ülke ülke satılır. Aynı film Almanya’da bir platformda, Türkiye’de başka bir platformda olabilir.'), ('Film geri gelir mi?', 'Çoğu zaman evet. Sözleşmeler yenilendikçe yapımlar platformlar arasında dolaşır, ama tarihler çok önceden açıklanmaz.'), ('Satın aldığım film de kaybolur mu?', 'Satın alınan film genellikle kitaplığınızda kalır, ama bu, mağazanın koşullarına bağlıdır. İndirmeye izin varsa cihazınızda bir kopya tutun.')])}),
]

# The other languages: guides_i18n/<language>.py holds G = {slug of the app: (path, title, description, h1, answer, [blocks], faq)}.
# A block ('qibla' | 'radio' | 'iptv' | 'bible' | 'books', words...) becomes the computed table with the words of that language.
CALC = {'qibla': qibla, 'radio': radio, 'iptv': iptv, 'bible': bible, 'books': books}
for f in sorted(glob.glob(os.path.join(os.path.dirname(__file__), 'guides_i18n/*.py'))):
    lang = os.path.basename(f)[:-3]
    if lang == 'ui': continue
    texts = runpy.run_path(f)['G']
    for slug, t in GUIDES:
        if slug in texts:
            path, title, desc, h1, answer, blocks, faq = texts[slug]
            t[lang] = (path, title, desc, h1, answer, [CALC[b[0]](lang, *b[1:]) if b[0] in CALC else b for b in blocks], faq)
