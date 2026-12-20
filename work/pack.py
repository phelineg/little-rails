from pathlib import Path
import os
os.chdir(Path(__file__).parent)
def read(file):return Path(file).read_text(encoding="utf-8")
template=read('index.html').replace('/*STYLE*/',read('ui.css')+'\n'+read('map.css')+'\n'+read('cab.css')+'\n'+read('trips.css')+'\n'+read('lines.css')+'\n'+read('journey.css')+'\n'+read('fun.css')).replace('<!--UI-->',read('ui.html'))
js='\n'.join(read(file+'.js') for file in ('models','engine','art','landscape','world','stock','interiors','farm','scenic','zoo','excursions','crossing','fun','wild','france','countries','relief','tablet-relief','water','map','lines','trip-effects','daylight','railway','discover','driver','cab','viewer','voices','pa','recovery','play'))
Path('../outputs').mkdir(exist_ok=True)
Path('../outputs/Little Rails.html').write_text(template.replace('/*SCRIPT*/',js),encoding='utf-8')
