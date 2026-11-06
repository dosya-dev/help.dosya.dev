---
{
  "articleId": "hc-select-multiple-files",
  "locale": "es",
  "revision": 1,
  "title": "Selecciona varios archivos con seguridad",
  "summary": "Selecciona archivos y carpetas para una acción por lotes, conoce los límites de página y bloqueo y comprueba el recuento antes de mover, compartir, descargar o eliminar.",
  "category": "files",
  "articleSlug": "select-multiple-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con la implementación local el 2026-10-14 en apps/web/src/pages/files.tsx, apps/web/src/hooks/use-files-listing.ts, apps/web/src/lib/files-request.ts, apps/web/src/lib/library-request.ts, apps/web/src/lib/bulk-run.ts, apps/api/src/pages/api/files/index.ts y apps/api/src/pages/api/files/batch-delete.ts. No se ejecutó ninguna acción por lotes en producción.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "seleccionar varios archivos",
    "acciones de archivo por lotes",
    "ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "4022a95e95ff7c79dfda6c46bbf874e0003f6e863c3f23d9bb404e9f603ea44c"
}
---
La selección múltiple en Archivos en la web admite archivos y carpetas. El indicador cuenta ambos tipos; cada acción por lotes tiene sus propias reglas de permisos y combinaciones.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" alt="Selección en Archivos en la web: casillas, tarjetas resaltadas, recuento y acciones por lotes sujetas a permisos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Selecciona elementos visibles, compara cada resaltado con el indicador y elige después una operación por lotes. <a class="workflow-map-full" href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Abre Archivos en la web y comprueba el espacio de trabajo, la carpeta, el filtro o el grupo personal.
- Practica Eliminar con elementos prescindibles. Eliminar carpetas incluye todo su contenido; una foto fija de Foto en directo seleccionada puede incluir su vídeo asociado.
- Desbloquea los archivos con bloqueo completo antes de seleccionarlos. **Seleccionar todo** omite los bloqueados sin token de desbloqueo, pero incluye las carpetas visibles.

## Pasos

1. Pasa el puntero por una fila o tarjeta y marca su casilla. Ctrl-clic en Windows/Linux o Command-clic en macOS también alterna la selección sin abrir el elemento.
2. Continúa hasta que **N seleccionados** coincida con los archivos y carpetas resaltados.
3. Para sustituir la selección por el resultado actual, pulsa **Seleccionar todo**:
   - En carpetas o grupos normales, selecciona todas las carpetas visibles y la página actual de archivos: hasta 100 por defecto.
   - En Fotos, Vídeos o Documentos, selecciona los elementos ya cargados en tandas de 60, no los resultados aún sin cargar.
4. Desmarca la casilla de cualquier elemento añadido por error. **Borrar** descarta toda la selección de archivos y carpetas.
5. Revisa la acción disponible:
   - **Descargar ZIP** requiere permiso de descarga.
   - **Compartir** requiere permiso para crear enlaces compartidos; admite una carpeta o uno o varios archivos, pero no mezclas ni varias carpetas.
   - **Mover** aparece si el rol permite subir archivos o renombrar carpetas.
   - **Eliminar** respeta el permiso para eliminar archivos propios o de cualquiera y abre una confirmación.
6. Ejecuta la acción solo si el indicador, los tipos de elementos y el destino o la confirmación destructiva son correctos.

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="Vista de Archivos que muestra el límite de página de Seleccionar todo en carpetas y grupos normales." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La paginación y la carga gradual de la biblioteca delimitan las filas que alcanza Seleccionar todo. <a href="/screenshots/organize-files-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Cada elemento previsto se resalta una sola vez. El indicador suma los ID de archivos y carpetas seleccionados. Los datos en la nube no cambian hasta ejecutar una acción por lotes.

La selección pertenece a la vista. Cambiar de página, carpeta, espacio de trabajo, filtro, grupo, búsqueda u orden de biblioteca la borra para no arrastrar ID ocultos al nuevo resultado.

## Solución de problemas

**Un archivo bloqueado no se selecciona.** Ábrelo, desbloquéalo y vuelve a seleccionarlo. El control omite deliberadamente los archivos con bloqueo completo aún sin abrir.

**Seleccionar todo no abarca todo el espacio de trabajo.** Solo cubre la página actual o las filas ya cargadas de la biblioteca. Avanza de página o carga más resultados y procesa otro lote tras comprobarlo.

**Eliminar anuncia más elementos de los que aparecen en Eliminado.** La web cuenta como eliminados los 20 ID de cada bloque con éxito HTTP, sin usar los recuentos reales `deleted` y `folders_deleted`. La API puede omitir archivos ocultos, ausentes, ya eliminados o ajenos si solo tienes permiso para eliminar los propios. También puede omitir carpetas por propiedad, bloqueo propio o superior, autorización de la rama, ocultación o error interno al enviarlas a la papelera. Actualiza el origen y **Eliminado** y coteja los ID restantes antes de reintentar.

**La selección de varios propietarios solo se procesó en parte.** Con `delete_own_files`, se omiten archivos subidos por otros y carpetas cuyo contenido requiera `delete_any_file`. Un archivo visible seleccionado con bloqueo propio o superior rechaza todo su bloque HTTP. Separa lo pendiente por propietario o bloqueo y envía solo la selección corregida.

**Otra acción por lotes indica fallos.** Mover y restaurar cuentan éxitos y fallos por elemento. Actualiza la carpeta, compara el aviso con las filas reales y reintenta solo los objetos que siguen en el origen.

## Guías relacionadas

- [Organiza archivos](/files/organize-files)
- [Mueve y renombra archivos](/files/move-and-rename)
