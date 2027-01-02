"""Ramadan 2027 timetables by country, from the app's own calculation (store/ramadan2027.json)."""
import datetime, json, os
D = json.load(open(os.path.join(os.path.dirname(__file__), 'store/ramadan2027.json'), encoding='utf-8'))['places']
AR = {'Cairo':'القاهرة','Alexandria':'الإسكندرية','Giza':'الجيزة','Mansoura':'المنصورة','Asyut':'أسيوط','Aswan':'أسوان','Algiers':'الجزائر العاصمة','Oran':'وهران','Constantine':'قسنطينة','Annaba':'عنابة','Setif':'سطيف','Batna':'باتنة','Makkah':'مكة المكرمة','Madinah':'المدينة المنورة','Riyadh':'الرياض','Jeddah':'جدة','Dammam':'الدمام','Tabuk':'تبوك','Baghdad':'بغداد','Mosul':'الموصل','Basra':'البصرة','Najaf':'النجف'}
DAYS = {'ar':['الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت','الأحد'],'ms':['Isnin','Selasa','Rabu','Khamis','Jumaat','Sabtu','Ahad'],'en':['Mon','Tue','Wed','Thu','Fri','Sat','Sun']}
MONTHS = {'ar':{2:'فبراير',3:'مارس'},'ms':{2:'Feb',3:'Mac'},'en':{2:'Feb',3:'Mar'}}
# Fajr and iftar come first so that both fit on a phone without scrolling sideways.
COLS = {'ar':['رمضان','اليوم','الفجر','الإفطار (المغرب)','الشروق','الظهر','العصر','العشاء'],'ms':['Ramadan','Hari','Imsak','Subuh','Berbuka (Maghrib)','Syuruk','Zohor','Asar','Isyak'],'en':['Ramadan','Day','Fajr','Iftar (Maghrib)','Sunrise','Dhuhr','Asr','Isha']}
# slug, language, country in the page's language, title, description, source sentence, who announces, extra question
C = {
'EG': ('egypt','ar','مصر','إمساكية رمضان 2027 في مصر: القاهرة والإسكندرية ومدن أخرى','مواعيد الفجر والإفطار لكل أيام رمضان 1448 (2027) في القاهرة والإسكندرية والجيزة والمنصورة وأسيوط وأسوان، بطريقة الهيئة المصرية العامة للمساحة.',
 'حُسبت الأوقات بطريقة الهيئة المصرية العامة للمساحة: الفجر عند 19.5 درجة والعشاء عند 17.5 درجة تحت الأفق.','تعلن دار الإفتاء المصرية بداية رمضان بعد رؤية الهلال مساء 7 فبراير 2027.',
 ('هل الإمساك قبل الفجر بعشر دقائق؟','تطبع بعض الإمساكيات وقتًا للإمساك قبل الفجر بنحو 10 دقائق على سبيل الاحتياط. يبدأ الصوم عند أذان الفجر، وهو الوقت المذكور في الجدول.')),
'DZ': ('algeria','ar','الجزائر','إمساكية رمضان 2027 في الجزائر: العاصمة ووهران وقسنطينة','مواعيد الفجر والإفطار لكل أيام رمضان 1448 (2027) في الجزائر العاصمة ووهران وقسنطينة وعنابة وسطيف وباتنة، من رزنامة وزارة الشؤون الدينية والأوقاف.',
 'تتبع الأوقات رزنامة وزارة الشؤون الدينية والأوقاف لسنة 1448 لمدينة الجزائر، مع فروق الولايات.','تعلن وزارة الشؤون الدينية والأوقاف بداية رمضان ليلة الشك، مساء 7 فبراير 2027.',
 ('لماذا يختلف وقت الإفطار بين وهران وعنابة؟','تقع عنابة شرق البلاد فتغرب فيها الشمس قبل وهران بأكثر من نصف ساعة، لذلك لكل ولاية وقتها.')),
'SA': ('saudi-arabia','ar','السعودية','إمساكية رمضان 1448 (2027) في السعودية: مكة والرياض وجدة','مواعيد الفجر والإفطار لكل أيام رمضان 2027 في مكة المكرمة والمدينة المنورة والرياض وجدة والدمام وتبوك، وفق قواعد تقويم أم القرى.',
 'حُسبت الأوقات وفق قواعد تقويم أم القرى: الفجر عند 18.5 درجة، والعشاء بعد المغرب بساعتين في رمضان.','تعلن المحكمة العليا بداية رمضان بعد تحري الهلال مساء 7 فبراير 2027.',
 ('لماذا يتأخر العشاء في رمضان في السعودية؟','يؤخر تقويم أم القرى العشاء في رمضان إلى 120 دقيقة بعد المغرب، بدلًا من 90 دقيقة في بقية السنة.')),
'IQ': ('iraq','ar','العراق','إمساكية رمضان 2027 في العراق: بغداد والموصل والبصرة والنجف','مواعيد الفجر والإفطار لكل أيام رمضان 1448 (2027) في بغداد والموصل والبصرة والنجف، بحسب الجهة المتبعة في كل منطقة.',
 'أوقات بغداد والموصل مضبوطة على جدول ديوان الوقف السني، وأوقات البصرة والنجف وفق قاعدة مكتب السيد السيستاني في النجف.','يعلن ديوان الوقف السني ومكتب المرجعية في النجف بداية رمضان كلٌّ لأتباعه بعد رؤية الهلال.',
 ('لماذا يختلف وقت المغرب في النجف عن بغداد؟','في الجدول المتبع في النجف والبصرة يدخل المغرب بعد زوال الحمرة المشرقية، أي بعد غروب الشمس بدقائق. لذلك يتأخر الإفطار قليلًا.')),
'MY': ('malaysia','ms','Malaysia','Jadual imsak dan berbuka puasa Ramadan 2027 Malaysia','Waktu imsak, Subuh dan berbuka untuk 30 hari Ramadan 1448H / 2027 di Kuala Lumpur, Johor Bahru, George Town, Kota Bharu, Kuching dan Kota Kinabalu.',
 'Waktu dikira dengan kaedah JAKIM (Subuh dan Isyak 18 darjah) dan imsak 10 minit sebelum Subuh. Waktu rasmi mengikut zon ada di portal e-Solat JAKIM; perbezaan satu dua minit boleh berlaku.','Tarikh rasmi diumumkan oleh Penyimpan Mohor Besar Raja-Raja selepas melihat anak bulan.',
 ('Bila waktu imsak?','Imsak ialah 10 minit sebelum Subuh dalam jadual JAKIM. Puasa bermula apabila masuk waktu Subuh.')),
'NG': ('nigeria','en','Nigeria','Ramadan 2027 timetable for Nigeria: Lagos, Abuja, Kano','Suhoor and iftar times for all 30 days of Ramadan 2027 (1448 AH) in Lagos, Abuja, Kano, Kaduna, Ibadan and Maiduguri. Full tables for each city.',
 'Times are calculated with the Muslim World League method: Fajr at 18 degrees and Isha at 17 degrees below the horizon. Your mosque may use another method, so its Fajr can differ by a few minutes.','The Sultan of Sokoto announces the start of Ramadan after the moon is sighted.',
 ('Why is iftar in Maiduguri earlier than in Lagos?','Maiduguri lies about 1,100 km further east, so the sun sets there earlier although the whole country uses one clock.')),
'GH': ('ghana','en','Ghana','Ramadan 2027 timetable for Ghana: Accra, Kumasi, Tamale','Suhoor and iftar times for all 30 days of Ramadan 2027 (1448 AH) in Accra, Kumasi and Tamale. Full tables for each city.',
 'Times are calculated with the Muslim World League method: Fajr at 18 degrees and Isha at 17 degrees below the horizon. Your mosque may use another method, so its Fajr can differ by a few minutes.','The Office of the National Chief Imam announces the start of Ramadan after the moon is sighted.',
 ('Is the fasting time the same across Ghana?','Almost. Accra, Kumasi and Tamale differ by a few minutes, so use the table of the nearest city.')),
'KE': ('kenya','en','Kenya','Ramadan 2027 timetable for Kenya: Nairobi, Mombasa, Garissa','Suhoor and iftar times for all 30 days of Ramadan 2027 (1448 AH) in Nairobi, Mombasa and Garissa. Full tables for each city.',
 'Times are calculated with the Muslim World League method: Fajr at 18 degrees and Isha at 17 degrees below the horizon. Your mosque may use another method, so its Fajr can differ by a few minutes.','The Chief Kadhi of Kenya announces the start of Ramadan after the moon is sighted.',
 ('Why does the fasting time hardly change during the month in Kenya?','Kenya lies on the equator. Day length stays close to 12 hours all year, so the tables move by only a few minutes.')),
# Written for readers with a 12-hour clock. 'late': the country may begin a day after Saudi Arabia, so its table has 31 days and no day numbers.
'PK': ('pakistan','en','Pakistan','Ramadan 2027 sehri and iftar times: Karachi, Lahore, Islamabad','Sehri and iftar times for every day of Ramadan 2027 (1448 AH) in Karachi, Lahore, Islamabad, Peshawar, Faisalabad, Multan and Quetta. One table per city.',
 'Fajr and Isha are calculated with the sun 18 degrees below the horizon and Asr by the Hanafi rule, as Jamia Uloom-ul-Islamia Banuri Town in Karachi does. Sehri ends when Fajr begins. Fajr is rounded down and iftar up to the full minute, so the app can show a minute more or less.','The Central Ruet-e-Hilal Committee announces the first day after the moon sighting on the evening of 7 February.',
 ('Why is iftar in Lahore earlier than in Karachi?','Lahore lies further east, so the sun sets there about 40 minutes earlier in February. The whole country uses one clock, so use the table of your own city.')),
'IN': ('india','en','India','Ramadan 2027 sehri and iftar times: Delhi, Mumbai, Hyderabad','Sehri and iftar times for every day of Ramadan 2027 (1448 AH) in Delhi, Mumbai, Hyderabad, Kolkata, Bengaluru and Lucknow. One table per city.',
 'Fajr and Isha are calculated with the sun 18 degrees below the horizon and Asr by the Hanafi rule. There is no single timetable for India: where mosques follow the Shafi\'i rule, Asr is earlier. Many districts of Kerala follow sheets of their own.','Local moon committees announce the first day after the moon sighting on the evening of 7 February.',
 ('Why is iftar in Kolkata so much earlier than in Mumbai?','Kolkata lies about 1,650 km further east, so the sun sets there more than an hour earlier, although both cities use the same clock.')),
'US': ('united-states','en','the United States','Ramadan 2027 timetable USA: New York, Chicago, Houston','Suhoor and iftar times for all 30 days of Ramadan 2027 (1448 AH) in New York, Chicago, Houston, Los Angeles, Dearborn, Dallas and Washington, D.C.',
 'Fajr and Isha are calculated with the sun 15 degrees below the horizon, a method widely used in North America. A mosque that uses 18 degrees has an earlier Fajr, by about 16 minutes in New York and 14 in Houston. If yours does, stop eating at its time. Iftar is the same in both. Fajr is rounded down and iftar up to the full minute, so the app can show a minute more or less.','Some mosques follow a calculated calendar, others wait for the moon sighting on the evening of 7 February, so ask yours.',
 ('Does the clock change during Ramadan 2027 in the United States?','No. Daylight saving time begins on Sunday, 14 March 2027, after Ramadan has ended.')),
'CA': ('canada','en','Canada','Ramadan 2027 timetable Canada: Toronto, Montreal, Vancouver','Suhoor and iftar times for all 30 days of Ramadan 2027 (1448 AH) in Toronto, Montreal, Ottawa, Calgary, Edmonton and Vancouver, with the new clocks in the west.',
 'Fajr and Isha are calculated with the sun 15 degrees below the horizon, a method widely used in North America. Some large mosques print tables of their own with an earlier Fajr: at 18 degrees it is about 17 minutes earlier in Toronto and 20 in Edmonton. If yours does, stop eating at its time. Iftar hardly differs. Fajr is rounded down and iftar up to the full minute, so the app can show a minute more or less.','Some mosques follow a calculated calendar, others wait for the moon sighting on the evening of 7 February, so ask yours.',
 ('Why is iftar in Vancouver, Calgary and Edmonton an hour later than in older timetables?','British Columbia and Alberta stopped changing their clocks in 2026 and now stay on daylight time all year. Timetables made for the old winter clock show every prayer one hour too early. The tables on this page use the new clock.')),
}
LATE, AMPM = {'PK', 'IN'}, {'PK', 'IN', 'US', 'CA'}
T = {
 'ar': dict(start='أول أيام الصيام المتوقع في {c} هو الاثنين 8 فبراير 2027 (1 رمضان 1448).', dur='في {city} يمتد صيام اليوم الأول {a}، من الفجر {f} إلى المغرب {m}. وفي اليوم الثلاثين يصل إلى {b}.', src='كيف حُسبت الأوقات', faq='أسئلة وأجوبة', eid=('متى عيد الفطر 2027؟','يكون العيد الثلاثاء 9 مارس 2027 إذا كان الشهر 29 يومًا، والأربعاء 10 مارس إذا كان 30 يومًا. الجدول يعرض 30 يومًا.'), when='متى يبدأ رمضان 2027 في {c}؟', app='هذه الأوقات من تطبيق «رمضان 2027: مواقيت الصلاة» لأجهزة iPhone. يعرض التطبيق العد التنازلي للإفطار والسحور ويرسل التنبيهات لمدينتك، وتبقى الأوقات المحفوظة متاحة بدون إنترنت.', more='دول أخرى', hm='{h} ساعة و{m} دقيقة', btn='التنزيل من App Store'),
 'ms': dict(start='Hari pertama puasa di {c} dijangka Isnin, 8 Februari 2027 (1 Ramadan 1448H).', dur='Di {city}, puasa hari pertama selama {a}, dari Subuh {f} hingga Maghrib {m}. Pada hari ke-30 tempohnya {b}.', src='Cara waktu dikira', faq='Soal jawab', eid=('Bila Hari Raya Aidilfitri 2027?','Selasa, 9 Mac 2027 jika Ramadan 29 hari, atau Rabu, 10 Mac jika 30 hari. Jadual ini memaparkan 30 hari.'), when='Bila puasa 2027 bermula di {c}?', app='Waktu ini datang daripada aplikasi iPhone "Ramadan 2027: Waktu Solat". Aplikasi memaparkan kiraan detik ke waktu berbuka dan menghantar peringatan untuk lokasi anda. Waktu yang disimpan boleh dilihat tanpa internet.', more='Negara lain', hm='{h} jam {m} minit', btn='Muat turun di App Store'),
 'en': dict(start='The first fasting day in {c} is expected to be Monday, 8 February 2027 (1 Ramadan 1448).', dur='In {city} the first fast lasts {a}, from Fajr at {f} to Maghrib at {m}. On day 30 it lasts {b}.', src='How the times are calculated', faq='Questions and answers', eid=('When is Eid al-Fitr 2027?','Tuesday, 9 March 2027 if Ramadan has 29 days, or Wednesday, 10 March if it has 30. The tables show 30 days.'), when='When does Ramadan 2027 start in {c}?', app='These times come from the iPhone app Ramadan 2027: Prayer Times. The app counts down to iftar and suhoor, sends reminders for your own location and shows saved times without internet.', more='Other countries', hm='{h} h {m} min', btn='Download on the App Store'),
}
mn = lambda s: int(s[:2]) * 60 + int(s[3:])
clock = lambda n: f'{n // 60:02d}:{n % 60:02d}'
half = lambda s: f'{(int(s[:2]) + 11) % 12 + 1}:{s[3:]} {"am" if int(s[:2]) < 12 else "pm"}'
START_LATE = 'Fasting in {c} is expected to begin on Monday, 8 February or Tuesday, 9 February 2027 (1 Ramadan 1448), depending on the moon.'
EID_LATE = ('When is Eid al-Fitr 2027 in {c}?', 'Most likely Wednesday, 10 March 2027. At sunset on 8 March the new moon is only a few hours old, too young to be seen. If fasting begins on 9 February and the moon is not seen on 9 March either, Eid is Thursday, 11 March.')
DUR_LATE = 'In {city} the fast on 8 February lasts {a}, from Fajr at {f} to Maghrib at {m}. On 10 March it lasts {b}. Go by the date in the table, whichever day your mosque begins.'

def country_pages(e):
    """Yields (path, language, title, description, html body, questions)."""
    for cc, (slug, l, name, title, desc, src, who, extra) in C.items():
        t = T[l]; places = [p for p in D if p['cc'] == cc]; city = lambda p: AR[p['city']] if l == 'ar' else p['city']
        span = lambda r: t['hm'].format(h=(mn(r[5]) - mn(r[1])) // 60, m=(mn(r[5]) - mn(r[1])) % 60)
        first, last = places[0]['rows'][0], places[0]['rows'][-1]
        late, show = cc in LATE, half if cc in AMPM else str
        start = (START_LATE if late else t['start']).format(c=name) + ' ' + who
        faq = [(t['when'].format(c=name), start), (EID_LATE[0].format(c=name), EID_LATE[1]) if late else t['eid'], extra]
        b = f'<h1>{e(title)}</h1>\n<p class="lead">{e(start)}</p>\n<p>{e((DUR_LATE if late else t["dur"]).format(city=city(places[0]), a=span(first), f=show(first[1]), m=show(first[5]), b=span(last)))}</p>\n'
        for n, p in enumerate(places):
            b += f'<details{" open" if n == 0 else ""}><summary><h2>{e(city(p))}</h2></summary>\n<div class="scroll"><table>\n<thead><tr>' + ''.join(f'<th scope="col">{e(c)}</th>' for c in COLS[l][late:]) + '</tr></thead>\n<tbody>\n'
            for i, r in enumerate(p['rows']):
                d = datetime.datetime.strptime(r[0], '%d.%m.%Y'); cells = [r[1], r[5], r[2], r[3], r[4], r[6]]
                if l == 'ms': cells = [clock(mn(r[1]) - 10)] + cells
                b += '<tr>' + ('' if late else f'<td>{i + 1}</td>') + f'<th scope="row">{DAYS[l][d.weekday()]} {d.day} {MONTHS[l][d.month]}</th>' + ''.join(f'<td>{show(c)}</td>' for c in cells) + '</tr>\n'
            b += '</tbody></table></div></details>\n'
        b += f'<h2>{e(t["src"])}</h2>\n<p>{e(src)}</p>\n<h2>{e(t["faq"])}</h2>\n'
        for q, a in faq: b += f'<h3>{e(q)}</h3>\n<p>{e(a)}</p>\n'
        applang = '' if l == 'en' else l + '/'
        b += f'<section class="card"><img src="/apps/ramadan-prayer-times/icon.jpg" alt="" width="64" height="64"><div><p>{e(t["app"] + (" In the app, choose the Muslim World League method to see the same times." if cc in ("NG", "GH") else ""))}</p><p><a class="button" href="/apps/ramadan-prayer-times/{applang}">Ramadan 2027</a> <a class="button" href="https://apps.apple.com/app/id1508874827">{e(t["btn"])}</a></p></div></section>\n'
        b += f'<footer><p>{e(t["more"])}: ' + ' · '.join(f'<a href="/ramadan-2027/{v[0]}/" lang="{v[1]}">{e(v[2])}</a>' for k, v in C.items() if k != cc) + '</p></footer>\n'
        yield f'/ramadan-2027/{slug}/', l, title, desc, b, faq

def index(e):
    faq = [('When does Ramadan 2027 start?', 'Ramadan 1448 is expected to begin on Monday, 8 February 2027. In Pakistan and India it can be Tuesday, 9 February. The moon sighting on the evening of 7 February decides.'),
           ('When is Eid al-Fitr 2027?', 'Expected on Tuesday, 9 March or Wednesday, 10 March 2027, depending on whether Ramadan has 29 or 30 days. In Pakistan and India, Wednesday, 10 March is most likely and Thursday, 11 March is possible.'),
           ('Why do two timetables for the same city differ?', 'They use different angles for Fajr and Isha, between 15 and 19.5 degrees below the horizon, or round differently. In North America, Fajr at 18 degrees is 14 to 20 minutes earlier than at 15. Each page here names the method it uses. Iftar depends on the sunset and hardly differs.')]
    b = '<h1>Ramadan 2027: suhoor and iftar times by country</h1>\n<p class="lead">' + e(faq[0][1]) + '</p>\n<p>Each page lists Fajr, iftar and the other prayer times for every day, city by city. The times come from the calculation of the iPhone app Ramadan 2027: Prayer Times.</p>\n'
    b += '<div class="scroll"><table>\n<thead><tr><th scope="col">Country</th><th scope="col">City</th><th scope="col">Fajr, 8 Feb</th><th scope="col">Iftar, 8 Feb</th><th scope="col">Fast lasts</th></tr></thead>\n<tbody>\n'
    en = {'EG':'Egypt','DZ':'Algeria','SA':'Saudi Arabia','IQ':'Iraq','MY':'Malaysia','NG':'Nigeria','GH':'Ghana','KE':'Kenya','PK':'Pakistan','IN':'India','US':'United States','CA':'Canada'}
    for cc, v in sorted(C.items(), key=lambda x: en[x[0]]):
        p = next(x for x in D if x['cc'] == cc); r = p['rows'][0]; n = mn(r[5]) - mn(r[1])
        b += f'<tr><th scope="row"><a href="/ramadan-2027/{v[0]}/">{en[cc]}</a></th><td>{e(p["city"])}</td><td>{r[1]}</td><td>{r[5]}</td><td>{n // 60} h {n % 60} min</td></tr>\n'
    b += '</tbody></table></div>\n<p>Türkiye: <a href="/imsakiye-2027/" lang="tr">2027 Ramazan imsakiyesi, 30 şehir</a></p>\n<h2>Questions and answers</h2>\n' + ''.join(f'<h3>{e(q)}</h3>\n<p>{e(a)}</p>\n' for q, a in faq)
    return '/ramadan-2027/', 'en', 'Ramadan 2027: suhoor and iftar times by country and city', 'Fajr and iftar times for every day of Ramadan 2027 in 12 countries, from Pakistan, India and Egypt to the United States and Canada, with the expected start.', b + '<footer><p><a href="/apps/ramadan-prayer-times/">Ramadan 2027: Prayer Times for iPhone</a> · <a href="/apps/">All apps</a></p></footer>\n', faq
