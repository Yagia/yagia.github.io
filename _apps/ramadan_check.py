"""Independent check of store/ramadan2027_world.json: iftar is never before the sunset that sun.py calculates, and the times of a day are in order.
Prints the margin in minutes for each city; stops with an error if a table fails."""
import datetime as dt, json, os, zoneinfo
from sun import crossing
mn = lambda s: int(s[:2]) * 60 + int(s[3:])
for p in json.load(open(os.path.join(os.path.dirname(__file__), 'store/ramadan2027_world.json'), encoding='utf-8'))['places']:
    tz, margin = zoneinfo.ZoneInfo(p['tz']), []
    for r in p['rows']:
        s = crossing(dt.datetime.strptime(r[0], '%d.%m.%Y').date(), p['lat'], p['lon'], -.8333, 1).astimezone(tz)
        margin.append(mn(r[5]) - (s.hour * 60 + s.minute + s.second / 60)); t = [mn(x) for x in r[1:7]]
        assert t == sorted(t) and margin[-1] >= 0, (p['city'], r, margin[-1])
    assert len(p['rows']) == 30
    print(p['cc'], p['city'], f'iftar {min(margin):.1f} to {max(margin):.1f} min after sunset')
