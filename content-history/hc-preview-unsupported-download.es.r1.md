---
{
  "articleId": "hc-preview-unsupported-download",
  "locale": "es",
  "revision": 1,
  "title": "Abre un tipo de archivo sin vista previa en dosya",
  "summary": "Usa las opciones exactas Abrir como texto y Descargar ante un formato sin vista previa, interpreta los datos binarios y conserva intacto el original en la nube.",
  "category": "files",
  "articleSlug": "preview-unsupported-download",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14: apps/web/src/components/file-viewer.tsx, apps/web/src/lib/helpers.ts, apps/web/src/lib/file-url.ts, apps/api/src/pages/api/files/[id]/download.ts. No se probó el comportamiento en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "descargar archivo sin vista previa",
    "vistas previas de documentos y datos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "9951ffc6d16988d48aa3d9a9e0316ab5235ce216be1b92ae552040fc85131c10"
}
---
Si ningún visor especializado admite el archivo, dosya muestra su extensión e indica **No hay vista previa para este tipo de archivo. Puedes abrirlo como texto sin formato, pero el contenido binario aparecerá ilegible.**

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" alt="Archivo no compatible: comprobar datos, interpretar texto binario ilegible, validar una descarga desconocida y abrir la copia intacta en una aplicación compatible." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comprueba los datos del archivo, interpreta texto binario ilegible, valida una descarga desconocida y abre la copia intacta en una aplicación compatible. <a class="workflow-map-full" href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-unsupported-download-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Abrir como texto** es una opción de diagnóstico voluntaria; no convierte el archivo. El visor rechaza archivos de más de 2 MB y normalmente avisa si parecen datos binarios; esta acción explícita acepta que puedan verse ilegibles. **Descargar** conserva los bytes guardados si lo permiten el bloqueo y los permisos.

## Pasos

1. Revisa el nombre, la extensión, MIME y la versión elegida en los detalles del visor.
2. Usa **Abrir como texto** solo si puede contener texto legible o necesitas expresamente una vista de diagnóstico de datos sin procesar.
3. No interpretes los caracteres binarios ilegibles como corrupción del origen.
4. Pulsa **Descargar** para obtener el original intacto y abrirlo en su aplicación nativa.
5. Analiza o valida la descarga según tu organización antes de abrir un ejecutable o archivo comprimido desconocidos.
6. Abre la copia en una aplicación compatible y comprueba el contenido; conserva el origen en la nube hasta confirmar el formato.

Un archivo con bloqueo completo exige desbloqueo para leer sus bytes. Solo lectura permite vista previa por las vías integradas admitidas y puede impedir descargar adjuntos. Si no aparece ninguna acción, revisa el bloqueo y el acceso en vez de cambiar la extensión.

## Resultado esperado

Inspeccionas conscientemente como texto el archivo no compatible o lo descargas byte por byte para otra aplicación. Ningún intento reescribe el original ni promete que los datos binarios sean legibles.

## Guías relacionadas

- [Previsualiza archivos](/files/preview-files)
- [Revisa un archivo comprimido](/files/archive-preview)
