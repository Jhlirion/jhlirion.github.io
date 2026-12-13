"""Regenera los metadatos estáticos. Ejecutar después de cambiar dominio o servicios."""
from html import escape
import json
from pathlib import Path
import re

root = Path(__file__).resolve().parents[1]
base = re.search(r'^url: "([^"]+)"', (root / '_config.yml').read_text(), re.M)[1].rstrip('/') + '/'
social = base + 'assets/profile/helton-lirion-social.jpg'
pages = {
    '': ('Consultor en IA, datos y automatización | Helton Lirion',
         'Consultoría independiente en inteligencia artificial e ingeniería de datos. Te ayudo a integrar sistemas, automatizar tareas y mejorar tus reportes.'),
    'solutions/lector-doc-rag.html': ('Asistente de IA para consultar PDF con fuentes | Helton Lirion',
         'Explora cómo funciona un asistente RAG que responde preguntas en español sobre PDF y muestra referencias al archivo y la página. Incluye código público.'),
    'solutions/data-architecture.html': ('Arquitectura de datos para analizar ventas | Helton Lirion',
         'Proyecto de ingeniería de datos con arquitectura Medallion para consolidar ventas, validar información y analizar compras recurrentes. Consulta el código.'),
    'solutions/ai-agents.html': ('Agentes de IA para automatizar tareas | Helton Lirion',
         'Diseño conceptual de un asistente de inteligencia artificial con acceso controlado a sistemas, revisión humana y registro de acciones.'),
    'resources/': ('Calculadora de automatización y evaluación de IA | Helton Lirion',
         'Estima cuántas horas podrías recuperar al automatizar tareas y evalúa la preparación de tu empresa para la IA. Las respuestas se procesan en tu navegador.')
}
person = {'@id': base + '#person'}
site = {'@id': base + '#website'}
for path, (title, description) in pages.items():
    file = root / (path + 'index.html' if not path or path.endswith('/') else path)
    html = file.read_text()
    url = base + path
    page = {'@type': 'WebPage', '@id': url + '#webpage', 'url': url, 'name': title,
            'description': description, 'inLanguage': 'es', 'author': person, 'isPartOf': site}
    graph = [page, {**site, '@type': 'WebSite', 'url': base, 'name': 'Helton Lirion',
                    'alternateName': 'jhlirion', 'publisher': person},
             {**person, '@type': 'Person', 'name': 'Helton Lirion', 'alternateName': 'jhlirion',
              'url': base, 'image': base + 'assets/profile/helton-lirion.jpg',
              'jobTitle': 'Consultor en inteligencia artificial, ingeniería de datos y automatización',
              'sameAs': ['https://www.linkedin.com/in/jhlirion/',
                         'https://github.com/Jhlirion', 'https://www.instagram.com/jhlirion/']}]
    if not path:
        page['mainEntity'] = person
        services = re.findall(r'<h3 id="(service-\d+)-title">([^<]+)</h3>', html)
        assert len(services) == 4
        for anchor, name in services:
            graph.append({'@type': 'Service', 'name': name, 'provider': person, 'url': base + '#' + anchor})
    elif path.startswith('solutions/'):
        page['mainEntity'] = {'@type': 'CreativeWork', 'name': re.search('<h1>(.*?)</h1>', html)[1],
                              'description': description, 'creator': person, 'url': url}
    meta = {'description': description, 'author': 'Helton Lirion', 'robots': 'max-image-preview:large',
            'og:title': title, 'og:description': description, 'og:url': url, 'og:type': 'website',
            'og:locale': 'es_PE', 'og:site_name': 'Helton Lirion', 'og:image': social,
            'og:image:width': '1200', 'og:image:height': '630',
            'og:image:alt': 'Helton Lirion, consultor en inteligencia artificial, datos y automatización',
            'twitter:card': 'summary_large_image', 'twitter:title': title,
            'twitter:description': description, 'twitter:image': social}
    tags = [f'<title>{escape(title)}</title>', '<meta name="theme-color" content="#0b0b0c">',
            f'<link rel="canonical" href="{url}">']
    for key, value in meta.items():
        attr = 'property' if key.startswith('og:') else 'name'
        tags.append(f'<meta {attr}="{key}" content="{escape(value)}">')
    data = json.dumps({'@context': 'https://schema.org', '@graph': graph}, ensure_ascii=False, indent=2)
    tags.append(f'<script type="application/ld+json">\n{data}\n</script>')
    start = html.index('<title>')
    end = html.index('<link rel="icon"')
    file.write_text(html[:start] + '\n  '.join(tags) + '\n  ' + html[end:])

locations = ''.join(f'  <url><loc>{base}{path}</loc></url>\n' for path in pages)
(root / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n'
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + locations + '</urlset>\n')
robots = root / 'robots.txt'
robots.write_text(re.sub('Sitemap: .*', 'Sitemap: ' + base + 'sitemap.xml', robots.read_text()))
