# Recursos visuales

Actualización: 28 de octubre de 2026.

## Marca

`jhlirion` utiliza Pacifico por decisión expresa del usuario. Se conserva la fuente local `assets/fonts/Pacifico-Regular.ttf` y su licencia SIL Open Font License en `assets/fonts/Pacifico-OFL.txt`. Fuente: repositorio oficial Google Fonts, `ofl/pacifico/`.

La marca no incluye punto. El resto de la página usa fuentes sans serif de sistema.

## Favicon

Se conserva el diseño vectorial existente `assets/brand.svg`, con su color de fondo adaptado al plateado oscuro del rediseño. No se creó un nuevo símbolo de marca.

## Otros recursos

Diagramas propios `assets/diagrams/data-architecture.svg` y `assets/diagrams/ai-agents.svg`, compartidos entre tarjetas y páginas de detalle. Tienen dimensiones reservadas y alternativas descriptivas. No representan infraestructura real, métricas ni resultados. Los componentes se explican en texto en cada detalle.

Las fotografías, gráficos de servicios, logos de herramientas y animación orbital anteriores ya no forman parte de esta versión. No hay dependencias de imágenes o fuentes externas.

## Avatar del encabezado

`assets/profile/helton-lirion.jpg`: retrato proporcionado por Helton Lirion, optimizado a JPEG de 720 × 960 píxeles. Se muestra a la derecha del nombre principal con recorte circular mediante CSS y borde plateado. La alternativa accesible es «Retrato de Helton Lirion». El archivo original permanece intacto. About contiene únicamente presentación textual; los valores se integran en esa descripción.

## Arquitectura Medallion

`assets/diagrams/data-architecture.svg` muestra Fuentes → Bronze → Silver → Gold, con consumo analítico desde Gold y Data Science desde Silver y Gold. La ficha y los textos alternativos comparten el mismo alcance conceptual.

Referencia técnica consultada: https://learn.microsoft.com/en-us/azure/databricks/lakehouse/medallion . El diseño no implica uso de una plataforma concreta ni una implementación desplegada.

## Tecnologías — 13 de diciembre de 2026

Bloque autorizado por declaración directa del usuario: usa más OpenAI; utilizó
Llama para RAG y n8n; diseñó arquitectura en Azure y Databricks; conoce Claude y
Gemini. No se atribuyen certificaciones, alianzas ni despliegues en esas plataformas.
Claude y Gemini aparecen como conocimiento, sin el mismo énfasis que las herramientas usadas.

Iconos locales obtenidos del catálogo Simple Icons (SVG sin scripts, convertidos
a monocromo mediante CSS; no se modifica el archivo fuente):

- OpenAI, Microsoft Azure, Databricks y Meta:
  `https://cdn.jsdelivr.net/npm/simple-icons@11.15.0/icons/{openai,microsoftazure,databricks,meta}.svg`
- n8n: `https://cdn.jsdelivr.net/npm/simple-icons@13.21.0/icons/n8n.svg`

El símbolo Meta identifica al proveedor de Llama, etiquetado explícitamente
«Llama · Meta»; no se presenta como un logotipo propio de Llama.
Los nombres visibles acompañan los SVG decorativos con alt vacío. Sin peticiones
a terceros al visitar la web. La firma personal jhlirion permanece intacta.

### Ampliación autorizada del bloque

Se añaden Claude (Anthropic) y Gemini (Google) al bloque principal a petición
del usuario. Iconos locales de Simple Icons 13.21.0: `claude.svg` y
`googlegemini.svg`, obtenidos del mismo CDN documentado arriba. Se retira la
frase de familiaridad; las etiquetas describen categorías tecnológicas y no
niveles de dominio: IA generativa, modelos de lenguaje, IA multimodal,
automatización/integración, infraestructura cloud e ingeniería de datos/analítica.
La inclusión de Claude/Gemini no atribuye proyectos o despliegues realizados.

## Ilustraciones de servicios

Cuatro SVG originales en `assets/services/`: diagnóstico, flujo de datos,
automatización y seguimiento. Trazos plateados, sin imágenes externas ni fuentes.
Decorativos (`alt` vacío), con texto accesible contiguo. Tamaño fijo y carga diferida.
