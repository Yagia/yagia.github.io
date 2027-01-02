"""Page texts of the app languages added in January 2027, one file per language. Importing this package adds them to content.py, content2.py and qibla.py.

A language file defines any of QIBLA, MECCA, RADIO, IPTV, TAFSIR, WALL4K, ANIME, VIB2 (title, description, h1, lead, bullets, questions),
RAMADAN and PATMOS (the shape of store/*.json) and RAMADAN_FAQ and PATMOS_FAQ (questions). ui.py holds the labels of the template.
Keep every statement equal to the English text of the same page."""
import importlib, os
import content as C
import content2 as C2
import qibla
from .ui import NAMES, UI

STORE = {'ramadan': {}, 'patmos': {}}
INTO = {'QIBLA': qibla.TEXT, 'MECCA': C2.QIBLA2, 'RADIO': C.RADIO, 'IPTV': C.IPTV, 'TAFSIR': C2.QURANAPP, 'WALL4K': C.WALL4K, 'ANIME': C.ANIME, 'VIB2': C2.VIB2,
        'RAMADAN': STORE['ramadan'], 'PATMOS': STORE['patmos'], 'RAMADAN_FAQ': C.RAMADAN_FAQ, 'PATMOS_FAQ': C.PATMOS_FAQ}
for f in sorted(os.listdir(os.path.dirname(__file__))):
    if not f.endswith('.py') or f in ('__init__.py', 'ui.py'): continue
    lang, m = f[:-3], importlib.import_module(f'{__name__}.{f[:-3]}')
    for name, target in INTO.items():
        if hasattr(m, name):
            assert lang not in target, f'{name} already has {lang}'
            target[lang] = getattr(m, name)
