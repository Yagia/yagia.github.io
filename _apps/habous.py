"""Morocco: puts the ministry's own rows into store/ramadan2027_world.json once it has published them (www.habous.gov.ma, month by month).
Run `python3 _apps/habous.py`, then build. When all 30 days are official, also change the texts of MA and MA-fr in ramadan_world.py, which say the times are calculated."""
import json, os, re, urllib.error, urllib.request
NAME = {'Casablanca': 'الدار البيضاء', 'Rabat': 'الرباط', 'Fes': 'فاس', 'Tangier': 'طنجة', 'Marrakesh': 'مراكش', 'Agadir': 'أكادير', 'Meknes': 'مكناس', 'Oujda': 'وجدة'}

def month(m):
    """{town: {dd.mm.yyyy: six times}}; empty while the month is not out."""
    req = urllib.request.Request(f'https://www.habous.gov.ma/data/horaires-2027-{m:02d}.js', headers={'User-Agent': 'Mozilla/5.0'})
    try: text = urllib.request.urlopen(req, timeout=40).read().decode('utf-8')
    except urllib.error.HTTPError as x:
        if x.code == 404: return {}
        raise
    d = json.loads(re.search(r'push\((.*)\)', text, re.S).group(1))
    assert (d['annee'], d['mois'], d['fuseau'], d['cols']) == (2027, m, 'GMT', ['Fajr', 'Chorouq', 'Dhuhr', 'Asr', 'Maghrib', 'Ishae']), 'the file has changed its form'
    return {v['n']: {f'{i + 1:02d}.{m:02d}.2027': h for i, h in enumerate(v['h']) if h} for v in d['villes']}

if __name__ == '__main__':
    path = os.path.join(os.path.dirname(__file__), 'store/ramadan2027_world.json'); data = json.load(open(path, encoding='utf-8'))
    mn = lambda s: int(s[:2]) * 60 + int(s[3:]); new = [month(2), month(3)]
    for p in data['places']:
        if p['cc'] != 'MA': continue
        rows = {k: v for m in new if m for k, v in m[NAME[p['city']]].items()}; n = 0; most = 0
        for r in p['rows']:
            if r[0] in rows: most = max([most] + [abs(mn(a) - mn(b)) for a, b in zip(r[1:], rows[r[0]])]); r[1:] = rows[r[0]]; n += 1
        print(p['city'], n, 'official days, largest change', most, 'min')
    if any(new): open(path, 'w', encoding='utf-8').write(json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('{"cc"', '\n{"cc"') + '\n')
