"""Page texts of the apps that had no page until 2 January 2027. Same shape as content.py: title, description, h1, lead, bullets, questions."""
QURANAPP = {
'en': ('Quran app for iPhone: read, listen and study tafsir', 'Read the Quran by surah, juz, hizb or manzil, listen to full surahs and open the tafsir of a verse. Translations in 48 languages, for iPhone and iPad.',
 'Quran: Read, Listen & Tafsir', 'This app opens the whole Quran on iPhone and iPad: the Arabic text with a translation you choose, recitation by the reciter you choose, and tafsir for the verse you are reading.',
 ['Read by surah, juz, hizb quarter or manzil, or go straight to one verse', 'List of the sajda verses', 'Search the text and continue where you stopped', 'Listen to a whole surah or a whole juz', 'Choose from 118 translations in 48 languages (as of January 2027)', 'Tafsir beside the verse', 'App in 12 languages'],
 [('How do I read the Quran with a translation on iPhone?', 'Open a surah in the app and choose a translation in the settings. The Arabic text and the translation appear together, verse by verse.'),
  ('Can I listen to a whole juz?', 'Yes. Choose the juz and start the recitation. You can also play a full surah or a single verse, and you can change the reciter.'),
  ('What is the difference between juz, hizb and manzil?', 'They are ways to divide the Quran for reading. There are 30 juz, 60 hizb (two in each juz) and 7 manzil. One juz a day finishes the Quran in a month, one manzil a day in a week.'),
  ('Does the app need internet?', 'Yes. Texts, recitations and tafsir are loaded over the internet.'),
  ('Is the app free?', 'Yes, with ads. An optional subscription removes the ads. The App Store shows the current price for your country.')]),
'tr': ('iPhone için Kur’an uygulaması: oku, dinle, tefsir', 'Kur’an’ı sure, cüz, hizb ya da menzile göre okuyun, sureleri baştan sona dinleyin, ayetin tefsirini açın. 48 dilde meal; iPhone ve iPad için.',
 'Kur’an: Oku, Dinle ve Tefsir', 'Uygulama Kur’an’ın tamamını iPhone ve iPad’de açar: Arapça metin, seçtiğiniz meal, seçtiğiniz kârinin tilaveti ve okuduğunuz ayetin tefsiri bir aradadır.',
 ['Sure, cüz, hizb ya da menzile göre okuma veya doğrudan bir ayete gitme', 'Secde ayetlerinin listesi', 'Metinde arama ve kaldığınız yerden devam', 'Bir sureyi ya da cüzü baştan sona dinleme', '48 dilde 118 meal (Ocak 2027)', 'Ayetin yanında tefsir', '12 dilde uygulama'],
 [('iPhone’da Kur’an mealli nasıl okunur?', 'Uygulamada bir sure açın ve ayarlardan meali seçin. Arapça metin ve meal ayet ayet birlikte görünür.'),
  ('Bir cüzün tamamını dinleyebilir miyim?', 'Evet. Cüzü seçip tilaveti başlatın. Bir sureyi ya da tek ayeti de dinleyebilir, kâriyi değiştirebilirsiniz.'),
  ('Cüz, hizb ve menzil arasındaki fark nedir?', 'Üçü de Kur’an’ı okumak için bölme yoludur. 30 cüz, 60 hizb (her cüzde iki) ve 7 menzil vardır. Günde bir cüz hatmi bir ayda, günde bir menzil bir haftada bitirir.'),
  ('İnternet gerekir mi?', 'Evet. Metinler, tilavetler ve tefsir internetten yüklenir.'),
  ('Uygulama ücretsiz mi?', 'Evet, reklamlıdır. İsteğe bağlı abonelik reklamları kaldırır. Ülkenizdeki güncel fiyatı App Store gösterir.')])}
QIBLA2 = {
'en': ('Mecca Finder: qibla app with a green arrow for iPhone', 'A simple qibla finder for iPhone: turn until the arrow is green and the phone vibrates. One screen, no account, free with ads.',
 'Qibla Compass: Mecca Finder', 'One screen, one arrow. Turn with the phone in your hand: when you face the Kaaba, the arrow turns green and the phone vibrates, so you can find the direction without reading numbers.',
 ['The arrow turns green when you face the qibla', 'The phone vibrates at the same moment', 'A Kaaba symbol on the compass ring', 'No account and no settings to learn', 'Free, with ads'],
 [('How do I find the qibla with this app?', 'Allow location access, hold the phone flat and turn slowly. Stop when the arrow is green and the phone vibrates.'),
  ('The arrow does not turn green. What can I do?', 'Take off a magnetic case, move away from metal and tilt the phone in all directions for a few seconds to calibrate the compass. In countries east of Mecca, such as Pakistan, India and Indonesia, the arrow of version 1.0.4 stays dark and the phone does not vibrate. Turn until the Kaaba symbol is at the top instead, or use our other app, Qibla Compass - Direction Find.'),
  ('How exact is the direction?', 'Version 1.0.4 measures from magnetic north and does not correct the difference to true north. That difference is about 1 degree in London, 6 in Istanbul and 12 in New York. The arrow is green up to 9 degrees to each side. Our other app, Qibla Compass - Direction Find, uses true north.'),
  ('Why does the app ask for my location?', 'The direction to the Kaaba is different in every place. The app needs to know where you stand to calculate it.'),
  ('Is there an app with the qibla in degrees too?', 'Yes, Qibla Compass - Direction Find. Its page also lists the qibla in degrees for about 100 cities.')]),
'tr': ('Kıble bulucu: yeşil okla yön gösteren iPhone uygulaması', 'iPhone için sade kıble bulucu: ok yeşile dönene ve telefon titreyene kadar dönün. Tek ekran, hesap yok, reklamlı ve ücretsiz.',
 'Kıble Pusulası: Mecca Finder', 'Tek ekran, tek ok. Telefon elinizde dönün: Kâbe’ye yöneldiğinizde ok yeşil olur ve telefon titrer. Yönü bulmak için sayı okumanız gerekmez.',
 ['Kıbleye dönünce ok yeşil olur', 'Aynı anda telefon titrer', 'Pusula halkasında Kâbe simgesi', 'Hesap yok, öğrenilecek ayar yok', 'Ücretsiz, reklamlı'],
 [('Bu uygulamayla kıble nasıl bulunur?', 'Konum izni verin, telefonu düz tutun ve yavaşça dönün. Ok yeşil olup telefon titreyince durun.'),
  ('Ok yeşile dönmüyor, ne yapmalıyım?', 'Mıknatıslı kılıfı çıkarın, metalden uzaklaşın ve pusulayı kalibre etmek için telefonu birkaç saniye her yöne eğin. Mekke’nin doğusundaki ülkelerde (Pakistan, Hindistan, Endonezya gibi) 1.0.4 sürümünde ok yeşile dönmez ve telefon titremez. Orada Kâbe simgesi en üste gelene kadar dönün ya da öbür uygulamamız Kıble Pusulası Yön Bulucu’yu kullanın.'),
  ('Gösterdiği yön ne kadar kesin?', '1.0.4 sürümü manyetik kuzeye göre ölçer, gerçek kuzeyle arasındaki farkı düzeltmez. Bu fark İstanbul’da yaklaşık 6, Londra’da 1, New York’ta 12 derecedir. Ok, kıblenin iki yanında 9 dereceye kadar yeşil kalır. Öbür uygulamamız Kıble Pusulası Yön Bulucu gerçek kuzeyi kullanır.'),
  ('Uygulama neden konumumu soruyor?', 'Kâbe’nin yönü her yerde başkadır. Uygulama yönü hesaplamak için nerede durduğunuzu bilmelidir.'),
  ('Kıble açısını derece olarak gösteren uygulama var mı?', 'Evet, Kıble Pusulası Yön Bulucu. Sayfasında yaklaşık 100 şehrin kıble açısı da yazılıdır.')])}
MEAL = {
'tr': ('Kur’an-ı Kerim Türkçe meal dinle: 114 sure, iPhone', 'Kur’an-ı Kerim’in 114 suresinin Türkçe mealini iPhone ve iPad’de sesli dinleyin. Ekran kapalıyken de çalar, hesap istemez.',
 'Kur’an-ı Kerim Türkçe Meali', 'Bu uygulama 114 surenin Türkçe mealini sesli okur. Listeden sureyi seçin ve dinleyin; ekran kapansa da ses sürer.',
 ['114 surenin tamamı, tek listede', 'Türkçe meal sesli okunur', 'Ekran kapalıyken ve başka uygulamadayken çalmaya devam eder', 'Hesap gerekmez', 'iPhone ve iPad, iOS 10 ve sonrası'],
 [('Kur’an’ın Türkçe meali iPhone’da nasıl dinlenir?', 'Uygulamayı açın, listeden bir sure seçin ve oynat düğmesine basın.'),
  ('Uygulama Arapça tilavet de okur mu?', 'Hayır. Bu uygulama surelerin Türkçe anlamını okur. Arapça tilavet ve tefsir için Kur’an: Oku, Dinle ve Tefsir uygulamamıza bakın.'),
  ('İnternetsiz çalışır mı?', 'Hayır. Sesler internetten yüklenir. Uzun sureleri Wi-Fi ile dinlemek mobil veriden tasarruf ettirir.'),
  ('Ücretli mi?', 'Uygulama ücretsizdir, uygulama içinde satın alma yoktur.')])}
VIB2 = {
'en': ('Strong vibration app for iPhone: 16 patterns and your own', 'Turn an iPhone into a hand-held massager: 16 vibration patterns, a speed slider and your own rhythm, recorded by pressing the screen.',
 'Strong Vibration Body Massager', 'The app makes your iPhone vibrate without a break in one of 16 patterns. Set the speed with a slider, or press and hold the screen to record a rhythm of your own.',
 ['16 ready-made vibration patterns', 'Speed slider', 'Record your own pattern of up to 15 seconds and save it', 'Works on iPhone with iOS 15 or later'],
 [('How do I make my iPhone vibrate continuously?', 'Open the app, pick a pattern and press start. The phone vibrates until you stop it.'),
  ('How do I record my own vibration pattern?', 'Press and hold the screen for each vibration and let go for each pause, for up to 15 seconds. Then save the pattern.'),
  ('Why does my iPhone not vibrate?', 'Check in Settings, Accessibility, Touch that Vibration is on. A thick case makes the vibration feel weaker.'),
  ('Is this a medical device?', 'No. It is for relaxation only and does not treat any condition.'),
  ('What does it cost?', 'The download is free. A weekly or monthly subscription is sold in the app. The App Store shows the current price for your country.')])}
HABER = {
'tr': ('Haberkopter: son dakika, spor ve ekonomi haberleri', 'Haberkopter son dakika, spor, magazin, ekonomi, kültür sanat ve sağlık haberlerini iPhone ve iPad’de kategorilere ayırır. Hesap istemez.',
 'Haberkopter', 'Haberkopter, haberleri kategorilere ayırıp tek listede gösteren sade bir haber uygulamasıdır. Kategoriyi seçin, başlığa dokunun, haberi okuyun.',
 ['Son dakika, spor, magazin, ekonomi, kültür sanat ve sağlık kategorileri', 'Açılınca doğrudan haber listesi gelir', 'Hesap gerekmez', 'iPhone ve iPad'],
 [('Haberkopter’de hangi haberler var?', 'Son dakika, spor, magazin, ekonomi, kültür sanat ve sağlık haberleri.'),
  ('Ücretli mi?', 'Hayır. Uygulama ücretsizdir ve az sayıda reklam gösterir.'),
  ('Üyelik gerekir mi?', 'Hayır. Uygulamayı açıp okumaya başlayabilirsiniz.')])}
