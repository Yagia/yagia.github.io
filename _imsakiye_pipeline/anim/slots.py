"""Next free posting dates for animated reels: every 2 days after the last scheduled one, skipping days that
already carry an occasion card, the app ad or a countdown post (those win the feed slot).
    python3 _imsakiye_pipeline/anim/slots.py 5      -> prints 5 dates (YYYY-MM-DD), one per line"""
import datetime as dt, json, sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).resolve().parent.parent))
import daily  # noqa: E402

n = int(sys.argv[1]) if len(sys.argv) > 1 else 4
sched = json.loads((Path(__file__).with_name("schedule.json")).read_text())
today = dt.datetime.now(daily.TZ).date()
last = max([dt.date.fromisoformat(e["date"]) for e in sched] + [today - dt.timedelta(days=1)])
d, out = last + dt.timedelta(days=2), []
while len(out) < n:
    busy = any(k in daily.GREETINGS for k, _ in daily.religious.on(d)) or daily.is_ad_day(d) or daily.countdown_due(d)
    if busy:
        d += dt.timedelta(days=1)
        continue
    out.append(d.isoformat())
    d += dt.timedelta(days=2)
print("\n".join(out))
