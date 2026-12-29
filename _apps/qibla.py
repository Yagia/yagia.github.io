# Texts and qibla table for /apps/qibla-compass/. Every statement must be true for the version that is live on the App Store.
# The bearing is the great-circle direction to the Kaaba, in degrees from true north.
from math import atan2, cos, degrees, radians, sin

KAABA = (21.422487, 39.826206)

def bearing(lat, lon):
    a, b, c, d = map(radians, (lat, lon, *KAABA))
    return degrees(atan2(sin(d - b) * cos(c), cos(a) * sin(c) - sin(a) * cos(c) * cos(d - b))) % 360

# language: (heading, city, degrees, direction, note, [N, NE, E, SE, S, SW, W, NW], {city: (lat, lon)})
TABLE = {
 'en': ('Qibla direction by city', 'City', 'Degrees from north', 'Direction', 'Degrees are counted clockwise from true north.', ['north', 'northeast', 'east', 'southeast', 'south', 'southwest', 'west', 'northwest'],
  {'London': (51.507, -0.128), 'Birmingham': (52.480, -1.898), 'New York': (40.713, -74.006), 'Chicago': (41.878, -87.630), 'Los Angeles': (34.052, -118.244), 'Toronto': (43.653, -79.383), 'Sydney': (-33.869, 151.209), 'Kabul': (34.555, 69.208), 'Karachi': (24.861, 67.010), 'Delhi': (28.614, 77.209), 'Dubai': (25.205, 55.271), 'Singapore': (1.352, 103.820)}),
 'tr': ('Şehirlere göre kıble yönü', 'Şehir', 'Kuzeyden derece', 'Yön', 'Dereceler gerçek kuzeyden saat yönünde sayılır.', ['kuzey', 'kuzeydoğu', 'doğu', 'güneydoğu', 'güney', 'güneybatı', 'batı', 'kuzeybatı'],
  {'İstanbul': (41.008, 28.978), 'Ankara': (39.933, 32.860), 'İzmir': (38.424, 27.143), 'Bursa': (40.183, 29.067), 'Antalya': (36.897, 30.713), 'Konya': (37.871, 32.485), 'Adana': (37.000, 35.321), 'Gaziantep': (37.066, 37.383), 'Diyarbakır': (37.914, 40.230), 'Trabzon': (41.003, 39.717), 'Erzurum': (39.905, 41.266)}),
 'ar': ('اتجاه القبلة حسب المدينة', 'المدينة', 'الدرجة من الشمال', 'الاتجاه', 'تُحسب الدرجات من الشمال الحقيقي باتجاه عقارب الساعة.', ['شمال', 'شمال شرق', 'شرق', 'جنوب شرق', 'جنوب', 'جنوب غرب', 'غرب', 'شمال غرب'],
  {'القاهرة': (30.044, 31.236), 'الإسكندرية': (31.200, 29.919), 'الجزائر العاصمة': (36.754, 3.059), 'وهران': (35.697, -0.633), 'الدار البيضاء': (33.573, -7.590), 'الرباط': (34.021, -6.842), 'تونس': (36.807, 10.182), 'نواكشوط': (18.074, -15.958), 'طرابلس (ليبيا)': (32.887, 13.191), 'بغداد': (33.315, 44.366), 'البصرة': (30.508, 47.783), 'الموصل': (36.340, 43.130), 'بيروت': (33.894, 35.502)}),
 'fr': ('Direction de la qibla par ville', 'Ville', 'Degrés depuis le nord', 'Direction', 'Les degrés sont comptés depuis le nord géographique, dans le sens des aiguilles d’une montre.', ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-ouest', 'ouest', 'nord-ouest'],
  {'Alger': (36.754, 3.059), 'Oran': (35.697, -0.633), 'Constantine': (36.365, 6.615), 'Casablanca': (33.573, -7.590), 'Rabat': (34.021, -6.842), 'Marrakech': (31.629, -7.981), 'Tunis': (36.807, 10.182), 'Nouakchott': (18.074, -15.958), 'Beyrouth': (33.894, 35.502), 'Paris': (48.857, 2.352), 'Marseille': (43.297, 5.370), 'Lyon': (45.764, 4.836), 'Bruxelles': (50.850, 4.352)}),
 'es': ('Dirección de la qibla por ciudad', 'Ciudad', 'Grados desde el norte', 'Dirección', 'Los grados se cuentan desde el norte geográfico, en el sentido de las agujas del reloj.', ['norte', 'noreste', 'este', 'sureste', 'sur', 'suroeste', 'oeste', 'noroeste'],
  {'Ciudad de México': (19.433, -99.133), 'Guadalajara': (20.660, -103.350), 'Monterrey': (25.687, -100.316), 'Tijuana': (32.515, -117.038), 'Bogotá': (4.711, -74.072), 'Medellín': (6.244, -75.581), 'Barranquilla': (10.969, -74.781), 'Maicao': (11.378, -72.241), 'Buenos Aires': (-34.604, -58.382), 'Santiago de Chile': (-33.449, -70.669), 'Madrid': (40.417, -3.704), 'Barcelona': (41.385, 2.173)}),
 'ms': ('Arah kiblat mengikut bandar', 'Bandar', 'Darjah dari utara', 'Arah', 'Darjah dikira dari utara benar mengikut arah jam.', ['utara', 'timur laut', 'timur', 'tenggara', 'selatan', 'barat daya', 'barat', 'barat laut'],
  {'Kuala Lumpur': (3.139, 101.687), 'Johor Bahru': (1.493, 103.741), 'George Town': (5.414, 100.329), 'Ipoh': (4.597, 101.090), 'Kota Bharu': (6.125, 102.238), 'Kuala Terengganu': (5.330, 103.141), 'Kuantan': (3.808, 103.326), 'Kuching': (1.553, 110.359), 'Kota Kinabalu': (5.980, 116.074), 'Bandar Seri Begawan': (4.903, 114.940)}),
 'ja': ('都市別のキブラの方角', '都市', '北からの角度', '方角', '角度は真北から時計回りに数えます。', ['北', '北東', '東', '南東', '南', '南西', '西', '北西'],
  {'東京': (35.677, 139.650), '横浜': (35.444, 139.638), '名古屋': (35.182, 136.906), '京都': (35.012, 135.768), '大阪': (34.694, 135.502), '神戸': (34.690, 135.196), '広島': (34.385, 132.455), '福岡': (33.590, 130.402), '仙台': (38.268, 140.869), '札幌': (43.062, 141.354), '那覇': (26.212, 127.679)}),
 'da': ('Qibla-retning efter by', 'By', 'Grader fra nord', 'Retning', 'Graderne tælles med uret fra geografisk nord.', ['nord', 'nordøst', 'øst', 'sydøst', 'syd', 'sydvest', 'vest', 'nordvest'],
  {'København': (55.676, 12.568), 'Aarhus': (56.163, 10.204), 'Odense': (55.404, 10.402), 'Aalborg': (57.048, 9.919), 'Esbjerg': (55.476, 8.459), 'Randers': (56.461, 10.036), 'Vejle': (55.709, 9.536), 'Roskilde': (55.642, 12.088)}),
 'uk': ('Напрямок кібли за містами', 'Місто', 'Градуси від півночі', 'Напрямок', 'Градуси відраховуються за годинниковою стрілкою від географічної півночі.', ['північ', 'північний схід', 'схід', 'південний схід', 'південь', 'південний захід', 'захід', 'північний захід'],
  {'Київ': (50.450, 30.523), 'Харків': (49.994, 36.230), 'Одеса': (46.482, 30.723), 'Дніпро': (48.465, 35.046), 'Запоріжжя': (47.839, 35.140), 'Львів': (49.840, 24.030), 'Вінниця': (49.233, 28.468), 'Полтава': (49.588, 34.551)}),
 'bs': ('Smjer kible po gradovima', 'Grad', 'Stepeni od sjevera', 'Smjer', 'Stepeni se broje od geografskog sjevera u smjeru kazaljke na satu.', ['sjever', 'sjeveroistok', 'istok', 'jugoistok', 'jug', 'jugozapad', 'zapad', 'sjeverozapad'],
  {'Sarajevo': (43.856, 18.413), 'Zenica': (44.203, 17.908), 'Tuzla': (44.538, 18.667), 'Mostar': (43.343, 17.808), 'Banja Luka': (44.772, 17.191), 'Bihać': (44.817, 15.871), 'Travnik': (44.226, 17.666), 'Goražde': (43.668, 18.976), 'Novi Pazar': (43.137, 20.512)}),
}

def deg(lang, city): return round(bearing(*TABLE[lang][6][city]))

def way(lang, d):
    """16-point name: between a main and a diagonal direction both names are used, as in west-northwest."""
    names, k = TABLE[lang][5], round(d / 22.5) % 16
    if k % 2 == 0: return names[k // 2]
    main, diagonal = sorted((k // 2, (k // 2 + 1) % 8), key=lambda i: i % 2)
    return names[main] + ('' if lang in ('ja', 'da') else '-') + names[diagonal]

def table(lang, e):
    h, city, dg, direction, note, _, cities = TABLE[lang]
    rows = ''.join(f'<tr><td>{e(c)}</td><td>{round(bearing(*p))}°</td><td>{e(way(lang, bearing(*p)))}</td></tr>\n' for c, p in cities.items())
    return f'\n<h2>{e(h)}</h2>\n<table>\n<thead><tr><th>{e(city)}</th><th>{e(dg)}</th><th>{e(direction)}</th></tr></thead>\n<tbody>\n{rows}</tbody>\n</table>\n<p>{e(note)}</p>'

# language: (title, description, h1, lead, [features], [(question, answer)])
TEXT = {
 'en': ('Qibla Compass for iPhone – find the qibla direction', 'Free qibla compass for iPhone and iPad: see the direction of the Kaaba from your location. With a daily dua, a tasbih counter and qibla degrees by city.', 'Qibla Compass - Direction Find',
  'Qibla Compass shows the direction of the Kaaba in Mecca from where you are. The app calculates the angle from your location and shows the Kaaba on the compass.',
  ['Qibla compass based on your location', 'A dua from the Quran every day, with a translation', 'Digital tasbih with after-prayer dhikr and your own dhikr', 'Notifications with the verse of the day and dhikr reminders', 'Free, with ads. No account needed'],
  [('How do I find the qibla with my iPhone?', 'Open Qibla Compass and allow access to your location. Hold the phone flat, parallel to the floor, and turn until the arrow points to the Kaaba. The top of the phone then points to the qibla.'),
   ('What is the qibla direction from London and New York?', f'From London the qibla is about {deg("en", "London")}° from true north, towards the east-southeast. From New York it is about {deg("en", "New York")}°, towards the east-northeast, because the shortest way to Mecca follows a great circle.'),
   ('Why do two qibla apps show slightly different directions?', 'A phone compass measures magnetic north, which differs from true north by a few degrees in most places. Metal, magnets, magnetic cases and electrical devices add more error. Keep the phone away from them, move it in a figure 8 to calibrate it, and check the result against a mosque if you can.'),
   ('Does Qibla Compass need internet?', 'Yes. The app needs an internet connection and access to your location.'),
   ('Is Qibla Compass free?', 'Yes. It is free to download and shows ads.'),
   ('Does the app show prayer times?', 'No. For prayer times, use Ramadan 2027: Prayer Times by the same developer, which also has a qibla compass.')]),
 'tr': ('Kıble Pusulası 2027 – iPhone ile kıble yönü bulma', 'iPhone ve iPad için ücretsiz kıble pusulası: konumunuza göre Kâbe’nin yönünü görün. Günün duası, zikirmatik ve şehir şehir kıble dereceleri.', 'Kıble Pusulası Yön Bulucu',
  'Kıble Pusulası, bulunduğunuz yerden Kâbe’nin yönünü gösterir. Uygulama konumunuza göre açıyı hesaplar ve Kâbe’yi pusula üzerinde gösterir.',
  ['Konumunuza göre kıble pusulası', 'Her gün Kur’an’dan bir dua ve meali', 'Namaz tesbihatı ve kendi zikirleriniz için zikirmatik', 'Günün ayeti ve zikir hatırlatma bildirimleri', 'Ücretsiz ve reklamlı. Hesap açmak gerekmez'],
  [('iPhone ile kıble nasıl bulunur?', 'Kıble Pusulası’nı açın ve konum izni verin. Telefonu yere paralel tutun, ok Kâbe’yi gösterene kadar dönün. O anda telefonun üst kenarı kıbleyi gösterir.'),
   ('İstanbul ve Ankara’da kıble kaç derece?', f'Gerçek kuzeye göre İstanbul’da kıble yaklaşık {deg("tr", "İstanbul")}°, Ankara’da yaklaşık {deg("tr", "Ankara")}° yönündedir.'),
   ('Kıble uygulamaları neden farklı yön gösterebiliyor?', 'Telefon pusulası manyetik kuzeyi ölçer. Manyetik kuzey çoğu yerde gerçek kuzeyden birkaç derece farklıdır. Metal, mıknatıs, mıknatıslı kılıf ve elektrikli aletler de sapma yapar. Telefonu bunlardan uzak tutun, 8 çizerek kalibre edin ve mümkünse sonucu bir camiyle karşılaştırın.'),
   ('İnternet gerekiyor mu?', 'Evet. Uygulama internet bağlantısı ve konum izni ister.'),
   ('Kıble Pusulası ücretsiz mi?', 'Evet. Ücretsiz indirilir ve reklam gösterir.'),
   ('Namaz vakitlerini gösteriyor mu?', 'Hayır. Namaz vakitleri için aynı geliştiricinin Ramadan 2027: Prayer Times (İmsakiye) uygulamasını kullanabilirsiniz. Onda da kıble pusulası vardır.')]),
 'ar': ('بوصلة القبلة للآيفون – معرفة اتجاه القبلة من موقعك', 'بوصلة قبلة مجانية للآيفون والآيباد: اعرف اتجاه الكعبة من موقعك. مع دعاء يومي ومسبحة رقمية ودرجات القبلة في مدن مصر والجزائر والمغرب والعراق.', 'بوصلة القبلة',
  'تعرض بوصلة القبلة اتجاه الكعبة المشرفة من مكانك. يحسب التطبيق الزاوية من موقعك، وتُظهر لك البوصلة مكان الكعبة.',
  ['بوصلة القبلة حسب موقعك', 'دعاء من القرآن الكريم كل يوم', 'مسبحة رقمية لأذكار ما بعد الصلاة ولأذكارك الخاصة', 'إشعارات بآية اليوم وتذكير بالذكر', 'مجاني مع إعلانات، ولا يحتاج إلى حساب'],
  [('كيف أعرف اتجاه القبلة بالآيفون؟', 'افتح تطبيق بوصلة القبلة واسمح له بالوصول إلى موقعك. أمسك الهاتف بشكل موازٍ للأرض، ثم أدره حتى يشير السهم إلى الكعبة. عندها يشير أعلى الهاتف إلى القبلة.'),
   ('كم درجة اتجاه القبلة في القاهرة والجزائر والدار البيضاء وبغداد؟', f'اتجاه القبلة من الشمال الحقيقي هو {deg("ar", "القاهرة")}° تقريبًا في القاهرة، و{deg("ar", "الجزائر العاصمة")}° في الجزائر العاصمة، و{deg("ar", "الدار البيضاء")}° في الدار البيضاء، و{deg("ar", "بغداد")}° في بغداد.'),
   ('لماذا يختلف اتجاه القبلة بين تطبيق وآخر؟', 'تقيس بوصلة الهاتف الشمال المغناطيسي، وهو يختلف عن الشمال الحقيقي ببضع درجات في معظم الأماكن. كما تؤثر فيها المعادن والمغناطيس والأغطية المغناطيسية والأجهزة الكهربائية. أبعد الهاتف عنها، وحرّكه على شكل الرقم 8 لمعايرته، وقارن النتيجة باتجاه مسجد قريب إن أمكن.'),
   ('هل يحتاج التطبيق إلى الإنترنت؟', 'نعم. يحتاج التطبيق إلى اتصال بالإنترنت وإذن الموقع.'),
   ('هل بوصلة القبلة مجانية؟', 'نعم. التحميل مجاني، ويعرض التطبيق إعلانات.'),
   ('هل يعرض التطبيق مواقيت الصلاة؟', 'لا. لمواقيت الصلاة يمكنك استخدام تطبيق Ramadan 2027: Prayer Times للمطوّر نفسه، وفيه أيضًا بوصلة للقبلة.')]),
 'fr': ('Boussole Qibla pour iPhone – trouver la direction de La Mecque', 'Boussole qibla gratuite pour iPhone et iPad : la flèche devient verte face à la Kaaba. Dua du jour, tasbih et degrés à Alger, Casablanca, Tunis et Paris.', 'Boussole Qibla',
  'Boussole Qibla montre la direction de la Kaaba depuis l’endroit où vous êtes. L’app calcule l’angle à partir de votre position, et la flèche devient verte quand l’iPhone est tourné vers la qibla.',
  ['Boussole qibla selon votre position', 'Une invocation du Coran chaque jour, avec sa traduction', 'Tasbih numérique pour le dhikr après la prière et vos propres dhikr', 'Notifications avec le verset du jour et rappels de dhikr', 'Gratuite, avec publicité. Sans compte'],
  [('Comment trouver la qibla avec un iPhone ?', 'Ouvrez l’app et autorisez l’accès à votre position. Tenez le téléphone à plat, parallèle au sol, puis tournez jusqu’à ce que la flèche pointe vers la Kaaba et devienne verte. Le haut du téléphone indique alors la qibla.'),
   ('Quelle est la direction de la qibla à Alger, Casablanca, Tunis et Paris ?', f'Par rapport au nord géographique, la qibla est à environ {deg("fr", "Alger")}° à Alger, {deg("fr", "Casablanca")}° à Casablanca, {deg("fr", "Tunis")}° à Tunis et {deg("fr", "Paris")}° à Paris.'),
   ('Pourquoi deux apps donnent-elles une direction un peu différente ?', 'La boussole du téléphone mesure le nord magnétique, qui diffère de quelques degrés du nord géographique dans la plupart des lieux. Le métal, les aimants, les coques magnétiques et les appareils électriques ajoutent des erreurs. Éloignez-en le téléphone, calibrez-le en dessinant un 8 et, si possible, comparez avec une mosquée.'),
   ('L’app a-t-elle besoin d’Internet ?', 'Oui. Elle a besoin d’une connexion Internet et de l’accès à votre position.'),
   ('L’app est-elle gratuite ?', 'Oui. Le téléchargement est gratuit et l’app affiche des publicités.'),
   ('L’app donne-t-elle les horaires de prière ?', 'Non. Pour les horaires, utilisez Ramadan 2027: Prayer Times, du même développeur, qui contient aussi une boussole qibla.')]),
 'es': ('Brújula Qibla para iPhone – dirección de La Meca', 'Brújula qibla gratis para iPhone y iPad: la flecha se pone verde al mirar a la Kaaba. Con dua diaria, tasbih digital y grados de la qibla en México y Colombia.', 'Brújula Qibla',
  'Brújula Qibla muestra la dirección de la Kaaba, en La Meca, desde donde estés. La app calcula el ángulo desde tu ubicación y la flecha se pone verde cuando el iPhone mira hacia la qibla.',
  ['Brújula qibla según tu ubicación', 'Una dua del Corán cada día, con traducción', 'Tasbih digital para el dhikr después de la oración y tus propios dhikr', 'Notificaciones con el versículo del día y recordatorios de dhikr', 'Gratis, con anuncios. Sin crear una cuenta'],
  [('¿Cómo encuentro la qibla con el iPhone?', 'Abre la app y permite el acceso a tu ubicación. Sostén el teléfono en posición horizontal y gira hasta que la flecha apunte a la Kaaba y se ponga verde. La parte superior del teléfono indica entonces la qibla.'),
   ('¿Hacia dónde está La Meca desde Ciudad de México y Bogotá?', f'Desde el norte geográfico, la qibla está a unos {deg("es", "Ciudad de México")}° en Ciudad de México y a unos {deg("es", "Bogotá")}° en Bogotá. En Ciudad de México se mira hacia el noreste porque el camino más corto a La Meca sigue un círculo máximo.'),
   ('¿Por qué dos apps muestran direcciones distintas?', 'La brújula del teléfono mide el norte magnético, que en la mayoría de los lugares difiere unos grados del norte geográfico. El metal, los imanes, las fundas magnéticas y los aparatos eléctricos añaden error. Aleja el teléfono de ellos, calíbralo moviéndolo en forma de 8 y, si puedes, compara con una mezquita.'),
   ('¿Necesita internet?', 'Sí. La app necesita conexión a internet y acceso a tu ubicación.'),
   ('¿Brújula Qibla es gratis?', 'Sí. Se descarga gratis y muestra anuncios.'),
   ('¿Muestra los horarios de oración?', 'No. Para los horarios de oración puedes usar Ramadan 2027: Prayer Times, del mismo desarrollador, que también tiene brújula qibla.')]),
 'ms': ('Kompas Kiblat untuk iPhone – cari arah kiblat', 'Kompas kiblat percuma untuk iPhone dan iPad: lihat arah Kaabah dari lokasi anda. Ada doa harian, tasbih dan darjah kiblat mengikut bandar.', 'Kompas Kiblat',
  'Kompas Kiblat menunjukkan arah Kaabah dari tempat anda berada. Aplikasi mengira sudut dari lokasi anda dan memaparkan Kaabah pada kompas.',
  ['Kompas kiblat berdasarkan lokasi anda', 'Satu doa daripada al-Quran setiap hari, dengan terjemahan', 'Tasbih digital untuk zikir selepas solat dan zikir anda sendiri', 'Notifikasi ayat hari ini dan peringatan zikir', 'Percuma, dengan iklan. Tidak perlu akaun'],
  [('Bagaimana mencari arah kiblat dengan iPhone?', 'Buka Kompas Kiblat dan benarkan akses lokasi. Pegang telefon selari dengan lantai, kemudian pusingkannya sehingga anak panah menghala ke Kaabah. Bahagian atas telefon kini menghala ke kiblat.'),
   ('Berapa darjah arah kiblat di Kuala Lumpur dan Johor Bahru?', f'Dari utara benar, arah kiblat ialah kira-kira {deg("ms", "Kuala Lumpur")}° di Kuala Lumpur dan {deg("ms", "Johor Bahru")}° di Johor Bahru, iaitu antara barat dengan barat laut.'),
   ('Mengapa dua aplikasi kiblat menunjukkan arah yang sedikit berbeza?', 'Kompas telefon mengukur utara magnet, yang mungkin berbeza beberapa darjah daripada utara benar. Logam, magnet, sarung bermagnet dan peranti elektrik menambah ralat. Jauhkan telefon daripadanya, gerakkan dalam bentuk 8 untuk menentukur, dan bandingkan dengan arah masjid jika boleh.'),
   ('Adakah aplikasi ini memerlukan internet?', 'Ya. Aplikasi memerlukan sambungan internet dan kebenaran lokasi.'),
   ('Adakah Kompas Kiblat percuma?', 'Ya. Muat turun percuma dan aplikasi memaparkan iklan.'),
   ('Adakah aplikasi ini memaparkan waktu solat?', 'Tidak. Untuk waktu solat, gunakan Ramadan 2027: Prayer Times daripada pembangun yang sama. Aplikasi itu juga mempunyai kompas kiblat.')]),
 'ja': ('キブラコンパス（iPhone）– 日本からメッカの方角を調べる', 'iPhoneとiPad用の無料キブラコンパス。現在地からカアバの方角がわかります。毎日のドゥアー、デジタルタスビーフ、日本の都市別キブラ角度も。', 'Qibla Compass（キブラコンパス）',
  'Qibla Compassは、今いる場所からメッカのカアバの方角を示すアプリです。現在地から角度を計算し、コンパス上にカアバを表示します。',
  ['現在地に合わせたキブラコンパス', 'クルアーンのドゥアーを毎日ひとつ（翻訳つき）', '礼拝後のズィクルや自分のズィクルを数えるデジタルタスビーフ', '今日のアーヤとズィクルの通知', '無料（広告あり）。アカウント不要', 'アプリの画面は英語、アラビア語、トルコ語、マレー語などで、日本語には対応していません'],
  [('iPhoneでキブラを調べるには？', 'アプリを開き、位置情報の利用を許可します。iPhoneを床と平行に持ち、矢印がカアバを指すまで回ります。そのときiPhoneの上側がキブラの方向です。'),
   ('東京と大阪のキブラは何度ですか？', f'真北から時計回りに、東京は約{deg("ja", "東京")}度、大阪は約{deg("ja", "大阪")}度です。どちらも西北西の方向です。'),
   ('アプリによって方角が少し違うのはなぜ？', 'スマートフォンのコンパスは磁北を測ります。日本では磁北が真北より西に数度から10度ほどずれています。金属、磁石、磁気ケース、電化製品も誤差の原因になります。これらから離し、8の字に動かして調整し、できればモスクの方角と比べてください。'),
   ('インターネットは必要ですか？', 'はい。インターネット接続と位置情報の許可が必要です。'),
   ('無料ですか？', 'はい。無料でダウンロードでき、広告が表示されます。'),
   ('礼拝時間は表示されますか？', 'いいえ。礼拝時間は、同じ開発者のRamadan 2027: Prayer Timesをご利用ください。こちらにもキブラコンパスがあります。')]),
 'da': ('Qibla-kompas til iPhone – find retningen mod Mekka', 'Gratis qibla-kompas til iPhone og iPad: pilen bliver grøn, når du vender mod Kabaen. Med daglig dua, digital tasbih og qibla-grader for danske byer.', 'Qibla-kompas',
  'Qibla Compass viser retningen mod Kabaen i Mekka fra det sted, hvor du er. Appen beregner vinklen ud fra din placering, og pilen bliver grøn, når din iPhone peger mod qibla.',
  ['Qibla-kompas ud fra din placering', 'En dua fra Koranen hver dag med oversættelse', 'Digital tasbih til dhikr efter bønnen og din egen dhikr', 'Notifikationer med dagens vers og påmindelser om dhikr', 'Gratis med annoncer. Ingen konto', 'Appen findes på engelsk, tyrkisk, arabisk og andre sprog, men ikke på dansk'],
  [('Hvordan finder jeg qibla med min iPhone?', 'Åbn appen, og giv adgang til din placering. Hold telefonen vandret, og drej dig, indtil pilen peger på Kabaen og bliver grøn. Toppen af telefonen peger nu mod qibla.'),
   ('Hvad er bederetningen i København og Aarhus?', f'Fra geografisk nord er qibla cirka {deg("da", "København")}° i København og {deg("da", "Aarhus")}° i Aarhus, altså mod sydøst.'),
   ('Hvorfor viser to qibla-apps lidt forskellige retninger?', 'Telefonens kompas måler magnetisk nord, som de fleste steder afviger nogle grader fra geografisk nord. Metal, magneter, magnetiske covers og elektriske apparater giver yderligere fejl. Hold telefonen væk fra dem, kalibrer den ved at bevæge den i et ottetal, og sammenlign med en moské, hvis du kan.'),
   ('Kræver appen internet?', 'Ja. Appen kræver internetforbindelse og adgang til din placering.'),
   ('Er appen gratis?', 'Ja. Den er gratis at hente og viser annoncer.'),
   ('Viser appen bedetider?', 'Nej. Brug Ramadan 2027: Prayer Times fra samme udvikler til bedetider. Den har også et qibla-kompas.')]),
 'uk': ('Компас кібли для iPhone – напрямок на Мекку', 'Безкоштовний компас кібли для iPhone та iPad: стрілка стає зеленою, коли ви повернуті до Кааби. Щоденне дуа, цифровий тасбіх і градуси кібли для міст України.', 'Компас кібли',
  'Qibla Compass показує напрямок на Каабу в Мецці з місця, де ви перебуваєте. Застосунок обчислює кут за вашою геопозицією, і стрілка стає зеленою, коли iPhone спрямований до кібли.',
  ['Компас кібли за вашою геопозицією', 'Щодня одне дуа з Корану з перекладом', 'Цифровий тасбіх для зікру після молитви та власних зікрів', 'Сповіщення з аятом дня та нагадування про зікр', 'Безкоштовно, з рекламою. Без облікового запису', 'Інтерфейс доступний англійською, турецькою, арабською та іншими мовами, але не українською'],
  [('Як знайти кіблу за допомогою iPhone?', 'Відкрийте застосунок і дозвольте доступ до геопозиції. Тримайте телефон паралельно підлозі та повертайтеся, доки стрілка не вкаже на Каабу й не стане зеленою. Верхній край телефона тоді вказує на кіблу.'),
   ('Який напрямок кібли в Києві та Одесі?', f'Азимут кібли від географічної півночі — приблизно {deg("uk", "Київ")}° у Києві та {deg("uk", "Одеса")}° в Одесі.'),
   ('Чому два застосунки показують трохи різний напрямок?', 'Компас телефона вимірює магнітну північ, яка в більшості місць відрізняється від географічної на кілька градусів. Метал, магніти, магнітні чохли та електроприлади додають похибку. Тримайте телефон подалі від них, відкалібруйте його рухом у формі вісімки та за можливості порівняйте з мечеттю.'),
   ('Чи потрібен інтернет?', 'Так. Застосунку потрібні інтернет і доступ до геопозиції.'),
   ('Чи застосунок безкоштовний?', 'Так. Його можна завантажити безкоштовно, він показує рекламу.'),
   ('Чи показує він час молитви?', 'Ні. Для часу молитви скористайтеся Ramadan 2027: Prayer Times того самого розробника. У ньому теж є компас кібли.')]),
 'bs': ('Kibla kompas za iPhone – pronađi smjer kible', 'Besplatan kibla kompas za iPhone i iPad: strelica pozeleni kada se okreneš prema Kabi. Dnevna dova, digitalni tespih i stepeni kible za gradove u BiH.', 'Kibla kompas',
  'Qibla Compass pokazuje smjer Kabe u Mekki s mjesta na kojem se nalaziš. Aplikacija računa ugao prema tvojoj lokaciji, a strelica pozeleni kada je iPhone okrenut prema kibli.',
  ['Kibla kompas prema tvojoj lokaciji', 'Svaki dan jedna dova iz Kur’ana s prijevodom', 'Digitalni tespih za zikr poslije namaza i vlastite zikrove', 'Obavijesti s ajetom dana i podsjetnici za zikr', 'Besplatno, s oglasima. Bez korisničkog računa', 'Aplikacija je na engleskom, turskom, arapskom i drugim jezicima, ali ne i na bosanskom'],
  [('Kako pronaći kiblu pomoću iPhonea?', 'Otvori aplikaciju i dozvoli pristup lokaciji. Drži telefon paralelno s podom i okreći se dok strelica ne pokaže na Kabu i ne pozeleni. Gornji dio telefona tada pokazuje prema kibli.'),
   ('Koliko stepeni je kibla u Sarajevu?', f'Od geografskog sjevera kibla je u Sarajevu na oko {deg("bs", "Sarajevo")}°, u Tuzli na oko {deg("bs", "Tuzla")}°, a u Mostaru na oko {deg("bs", "Mostar")}°, dakle prema jugoistoku.'),
   ('Zašto dvije aplikacije pokazuju malo različit smjer?', 'Kompas u telefonu mjeri magnetni sjever, koji se na većini mjesta razlikuje od geografskog za nekoliko stepeni. Metal, magneti, magnetne maske i električni uređaji povećavaju grešku. Drži telefon dalje od njih, kalibriraj ga pokretom u obliku broja 8 i, ako možeš, uporedi rezultat s džamijom.'),
   ('Da li je potreban internet?', 'Da. Aplikaciji su potrebni internet i pristup lokaciji.'),
   ('Da li je aplikacija besplatna?', 'Da. Preuzimanje je besplatno, a aplikacija prikazuje oglase.'),
   ('Da li prikazuje vaktove namaza?', 'Ne. Za vaktove koristi Ramadan 2027: Prayer Times istog autora. I ta aplikacija ima kibla kompas.')]),
}
