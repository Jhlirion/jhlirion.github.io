#!/usr/bin/env python3
"""Valida referencias, SVG y límites de publicación de este sitio estático."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlsplit
import re
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]


class Page(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.ids = []
        self.refs = []
        self.h1_count = 0
        self.stack = []
        self.lang = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == 'html':
            self.lang = attrs.get('lang')
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        self.h1_count += tag == 'h1'
        for key in ('src', 'href'):
            if attrs.get(key):
                self.refs.append(attrs[key])
        if tag not in {'meta', 'link', 'img', 'br', 'hr', 'input', 'source',
                       'area', 'base', 'col', 'embed', 'param', 'track', 'wbr'}:
            self.stack.append(tag)

    def handle_endtag(self, tag):
        assert self.stack and self.stack[-1] == tag, f'Cierre HTML inválido: {tag}'
        self.stack.pop()


def local_ref(origin, ref):
    url = urlsplit(ref)
    if url.scheme or url.netloc:
        assert url.scheme in {'https', 'mailto', 'tel'}, f'URL insegura: {ref}'
        return None, ''
    path = unquote(url.path)
    target = ((ROOT / path.lstrip('/')) if path.startswith('/')
              else origin.parent / path) if path else origin
    if target.is_dir():
        target /= 'index.html'
    target = target.resolve()
    assert target.is_relative_to(ROOT), f'Referencia fuera del sitio: {ref}'
    assert target.is_file(), f'Recurso ausente: {origin.name}: {ref}'
    # Detecta diferencias de mayúsculas incluso en un filesystem no sensible.
    part = ROOT
    for segment in target.relative_to(ROOT).parts:
        assert segment in {p.name for p in part.iterdir()}, f'Mayúsculas incorrectas: {ref}'
        part /= segment
    assert not set(target.relative_to(ROOT).parts) & {'docs', 'scripts', 'virtual-folio', 'images'}, f'Recurso excluido: {ref}'
    return target, unquote(url.fragment)


pages = {}
for name in ['index.html', '404.html', 'consulting/index.html', 'resources/index.html', *[str(p.relative_to(ROOT)) for p in sorted((ROOT / 'solutions').glob('*.html'))]]:
    path = ROOT / name
    page = Page()
    page.feed(path.read_text())
    assert page.lang == 'es' and page.h1_count == 1 and not page.stack, name
    assert len(page.ids) == len(set(page.ids)), f'IDs duplicados: {name}'
    pages[path] = page
for origin, page in pages.items():
    for ref in page.refs:
        target, fragment = local_ref(origin, ref)
        if fragment:
            assert target in pages and fragment in pages[target].ids, f'Ancla ausente: {ref}'
for css in (ROOT / 'assets').rglob('*.css'):
    for ref in re.findall(r'url\([\s\'"]*([^\)\'"\s]+)', css.read_text()):
        local_ref(css, ref)
for svg in [*(ROOT / 'assets').rglob('*.svg'), ROOT / 'sitemap.xml']:
    ET.parse(svg)
source = (ROOT / 'index.html').read_text()
assert 'https://wa.me/51991814543' in source
assert 'orbit-toggle' not in source and 'brand-dot' not in source
assert '<h1 id="hero-title">Helton Lirion</h1>' in source
assert 'Consultor en inteligencia artificial, ingeniería de datos y automatización' in source
assert re.search(r'<a class="button button-primary" href="https://wa.me/51991814543[?]text=', source)
assert 'Solución de referencia' not in source
assert 'solutions/data-architecture.html' in source
assert 'solutions/ai-agents.html' in source
assert all(name in pages[ROOT / 'index.html'].ids for name in ('home', 'about', 'expertise', 'projects', 'contact'))
assert not any(word in source.lower() for word in ('founder', 'asisai', 'florec', 'localhost', '127.0.0.1'))
config = (ROOT / '_config.yml').read_text()
assert not (ROOT / '.nojekyll').exists(), 'No omitir Jekyll: se perderían las exclusiones.'
for excluded in ('docs', 'scripts'):
    assert f'  - {excluded}' in config
active = [p for p in (ROOT / 'assets').rglob('*') if p.is_file()]
for path in [*pages, *active]:
    if path.suffix in {'.html', '.js', '.mjs', '.css', '.svg'}:
        content = path.read_text()
        assert 'solución de referencia' not in content.lower(), f'Etiqueta editorial retirada: {path}'
        assert not any(word in content.lower() for word in ('founder', 'asisai', 'florec')), f'Referencia reservada: {path}'
        assert not re.search(r'AIza[\w-]{30,}|sk-(?:proj-)?[A-Za-z0-9_-]{20,}|BEGIN (?:RSA |EC )?PRIVATE KEY', content), f'Posible credencial: {path}'
assert all(p.stat().st_size < 100 * 1024 * 1024 for p in active)
print('OK: HTML, anclas, recursos, mayúsculas, SVG/XML y exclusiones de publicación.')
print('OK: contacto de WhatsApp y ausencia de proyectos reservados o credenciales detectables.')
print(f'Recursos activos: {sum(p.stat().st_size for p in active) / 1024:.0f} KB; sin backend ni build de Node.')

# Contrasta el HTML publicado con el sitemap, independientemente del generador.
import json
base = re.search(r'^url: "([^"]+)"', config, re.M)[1].rstrip('/') + '/'
assert 'Sitemap: ' + base + 'sitemap.xml' in (ROOT / 'robots.txt').read_text()
urls = [e.text for e in ET.parse(ROOT / 'sitemap.xml').findall('.//{*}loc')]
public = {base + f.relative_to(ROOT).as_posix().removesuffix('index.html'): f
          for f in pages if f != ROOT / '404.html' and f.parent != ROOT / 'consulting'}
assert sorted(public) == sorted(urls)
linkedin = 'https://www.linkedin.com/in/jhlirion/'
assert f'href="https://www.linkedin.com/in/jhlirion/">LinkedIn' in source
titles, descriptions = set(), set()
for url, file in public.items():
    html = file.read_text()
    assert html.count('rel="canonical"') == 1 and f'rel="canonical" href="{url}"' in html
    assert 'noindex' not in html
    meta = dict(re.findall(r'<meta (?:property|name)="([^"]+)" content="([^"]+)"', html))
    title = re.search('<title>(.*?)</title>', html)[1]
    assert meta['og:url'] == url and meta['og:title'] == title
    assert meta['og:description'] == meta['description']
    assert title not in titles and meta['description'] not in descriptions
    titles.add(title)
    descriptions.add(meta['description'])
    assert meta['twitter:image'] == meta['og:image'] and meta['og:image'].startswith(base)
    assert (ROOT / meta['og:image'].removeprefix(base)).is_file()
    graph = json.loads(re.search(r'<script type="application/ld\+json">(.*?)</script>', html, re.S)[1])['@graph']
    assert any(o['@type'] == 'WebPage' and o['url'] == url for o in graph)
    assert any(o['@type'] == 'Person' and o['name'] == 'Helton Lirion'
               and linkedin in o['sameAs'] for o in graph)
    for item in graph:
        if item['@type'] == 'Service':
            assert urlsplit(item['url']).fragment in pages[file].ids
print(f'OK: SEO de {len(urls)} páginas, mapa del sitio, URL canónicas, JSON-LD y vistas sociales.')
