"""Ramadan 2027 timetables by country, from the app's own calculation (store/ramadan2027.json)."""
import datetime, json, os, re
import ramadan_world as W
D = json.load(open(os.path.join(os.path.dirname(__file__), 'store/ramadan2027.json'), encoding='utf-8'))['places'] + json.load(open(os.path.join(os.path.dirname(__file__), 'store/ramadan2027_world.json'), encoding='utf-8'))['places']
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
 'تتبع الأوقات رزنامة وزارة الشؤون الدينية والأوقاف لسنة 1448 لمدينة الجزائر، مع فروق الولايات.','تعلن وزارة الشؤون الدينية والأوقاف بداية رمضان بعد ليلة الشك.',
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

WORDS = dict(C)  # the pages written above; the others are in ramadan_world.py
C.update({k: (p['slug'], p['lang'], p['name'], p['title'], p['desc']) for k, p in W.P.items()})
path = lambda k: f'/ramadan-2027/{C[k][0]}/'
# For build.py: hreflang pairs of a page, and the country pages of each language (footer of the app page)
ALTS = {path(k): [(C[x][1], path(x)) for x in pair] for pair in W.PAIRS for k in pair}
OWN = {l: [k for k in C if C[k][1] == l] for l in dict.fromkeys(v[1] for v in C.values())}

def switch(k, e):
    """Link to the same country in its other language."""
    return ''.join(f'<p lang="{C[x][1]}"{" dir=" + chr(34) + "rtl" + chr(34) if C[x][1] == "ar" else ""}><a href="{path(x)}" hreflang="{C[x][1]}">{e(C[x][3])}</a></p>\n' for pair in W.PAIRS if k in pair for x in pair if x != k)

def world_pages(e):
    """The pages of ramadan_world.py, same tuple as country_pages."""
    html = lambda s: re.sub(r'\[([^]]+)\]\(([^)]+)\)', r'<a href="\2">\1</a>', e(s))
    plain = lambda s: re.sub(r'\[([^]]+)\]\([^)]+\)', r'\1', s)
    for key, p in W.P.items():
        cc, l, t = key[:2], p['lang'], {**W.T[p['lang']], **p}
        places = [x for x in D if x['cc'] == cc]; city = lambda x: W.NAMES.get(l, {}).get(x['city'], x['city'])
        cols = list(t['cols']) if isinstance(t['cols'], list) else [t['cols'].get(i, c) for i, c in enumerate(W.T[l]['cols'])]
        last = 29 if t['d30'] else 30  # days of Ramadan in the calendar that the page follows
        def span(r):
            n = mn(r[5]) - mn(r[1]) - (10 if cc == 'ID' else 0); return t['hm'].format(h=n // 60, m=n % 60)
        a, z = places[0]['rows'][0], places[0]['rows'][last - 1]
        lead = t['lead'].replace('{id}', str(places[0].get('id', '')))
        b = f'<h1>{e(p["title"])}</h1>\n<p class="lead">{html(lead)}</p>\n{switch(key, e)}'
        b += '<p>' + e(t['dur'].format(inn=p['inn'], a=span(a), b=span(z), f=clock(mn(a[1]) + 10) if cc == 'ID' else a[1], t=a[5], s=a[7] if len(a) > 7 else '')) + '</p>\n' + (f'<p>{e(t["d30"])}</p>\n' if t['d30'] else '')
        for n, x in enumerate(places):
            b += f'<details{" open" if n == 0 else ""}><summary><h2>{e(city(x))}</h2></summary>\n<div class="scroll"><table>\n<thead><tr>' + ''.join(f'<th scope="col">{e(c)}</th>' for c in cols) + '</tr></thead>\n<tbody>\n'
            for i, r in enumerate(x['rows']):
                d = datetime.datetime.strptime(r[0], '%d.%m.%Y'); day = t['fmt'].format(w=t['days'][d.weekday()], d=d.day, m=t['months'][d.month])
                cells = [r[1], r[5], r[2], r[3], r[4], r[6]]
                if cc == 'ID': cells.insert(1, clock(mn(r[1]) + 10))  # Kemenag: imsak is always 10 minutes before subuh
                if cc == 'AZ': cells.insert(1, r[7])
                b += f'<tr><td>{i + 1 if i < last else "(30)"}</td><th scope="row">{e(day)}</th>' + ''.join(f'<td>{c}</td>' for c in cells) + '</tr>\n'
            b += '</tbody></table></div>' + (f'\n<p><a href="{W.DIY}{W.DIY_LANG.get(l, "en-US")}/{x["id"]}">Diyanet: {e(city(x))}</a></p>' if 'id' in x and cc != 'AL' else '') + '</details>\n'
        if 'towns' in p:
            head, th, rows, unit = p['towns']
            b += f'<h2>{e(head)}</h2>\n<div class="scroll"><table>\n<thead><tr>' + ''.join(f'<th scope="col">{e(c)}</th>' for c in th) + '</tr></thead>\n<tbody>\n' + ''.join(f'<tr><th scope="row">{e(c)}</th><td>{e(unit.format(m))}</td></tr>\n' for c, m in rows) + '</tbody></table></div>\n'
        by = sorted(places, key=lambda x: mn(x['rows'][0][5])); lo, hi = by[0], by[-1]
        faq = [(t['when'].format(inc=p['inc']), plain(lead)), t['eid'], (t['why'][0], t['why'][1].format(rng=p.get('rng', '')))]
        if 'city' in t: faq.append((t['city'][0], t['city'][1].format(c1=city(lo), t1=lo['rows'][0][5], c2=city(hi), t2=hi['rows'][0][5])))
        b += f'<h2>{e(t["srch"])}</h2>\n' + ''.join(f'<p>{html(s)}</p>\n' for s in ([t['s1']] if any('id' in x for x in places) and cc != 'AL' else []) + p['src'])
        b += f'<h2>{e(t["faq"])}</h2>\n' + ''.join(f'<h3>{e(q)}</h3>\n<p>{e(x)}</p>\n' for q, x in faq)
        applang = l + '/' if l in ('ar', 'de', 'es', 'fr', 'id', 'it', 'ru', 'tr') else ''
        b += f'<section class="card"><img src="/apps/ramadan-prayer-times/icon.jpg" alt="" width="64" height="64"><div><p>{e(t["app"])}</p><p><a class="button" href="/apps/ramadan-prayer-times/{applang}">{"İmsakiye 2027" if l == "tr" else "Ramadan 2027"}</a> <a class="button" href="https://apps.apple.com/app/id1508874827">{e(t["btn"])}</a></p></div></section>\n'
        sis = [f'<a href="{path(k)}">{e(C[k][3])}</a>' for k in OWN[l] if k != key] + (['<a href="/imsakiye-2027/">2027 Ramazan imsakiyesi: Türkiye</a>'] if l == 'tr' else [])
        b += '<footer>' + (f'<p>{e(t["sis"])}: ' + ' · '.join(sis) + '</p>\n' if sis else '') + f'<p><a href="/ramadan-2027/" lang="en">Ramadan 2027</a> · {e(t["more"])}: ' + ' · '.join(f'<a href="{path(k)}" lang="{v[1]}">{e(v[2])}</a>' for k, v in C.items() if k[:2] != cc and v[1] != l) + '</p></footer>\n'
        yield path(key), l, p['title'], p['desc'], b, faq

def country_pages(e):
    """Yields (path, language, title, description, html body, questions)."""
    yield from world_pages(e)
    for cc, (slug, l, name, title, desc, src, who, extra) in WORDS.items():
        t = T[l]; places = [p for p in D if p['cc'] == cc]; city = lambda p: AR[p['city']] if l == 'ar' else p['city']
        span = lambda r: t['hm'].format(h=(mn(r[5]) - mn(r[1])) // 60, m=(mn(r[5]) - mn(r[1])) % 60)
        first, last = places[0]['rows'][0], places[0]['rows'][-1]
        late, show = cc in LATE, half if cc in AMPM else str
        start = (START_LATE if late else t['start']).format(c=name) + ' ' + who
        faq = [(t['when'].format(c=name), start), (EID_LATE[0].format(c=name), EID_LATE[1]) if late else t['eid'], extra]
        b = f'<h1>{e(title)}</h1>\n<p class="lead">{e(start)}</p>\n{switch(cc, e)}<p>{e((DUR_LATE if late else t["dur"]).format(city=city(places[0]), a=span(first), f=show(first[1]), m=show(first[5]), b=span(last)))}</p>\n'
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
    b = '<h1>Ramadan 2027: suhoor and iftar times by country</h1>\n<p class="lead">' + e(faq[0][1]) + '</p>\n<p>Each page lists Fajr, iftar and the other prayer times for every day, city by city. Each page names its source: the national authority’s own calendar, Diyanet’s published times in Europe, or the calculation of the iPhone app Ramadan 2027: Prayer Times.</p>\n'
    b += '<div class="scroll"><table>\n<thead><tr><th scope="col">Country</th><th scope="col">City</th><th scope="col">Fajr, 8 Feb</th><th scope="col">Iftar, 8 Feb</th><th scope="col">Fast lasts</th></tr></thead>\n<tbody>\n'
    en = {'EG':'Egypt','DZ':'Algeria','SA':'Saudi Arabia','IQ':'Iraq','MY':'Malaysia','NG':'Nigeria','GH':'Ghana','KE':'Kenya','PK':'Pakistan','IN':'India','US':'United States','CA':'Canada', **{k: p['en'] for k, p in W.P.items() if len(k) == 2}}
    for cc, v in sorted(((k, C[k]) for k in en), key=lambda x: en[x[0]]):
        p = next(x for x in D if x['cc'] == cc); r = list(p['rows'][0]); r[1] = clock(mn(r[1]) + 10) if cc == 'ID' else r[1]; n = mn(r[5]) - mn(r[1])  # Indonesia: the column holds imsak, 10 minutes before fajr
        b += f'<tr><th scope="row"><a href="/ramadan-2027/{v[0]}/">{en[cc]}</a></th><td>{e(p["city"])}</td><td>{r[1]}</td><td>{r[5]}</td><td>{n // 60} h {n % 60} min</td></tr>\n'
    b += '</tbody></table></div>\n<h2>Pages by language</h2>\n' + ''.join(f'<h3 lang="{l}">{W.NATIVE[l]}</h3>\n<ul lang="{l}"{" dir=" + chr(34) + "rtl" + chr(34) if l == "ar" else ""}>' + ''.join(f'<li><a href="{path(k)}">{e(C[k][3])}</a></li>' for k in OWN[l]) + '</ul>\n' for l in sorted(OWN, key=lambda l: W.NATIVE[l])) + '<p>Türkiye: <a href="/imsakiye-2027/" lang="tr">2027 Ramazan imsakiyesi, 30 şehir</a></p>\n<h2>Questions and answers</h2>\n' + ''.join(f'<h3>{e(q)}</h3>\n<p>{e(a)}</p>\n' for q, a in faq)
    return '/ramadan-2027/', 'en', 'Ramadan 2027: suhoor and iftar times by country and city', f'Fajr and iftar times for every day of Ramadan 2027 in {len(en)} countries, from Indonesia, Pakistan and Egypt to Germany, the UK and the United States.', b + '<footer><p><a href="/apps/ramadan-prayer-times/">Ramadan 2027: Prayer Times for iPhone</a> · <a href="/apps/">All apps</a></p></footer>\n', faq
