---
{
  "articleId": "hc-desktop-photo-map",
  "locale": "es",
  "revision": 1,
  "title": "Abre el mapa de fotos en la aplicación de escritorio",
  "summary": "Abre el mapa del espacio de trabajo activo, distingue ubicaciones GPS y aproximadas, resuelve errores del análisis o del fondo y abre archivos o carpetas del mapa.",
  "category": "desktop",
  "articleSlug": "desktop-photo-map",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código local revisado el 14/10/2026 frente a apps/desktop/src/renderer/pages/MapPage.tsx, apps/desktop/src/renderer/lib/map/map-pins.ts, apps/desktop/src/renderer/lib/map/map-cluster.ts, apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts y apps/desktop/tests/e2e/map.spec.ts. Se verificaron orígenes EXIF/IP, ajuste de registro del origen de subida, recuentos, estados vacíos y de fondo, encuadre inicial, destinos al pulsar y comportamiento de solo lectura. No se volvió a probar en producción.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "mapa de fotos de escritorio",
    "mapa, duplicados y multimedia de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "715f051dfa1b54aa714d79e834913c8885a67ebe5c5f3aaff3dd7ac4c0f43fa9"
}
---
**Mapa** de escritorio muestra ubicaciones disponibles para el espacio de trabajo activo. Los metadatos GPS de fotos crean marcadores exactos. Si el espacio de trabajo registra el origen de subida, la IP puede generar ubicaciones aproximadas de archivos o carpetas, visibles por defecto.

<figure class="help-screenshot"><a href="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp" alt="Mapa del espacio de trabajo: marcadores GPS exactos, ubicaciones de subida aproximadas, recuentos y estados vacíos." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La etiqueta de estado distingue registros de ubicación GPS, aproximados y aún en análisis del espacio de trabajo activo. <a href="/screenshots/desktop-photo-map-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Inicia sesión, elige el espacio de trabajo previsto y pulsa **Mapa** en la navegación. El mapa lee registros de ubicación accesibles. Abrirlo no añade metadatos GPS ni mueve archivos ni modifica el historial de subidas.

## Pasos

1. Lee la etiqueta de estado: muestra valores como **2 con ubicación**, **3 ubicaciones aproximadas** y **1 en análisis**.
2. Deja **Mostrar ubicaciones aproximadas** activo para incluir posiciones registradas por IP de subida, o desactívalo si solo quieres datos GPS. No recupera datos aproximados que el ajuste de registro del espacio de trabajo no guardó.
3. Deja que el primer conjunto de resultados se encuadre automáticamente. El encuadre inicial no supera el nivel 12 de zoom para dar contexto a marcadores cercanos.
4. Pulsa un marcador de archivo para abrir su visor. Uno de carpeta abre esa carpeta en **Archivos**.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Navegación del espacio de trabajo en dosya de escritorio: destino Mapa y vuelta a Archivos." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Un marcador de archivo abre el visor; uno de carpeta vuelve a su ubicación en Archivos. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Las coordenadas exactas proceden de EXIF. Las aproximadas pueden reflejar la red de subida, no el lugar donde se creó el contenido. Tenlo en cuenta antes de usar un marcador como prueba de la ubicación de alguien.

## Resultado esperado

Aparecen los elementos accesibles con ubicación del espacio de trabajo elegido. Pulsar un marcador abre su archivo o carpeta sin modificarlo.

## Resolución de problemas

**«El fondo del mapa no está disponible ahora. Los marcadores siguen funcionando.»** indica que falló el fondo pero los marcadores interactivos siguen disponibles.

**«Aún no hay fotos geolocalizadas.»** aparece si nada tiene ubicación. Si sigue el procesamiento, muestra **«Aún no hay archivos ni carpetas con ubicación.»** y **«Buscando ubicaciones en tus archivos…»**. Si ocultas las aproximadas, **«No hay marcadores»** puede ir seguido de **«Todas las ubicaciones son aproximadas. Activa el interruptor de arriba para verlas.»**

Si no aparecen marcadores aproximados o carpetas, revisa si el espacio de trabajo registra el origen de subida. Desactivarlo excluye datos IP del mapa. El interruptor de ubicaciones aproximadas solo filtra registros devueltos por la API.

## Guías relacionadas

- [Explora el mapa](/files/file-map)
- [Revisa duplicados](/files/review-duplicates)
