"""Every app by topic, for the home page and /apps/. A str is the slug of an app in build.py; a tuple is an app with a site of its own: name, url, icon, one line."""
GROUPS = [
('Study and focus', [('MOLO', 'https://molostudy.com/', 'molo', 'A virtual study room in the browser and on Google Play: take a desk, start a Pomodoro and study with others. No camera.')]),
('Exams', [
 ('Bestanden', 'https://bestanden-app.web.app/', 'bestanden', 'The German citizenship test (Einbürgerungstest) with all 460 official questions and translations.'),
 ('Passerelle', 'https://passerelle-civique.web.app/', 'passerelle', 'The French civic exam (examen civique) for a residence permit or naturalisation, with practice exams.'),
 ('Albion', 'https://albion-app.web.app/', 'albion', 'The Life in the UK test, chapter by chapter, with practice tests.'),
 ('Dashline', 'https://dashline.web.app/', 'dashline', 'The written driver’s permit test for ten U.S. states and Ontario’s G1, in English and Spanish.')]),
('Work and home', [
 ('Mappe', 'https://mappe-bewerbung.web.app/', 'mappe', 'German job applications: cover page, letter, CV and attachments in one PDF.'),
 ('Chefonomy', 'https://chefonomy.web.app/', 'chefonomy', 'An AI meal planner that plans the week around your grocery budget.'),
 ('Klarbeleg', '/klarbeleg/', 'klarbeleg', 'Opens German e-invoices (XRechnung, ZUGFeRD) as readable invoices.'),
 ('Zählgut', 'https://zaehlwerk-app.web.app/', 'zaehlgut', 'Meter readings by camera, with an early warning before a back payment. In German.'), 'kranq']),
('Prayer, Quran and Bible', ['ramadan-prayer-times', 'qibla-compass', 'mecca-finder', 'quran-tafsir', 'holy-quran-english', 'kuran-meali', 'patmos-bible']),
('Radio, TV and film', ['yagia-radio', 'iptv-player', 'sinefilm', 'haberkopter']),
('Sport', [
 ('Good Arrows', 'https://goodarrows.web.app/', 'good-arrows', 'A darts scorer without ads that shows the checkout for every score.'),
 ('Volleo', 'https://volleo.web.app/', 'volleo', 'Keeps the score of padel, pickleball and tennis from the Apple Watch.')]),
('Health', [('SuppTempo', '/supptempo/', 'supptempo', 'Shows when to take each supplement and what to keep hours apart, with the source of every rule. Coming soon to the App Store.')]),
('For your phone', ['wallpapers-4k', 'anime-wallpaper', 'vibrator', 'vibration-massager'])]
