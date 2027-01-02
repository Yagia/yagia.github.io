from qibla import TABLE, deg

FREE = ('L’app è gratis?', 'Il download è gratuito. Nell’app si può acquistare un abbonamento Premium facoltativo. L’App Store mostra il prezzo attuale nel tuo Paese.')
SETWALL = ('Come si cambia lo sfondo su iPhone?', 'Salva l’immagine in Foto. Poi apri Impostazioni, tocca Sfondo, tocca Aggiungi un nuovo sfondo, scegli Foto e seleziona l’immagine. iOS non permette a nessuna app di cambiare lo sfondo da sola.')
PICTURES = [
 ('L’app è gratis?', 'In parte. Sfogliare, cercare e salvare i preferiti è gratis, e ogni giorno puoi aprire, vedere in anteprima e salvare 12 immagini gratuitamente. Per tutte le altre serve l’abbonamento facoltativo. L’App Store mostra il prezzo attuale nel tuo Paese.'),
 ('Le immagini si adattano al mio iPhone?', 'Sì. L’app ritaglia ogni immagine alle dimensioni esatte in pixel del tuo iPhone, intorno al soggetto principale. Non devi ingrandire né spostare nulla.'),
 ('Da dove vengono le immagini?', 'Dalle collezioni ad accesso aperto del Cleveland Museum of Art (opere CC0) e della National Gallery of Art di Washington, che permettono l’uso libero di queste immagini. I musei non sono partner dell’app.'),
 ('Su quali dispositivi funziona?', 'Su iPhone e iPad con iOS 15 o successivi.')]

TABLE['it'] = ('Direzione della qibla per città', 'Città', 'Gradi dal nord', 'Direzione', 'I gradi si contano dal nord geografico in senso orario.', ['nord', 'nord-est', 'est', 'sud-est', 'sud', 'sud-ovest', 'ovest', 'nord-ovest'],
 {'Roma': (41.903, 12.496), 'Milano': (45.464, 9.190), 'Torino': (45.070, 7.687), 'Genova': (44.405, 8.946), 'Brescia': (45.541, 10.212), 'Venezia': (45.441, 12.316), 'Bologna': (44.494, 11.343), 'Firenze': (43.770, 11.256), 'Napoli': (40.852, 14.268), 'Bari': (41.117, 16.872), 'Palermo': (38.116, 13.361), 'Catania': (37.508, 15.083)})
QIBLA = ('Bussola Qibla per iPhone: la direzione della Mecca', 'Bussola qibla gratuita per iPhone e iPad: la direzione della Kaaba dalla tua posizione, una dua al giorno, tasbih digitale e gradi per 12 città italiane.', 'Bussola Qibla: Direzione Mecca',
 'Bussola Qibla mostra la direzione della Kaaba, alla Mecca, dal punto in cui ti trovi. L’app calcola l’angolo dalla tua posizione e mostra la Kaaba sulla bussola.',
 ['Bussola qibla in base alla tua posizione', 'Ogni giorno una dua dal Corano, con la traduzione', 'Tasbih digitale per il dhikr dopo la preghiera e per i tuoi dhikr', 'Notifiche con il versetto del giorno e promemoria per il dhikr', 'Gratis, con pubblicità. Non serve un account'],
 [('Come trovo la qibla con l’iPhone?', 'Apri Bussola Qibla e consenti l’accesso alla posizione. Tieni l’iPhone in orizzontale, parallelo al pavimento, e girati finché la freccia non punta verso la Kaaba. A quel punto il lato superiore del telefono indica la qibla.'),
  ('In che direzione è la Mecca dall’Italia?', f'Verso sud-est. Rispetto al nord geografico la qibla è a circa {deg("it", "Roma")}° da Roma, {deg("it", "Milano")}° da Milano, {deg("it", "Torino")}° da Torino e {deg("it", "Napoli")}° da Napoli.'),
  ('Perché due app della qibla indicano direzioni un po’ diverse?', 'La bussola del telefono misura il nord magnetico, che in quasi tutti i luoghi è diverso di qualche grado dal nord geografico. Metallo, magneti, custodie magnetiche e apparecchi elettrici aggiungono altri errori. Tieni lontano il telefono, calibralo muovendolo a forma di 8 e, se puoi, confronta il risultato con una moschea.'),
  ('L’app ha bisogno di Internet?', 'Sì. Servono una connessione a Internet e l’accesso alla posizione.'),
  ('Bussola Qibla è gratis?', 'Sì. Il download è gratuito e l’app mostra pubblicità.'),
  ('L’app mostra gli orari delle preghiere?', 'No. Per gli orari c’è l’app «Preghiera Islam: Orari, Corano» dello stesso sviluppatore, che ha anche una bussola qibla.')])

MECCA = ('Bussola Qibla: freccia verde verso la Mecca su iPhone', 'Trova la qibla con l’iPhone: girati finché la freccia non diventa verde e il telefono vibra. Una sola schermata, senza account, gratis con pubblicità.',
 'Bussola Qibla: Trova Mecca', 'Una schermata, una freccia. Girati con il telefono in mano: quando sei rivolto verso la Kaaba, la freccia diventa verde e il telefono vibra. Così trovi la direzione senza leggere numeri.',
 ['La freccia diventa verde quando sei rivolto verso la qibla', 'Il telefono vibra nello stesso momento', 'Simbolo della Kaaba sull’anello della bussola', 'Nessun account e nessuna impostazione da imparare', 'Gratis, con pubblicità'],
 [('Come trovo la qibla con questa app?', 'Consenti l’accesso alla posizione, tieni il telefono in orizzontale e girati lentamente. Fermati quando la freccia è verde e il telefono vibra.'),
  ('La freccia non diventa verde. Cosa posso fare?', 'Togli la custodia magnetica, allontanati dal metallo e inclina il telefono in tutte le direzioni per qualche secondo per calibrare la bussola. Nei Paesi a est della Mecca, come Pakistan, India e Indonesia, la freccia della versione 1.0.4 resta scura e il telefono non vibra. In quel caso girati finché il simbolo della Kaaba non è in alto, oppure usa l’altra nostra app, Bussola Qibla: Direzione Mecca.'),
  ('Quanto è precisa la direzione?', 'La versione 1.0.4 misura dal nord magnetico e non corregge la differenza con il nord geografico. Questa differenza è di circa 2 gradi a Parigi, 6 a Istanbul e 12 a New York. La freccia resta verde fino a 9 gradi per lato. L’altra nostra app, Bussola Qibla: Direzione Mecca, usa il nord geografico.'),
  ('Perché l’app chiede la mia posizione?', 'La direzione della Kaaba cambia da luogo a luogo. L’app deve sapere dove ti trovi per calcolarla.'),
  ('C’è un’app che mostra anche la qibla in gradi?', 'Sì, Bussola Qibla: Direzione Mecca. La sua pagina riporta i gradi per 12 città italiane.')])

RADIO = ('Yagia Radio: ascolta la radio e scopri il titolo', 'Radio FM e AM in diretta per Paese e genere. Scopri il titolo della canzone in onda, usa CarPlay e il timer di spegnimento. Per iPhone e iPad.',
 'Yagia Radio: radio in diretta che riconosce le canzoni', 'Yagia Radio riproduce via Internet più di 30.000 stazioni FM e AM di oltre 180 Paesi. Ti piace una canzone? Con un tocco ne scopri titolo e artista senza lasciare la stazione.',
 ['Stazioni divise per Paese e per genere', 'Riconoscimento delle canzoni nella radio in diretta', 'Compatibile con Apple CarPlay', 'Timer che spegne la radio', 'Preferiti e ricerca veloce delle stazioni'],
 [('Come scopro che canzone passa alla radio?', 'Apri la stazione in Yagia Radio e tocca il pulsante per riconoscere la canzone. L’app ascolta la diretta e mostra titolo e artista quando trova una corrispondenza.'),
  ('Yagia Radio funziona con CarPlay?', 'Sì. Puoi sfogliare e ascoltare le stazioni dallo schermo di CarPlay.'),
  ('Serve Internet?', 'Sì. Le stazioni arrivano via Internet, con il Wi-Fi o i dati mobili. L’app non usa un’antenna FM.'),
  ('La radio può spegnersi da sola di notte?', 'Sì. Imposta il timer e la radio si ferma dopo il tempo che hai scelto.'),
  ('Yagia Radio è gratis?', 'Il download è gratuito e con l’app aperta ascolti gratis, con pubblicità. Yagia Radio Pro è un abbonamento con rinnovo automatico che toglie la pubblicità e fa continuare la radio in background. L’App Store mostra il prezzo attuale nel tuo Paese.')])

IPTV = ('Lettore IPTV per iPhone, iPad e Apple TV: M3U e Xtream', 'Apri la tua lista M3U, M3U8 o Xtream Codes su iPhone, iPad e Apple TV: TV in diretta, film e serie in un solo lettore. Nessun canale incluso.',
 'Lettore IPTV per liste M3U e Xtream Codes', 'IPTV Player apre la lista che hai già. Incolla un link M3U o M3U8, oppure accedi con i dati Xtream Codes, e guarda i tuoi canali in diretta, i film e le serie su iPhone, iPad e Apple TV.',
 ['Apre link M3U e M3U8 e account Xtream Codes', 'Divide la lista in TV in diretta, Film e Serie', 'Salva più liste e passa dall’una all’altra', 'Ricerca e preferiti per le liste lunghe', 'Sottotitoli, tracce audio e velocità di riproduzione', 'Blocco delle liste con Face ID o Touch ID'],
 [('IPTV Player include canali TV?', 'No. L’app è solo un lettore. Non vende, non ospita e non fornisce canali, film o liste. Usa una lista del tuo fornitore che hai il permesso di guardare.'),
  ('Quali formati di lista funzionano?', 'Link M3U, link M3U8 e account Xtream Codes (indirizzo del server, nome utente e password).'),
  ('Come aggiungo una lista M3U?', 'Copia il link M3U del tuo fornitore, apri l’app e incollalo. Per Xtream Codes inserisci indirizzo del server, nome utente e password. L’app controlla gli errori più comuni nel link, come gli spazi di troppo.'),
  ('Funziona su Apple TV?', 'Sì. Ci sono versioni per iPhone, iPad e Apple TV. Su iPhone e iPad serve iOS 16 o successivo.'), FREE])

TAFSIR = ('App del Corano per iPhone: leggere, ascoltare, tafsir', 'Leggi il Corano per sura, juz, hizb o manzil, ascolta sure intere e apri il tafsir di un versetto. In italiano, per iPhone e iPad.',
 'Corano: Leggi, Ascolta & Tafsir', 'L’app apre tutto il Corano su iPhone e iPad: il testo arabo con la traduzione che scegli, la recitazione del recitatore che preferisci e il tafsir del versetto che stai leggendo.',
 ['Lettura per sura, juz, hizb o manzil, oppure direttamente a un versetto', 'Elenco dei versetti della prosternazione (sajda)', 'Ricerca nel testo e ripresa da dove ti eri fermato', 'Ascolto di una sura o di un juz per intero', '118 traduzioni in 48 lingue tra cui scegliere (gennaio 2027)', 'Tafsir accanto al versetto', 'App in italiano'],
 [('Come leggo il Corano in italiano su iPhone?', 'Apri una sura e scegli una traduzione italiana nelle impostazioni. Il testo arabo e la traduzione compaiono insieme, versetto per versetto.'),
  ('Posso ascoltare un juz intero?', 'Sì. Scegli il juz e avvia la recitazione. Puoi ascoltare anche una sura intera o un solo versetto, e cambiare recitatore.'),
  ('C’è il tafsir in italiano?', 'Sì. Apri il tafsir di un versetto e scegli l’edizione italiana dall’elenco. All’inizio l’app mostra un’edizione in inglese.'),
  ('Che differenza c’è tra juz, hizb e manzil?', 'Sono modi di dividere il Corano per la lettura: 30 juz, 60 hizb (due per ogni juz) e 7 manzil. Con un juz al giorno si finisce il Corano in un mese, con un manzil al giorno in una settimana.'),
  ('L’app ha bisogno di Internet?', 'Sì. Testi, recitazioni e tafsir si caricano da Internet.'),
  ('L’app è gratis?', 'Sì, con pubblicità. Un abbonamento facoltativo toglie la pubblicità. L’App Store mostra il prezzo attuale nel tuo Paese.')])

WALL4K = ('Sfondi d’arte per iPhone: fiori, paesaggi e quadri in HD', 'Oltre 12.800 quadri, fiori e paesaggi come sfondi per iPhone, ritagliati per il tuo schermo. 12 immagini gratis ogni giorno e ricerca per artista.',
 'Sfondi d’arte per la schermata di blocco dell’iPhone', 'L’app trasforma più di 12.800 opere da museo in sfondi per iPhone: fiori, paesaggi e quadri di artisti come Claude Monet e Vincent van Gogh. Ogni immagine è ritagliata alle dimensioni esatte del tuo schermo.',
 ['Oltre 12.800 quadri, fiori, paesaggi, animali e motivi', '12 immagini gratis ogni giorno', 'Ricerca per artista o titolo, per esempio Monet o Van Gogh', 'Anteprima della schermata di blocco con ora e data prima di salvare', 'Preferiti raccolti in un solo posto'],
 [SETWALL] + PICTURES)

ANIME = ('Sfondi giapponesi per iPhone: ukiyo-e, samurai e sakura', 'Stampe ukiyo-e, samurai, kabuki, onde e ciliegi in fiore come sfondi per iPhone, su misura per il tuo schermo. 12 immagini gratis ogni giorno.',
 'Sfondi di arte giapponese per iPhone', 'Quasi 600 opere giapponesi di artisti come Utagawa Hiroshige, Katsushika Hokusai e Ohara Koson, ritagliate alle dimensioni esatte dello schermo del tuo iPhone. L’app contiene anche più di 12.800 altri quadri e stampe.',
 ['Stampe ukiyo-e, samurai, attori kabuki, uccelli e fiori', '12 immagini gratis ogni giorno', 'Ricerca per artista o titolo, per esempio Hiroshige', 'Anteprima della schermata di blocco con ora e data', 'Preferiti raccolti in un solo posto'],
 [('Che cos’è l’ukiyo-e?', 'Gli ukiyo-e sono stampe su legno e dipinti giapponesi dal XVII al XIX secolo. Mostrano attori, samurai, paesaggi, uccelli e fiori. Hokusai e Hiroshige sono gli artisti più conosciuti.'), SETWALL] + PICTURES)

VIB2 = ('Massaggiatore a vibrazione forte per iPhone: 16 ritmi', 'L’iPhone diventa un massaggiatore da tenere in mano: 16 ritmi di vibrazione, un cursore per la velocità e un ritmo tuo, registrato premendo lo schermo.',
 'Massaggiatore: Vibrazione Forte', 'L’app fa vibrare l’iPhone senza interruzioni con uno dei suoi 16 ritmi. Regola la velocità con un cursore oppure tieni premuto lo schermo per registrare un ritmo tuo.',
 ['16 ritmi di vibrazione già pronti', 'Cursore per la velocità', 'Registra e salva un tuo ritmo fino a 15 secondi', 'Funziona su iPhone con iOS 15 o successivi'],
 [('Come faccio a far vibrare l’iPhone senza sosta?', 'Apri l’app, scegli un ritmo e premi il pulsante di avvio. Il telefono vibra finché non lo fermi.'),
  ('Come registro un mio ritmo di vibrazione?', 'Tieni premuto lo schermo per ogni vibrazione e lascialo per ogni pausa, per un massimo di 15 secondi. Poi salva il ritmo.'),
  ('Perché il mio iPhone non vibra?', 'Controlla in Impostazioni > Accessibilità > Tocco che Vibrazione sia attiva. Una custodia spessa rende la vibrazione più debole.'),
  ('È un dispositivo medico?', 'No. Serve solo a rilassarsi e non cura nessun disturbo.'),
  ('Quanto costa?', 'Il download è gratuito. Nell’app si può acquistare un abbonamento settimanale o mensile. L’App Store mostra il prezzo attuale nel tuo Paese.')])
