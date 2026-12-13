from pathlib import Path
from html.parser import HTMLParser
from urllib.parse import urlsplit,parse_qs,unquote
import urllib.request
import sys

# Ejecutar desde la raíz del repositorio; --http añade comprobación del servidor local.
class Parse(HTMLParser):
 def __init__(self): super().__init__(); self.links=[]; self.meta={}; self.forms=0
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=='a': self.links.append(a.get('href',''))
  if tag=='meta': self.meta[a.get('property',a.get('name'))]=a.get('content')
  if tag=='form': self.forms+=1
p=Parse();p.feed(Path('resources/index.html').read_text())
assert not p.forms
for link in p.links:
 if 'wa.me' in link:
  u=urlsplit(link);assert u.netloc=='wa.me' and u.path=='/51991814543'
  assert 'Helton' in parse_qs(u.query)['text'][0]
  assert 'JHLirion Consulting' not in parse_qs(u.query)['text'][0]
assert p.meta['og:url']=='https://jhlirion.github.io/resources/'
assert p.meta['description'] and p.meta['og:title']
assert 'assessment-start' in Path('resources/index.html').read_text()
assert 'id="services"' in Path('index.html').read_text()
assert 'consulting/' not in Path('index.html').read_text()
if '--http' in sys.argv:
 for route in ['/', '/consulting/', '/resources/', '/assets/resources.css', '/assets/consulting.js', '/assets/consulting-data.mjs', '/assets/site.js','/solutions/data-architecture.html','/solutions/ai-agents.html','/solutions/lector-doc-rag.html','/sitemap.xml','/robots.txt']:
  with urllib.request.urlopen('http://127.0.0.1:4173'+route) as response:
   assert response.status==200
   print('HTTP 200',route)
def lum(h):
 rgb=[int(h[i:i+2],16)/255 for i in (0,2,4)]
 a=[v/12.92 if v<=.04045 else ((v+.055)/1.055)**2.4 for v in rgb]
 return sum(x*y for x,y in zip(a,[.2126,.7152,.0722]))
# Derive the premium palette from CSS rather than checking obsolete colors.
import re
css = Path('assets/site.css').read_text() + '\n' + Path('assets/resources.css').read_text()
palette = dict(re.findall(r'--([a-z-]+):\s*#([0-9a-f]{6})', css))
for fg,bg,minimum in [('text','background',4.5),('secondary','surface',4.5),('secondary','surface-raised',4.5),('accent','surface-raised',4.5),('background','accent',4.5),('control','surface-raised',3)]:
 foreground,background=palette[fg],palette[bg]
 a,b=sorted([lum(foreground),lum(background)]);ratio=(b+.05)/(a+.05)
 assert ratio >= minimum
 print(f'Contraste {fg}/{bg}: {ratio:.2f}:1')
# Validate accessible name/control references, including inline SVG.
class AriaRefs(HTMLParser):
 def __init__(self): super().__init__(); self.ids=set(); self.references=[]
 def handle_starttag(self,tag,attrs):
  attrs=dict(attrs)
  if 'id' in attrs: self.ids.add(attrs['id'])
  for attr in ['aria-labelledby','aria-describedby','aria-controls','for']:
   self.references.extend(attrs.get(attr,'').split())
a=AriaRefs(); a.feed(Path('resources/index.html').read_text())
assert all(ref in a.ids for ref in a.references), 'Referencia accesible ausente'
for name in ['assets/consulting.js','assets/consulting-data.mjs']:
 content=Path(name).read_text()
 assert not re.search(r'\b(fetch|XMLHttpRequest|localStorage|sessionStorage|sendBeacon)\b', content), 'Revisar transmisión o persistencia'
print('OK: metadatos, canales reales, herramientas locales y ausencia de formulario ficticio.')
files=['resources/index.html','assets/site.css','assets/resources.css','assets/site.js','assets/consulting.js','assets/consulting-data.mjs','assets/brand.svg','assets/fonts/Pacifico-Regular.ttf']
print('Peso de recursos de herramientas (sin compresión):',sum(Path(x).stat().st_size for x in files),'bytes')

# La firma original debe conservarse en todas las páginas públicas principales.
for path in [Path('index.html'),Path('resources/index.html'),Path('consulting/index.html'),*Path('solutions').glob('*.html')]:
 content=path.read_text()
 assert re.search(r'<a class="brand"[^>]*>jhlirion</a>',content), f'Logo original ausente: {path}'
 assert 'jhlirion consulting' not in unquote(content).lower(), f'Marca comercial no autorizada: {path}'
print('OK: firma jhlirion original y ausencia de marca comercial en contenido y enlaces públicos.')
