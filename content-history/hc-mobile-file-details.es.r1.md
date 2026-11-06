---
{
  "articleId": "hc-mobile-file-details",
  "locale": "es",
  "revision": 1,
  "title": "Revisa los detalles y las acciones de un archivo en el móvil",
  "summary": "Abre la ficha de un archivo en el móvil, distingue los metadatos de la vista previa de los detalles ampliados y descubre qué filas solo aparecen cuando hay datos.",
  "category": "files",
  "articleSlug": "mobile-file-details",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/viewer/ViewerSheet.tsx, apps/mobile/src/viewer/ViewerDetails.tsx, apps/mobile/src/viewer/ViewerMoreSheet.tsx y apps/mobile/src/viewer/viewerModel.ts. No se probó en producción; esta revisión está pendiente de publicación. Comprobación puntual del pie el 23/10/2026: apps/mobile/src/viewer/ViewerActions.tsx:61 usa ringLabel de apps/mobile/src/files/downloadModel.ts:171; en reposo dice Descargar, distinto de Guardar en la alternativa del visor de vídeo. Sin cambios de comportamiento.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "detalles de archivos en el móvil",
    "Herramientas de archivos en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "29d24947a90640bc8117d114d828f327288b0854d6c63f5c0b3718acae4bb40a"
}
---
El visor móvil separa un breve resumen de metadatos de la ficha ampliada **Detalles**. Omite los campos desconocidos en vez de mostrar **Desconocido**, por lo que dos archivos pueden tener filas distintas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" alt="Detalles de un archivo en el móvil: panel del visor, metadatos, acción Detalles del archivo, filas ampliadas y archivos vecinos de la carpeta cuando están disponibles." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Detalles de un archivo en el móvil: abre el archivo, lee el resumen y la insignia de bloqueo, amplía **File details**, examina las filas disponibles y verifica el nombre seleccionado antes de actuar. <a class="workflow-map-full" href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El resumen empieza por el tamaño y un tipo legible, como **Imagen JPEG**, **PDF**, **Markdown** o **Documento de Word**. Añade datos del tipo cuando se han medido y la fecha de incorporación.

## Pasos

1. Abre el archivo desde **Archivos** y confirma su nombre al pie del visor.
2. Lee la insignia junto al nombre: **Bloqueado** exige contraseña; **Solo lectura** permite ver, pero impide guardar.
3. Lee tamaño, tipo y fecha de incorporación; las imágenes pueden añadir dimensiones; el audio y vídeo, duración; los documentos, páginas o líneas; los contactos, su número; los libros, el progreso de lectura.
4. Arrastra el panel inferior hacia arriba o elige **Más** → **Detalles del archivo** si está contraído.
5. Revisa las filas presentes: **Tipo**, **Tamaño**, **Añadido** y, si hay datos, **Modificado**, **Añadido por**, **Guardado en**, **Versión**, **Enlaces** y **Extensión**.
6. Verifica de nuevo el nombre y la vista previa antes de elegir **Descargar**, **Enlace**, **Versiones**, **Más** o una acción destructiva.

### Reglas de los detalles

**Modificado** solo aparece si difiere de **Añadido**. **Guardado en** indica la ciudad de la región de almacenamiento, no una ruta de carpeta. **Versión** solo aparece si es mayor que 1; **Enlaces**, si hay al menos un enlace para compartir activo.

Si abriste el visor desde una lista de carpeta, al ampliar Detalles pueden aparecer miniaturas de **En esta carpeta**. Elegir una cambia el archivo actual sin añadir otra ruta al historial de Volver. Un enlace directo o resultado de búsqueda puede carecer de ese contexto.

### Acciones de Más

El menú puede incluir **Renombrar**, **Mover a carpeta**, **Hacer una copia**, **Compartir por…**, **Restaurar en el móvil** para VCF, **Detalles del archivo**, **Editar documento** para Office, **Comentarios** y **Mover a la papelera**. Depende del tipo de archivo, modo de bloqueo, estado ampliado y permisos. Al mover a la papelera la imagen de una Foto en directo, se pregunta si también quieres eliminar su vídeo asociado.

## Resultado esperado

La ficha ampliada identifica el archivo seleccionado con todos los metadatos que facilitó la API y oculta los ausentes. Toda acción se aplica al nombre mostrado en el visor y el panel Más.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Revisa los duplicados](/files/review-duplicates)
