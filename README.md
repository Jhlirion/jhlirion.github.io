# jhlirion — web personal de Helton Lirion

Una web personal que presenta mi enfoque, servicios y proyectos en datos,
inteligencia artificial y automatización. Logo manuscrito original conservado.

## Estructura

- `/`: Inicio, Sobre mí, Servicios, Proyectos y Contacto.
- `/solutions/`: detalle de los tres proyectos existentes.
- `/resources/`: autoevaluación y calculadora, enlazadas desde el bloque Recursos de la portada.
- `/consulting/`: acceso de compatibilidad que dirige a Servicios en la portada.
  Ya no es una segunda web comercial.

HTML, CSS y JavaScript sin frameworks. Documentación y versiones anteriores
archivadas en `docs/`, excluido del build Jekyll.

## Vista previa y validación

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

```sh
python3 scripts/check_site.py
python3 scripts/check_consulting.py
node --check assets/site.js
node --check assets/consulting.js
node --test scripts/consulting.test.mjs
```

`check_consulting.py` mantiene su nombre histórico y comprueba ahora Recursos,
logo, enlaces y separación del recorrido personal. `--http` añade rutas locales.

## Publicación

GitHub Pages con Jekyll para conservar exclusiones de `_config.yml`.
No añadir `.nojekyll`. La configuración remota no se verificó en esta revisión.
No hacer merge ni publicar sin autorización explícita.

Estado y límites: [CONSULTING_IMPLEMENTATION.md](CONSULTING_IMPLEMENTATION.md).
Los resultados Lighthouse de `docs/consulting-evidence/` pertenecen a una versión
anterior; no son una medición de la web personal simplificada.

## SEO de la marca personal

Los metadatos se sirven en HTML sin depender de JavaScript. Para editar títulos,
descripciones y datos estructurados, actualizar `scripts/update_seo.py` y ejecutar
`python3 scripts/update_seo.py` seguido de `python3 scripts/check_site.py`.
El generador sustituye el bloque desde title hasta antes del favicon y escribe el
sitemap. Para migrar el dominio, cambiar url en _config.yml, regenerar y revisar
también la página de compatibilidad y la configuración de Pages.
