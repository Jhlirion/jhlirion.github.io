# Web personal — servicios integrados

Actualización: 13 de diciembre de 2026. Rama: `feature/consulting-website`.
Sin commit, merge, push ni publicación. El nombre del archivo se conserva por continuidad.

## Corrección de rumbo

El objetivo actual es mejorar la marca personal y explicar los servicios de Helton
Lirion. Se retiró la estructura de dos presentaciones y la oferta corporativa generalista.
El logo manuscrito `jhlirion`, la fotografía y los tres proyectos se conservan.
No se utiliza un nombre comercial adicional.

La portada sigue un único recorrido: **Inicio → Sobre mí → Servicios → Proyectos
→ Contacto**. Todos los enlaces de su menú apuntan dentro de esa misma página.
La misma navegación se usa en proyectos y recursos para volver al recorrido principal.

## Servicios

Cuatro servicios con necesidad concreta, qué hago, qué recibe el cliente y enlace
contextual a WhatsApp:

1. Definir qué conviene implementar.
2. Ordenar datos y preparar reportes.
3. Automatizar tareas y consultas con IA.
4. Mantener y mejorar una solución.

Un proceso breve de tres pasos explica cómo se inicia y desarrolla el trabajo.
Las áreas técnicas se resumen en Sobre mí, para evitar duplicarlas como otra oferta.
No hay promesas de resultados, clientes, testimonios, precios o experiencia inventada.

## Arquitectura

- `index.html`: portada y servicios integrados con estilo personal negro/blanco/plateado.
- `assets/site.css`: estilos originales más servicios editoriales y reglas móviles.
- `assets/site.js`: menú y estado activo, sin cambios al logo.
- `solutions/*.html`: contenido de proyectos conservado y menú simplificado.
- `resources/index.html`, `assets/resources.css`: solo autoevaluación y calculadora.
  Enlace opcional desde el final de Servicios, sin otro hero comercial ni industrias.
- `assets/consulting.js`, `assets/consulting-data.mjs`: nombres históricos; lógica local
  de las herramientas conservada, sin almacenamiento ni transmisión de respuestas.
- `consulting/index.html`: entrada de compatibilidad, noindex y canonical a portada,
  con redirección a `/#services` y enlaces de respaldo. Los fragmentos antiguos se
  consolidan en Servicios; las herramientas se enlazan en `/resources/`.
- `docs/archived-consulting.html`: copia de la versión anterior, fuera de publicación
  por las exclusiones Jekyll. No se eliminó el trabajo previo.
- `sitemap.xml`: retira Consulting e incluye Recursos. `robots.txt` sigue siendo válido.
- `scripts/check_site.py`: incluye portada, recursos, compatibilidad y proyectos.
- `scripts/check_consulting.py`: comprueba ahora recursos y conservación del logo.

Los recursos CSS antiguos no se cargan en la portada ni en las herramientas.
Las páginas estáticas no requieren dependencias nuevas ni servicios externos.
La fuente Pacifico original se conserva para el logo; no hay rediseño de marca.

## Verificación de esta revisión

- HTML, idioma, H1, anclas, recursos, SVG/XML y exclusiones: OK.
- Comprobación del logo original y ausencia de marca comercial adicional: OK.
- Sintaxis de `site.js` y `consulting.js`: OK.
- Siete pruebas de cálculo, rangos y recomendaciones de autoevaluación: aprobadas.
- `git diff --check`: OK.
- Chrome: menú de cinco enlaces dentro de portada; clic Servicios llega a `#services`.
  Se revisó visualmente el logo y la sección de servicios con sus entregables.
- Recursos: carga comprobada, calculadora con escenario inicial 52 h, S/1.560 al mes
  y S/18.720 al año de capacidad; autoevaluación inicia y bloquea Siguiente sin respuesta.
  No se enviaron mensajes de WhatsApp.

Límites: no se repitieron Lighthouse ni la revisión visual completa de móvil/tablet.
Los estilos se apilan a una columna en móvil; eso no equivale a validación en dispositivo.
Los informes Lighthouse anteriores son históricos y no certifican esta revisión.
La revisión HTTP completa mediante script tampoco se repitió en esta entrega.
El servidor Python sirve docs aunque Jekyll las excluya; no equivale a producción.

## Reproducir

Ver comandos en README. Abrir `http://127.0.0.1:4173/` y navegar a Servicios.
No abrir módulos ES mediante `file://`. Para dominio personalizado, actualizar
canonical, Open Graph, sitemap, robots y `url` de `_config.yml` cuando exista uno
confirmado. No se toca DNS ni CNAME.

## Proyectos — revisión posterior del 13 de diciembre

Se reorganizan los tres proyectos existentes. El asistente documental aparece
primero y destacado; después, arquitectura de datos y diseño de agentes.
Las tarjetas explican estado, propósito y qué revisar; los detalles siguen
problema → trabajo → funcionamiento → evidencia → límites, con tecnología en un
desplegable. Se conserva el logo y la navegación personal.

No se fabrican capturas ni resultados. Los SVG existentes se identifican como
esquemas explicativos. No hay una captura real de interfaz revisada y publicable
entre los recursos locales; no se utiliza una imagen que la simule.

Fuentes: documentos locales `ARCHITECTURE_MEDALLION.md` y `LECTOR_DOC_RAG.md`.
Se pudo consultar de nuevo el README público de lector-doc-rag; la apertura web de
architecture-medallion falló, por lo que su contenido se mantiene dentro del alcance
previamente documentado. No se ejecutaron esos proyectos ni se certifican despliegues.
El diseño de agentes sigue identificado como conceptual y no tiene botón ficticio de código.

Validación: `check_site.py`, `check_consulting.py` y `git diff --check` aprobados.
En Chrome se revisó visualmente la sección destacada y se comprobó la página de
detalle documental con código, evidencia y límites. No se repitió una auditoría
Lighthouse ni una revisión visual móvil completa para estos cambios.

### Tarjetas compactas de proyectos

Por aprobación del usuario, los tres proyectos pasan a tarjetas de texto del mismo
peso visual: área, estado, título, descripción breve y enlace. Se retiran de la
portada los diagramas y el bloque repetido «Para revisar». Los diagramas permanecen
en las páginas de detalle. Tres columnas en escritorio, dos en tablet y una en
móvil; sin cambios al contenido técnico, logo o fotografía. HTML y enlaces validados.

### Servicios en filas con ilustración

Cuatro filas editoriales con ilustración SVG pequeña, nombre profesional,
descripción, detalle nativo «Qué incluye» (trabajo y entregables) y contacto
contextual. Las ilustraciones se apilan y reducen en móvil. No se modifica el logo.
HTML/anclas, SVG, recursos, contraste y diff validados. No se confirmó el renderizado
final en navegador: la revisión se interrumpió por cambios del usuario en Chrome.
Los desplegables usan details/summary nativos y no añaden JavaScript ni dependencias.

## Perfil profesional y SEO · 13 de diciembre de 2026

La portada da prioridad al contacto directo y a la experiencia verificable. Servicios
explica decisiones concretas y enlaza proyectos. Las fichas incluyen ejemplos
ilustrativos, alcance y acceso a WhatsApp. Tecnologías y Recursos siguen a
Proyectos. Se conservan la fotografía, la firma y las cinco opciones de navegación.

Se generó la imagen social de 1200 × 630 con Chrome, la foto y la tipografía
originales. Los títulos, las descripciones, Open Graph, Twitter y JSON-LD están
en el HTML de las cinco URL del sitemap. El generador y las pruebas se documentan
en README. No se añadieron dependencias en producción.

Chrome local comprobó el ancho de las cinco páginas en 360, 390, 768, 1024,
1440 y 1920 px, el menú móvil y los cuatro desplegables. Capturas de portada
y resumen de Lighthouse móvil en docs/profile-evidence. LCP y TBT en ms.
No se midió INP de campo. La auditoría local no mide posicionamiento ni indexación.

Se incorporó el perfil confirmado de LinkedIn en Contacto y en Person.sameAs de las cinco páginas.
Quedan por confirmar la formación y el correo profesional. Las ilustraciones de los proyectos no son capturas
de aplicaciones. Tras aprobar y desplegar, comprobar las URL públicas en
Search Console, enviar sitemap.xml y revisar consultas, impresiones y clics.
