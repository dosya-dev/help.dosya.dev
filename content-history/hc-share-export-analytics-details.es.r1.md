---
{
  "articleId": "hc-share-export-analytics-details",
  "locale": "es",
  "revision": 1,
  "title": "Captura estadísticas de elementos compartidos para revisión",
  "summary": "Revisa estadísticas de 7, 30 o 90 días y captura los 25 eventos visibles, teniendo en cuenta que la web no permite exportar CSV.",
  "category": "sharing",
  "articleSlug": "share-export-analytics-details",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código actual revisado localmente el 14/10/2026; no se verificó el despliegue en producción. Referencias: apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts. Comprobación puntual el 23/10/2026 con apps/web/src/pages/share-analytics.tsx y apps/api/src/pages/api/shares/[id]/analytics.ts: no hay exportación por enlace. El título ahora describe el registro manual o captura de las pruebas visibles limitadas. Se conservan instrucciones y fecha de revisión completa; sin intentar exportar en producción.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "capturar detalles de estadísticas para compartir",
    "detalles de estadísticas de elementos compartidos",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "a2468fb54251226414d4c38c970ad372681c6d146e0910154cc77a4ff37928b0"
}
---
La página web actual de estadísticas no tiene control CSV ni de exportación. Puedes revisar intervalo, contadores, alcance, destinatarios y los 25 eventos más recientes, y conservar esas pruebas visibles.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" alt="Cuatro pasos: abrir estadísticas del enlace exacto, filtrar los 25 eventos más recientes, anotar columnas visibles y capturar la página sin exportar CSV." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conserva las estadísticas con su intervalo, límite de filas cargadas y significado del país Desconocido: la web actual no permite exportar. <a class="workflow-map-full" href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Compartido** → **Míos**, elige el enlace y confirma URL exacta y estado en sus estadísticas.
2. Elige **7 d**, **30 d** o **90 d**. La cronología muestra primeras aperturas y descargas por día. Un hash de IP repetido no cuenta como otra primera apertura.
3. Usa **Todos**, **Aperturas** o **Descargas** sobre el registro de accesos. Solo filtra filas ya cargadas. La web pide los 25 eventos más recientes y muestra **Mostrando N de total eventos**.
4. Anota las columnas visibles: **Cuándo**, **Evento**, **Visitante**, **País** y **Dispositivo**. Visitante es un fragmento de ocho caracteres de un hash de IP unidireccional. El país **Desconocido** incluye ubicación perimetral ausente y filas anteriores al registro de país.
5. Si necesitas un documento de revisión, usa las funciones de impresión o captura de pantalla del navegador. La web actual no tiene acción **Export**, CSV ni descarga de estadísticas.
6. Añade intervalo, hora de captura, filas cargadas y total de eventos a la nota. No des a entender que el recuento visible de países cubra más de los 25 cargados.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Vista de actividad compartida con filas de acceso y descarga usadas para la captura de revisión." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Captura la actividad con el intervalo y la línea **Mostrando N de total eventos**: la web no tiene botón de exportación. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Tienes una captura con alcance claro de las estadísticas que muestra la web, incluidos intervalo y límite de filas, sin afirmar que existe exportación.

**El alcance cuenta dispositivos y navegadores de hasta 5.000 filas de visitantes distintos e indica si se truncó.**
**Los eventos de enlaces restringidos no se pueden atribuir a destinatarios individuales.**

## Guías relacionadas

- [Lee las estadísticas para compartir](/sharing/analytics)
- [Lee la actividad de enlaces](/sharing/link-activity)
