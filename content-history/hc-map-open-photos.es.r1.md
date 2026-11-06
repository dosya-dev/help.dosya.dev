---
{
  "articleId": "hc-map-open-photos",
  "locale": "es",
  "revision": 1,
  "title": "Abre fotos en el mapa de dosya",
  "summary": "Abre Mapa en web, escritorio o móvil, distingue marcadores EXIF exactos de orígenes aproximados de subida y resuelve la falta de ubicaciones.",
  "category": "files",
  "articleSlug": "map-open-photos",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente con apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts, apps/web/src/pages/map.tsx y apps/mobile/app/map.tsx el 14/10/2026; no se abrió ningún espacio de trabajo de producción durante la comprobación.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "abrir fotos en el mapa",
    "Flujos del mapa de fotos",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "6f705b8019f0dabe10c2e13865853e12be61302ddbcee0feb9a0018680012a2b"
}
---
Mapa puede situar una foto en las coordenadas GPS de sus metadatos EXIF. Si el espacio de trabajo registra orígenes de subida, también puede mostrar una ubicación aproximada de un archivo subido sin GPS EXIF.

<figure class="help-screenshot"><a href="/screenshots/map-open-photos-help-workflow-2026-10-14.webp"><img src="/screenshots/map-open-photos-help-workflow-2026-10-14.webp" alt="Abrir el mapa: marcadores EXIF de fotos, orígenes aproximados de subida, estado del análisis y opciones de recuperación." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Abre Mapa, identifica si la posición procede de EXIF o de la red de subida y espera al análisis de ubicación pendiente antes de investigar por qué falta una foto. <a href="/screenshots/map-open-photos-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Elige el espacio de trabajo correcto y abre **Mapa**. La cuenta debe ser miembro y tener un rol con acceso a la página de archivos.
2. En web o escritorio, espera a que se estabilicen los contadores. `con ubicación` indica GPS EXIF; `ubicaciones aproximadas`, coordenadas de origen de subida; `en análisis`, archivos pendientes de extracción de ubicación.
3. Deja **Mostrar ubicaciones aproximadas** activado para incluir orígenes de subida o desactívalo si solo quieres posiciones EXIF.
4. Busca el marcador con miniatura. Si hay elementos cercanos, elige la agrupación numerada o amplía hasta ver la foto como marcador individual.
5. Elige el marcador de la foto. Web y escritorio abren el visor; el móvil abre la ruta de archivo correspondiente.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Referencia de disponibilidad móvil de dosya: abre Mapa y elige un marcador simple de archivo en iPhone o Android." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>En el móvil, Mapa usa marcadores simples y abre el archivo elegido en su propia ruta, sin mostrar miniaturas de fotos en el mapa. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El archivo elegido se abre desde sus coordenadas guardadas. Una miniatura identifica las imágenes ráster compatibles en web y escritorio; el móvil solo envía ID, coordenadas y tipo de marcador a la vista del mapa. La consulta móvil se considera vigente cinco minutos: una ubicación recién analizada puede requerir recargar pasado ese intervalo.

La posición sirve para navegar, no demuestra dónde ocurrió un hecho. Las coordenadas EXIF se pueden editar antes de subir; un marcador aproximado puede reflejar un proxy o pasarela de red.

## Solución de problemas

- **Falta una foto nueva.** Si `en análisis` no es cero, espera a que acabe el análisis y recarga Mapa. La extracción se hace tras subir, no al tocar el mapa.
- **Solo hay marcadores aproximados.** En web o escritorio, activa **Mostrar ubicaciones aproximadas**. Los ajustes del espacio de trabajo pueden desactivar la creación y visualización de orígenes de subida.
- **Mapa está vacío en el móvil.** El mensaje exacto es `Aún no hay fotos geolocalizadas.`. Confirma que haya un archivo con ubicación accesible en el espacio de trabajo activo; los ocultos, eliminados y bloqueados no generan marcadores.
- **El móvil no obtiene marcadores.** Si aparece `No se pudo cargar el mapa.`, recupera la conexión y pulsa **Reintentar**.

## Guías relacionadas

- [Explora archivos en el mapa](/files/file-map)
- [Previsualiza archivos](/files/preview-files)
