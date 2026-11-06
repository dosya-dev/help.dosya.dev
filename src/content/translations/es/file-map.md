---
{
  "articleId": "hc-file-map",
  "locale": "es",
  "revision": 1,
  "title": "Explora archivos en el mapa",
  "summary": "Busca archivos y carpetas en el Mapa de dosya por ubicación EXIF u origen de subida, aplica filtros de fecha y carpeta y conoce las reglas de privacidad y acceso.",
  "category": "files",
  "articleSlug": "file-map",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente el 14/10/2026 con apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts, apps/web/src/pages/map.tsx y apps/web/src/components/map-filter-panel.tsx; no se consultó por separado el Mapa de producción. Comprobación concreta del código el 23/10/2026 con apps/api/src/lib/location/origin.ts y apps/api/src/lib/location/exif.ts: se excluye la pareja de Null Island (0,0), no toda latitud o longitud válida de cero. Se conserva la fecha original de revisión completa; no se consultó el Mapa de producción.",
  "related": [
    "hc-search-files",
    "hc-preview-files"
  ],
  "keywords": [
    "mapa de archivos",
    "fotos geolocalizadas",
    "metadatos de ubicación",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "2c4e75f99da34f2c859372639f23daa01b33f9a9b3ecf89d28f1110b43da6539"
}
---
Mapa dibuja los marcadores de archivos y carpetas con ubicación del espacio de trabajo actual y las carpetas asignadas. Un archivo puede usar GPS exacto extraído de metadatos de imagen o coordenadas aproximadas del origen de subida. Las carpetas siempre usan orígenes de subida.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-map-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-map-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-map-workflow-map-2026-10-14.webp" alt="Mapa de dosya: posiciones GPS EXIF, orígenes aproximados de subida, análisis pendientes y filtros de carpeta o fecha." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa contadores y filtros para distinguir posiciones EXIF exactas de ubicaciones de subida aproximadas antes de abrir un elemento del mapa. <a class="workflow-map-full" href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-map-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-map-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de usar datos de ubicación

dosya obtiene el origen de subida de la ubicación de red enviada con la solicitud. Es aproximado y puede identificar una salida VPN, pasarela de oficina o red móvil, no el lugar de creación del archivo. Si el análisis posterior encuentra GPS EXIF, sustituye el origen por esas coordenadas exactas. Las carpetas no tienen EXIF y conservan el origen aproximado.

Desactivar el registro del origen de subida del espacio de trabajo quita del Mapa los marcadores de archivos y carpetas derivados de IP; los EXIF pueden seguir apareciendo. No se guardan coordenadas ausentes, fuera de rango ni la pareja `(0, 0)`. No se rechaza un punto válido del ecuador o meridiano de Greenwich solo por tener una coordenada cero. La ubicación puede revelar viajes o rutinas de trabajo sensibles; verifica la etiqueta de origen antes de compartir el mapa.

## Pasos

1. Abre **Mapa** en el espacio de trabajo deseado. Tu rol debe permitir acceder a la página de archivos; si no, la API devuelve `You don't have access to the files page`.
2. Lee los estados: `con ubicación` cuenta marcadores GPS EXIF; `ubicaciones aproximadas`, orígenes de subida; `en análisis` indica archivos pendientes de extracción de ubicación.
3. En web o escritorio, elige **Mostrar ubicaciones aproximadas** solo si te sirven los orígenes aproximados. Se muestran por defecto; el interruptor controla si siguen visibles.
4. Usa **Todas las carpetas** en web o **Todo** en escritorio para elegir carpeta. Incluye esa carpeta y sus descendientes. Los miembros confinados no pueden filtrar fuera de su rama asignada.
5. Introduce fechas **Desde** o **Fin** si hace falta. La web usa los límites UTC del día; el escritorio, los locales. Los archivos se filtran por fecha de captura si existe o de subida; las carpetas, por creación.
6. Desplázate o ajusta el zoom, elige un marcador o agrupación y verifica el nombre del archivo o carpeta.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Visor de archivos de dosya para comprobar identidad y detalles de un elemento abierto desde un marcador del mapa." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Tras abrir un archivo del mapa, compara sus detalles con el marcador elegido para no confundir ubicaciones próximas. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Mapa limita las coordenadas al espacio de trabajo y rama asignados. Los marcadores de archivos excluyen eliminados, ocultos y bloqueados. Los de carpetas excluyen eliminadas y respetan los mismos filtros de rama y fecha; su consulta no aplica los criterios de ocultación o bloqueo de archivos. Las imágenes ráster pueden usar miniaturas; otros archivos y carpetas, iconos. Un marcador de archivo abre su visor; uno de carpeta la abre en Archivos.

Las solicitudes del Mapa devuelven `Cache-Control: no-store`. El móvil considera vigente su consulta de marcadores durante cinco minutos y muestra marcadores simples, sin el panel de filtros de web y escritorio.

## Solución de problemas

- **Aparece `Aún no hay fotos geolocalizadas.` o `Aún no hay archivos ni carpetas con ubicación.`.** Comprueba GPS EXIF, registro del origen de subida y análisis pendientes.
- **Aparece `Todas las ubicaciones son aproximadas. Activa el interruptor de arriba para verlas.`.** Activa **Mostrar ubicaciones aproximadas** o sube una imagen con GPS EXIF.
- **Aparece `No hay marcadores` al filtrar.** Amplía la carpeta, quita una fecha límite o pulsa **Borrar**. **Borrar** restablece carpeta, **Desde** y **Fin**; no cambia el interruptor de ubicaciones aproximadas.
- **El móvil indica `No se pudo cargar el mapa.`** Confirma un espacio de trabajo activo y conexión y pulsa **Reintentar**.

## Guías relacionadas

- [Busca archivos](/files/search-files)
- [Previsualiza archivos](/files/preview-files)
