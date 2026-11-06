---
{
  "articleId": "hc-preview-refresh-new-version",
  "locale": "es",
  "revision": 1,
  "title": "Actualiza la vista previa tras reemplazar un archivo",
  "summary": "Actualiza tras subir un archivo con el mismo nombre, elige Última versión y evita confundir una versión anterior elegida expresamente con contenido desactualizado.",
  "category": "files",
  "articleSlug": "preview-refresh-new-version",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14: apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/web/src/lib/file-url.ts, apps/api/src/pages/api/files/[id]/versions.ts. No se probó el comportamiento en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "actualizar vista previa de nueva versión",
    "solución de problemas de vista previa de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "dc2917eb1629e4751827672f0c52111e4788e905f323396f1c1d6b872c31c086"
}
---
Subir otro archivo con el mismo nombre crea una versión en el registro existente. El visor carga las versiones del historial de más reciente a más antigua y marca la primera fila como **Última versión**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" alt="Nueva versión: actualiza Archivos, reabre la fila del archivo original, elige Última versión y verifica el cambio de contenido y número." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Actualiza Archivos, reabre la fila del archivo original, elige Última versión y verifica el cambio de contenido y número. <a class="workflow-map-full" href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-refresh-new-version-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Las URL de vista previa de datos sin procesar y PDF incluyen la versión elegida. Si pulsas expresamente una anterior en **Versiones**, cerrar y reabrir es la forma más clara de volver a la última tras actualizar la lista.

## Pasos

1. Completa el reemplazo y espera a que la subida se complete correctamente. Actualiza la vista previa solo cuando exista la nueva versión.
2. Cierra el visor para no confundir su selección de versión con la lista actualizada.
3. Actualiza Archivos con **Actualizar** del menú del área vacía o recarga la página; reabre la fila del mismo archivo original.
4. Abre **Versiones** y pulsa la primera fila con **Última versión**.
5. Confirma el número de versión, la hora de subida, el tamaño y un cambio de contenido conocido en la vista previa.
6. Si sigue el contenido antiguo, comprueba que se creara una versión de este archivo y no otro renombrado por conflicto; actualiza una vez más.

**Restaurar** en una fila anterior escribe datos: convierte ese contenido histórico en actual y no sirve como actualización inocua. Elegir una versión antigua solo lee. Las vistas previas actuales en caché usan el archivo y la versión como clave: aumentar correctamente la versión produce otra URL de origen.

## Resultado esperado

El visor reabierto muestra Última versión y su contenido nuevo. Las anteriores siguen seleccionables; actualizar la vista previa no exige restaurar ni subir otra vez.

## Guías relacionadas

- [Previsualiza archivos](/files/preview-files)
- [Resuelve las vistas previas no compatibles](/files/preview-unsupported-download)
