---
{
  "articleId": "hc-archive-save-one-entry",
  "locale": "es",
  "revision": 1,
  "title": "Guarda una sola entrada de un archivo comprimido en dosya",
  "summary": "Guarda una entrada apta del archivo comprimido como archivo independiente en dosya. Revisa el destino, la cuota, el límite de 4 GiB, los permisos y los posibles efectos parciales.",
  "category": "files",
  "articleSlug": "archive-save-one-entry",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/pages/api/files/[id]/archive/save.ts, apps/api/src/lib/container/refusals.ts, apps/web/src/components/folder-picker-dialog.tsx y apps/api/src/lib/ingest/register.ts. No se repitieron pruebas de guardado en producción.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "guardar una entrada de archivo comprimido",
    "Detalles de examen y extracción de archivos comprimidos",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "290bd67fc61144cc4853e4366ea831c1f5b1f3da98a55992c6b50c11aa42e129"
}
---
**Guardar en dosya** copia una entrada del archivo comprimido en un archivo nuevo e independiente en la nube. Conserva el contenedor de origen y consume cuota de almacenamiento para el nuevo objeto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" alt="Guarda desde un archivo comprimido: elige una entrada apta y un destino, y pulsa Guardar aquí; verifica el archivo independiente y cualquier sufijo por conflicto de nombre." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Guarda desde un archivo comprimido: elige una entrada apta y un destino, y pulsa Guardar aquí; verifica el archivo independiente y cualquier sufijo por conflicto de nombre. <a class="workflow-map-full" href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-save-one-entry-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Antes de empezar

- Necesitas acceso de lectura al archivo comprimido de origen y permiso de subida en la carpeta de destino.
- La entrada debe ser un archivo, no un directorio. Se rechazan entradas ZIP cifradas y métodos distintos de Store o Deflate.
- Una entrada guardada no puede superar 4 GiB. El espacio de trabajo necesita cuota disponible suficiente y debe aceptar el nombre y la política de tamaño.

## Pasos

1. Abre el archivo comprimido en **Archivos** y elige la fila apta exacta en **Contenido del archivo comprimido**.
2. Revisa el nombre normalizado, la ubicación completa entre carpetas y el tamaño sin comprimir. Previsualiza si hay visor disponible.
3. Elige **Guardar en dosya**. En **Guardar en carpeta**, ve al destino accesible previsto.
4. Elige la carpeta y pulsa **Guardar aquí**. Seleccionarla no inicia la copia.
5. Espera la respuesta de creación. Abre el destino en **Archivos** y compara el nombre devuelto, los bytes y la vista previa con la entrada de origen. Un conflicto de nombre pasa a `name (2).ext`, luego `name (3).ext`, sin crear una versión nueva del archivo existente.


### Rechazos y recuperación

**This entry is password-protected.** es un rechazo 409. La compresión no compatible devuelve 415 y un archivo comprimido mal formado puede devolver 422. Una entrada mayor de 4 GiB devuelve 413. El destino puede rechazar el guardado por permisos de subida, ruta bloqueada u oculta, reglas de nombres, tamaño o cuota insuficiente del espacio de trabajo.

Si falla antes del registro, no debería aparecer un archivo nuevo. El registro conserva la carpeta elegida, pero resuelve conflictos con nombres activos añadiendo un sufijo numérico antes de la extensión. Tras 50 conflictos, usa un marcador corto del ID de archivo. Si la conexión se interrumpe y la respuesta es incierta, actualiza el destino y busca el nombre antes de reintentar: repetir una solicitud ya completada puede crear otro archivo independiente. Borrar después una copia guardada con éxito es otra acción que la envía a la papelera.

A diferencia de **Guardar todo en dosya**, guardar una entrada no tiene el límite de carpeta de 500 archivos: procesa un índice numérico. La copia guardada ya no depende del archivo comprimido para el acceso normal.

## Resultado esperado

El destino contiene un archivo independiente cuyo contenido y tamaño corresponden a la entrada; el nombre puede llevar un sufijo por conflicto. El ZIP, ISO o IMG original permanece donde estaba, sin recortarse, renombrarse ni marcarse como extraído.

## Guías relacionadas

- [Guarda archivos de un comprimido](/files/archive-save-entry)
- [Examina un archivo comprimido antes de extraer](/files/archive-preview)
