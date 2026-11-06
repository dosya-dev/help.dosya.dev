---
{
  "articleId": "hc-text-editor-unavailable",
  "locale": "es",
  "revision": 1,
  "title": "Soluciona problemas al abrir un archivo de texto para editarlo",
  "summary": "Diagnostica la ausencia de Editar o el aviso Editor no disponible: límite de 2 MiB, detección de tipo, bloqueo, acceso a bytes y reglas de subida.",
  "category": "files",
  "articleSlug": "text-editor-unavailable",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts y apps/api/src/pages/api/upload/init.ts el 14/10/2026. No se consultó producción; esta revisión está pendiente de publicación. Comprobación concreta del código el 23/10/2026 con apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts y el inicio de subidas: distingue el editor de texto sin formato y Markdown de página completa del superpuesto al visor, incluida la carga del contenido actual, controles de guardado, borradores y comprobaciones de conflicto en el cliente. Se conserva la fecha de revisión completa original; no se consultó producción.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "editor de texto no disponible",
    "Edición de texto en el navegador",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "506d03c09a99a62f220f82e86e73bc31ad30600257779c01cdca32abb3c579a0"
}
---
La ausencia de **Editar** suele deberse al tipo de texto, al tamaño o al bloqueo del archivo. Los fallos de carga difieren: el texto sin formato y Markdown usan una pantalla de error de página completa; otros textos legibles usan el aviso **Editor no disponible** del editor superpuesto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" alt="Mapa de cuatro pasos adaptado al tema: requisitos del texto, límite de 2 MiB, bloqueo del archivo y error de carga Editor no disponible." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa distingue los requisitos previos a abrir de los fallos tras elegir Editar. <a class="workflow-map-full" href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-unavailable-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Confirma el tamaño en **Detalles**. La vista previa de texto y Editar tienen un límite exacto de 2 × 1024 × 1024 bytes. Descarga y edita localmente los archivos mayores.
2. Comprueba la extensión o el tipo MIME. Los formatos binarios no compatibles no reciben el editor de texto aunque su nombre contenga caracteres legibles.
3. Comprueba el bloqueo propio del archivo. Un archivo `full_lock` no tiene **Editar** de texto ni tras desbloquearlo con una contraseña válida.
4. Si aparece **Editar**, elígelo una vez. Para `.txt`, `.md` y `.markdown` de Archivos, un fallo mantiene la pantalla de error de página completa con **Reintentar**. Para otros textos, el superpuesto se cierra e indica **Editor no disponible — No se pudo abrir el editor de texto.** si falla la obtención de bytes o el inicio del editor.
5. Actualiza el visor y reintenta tras recuperar la conexión. Si tampoco funciona la vista previa normal, prueba **Descargar**. Pueden impedir el acceso a los bytes las reglas de acceso, los elementos ocultos, los bloqueos de carpetas superiores o que no se encuentre el archivo.
6. Si se abre pero no guarda, trátalo aparte. **No se pudo guardar este archivo.** en página completa o **No se pudo guardar** en el superpuesto puede deberse a `upload_files`, almacenamiento, extensiones, simultaneidad, destino o copias de seguridad bloqueadas.

**Regla de bloqueo completo.** Desbloquear concede acceso a los bytes sin cambiar el modo `full_lock` almacenado, que el editor siempre excluye. Si estás autorizado, quita o cambia el bloqueo completo antes de reabrir el visor. Si no, descarga el archivo y edítalo localmente.

**Lo que no diagnostica la interfaz.** El aviso Editor no disponible del superpuesto agrupa fallos de obtención e inicio. El de página completa muestra el error de carga y un control para reintentar. Ninguno demuestra que el archivo esté dañado. No hay botón para restablecer la caché del editor.

## Resultado esperado

Abres el archivo en CodeMirror o identificas la causa exacta: texto no reconocido, más de 2 MiB, bloqueo completo propio sin cambiar, fallo de acceso a bytes o problema temporal de carga del editor.

## Guías relacionadas

- [Edita archivos de texto legibles](/files/edit-text)
- [Usa el historial de versiones tras un problema al guardar](/files/version-history)
