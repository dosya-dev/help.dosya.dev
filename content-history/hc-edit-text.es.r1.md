---
{
  "articleId": "hc-edit-text",
  "locale": "es",
  "revision": 1,
  "title": "Edita un archivo de texto en el navegador",
  "summary": "Edita archivos de texto compatibles de hasta 2 MiB en el navegador de dosya. Guarda todo el contenido como versión nueva y resuelve fallos de guardado de forma segura y con conexión.",
  "category": "files",
  "articleSlug": "edit-text",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-detect.ts, apps/api/src/pages/api/upload/init.ts y apps/api/src/lib/upload/init-gates.ts. No se repitieron pruebas en producción. Comprobación concreta del código el 23/10/2026 con apps/web/src/pages/text-editor.tsx, apps/web/src/components/file-viewer.tsx, apps/web/src/components/text-editor.tsx, apps/web/src/lib/text-edit.ts, apps/web/src/lib/text-drafts.ts y el inicio de subidas: distingue el editor de texto sin formato y Markdown de página completa del editor superpuesto al visor, incluida la carga del contenido actual, controles de guardado, borradores y comprobaciones de conflicto en el cliente. Se conserva la fecha de revisión completa original; no se consultó producción.",
  "related": [
    "hc-preview-files",
    "hc-version-history"
  ],
  "keywords": [
    "editar archivo de texto",
    "editor del navegador",
    "guardar texto",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "46978778fbb89a7c778dc0e00dc3ad7dd89a49e154075d1a12115e8224f86cd9"
}
---
El visor del navegador permite editar archivos de texto reconocidos de hasta 2 MiB. Guardar sube todo el contenido del editor como versión nueva del mismo archivo de dosya; no guarda cada pulsación automáticamente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-light-href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/edit-text-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/edit-text-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/edit-text-workflow-map-2026-10-14.webp" alt="Edición de texto en el navegador: abrir un archivo compatible, guardarlo y comprobar su nueva versión." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Haz un cambio controlado en el editor de pantalla completa, guarda todo el documento y confirma la versión resultante antes de dar la tarea por acabada. <a class="workflow-map-full" href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-light-href="/screenshots/edit-text-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/edit-text-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Archivos compatibles y permisos

Se reconocen extensiones habituales de texto, código, configuración, marcado, datos, subtítulos, shell y diferencias. También nombres sin extensión como `README`, `LICENSE`, `Dockerfile`, `Makefile` y archivos ocultos habituales. Los tipos MIME de texto reconocidos son otra vía. El editor ofrece modos para TypeScript y JavaScript, Python, JSON, Markdown, CSS, HTML, SQL, YAML, Rust y Go, con texto sin formato como alternativa.

**Editar** aparece si se detecta texto, el tamaño almacenado no supera 2 MiB y el archivo no tiene bloqueo completo. Guardar debe superar los controles de subida: pertenencia al espacio de trabajo, permiso **Subir archivos**, confinamiento a carpetas, destino activo, política de bloqueo, tamaño y extensiones, cuota de almacenamiento y transferencias simultáneas. Por eso un archivo de solo lectura o restringido puede abrirse en el editor y no poder guardarse.

## Pasos

1. Abre el archivo desde **Archivos** en el navegador. Confirma el nombre de la cabecera antes de elegir **Editar**.
2. Para `.txt`, `.md` y `.markdown`, Archivos abre un editor CodeMirror de página completa con el contenido actual, aunque la vista previa fuera de una versión anterior. Otros textos reconocidos abren el editor superpuesto con la versión elegida. Ambos ajustan líneas largas; el de página completa sigue el tema de la aplicación y el superpuesto usa un tema de código oscuro.
3. Haz el cambio. Usa el comando normal de deshacer para revertir una pulsación sin guardar.
4. Elige **Guardar** en el editor de página completa o **Guardar versión** en el superpuesto. Cambia a **Guardando…** mientras dosya envía todo el texto. Ctrl+S o Command+S también guardan en página completa. Si la comprobación previa detecta otra versión, revisa el conflicto.
5. El guardado correcto en página completa indica **Guardado como nueva versión**, actualiza el estado y deja el editor abierto. En el superpuesto indica **Guardado — Archivo guardado como versión nueva.**, lo cierra y actualiza el visor.
6. Vuelve a abrir el archivo, verifica el pasaje editado y usa **Versiones** para comparar el contenido anterior.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Referencia del visor de archivos: control Editar en la cabecera y comprobación de versión en el inspector durante la edición web." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Esta referencia muestra el editor superpuesto. El texto sin formato y Markdown ahora abren otro editor de página completa: usa Historial de versiones o vuelve a Archivos para comprobar la versión guardada. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guardado y recuperación

Cerrar no sube el texto actual. El editor de página completa ofrece **Seguir editando** o **Descartar cambios** si sales con cambios sin guardar y solicita el aviso del navegador al recargar o cerrar la pestaña. Si el almacenamiento del navegador está disponible, guarda borradores locales y puede ofrecer **Restaurar** o **Descartar** en una apertura posterior compatible. No es guardado automático en la nube ni recuperación garantizada. El editor superpuesto no confirma la salida ni recupera borradores locales: copia el texto importante sin guardar en otro lugar antes de cerrarlo.

El editor de página completa comprueba si hay otra versión guardada antes de subir y puede ofrecer **Cancelar**, **Sobrescribir** o **Guardar como copia**. Sobrescribir añade tu borrador como versión actual nueva; Guardar como copia crea otro archivo en la misma carpeta y lo abre. El superpuesto no comprueba conflictos. Ninguna solicitud incluye una comprobación atómica de versión esperada: coordina las ediciones simultáneas aunque no haya aviso.

Un fallo de carga en página completa queda en pantalla con **Reintentar**; en el superpuesto, el editor se cierra y aparece **Editor no disponible — No se pudo abrir el editor de texto.** Comprueba el acceso y la conexión antes de reabrir. Los fallos al guardar aparecen como **No se pudo guardar este archivo.** en página completa o **No se pudo guardar** en el superpuesto, con detalles como **No se pudo iniciar la subida** o **No se pudo guardar.**. Conserva el texto y resuelve la causa de permisos, política, cuota, bloqueo o red. Ante una respuesta incierta, examina el contenido actual antes de asumir que no se guardó. La limpieza de sesiones obsoletas recupera las subidas abandonadas; la interfaz no garantiza liberar de inmediato los puestos de transferencia retenidos.

El guardado no modifica el objeto de almacenamiento existente: registra una versión nueva del mismo archivo. Las anteriores se conservan según los plazos de conservación y límites de versiones del espacio de trabajo, y se pueden restaurar mientras existan. Restaurar es otro cambio independiente; cerrar sin guardar no crea versión.

## Resultado esperado

El contenido editado vuelve a abrirse con la misma identidad de archivo y el historial muestra la nueva versión guardada. Si se rechazó el guardado antes de escribir nada, sigue vigente la versión anterior. Conserva el borrador aparte y verifica el contenido actual si la respuesta fue incierta.

## Guías relacionadas

- [Vista previa de archivos](/files/preview-files)
- [Usa el historial de versiones](/files/version-history)
