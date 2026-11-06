---
{
  "articleId": "hc-map-missing-photo",
  "locale": "es",
  "revision": 1,
  "title": "Soluciona la ausencia de una foto en el mapa",
  "summary": "Comprueba análisis, metadatos GPS, origen aproximado de subida, filtros, bloqueo, ocultación, eliminación y recarga para diagnosticar una foto ausente del Mapa.",
  "category": "files",
  "articleSlug": "map-missing-photo",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/api/src/pages/api/map/pins.ts, apps/api/src/lib/location/origin.ts, apps/web/src/pages/map.tsx y apps/mobile/app/map.tsx. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "foto ausente del mapa",
    "Flujos del mapa de fotos",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "6b33bff0043e58d52091aba6ae4224ccf8103761074db095aeffb4479b839709"
}
---
Una foto solo aparece en Mapa si dosya tiene una ubicación utilizable y la persona que la consulta puede recibir su marcador. Comprueba metadatos, procesamiento, visibilidad y filtros, en ese orden.

<figure class="help-screenshot"><a href="/screenshots/map-missing-photo-help-workflow-2026-10-14.webp"><img src="/screenshots/map-missing-photo-help-workflow-2026-10-14.webp" alt="Flujo en modo oscuro de cuatro pasos: Mapa, detalles de la foto, confirmación de metadatos y recarga para una foto ausente." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Las tarjetas llevan del Mapa activo a los detalles, la confirmación de metadatos de ubicación y una vista reabierta tras el procesamiento. <a href="/screenshots/map-missing-photo-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**De dónde sale un marcador**

dosya puede usar GPS EXIF integrado en la imagen o un origen aproximado registrado al subir. Este puede señalar una pasarela de red o VPN, no dónde se tomó la foto. Si el registro del origen estaba desactivado y el archivo no tiene GPS EXIF, no hay ubicación para crear un marcador.

## Pasos

1. Busca la foto exacta en **Archivos** y confirma que no esté en la papelera. Anota nombre, carpeta, fecha de subida, bloqueo y si el miembro actual puede abrirla.
2. Abre **Mapa** en el navegador. Si aparece **en análisis** en la cabecera, espera al análisis de ubicación y recarga. Una imagen recién procesada puede no estar en la respuesta ya visible.
3. Borra filtros de carpeta, **Desde** y **Fin**. Comprueba **Mostrar ubicaciones aproximadas** aparte: **Borrar** no cambia ese interruptor.
4. Si procede de una cámara, examina el original para buscar metadatos GPS. Una copia redimensionada, exportada o sin datos privados puede haber perdido EXIF aunque el original lo conserve.
5. Comprueba el acceso como el miembro afectado. Se excluyen marcadores de archivos eliminados, ocultos y bloqueados; el límite de la raíz asignada puede excluir una carpeta antes de filtrar el mapa.


**Interpreta el estado vacío**

**Aún no hay fotos geolocalizadas.** indica que no quedan marcadores visibles ni análisis pendientes. **Aún no hay archivos ni carpetas con ubicación.** con **Buscando ubicaciones en tus archivos…** indica procesamiento pendiente. **No hay marcadores** con el mensaje de ubicaciones aproximadas indica que el interruptor oculta todos los resultados actuales.

El mapa móvil no tiene el panel web de carpeta y fecha y puede reutilizar una respuesta hasta cinco minutos. Ábrelo de nuevo tras el análisis o verifica primero en el navegador. Mostrar la ubicación no reescribe la foto; desactivar marcadores aproximados solo cambia la vista actual.

## Resultado esperado

La foto aparece tras el procesamiento si tiene ubicación GPS EXIF u origen de subida permitido, supera los filtros activos y es visible y está desbloqueada para el miembro.

## Guías relacionadas

- [Explora archivos en el mapa](/files/file-map)
- [Previsualiza archivos](/files/preview-files)
