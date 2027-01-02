"""Makes the tables of Pakistan, India, the United States and Canada safe to fast by: Fajr and sunrise are never later, Maghrib and Isha never earlier than the sun itself.
The app rounds these countries to the nearest minute, and in western Canada its sunset is up to 1.3 minutes early. Run `python3 _apps/sun.py` after a new export; a second run changes nothing."""
import datetime as dt, json, math, os
CITY = {'Karachi': (24.8607, 67.0011), 'Lahore': (31.5497, 74.3436), 'Islamabad': (33.6844, 73.0479), 'Peshawar': (34.0151, 71.5249), 'Faisalabad': (31.4187, 73.0791), 'Multan': (30.1575, 71.5249), 'Quetta': (30.1798, 66.9750),
        'Delhi': (28.6139, 77.2090), 'Mumbai': (19.0760, 72.8777), 'Hyderabad': (17.3850, 78.4867), 'Kolkata': (22.5726, 88.3639), 'Bengaluru': (12.9716, 77.5946), 'Lucknow': (26.8467, 80.9462),
        'New York': (40.7128, -74.0060), 'Chicago': (41.8781, -87.6298), 'Houston': (29.7604, -95.3698), 'Los Angeles': (34.0522, -118.2437), 'Dearborn': (42.3223, -83.1763), 'Dallas': (32.7767, -96.7970), 'Washington, D.C.': (38.9072, -77.0369),
        'Toronto': (43.6532, -79.3832), 'Montreal': (45.5019, -73.5674), 'Ottawa': (45.4215, -75.6972), 'Calgary': (51.0447, -114.0719), 'Edmonton': (53.5461, -113.4938), 'Vancouver': (49.2827, -123.1207)}
ANGLE = {'PK': 18, 'IN': 18, 'US': 15, 'CA': 15}  # Fajr and Isha

def crossing(day, lat, lon, altitude, side):
    """UTC time at which the sun is at `altitude` degrees; side -1 before noon, +1 after (low-precision solar position, Meeus)."""
    t = dt.datetime(day.year, day.month, day.day, 12, tzinfo=dt.timezone.utc) + dt.timedelta(hours=side * 6 - lon / 15)
    for _ in range(6):
        jd = t.timestamp() / 86400 + 2440587.5; T = (jd + 70 / 86400 - 2451545) / 36525
        M = math.radians(357.52911 + 35999.05029 * T); om = math.radians(125.04 - 1934.136 * T)
        lam = math.radians(280.46646 + 36000.76983 * T + (1.914602 - .004817 * T) * math.sin(M) + .019993 * math.sin(2 * M) + .000289 * math.sin(3 * M) - .00569 - .00478 * math.sin(om))
        eps = math.radians(23.439291 - .0130042 * T + .00256 * math.cos(om))
        ra = math.degrees(math.atan2(math.cos(eps) * math.sin(lam), math.cos(lam))); dec = math.asin(math.sin(eps) * math.sin(lam))
        now = (280.46061837 + 360.98564736629 * (jd - 2451545) + lon - ra + 180) % 360 - 180
        f = math.radians(lat); want = side * math.degrees(math.acos((math.sin(math.radians(altitude)) - math.sin(f) * math.sin(dec)) / (math.cos(f) * math.cos(dec))))
        t += dt.timedelta(hours=(want - now) / 15.04107)
    return t

if __name__ == '__main__':
    import zoneinfo
    zone = {'PK': 'Asia/Karachi', 'IN': 'Asia/Kolkata', 'US': 'America/New_York', 'CA': 'America/Toronto', 'Chicago': 'America/Chicago', 'Houston': 'America/Chicago', 'Dallas': 'America/Chicago', 'Los Angeles': 'America/Los_Angeles', 'Dearborn': 'America/Detroit', 'Calgary': 'America/Edmonton', 'Edmonton': 'America/Edmonton', 'Vancouver': 'America/Vancouver'}
    path = os.path.join(os.path.dirname(__file__), 'store/ramadan2027.json'); raw = open(path, encoding='utf-8').read(); data = json.loads(raw)
    for p in data['places']:
        if p['cc'] not in ANGLE: continue
        lat, lon = CITY[p['city']]; tz = zoneinfo.ZoneInfo(zone.get(p['city'], zone[p['cc']])); moved = {}
        for r in p['rows']:
            d = dt.datetime.strptime(r[0], '%d.%m.%Y').date()
            for col, alt, side in ((1, -ANGLE[p['cc']], -1), (2, -.8333, -1), (5, -.8333, 1), (6, -ANGLE[p['cc']], 1)):
                s = crossing(d, lat, lon, alt, side).astimezone(tz); real = s.hour * 60 + s.minute + s.second / 60
                old = int(r[col][:2]) * 60 + int(r[col][3:]); new = min(old, math.floor(real)) if side < 0 else max(old, math.ceil(real))
                assert abs(new - old) <= 2, (p['city'], r[0], col, r[col], real)
                if new != old: moved[col] = moved.get(col, 0) + 1; r[col] = f'{new // 60:02d}:{new % 60:02d}'
        print(p['cc'], p['city'], moved)
    json.dump(data, open(path, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':') if '": ' not in raw[:200] else None)
