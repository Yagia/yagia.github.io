# Problem → solution promos (Quickcut style)

Template = `src/promo/Promo1.tsx`. Two recurring characters: **Emre** (young, green jacket; voice Emir Berat
`cPlDLyczZI3DeWQCtdoq`) and **Hakan abi** (older, beard; voice Levent `PiEdVi5i1zpJTRJjBaSA`), occasionally others.
Each is ~30-35 s:

1. A relatable problem told as a short scene (5-15 s).
2. The punch (the missed moment).
3. The app solves it (real screenshot on a three.js phone).
4. A pitch closing with "iOS ve Android'de ücretsiz, link profilde. Daha fazlası için takip etmeyi unutmayın!"

Only show features the app really has: vakitler + geri sayım, vakit bildirimi, Kıble, Zikirmatik, Namaz Takibi (🔥 seri),
Dini Günler geri sayımı, Zekât hesaplayıcı, ana ekran widget'ı, Günün Ayeti, Kur'an-ı Kerim, Camiler.

| # | id | Problem (hook line) | Solution in the app |
|---|----|---------------------|---------------------|
| 1 | promo1-ikindi ✅ | "Toplantı uzadı, ikindi kaçtı." | Ana ekranda sıradaki namaza kalan süre + vakitten önce bildirim |
| 2 | promo2-kible | Otel odası, seccade elde: "Kıble ne taraf ya?" Emre telefonu çevirip duruyor | Kıble pusulası: ok döner, yeşile döner |
| 3 | promo3-sahur | "Saat kaç? İmsak geçti mi?!" Alarm yanlış kurulmuş | 30 günlük imsakiye + imsak bildirimi |
| 4 | promo4-seri | "Bu hafta kaç vakit kıldım ki?" Hakan abi sayamıyor | Namaz Takibi: işaretle, 🔥 7 gün seri |
| 5 | promo5-kandil | Annesi arıyor: "Oğlum bu gece kandil, unuttun mu?" | Dini Günler: Regaib Kandili · X gün kaldı |
| 6 | promo6-zikir | Tesbih koptu / sayıyı şaşırdı: "33 müydü, 34 mü?" | Zikirmatik: dokun, say, titreşim |
| 7 | promo7-zekat | "Altın, döviz, hesap… zekâtım ne kadar?" | Zekât hesaplayıcı |
| 8 | promo8-cami | Yeni şehir, cuma saati yaklaşıyor: "En yakın cami nerede?" | Camiler: yakındaki camiler |
| 9 | promo9-widget | Her seferinde uygulama aç, kilidi aç… | Ana ekran widget'ı: vakit tek bakışta |
| 10 | promo10-ayet | "Her gün bir ayet okumak istiyorum ama nereden başlasam?" | Günün Ayeti + Kur'an-ı Kerim |

Status: waiting for the user's approval of promo 1's quality before building 2-10 (Dec 9, 2026).
Voice: ElevenLabs credits reset ~Dec 16; until then Gemini (`gtts`, two voices e.g. Puck/Charon) if the key is set.
