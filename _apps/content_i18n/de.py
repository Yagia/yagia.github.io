from qibla import TABLE, deg

FREE = ('Ist die App kostenlos?', 'Der Download ist kostenlos. In der App gibt es ein optionales Premium-Abo. Den aktuellen Preis in Ihrem Land zeigt der App Store.')
SETWALL = ('Wie ändere ich das Hintergrundbild auf dem iPhone?', 'Sichere das Bild in „Fotos“. Öffne dann „Einstellungen“ > „Hintergrundbild“, tippe auf „Neues Hintergrundbild auswählen“, dann auf „Fotos“, und wähle das Bild. iOS erlaubt keiner App, das Hintergrundbild selbst zu ändern.')
PICTURES = [
 ('Ist die App kostenlos?', 'Zum Teil. Stöbern, Suchen und Favoriten sind kostenlos, und jeden Tag kannst du 12 Bilder kostenlos öffnen, in der Vorschau ansehen und sichern. Für alle anderen Bilder brauchst du das optionale Abo. Den aktuellen Preis in deinem Land zeigt der App Store.'),
 ('Passen die Bilder auf mein iPhone?', 'Ja. Die App schneidet jedes Bild auf die genaue Pixelgröße deines iPhones zu, rund um das Hauptmotiv. Du musst nichts zoomen oder verschieben.'),
 ('Woher kommen die Bilder?', 'Aus den frei zugänglichen Sammlungen des Cleveland Museum of Art (Werke mit CC0) und der National Gallery of Art in Washington. Beide erlauben die freie Nutzung dieser Bilder. Die Museen sind keine Partner der App.'),
 ('Auf welchen Geräten läuft die App?', 'Auf iPhone und iPad mit iOS 15 oder neuer.')]

TABLE['de'] = ('Qibla-Richtung nach Stadt', 'Stadt', 'Grad ab Norden', 'Richtung', 'Die Gradzahlen zählen im Uhrzeigersinn ab dem geografischen Norden.', ['Nord', 'Nordost', 'Ost', 'Südost', 'Süd', 'Südwest', 'West', 'Nordwest'],
 {'Berlin': (52.520, 13.405), 'Hamburg': (53.551, 9.994), 'München': (48.137, 11.575), 'Köln': (50.938, 6.960), 'Frankfurt am Main': (50.110, 8.682), 'Stuttgart': (48.776, 9.183), 'Düsseldorf': (51.228, 6.774), 'Leipzig': (51.340, 12.375), 'Bremen': (53.079, 8.802), 'Wien': (48.208, 16.373), 'Graz': (47.070, 15.439), 'Zürich': (47.377, 8.541), 'Basel': (47.560, 7.589)})
QIBLA = ('Qibla-Kompass für iPhone: Gebetsrichtung finden', 'Kostenloser Qibla-Kompass für iPhone und iPad: Richtung der Kaaba von Ihrem Standort, tägliche Dua, Tasbih-Zähler und Qibla-Grad für 13 Städte.', 'Qibla Kompass: Gebetsrichtung',
 'Der Qibla-Kompass zeigt von Ihrem Standort aus die Richtung der Kaaba in Mekka. Die App berechnet den Winkel aus Ihrem Standort und zeigt die Kaaba auf dem Kompass.',
 ['Qibla-Kompass nach Ihrem Standort', 'Jeden Tag eine Dua aus dem Koran mit Übersetzung', 'Digitaler Tasbih für den Dhikr nach dem Gebet und für eigene Dhikr', 'Mitteilungen mit dem Vers des Tages und Dhikr-Erinnerungen', 'Kostenlos, mit Werbung. Kein Konto nötig'],
 [('Wie finde ich die Qibla mit dem iPhone?', 'Öffnen Sie den Qibla-Kompass und erlauben Sie den Zugriff auf Ihren Standort. Halten Sie das iPhone waagerecht und drehen Sie sich, bis der Pfeil auf die Kaaba zeigt. Die Oberkante des iPhones zeigt dann zur Qibla.'),
  ('In welcher Richtung liegt Mekka von Deutschland aus?', f'Im Südosten. Ab dem geografischen Norden sind es in Berlin etwa {deg("de", "Berlin")}°, in Hamburg {deg("de", "Hamburg")}°, in Köln {deg("de", "Köln")}° und in München {deg("de", "München")}°.'),
  ('Warum zeigen zwei Qibla-Apps leicht verschiedene Richtungen?', 'Der Kompass im Telefon misst den magnetischen Norden. Er weicht an den meisten Orten um einige Grad vom geografischen Norden ab. Metall, Magnete, magnetische Hüllen und Elektrogeräte stören zusätzlich. Halten Sie Abstand davon, kalibrieren Sie das iPhone mit einer Acht in der Luft und vergleichen Sie das Ergebnis, wenn möglich, mit einer Moschee.'),
  ('Braucht die App Internet?', 'Ja. Die App braucht eine Internetverbindung und den Zugriff auf Ihren Standort.'),
  ('Ist der Qibla-Kompass kostenlos?', 'Ja. Der Download ist kostenlos, und die App zeigt Werbung.'),
  ('Zeigt die App auch Gebetszeiten?', 'Nein. Dafür gibt es die App „Gebetszeiten & Ramadan 2027“ vom selben Entwickler. Auch sie hat einen Qibla-Kompass.')])

MECCA = ('Qibla Kompass: Mekka-Richtung mit grünem Pfeil', 'Einfacher Qibla-Finder für das iPhone: drehen, bis der Pfeil grün wird und das Telefon vibriert. Ein Bildschirm, kein Konto, kostenlos mit Werbung.',
 'Qibla Kompass: Mekka Richtung', 'Ein Bildschirm, ein Pfeil. Drehen Sie sich mit dem iPhone in der Hand: Wenn Sie zur Kaaba blicken, wird der Pfeil grün und das iPhone vibriert. So finden Sie die Richtung, ohne Zahlen abzulesen.',
 ['Der Pfeil wird grün, wenn Sie zur Qibla blicken', 'Im selben Moment vibriert das iPhone', 'Kaaba-Symbol auf dem Kompassring', 'Kein Konto und keine Einstellungen zum Lernen', 'Kostenlos, mit Werbung'],
 [('Wie finde ich mit dieser App die Qibla?', 'Erlauben Sie den Zugriff auf den Standort, halten Sie das iPhone waagerecht und drehen Sie sich langsam. Bleiben Sie stehen, wenn der Pfeil grün ist und das iPhone vibriert.'),
  ('Der Pfeil wird nicht grün. Was kann ich tun?', 'Nehmen Sie eine magnetische Hülle ab, gehen Sie weg von Metall und neigen Sie das iPhone einige Sekunden in alle Richtungen, um den Kompass zu kalibrieren. In Ländern östlich von Mekka, zum Beispiel Pakistan, Indien und Indonesien, bleibt der Pfeil der Version 1.0.4 dunkel und das iPhone vibriert nicht. Drehen Sie sich dort, bis das Kaaba-Symbol oben steht, oder nutzen Sie unsere andere App „Qibla Kompass: Gebetsrichtung“.'),
  ('Wie genau ist die Richtung?', 'Version 1.0.4 misst ab dem magnetischen Norden und gleicht den Unterschied zum geografischen Norden nicht aus. Er beträgt etwa 5 Grad in Berlin, 6 in Istanbul und 12 in New York. Der Pfeil ist bis zu 9 Grad auf jeder Seite grün. Unsere andere App „Qibla Kompass: Gebetsrichtung“ rechnet mit dem geografischen Norden.'),
  ('Warum fragt die App nach meinem Standort?', 'Die Richtung zur Kaaba ist an jedem Ort anders. Die App muss wissen, wo Sie stehen, um sie zu berechnen.'),
  ('Gibt es auch eine App mit der Qibla in Grad?', 'Ja, „Qibla Kompass: Gebetsrichtung“. Auf ihrer Seite stehen die Gradzahlen für Städte in Deutschland, Österreich und der Schweiz.')])

RADIO = ('Yagia Radio: Radio-App mit Song-Erkennung für iPhone', 'Live-Radio nach Land und Genre hören, den Namen des laufenden Songs finden, CarPlay nutzen und den Sleep-Timer stellen. Für iPhone und iPad.',
 'Yagia Radio: Live-Radio mit Song-Erkennung', 'Yagia Radio spielt die Internetstreams von mehr als 30.000 UKW- und AM-Sendern aus über 180 Ländern. Gefällt dir ein Song, findest du mit einem Tipp Titel und Interpret, ohne den Sender zu verlassen.',
 ['Sender nach Land und Genre durchsuchen', 'Songs im laufenden Radioprogramm erkennen', 'Unterstützt Apple CarPlay', 'Sleep-Timer, der den Stream beendet', 'Favoriten und schnelle Sendersuche'],
 [('Wie heißt das Lied, das gerade im Radio läuft?', 'Öffne den Sender in Yagia Radio und tippe auf die Taste für die Song-Erkennung. Die App hört den Stream mit und zeigt Titel und Interpret, wenn sie einen Treffer findet.'),
  ('Funktioniert Yagia Radio mit CarPlay?', 'Ja. Du kannst Sender auf dem CarPlay-Bildschirm auswählen und abspielen.'),
  ('Brauche ich Internet?', 'Ja. Die Sender kommen über WLAN oder mobile Daten. Die App nutzt keine UKW-Antenne.'),
  ('Kann das Radio nachts von selbst ausgehen?', 'Ja. Stell den Sleep-Timer, dann stoppt der Stream nach der gewählten Zeit.'),
  ('Ist Yagia Radio kostenlos?', 'Der Download ist kostenlos, und bei geöffneter App hörst du kostenlos mit Werbung. Yagia Radio Pro ist ein Abo, das sich automatisch verlängert. Es entfernt die Werbung und lässt das Radio im Hintergrund weiterlaufen. Den aktuellen Preis in deinem Land zeigt der App Store.')])

IPTV = ('IPTV Player für iPhone, iPad und Apple TV: M3U & Xtream', 'Eigene M3U-, M3U8- oder Xtream-Codes-Liste auf iPhone, iPad und Apple TV abspielen: Live-TV, Filme und Serien. Keine Sender enthalten.',
 'IPTV Player für M3U und Xtream Codes', 'IPTV Player öffnet die Playlist, die Sie schon haben. Fügen Sie einen M3U- oder M3U8-Link ein oder melden Sie sich mit Xtream-Codes-Daten an, und sehen Sie Ihre Live-Sender, Filme und Serien auf iPhone, iPad und Apple TV.',
 ['Öffnet M3U- und M3U8-Links und Xtream-Codes-Konten', 'Sortiert Ihre Liste in Live-TV, Filme und Serien', 'Speichert mehrere Playlists und wechselt zwischen ihnen', 'Suche und Favoriten für lange Senderlisten', 'Untertitel, Tonspuren und Wiedergabetempo', 'Sperre für Ihre Playlists mit Face ID oder Touch ID'],
 [('Sind im IPTV Player Sender enthalten?', 'Nein. Die App ist nur ein Player. Sie verkauft, hostet und liefert keine Sender, Filme oder Playlists. Nutzen Sie eine Playlist Ihres eigenen Anbieters, die Sie ansehen dürfen.'),
  ('Welche Playlist-Formate funktionieren?', 'M3U-Links, M3U8-Links und Xtream-Codes-Konten (Serveradresse, Benutzername und Passwort).'),
  ('Wie füge ich eine M3U-Liste hinzu?', 'Kopieren Sie den M3U-Link Ihres Anbieters, öffnen Sie die App und fügen Sie ihn ein. Bei Xtream Codes geben Sie Serveradresse, Benutzername und Passwort ein. Die App prüft den Link auf häufige Fehler wie überflüssige Leerzeichen.'),
  ('Läuft die App auf Apple TV?', 'Ja. Es gibt Versionen für iPhone, iPad und Apple TV. iPhone und iPad brauchen iOS 16 oder neuer.'), FREE])

TAFSIR = ('Koran-App für iPhone: lesen, hören, Tafsir öffnen', 'Den Koran nach Sure, Dschuz, Hizb oder Manzil lesen, ganze Suren anhören und den Tafsir zum Vers öffnen. Mit deutscher Übersetzung, für iPhone und iPad.',
 'Koran: Lesen, Hören & Tafsir', 'Die App öffnet den ganzen Koran auf iPhone und iPad: den arabischen Text mit einer Übersetzung Ihrer Wahl, die Rezitation des Rezitators, den Sie wählen, und den Tafsir zum Vers, den Sie gerade lesen.',
 ['Lesen nach Sure, Dschuz, Hizb oder Manzil oder direkt zu einem Vers', 'Liste der Verse mit Niederwerfung (Sadschda)', 'Textsuche und Weiterlesen an der letzten Stelle', 'Eine ganze Sure oder einen ganzen Dschuz anhören', '118 Übersetzungen in 48 Sprachen zur Auswahl (Stand Januar 2027)', 'Tafsir neben dem Vers', 'Bedienung auf Deutsch'],
 [('Wie lese ich den Koran mit deutscher Übersetzung auf dem iPhone?', 'Öffnen Sie eine Sure und wählen Sie in den Einstellungen eine deutsche Übersetzung. Arabischer Text und Übersetzung stehen dann Vers für Vers zusammen.'),
  ('Kann ich einen ganzen Dschuz anhören?', 'Ja. Wählen Sie den Dschuz und starten Sie die Rezitation. Sie können auch eine ganze Sure oder einen einzelnen Vers abspielen und den Rezitator wechseln.'),
  ('Gibt es den Tafsir auf Deutsch?', 'Nein. Der Tafsir ist zum Beispiel auf Arabisch, Englisch und Türkisch vorhanden, aber nicht auf Deutsch. Auf Deutsch gibt es die Übersetzung des Korans.'),
  ('Was ist der Unterschied zwischen Dschuz, Hizb und Manzil?', 'Alle drei teilen den Koran zum Lesen ein: 30 Dschuz, 60 Hizb (zwei je Dschuz) und 7 Manzil. Mit einem Dschuz am Tag lesen Sie den Koran in einem Monat, mit einem Manzil am Tag in einer Woche.'),
  ('Braucht die App Internet?', 'Ja. Texte, Rezitationen und Tafsir werden aus dem Internet geladen.'),
  ('Ist die App kostenlos?', 'Ja, mit Werbung. Ein optionales Abo entfernt die Werbung. Den aktuellen Preis in Ihrem Land zeigt der App Store.')])

WALL4K = ('Kunst-Hintergrundbilder für iPhone: Blumen und Gemälde', 'Über 12.800 Gemälde, Blumen und Landschaften als iPhone-Hintergrund, passend zugeschnitten. Jeden Tag 12 Bilder kostenlos, Suche nach Künstler.',
 'Kunst-Hintergrundbilder für den iPhone-Sperrbildschirm', 'Die App macht aus mehr als 12.800 Museumswerken Hintergrundbilder für das iPhone: Blumen, Landschaften und Gemälde von Künstlern wie Claude Monet und Vincent van Gogh. Jedes Bild wird genau auf die Größe deines Bildschirms zugeschnitten.',
 ['Über 12.800 Gemälde, Blumen, Landschaften, Tiere und Muster', 'Jeden Tag 12 Bilder kostenlos', 'Suche nach Künstler oder Titel, zum Beispiel Monet oder Van Gogh', 'Vorschau auf dem Sperrbildschirm mit Uhrzeit und Datum vor dem Sichern', 'Alle Favoriten an einem Ort'],
 [SETWALL] + PICTURES)

ANIME = ('Japanische Hintergrundbilder für iPhone: Ukiyo-e, Samurai', 'Ukiyo-e, Samurai, Kabuki, Wellen und Kirschblüten als iPhone-Hintergrund, auf deinen Bildschirm zugeschnitten. Jeden Tag 12 Bilder kostenlos.',
 'Japanische Kunst als iPhone-Hintergrundbild', 'Fast 600 japanische Werke von Künstlern wie Utagawa Hiroshige, Katsushika Hokusai und Ohara Koson, genau auf die Größe deines iPhone-Bildschirms zugeschnitten. Dazu kommen mehr als 12.800 weitere Gemälde und Drucke.',
 ['Ukiyo-e-Holzschnitte, Samurai, Kabuki-Schauspieler, Vögel und Blumen', 'Jeden Tag 12 Bilder kostenlos', 'Suche nach Künstler oder Titel, zum Beispiel Hiroshige', 'Vorschau auf dem Sperrbildschirm mit Uhrzeit und Datum', 'Alle Favoriten an einem Ort'],
 [('Was ist Ukiyo-e?', 'Ukiyo-e sind japanische Holzschnitte und Gemälde aus dem 17. bis 19. Jahrhundert. Sie zeigen Schauspieler, Samurai, Landschaften, Vögel und Blumen. Die bekanntesten Künstler sind Hokusai und Hiroshige.'), SETWALL] + PICTURES)

VIB2 = ('Starke Vibration: iPhone als Massagegerät, 16 Muster', 'Das iPhone wird zum handlichen Massagegerät: 16 Vibrationsmuster, ein Regler für das Tempo und ein eigener Rhythmus, den Sie per Fingerdruck aufnehmen.',
 'Starke Vibration: Massagegerät', 'Die App lässt Ihr iPhone ohne Pause in einem von 16 Mustern vibrieren. Das Tempo stellen Sie mit einem Regler ein. Oder Sie halten den Bildschirm gedrückt und nehmen einen eigenen Rhythmus auf.',
 ['16 fertige Vibrationsmuster', 'Regler für das Tempo', 'Eigenes Muster bis 15 Sekunden aufnehmen und sichern', 'Läuft auf dem iPhone mit iOS 15 oder neuer'],
 [('Wie lasse ich mein iPhone dauerhaft vibrieren?', 'Öffnen Sie die App, wählen Sie ein Muster und tippen Sie auf Start. Das iPhone vibriert, bis Sie es stoppen.'),
  ('Wie nehme ich ein eigenes Vibrationsmuster auf?', 'Halten Sie den Bildschirm für jede Vibration gedrückt und lassen Sie ihn für jede Pause los, bis zu 15 Sekunden lang. Sichern Sie danach das Muster.'),
  ('Warum vibriert mein iPhone nicht?', 'Prüfen Sie unter „Einstellungen“ > „Bedienungshilfen“ > „Tippen“, ob „Vibration“ eingeschaltet ist. Mit einer dicken Hülle fühlt sich die Vibration schwächer an.'),
  ('Ist die App ein Medizinprodukt?', 'Nein. Sie dient nur der Entspannung und behandelt keine Beschwerden.'),
  ('Was kostet die App?', 'Der Download ist kostenlos. In der App gibt es ein Wochen- oder Monatsabo. Den aktuellen Preis in Ihrem Land zeigt der App Store.')])
