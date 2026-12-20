"""Optional recording step. pack.py uses the finished clips in voices.js directly."""
import json, base64, pathlib, urllib.parse, urllib.request, time, hashlib
root = pathlib.Path(__file__).parent
recordings = root / 'clips'
recordings.mkdir(exist_ok=True)
# Each row contains all station names, the welcome and one call per leg.
lines = [
 ('sv-SE', ['Stockholm central.', 'Skövde central.', 'Göteborg central.',
  'Välkomna ombord på SJ snabbtåg mot Göteborg!', 'Nästa station, Skövde central.', 'Nästa station, Göteborg central.']),
 ('fr-FR', ['Paris Montparnasse.', 'Le Mans.', 'Nantes.',
  'Bienvenue à bord de ce TGV à destination de Nantes !', 'Prochain arrêt, Le Mans.', 'Prochain arrêt, Nantes.']),
 ('ja-JP', ['東京駅です。', '名古屋駅です。', '新大阪駅です。',
  '新大阪行きの新幹線にご乗車いただき、ありがとうございます。', '次は、名古屋です。', '次は、新大阪です。']),
 ('it-IT', ['Milano Centrale.', 'Firenze Santa Maria Novella.', 'Roma Termini.',
  'Benvenuti a bordo del Frecciarossa per Roma Termini!', 'Prossima fermata, Firenze Santa Maria Novella.', 'Prossima fermata, Roma Termini.']),
 ('sv-SE', ['Stockholm central.', 'Nyköping central.', 'Kolmården.',
  'Välkomna ombord på Mälartåg mot Kolmården!', 'Nästa station, Nyköping central.', 'Nästa station, Kolmården.']),
 ('sv-SE', ['Akalla.', 'Näckrosen.', 'Solna centrum.', 'Västra skogen.', 'Fridhemsplan.', 'T-centralen.',
  'Välkomna ombord på blå linjen mot T-centralen!', 'Nästa, Näckrosen.', 'Nästa, Solna centrum.', 'Nästa, Västra skogen.', 'Nästa, Fridhemsplan.', 'Nästa, T-centralen. Slutstation.']),
 ('sv-SE', ['Stockholm central.', 'Arlanda flygplats.', 'Välkomna ombord på Arlanda Express! Vi kör direkt till flygplatsen.', 'Nästa station, Arlanda flygplats. Trevlig resa!']),
 ('en-SG', ['VivoCity Station.', 'Resorts World Station.', 'Imbiah Station.', 'Beach Station.', 'Welcome aboard the Sentosa Express! Enjoy your visit to the island.', 'Next stop, Resorts World.', 'Next stop, Imbiah.', 'Next stop, Beach Station. Enjoy the beach!']),
 ('en-US', ['Durango.', 'Rockwood.', 'Silverton.', 'All aboard! Welcome to the Durango and Silverton steam train!', 'Next stop, Rockwood.', 'Next stop, Silverton. Thank you for riding with us!']),
 ('en-US', ['Buttercup Park.', 'Bunny Meadow.', 'Windmill Hill.', 'All aboard the Little Choo Choo! Can you spot the bunnies?', 'Next stop, Bunny Meadow.', 'Next stop, Windmill Hill.']),
 ('en-US', ['Pumpkin Patch.', 'Boo Bridge.', 'Moon Castle.', 'Welcome aboard the Ghost Train! Give our friendly ghosts a toot!', 'Next stop, Boo Bridge.', 'Next stop, Moon Castle.']),
 ('en-US', ['Dragon Gate.', 'Star Pier.', 'All aboard the Dragon Coaster! Hold on tight, here we go!', 'Next stop, Star Pier.']),
 ('en-AU', ['Belgrave.', 'Menzies Creek.', 'Lakeside.', 'All aboard Puffing Billy! Look out for the tall trees and the timber bridge!', 'Next stop, Menzies Creek.', 'Next stop, Lakeside.']),
 ('sw-KE', ['Nairobi.', 'Voi.', 'Mombasa.', 'Karibuni kwenye treni ya Madaraka Express kuelekea Mombasa!', 'Kituo kinachofuata ni Voi.', 'Kituo kinachofuata ni Mombasa.']),
 ('fr-FR', ['Paris, gare du Nord.', 'Londres, Saint Pancras.', 'Bienvenue à bord de l’Eurostar pour Londres. Nous allons passer sous la Manche !', 'Prochain arrêt, Londres, Saint Pancras.']),
 ('fr-FR', ['Montenvers, Mer de Glace.', 'Chamonix, Mont-Blanc.', 'Bienvenue à bord du petit train rouge ! Nous descendons à Chamonix.', 'Nous arrivons à Chamonix. Merci et à bientôt !']),
]

# Reuse the published recordings even on a checkout without a local clip cache.
previous = root/'voices.js'
cache = {}
if previous.exists():
    rows = json.loads(previous.read_text(encoding='utf8').split('=',1)[1].strip().rstrip(';'))
    cache = {(r['lang'], text): data for r in rows for text, data in r['clips']}
def record(lang, text):
    if (lang,text) in cache:
        return [text,cache[lang,text]]
    name = hashlib.sha256((lang+text).encode()).hexdigest()[:16]
    path = recordings/(name+'.mp3')
    if not path.exists():
        query = urllib.parse.urlencode(dict(client='gtx',ie='UTF-8',tl=lang[:2],q=text))
        for attempt in range(3):
            try:
                with urllib.request.urlopen('https://translate.google.com/translate_tts?'+query,timeout=12) as res:
                    data = res.read()
                    if res.headers.get_content_type()!='audio/mpeg' or len(data)<3500:
                        raise ValueError('Missing audio')
                    path.write_bytes(data)
                    break
            except Exception:
                if attempt==2: raise
                time.sleep(2+attempt)
    print(lang, name, path.stat().st_size,flush=True)
    return [text,base64.b64encode(path.read_bytes()).decode()]

rows = [dict(lang=lang,clips=[record(lang,text) for text in texts]) for lang,texts in lines]
(root/'voices.js').write_text('const announcements='+json.dumps(rows,ensure_ascii=False)+';'+chr(10),encoding='utf8')
