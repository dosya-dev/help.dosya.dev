---
{
  "articleId": "hc-mobile-photo-map",
  "locale": "es",
  "revision": 1,
  "title": "Explora fotos geolocalizadas en el mapa móvil",
  "summary": "Usa los marcadores y agrupaciones del espacio de trabajo en el mapa móvil, conoce la caché de cinco minutos y abre el archivo o carpeta correctos desde una ubicación.",
  "category": "files",
  "articleSlug": "mobile-photo-map",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/app/map.tsx, apps/mobile/src/map/api.ts, apps/mobile/src/map/map-page/main.js y apps/mobile/src/map/mapHtml.generated.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "mapa de fotos móvil",
    "Herramientas de archivos del móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "f36fd3ad8acff0c2c94f5658dd4770913f8b5a1349e71fcb5959f6ca1e92b823"
}
---
El **Mapa** móvil dibuja archivos y carpetas con coordenadas del espacio de trabajo. Solo envía ID, longitud, latitud y tipo a la página local del mapa; los marcadores no contienen nombres ni miniaturas de fotos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" alt="Mapa de fotos: elige espacio de trabajo, despliega una agrupación o abre su primer elemento según el tipo, abre un marcador y verifica archivo o carpeta aparte." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Mapa de fotos: confirma el espacio de trabajo, despliega una agrupación o abre su primer elemento devuelto y verifica el destino como archivo o carpeta según el tipo de marcador registrado. <a class="workflow-map-full" href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-map-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La consulta considera vigentes los datos en caché durante 5 minutos: pueden reutilizarse, no se programa una recarga cada cinco minutos. El mapa encuadra los marcadores una vez por espacio de trabajo y conserva tu desplazamiento y zoom al obtener datos nuevos.

## Pasos

1. Confirma el espacio de trabajo activo y abre **Ajustes** → **Mapa**.
2. Espera al mapa y sus datos; lee la insignia **Con GPS: _N_** si hay puntos.
3. Desplázate y amplía la zona esperada; toca una agrupación para acercarte aunque el mapa base no tenga etiquetas o no esté disponible.
4. Si no se puede desplegar más allá del límite, tócala para abrir su primer elemento devuelto, archivo o carpeta.
5. Toca un marcador de ubicación para abrirlo; dosya usa el tipo registrado para elegir ruta de archivo o carpeta.
6. En un archivo, verifica nombre, vista previa y detalles; en una carpeta, título y contenido antes de actuar.

### Comportamiento de las agrupaciones

MapLibre agrupa coordenadas cercanas con un radio de 60 píxeles. Con mucho zoom, los elementos de coordenadas idénticas no pueden separarse. Tocar abre el primer elemento de la agrupación según su tipo registrado: el destino puede ser un visor de archivo o una carpeta. Vuelve al mapa o usa el listado para examinar los demás.

La pantalla cuenta los marcadores dibujados, no el desglose GPS/aproximados/pendientes del servidor. **Aún no hay fotos geolocalizadas.** indica que la consulta correcta no devolvió marcadores. **No se pudo cargar el mapa.** indica un fallo del espacio de trabajo o la solicitud de red y ofrece **Reintentar**.

### Sin mapa base o con subidas recientes

dosya comprueba el mapa base aparte. Si no hay teselas, dibuja un fondo claro u oscuro liso y sigue mostrando las coordenadas. Las ubicaciones recién subidas o analizadas no activan un temporizador de cinco minutos. Cuando la consulta queda obsoleta, una apertura posterior de Mapa puede obtenerla de nuevo. Tras un error, **Reintentar** repite la consulta de inmediato.

## Resultado esperado

El mapa muestra elementos con ubicación del espacio de trabajo activo, despliega agrupaciones normales y abre el archivo o carpeta correspondiente al tocar un marcador. La falta de etiquetas, miniaturas o teselas no impide navegar.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Revisa duplicados](/files/review-duplicates)
