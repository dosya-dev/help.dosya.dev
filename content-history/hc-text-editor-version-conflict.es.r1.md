---
{
  "articleId": "hc-text-editor-version-conflict",
  "locale": "es",
  "revision": 1,
  "title": "Recupera cambios de texto tras un conflicto",
  "summary": "Protege tus cambios de texto si puede haberse guardado otra versión: conserva el borrador, abre el contenido más reciente, combina los cambios deliberadamente y guarda una vez.",
  "category": "files",
  "articleSlug": "text-editor-version-conflict",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts y apps/api/src/pages/api/upload/init.ts el 14/10/2026. No se consultó producción; esta revisión está pendiente de publicación. Comprobación concreta del código el 23/10/2026 con apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts y el inicio de subidas: distingue el editor de texto sin formato y Markdown de página completa del superpuesto al visor, incluida la carga del contenido actual, controles de guardado, borradores y comprobaciones de conflicto en el cliente. Se conserva la fecha de revisión completa original; no se consultó producción.",
  "related": [
    "hc-edit-text",
    "hc-version-history"
  ],
  "keywords": [
    "conflicto de versión en el editor de texto",
    "Edición de texto en el navegador",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "1a4a529da8907cb9aaf34c268afbab12d7d8223377a10f54b1d598f60a5e8c39"
}
---
El editor de página completa para `.txt`, `.md` y `.markdown` consulta los detalles actuales del archivo antes de guardar y puede avisar **Este archivo ha cambiado desde que lo abriste.** El superpuesto de otros textos no lo comprueba. Ninguno envía `expected_version` para hacer atómica la escritura final: la comprobación de página completa no descarta un cambio entre esa consulta y la subida.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" alt="Mapa de cuatro pasos adaptado al tema: copiar el borrador, cerrar sin guardar, reabrir la última versión y combinar cambios antes de Guardar versión." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa muestra cómo conservar y combinar el borrador manualmente: es necesario en el superpuesto y útil también con la comprobación de conflictos del editor de página completa. <a class="workflow-map-full" href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/text-editor-version-conflict-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Deja de editar si sabes que otro cliente guardó el mismo archivo. Si el editor de página completa avisa de un cambio, elige **Cancelar** mientras lo revisas. No elijas **Sobrescribir** automáticamente.
2. Copia todo el borrador en un editor local o archivo temporal seguro. El superpuesto solo conserva el texto en memoria. El de página completa guarda borradores locales si hay almacenamiento del navegador, pero no es guardado en la nube ni recuperación garantizada.
3. Examina **Versiones** y el contenido actual. El editor de página completa ofrece **Guardar como copia** para conservar tu borrador en otro archivo de la misma carpeta y abrirlo. O conserva el borrador localmente antes de salir. Al salir con cambios sin guardar, ofrece **Seguir editando** o **Descartar cambios**; descartar borra también el borrador local.
4. Vuelve a abrir **Editar** con el contenido actual y combina solo los cambios previstos. La edición en página completa siempre carga los bytes actuales; en el superpuesto, elige **Última versión** en la vista previa antes de volver a abrir Editar.
5. Elige **Guardar** en página completa o **Guardar versión** en el superpuesto. **Sobrescribir** guarda deliberadamente el borrador como versión actual nueva tras un aviso de conflicto; no combina documentos. Conserva el borrador si falla y comprueba el contenido actual antes de reintentar tras una respuesta incierta.
6. Vuelve a abrir **Versiones** y examina la fila nueva de **Última versión**. Confirma que contiene los cambios aceptados y los que has combinado.

**Por qué debes coordinar las ediciones.** La API de subida admite `expected_version` y puede rechazar clientes con una versión obsoleta mediante `409 version_conflict`, pero ningún editor lo envía. La comprobación previa de página completa ayuda, pero no garantiza una escritura atómica; el superpuesto no tiene ese aviso. Coordina las ediciones y examina el resultado final.

**Recuperación tras guardar por error.** Mientras una versión anterior siga dentro de los plazos de conservación y límites de versiones, consulta su vista previa y compárala con la fila actual más reciente. Combina los cambios en una versión nueva o usa Restaurar, que crea otra versión sin borrar el historial.

## Resultado esperado

La última versión contiene los cambios aceptados deliberadamente, o el borrador se conserva como copia aparte. Has comprobado el contenido actual sin tratar una comprobación de conflictos en el cliente como garantía de escritura atómica.

## Guías relacionadas

- [Edita texto con los controles actuales](/files/edit-text)
- [Historial de versiones de archivos sin sobrescritura](/files/version-history)
