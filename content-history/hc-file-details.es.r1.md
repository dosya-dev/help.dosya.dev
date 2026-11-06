---
{
  "articleId": "hc-file-details",
  "locale": "es",
  "revision": 1,
  "title": "Consulta los detalles de un archivo",
  "summary": "Abre los detalles de un archivo para comprobar tamaño, MIME, región, persona que lo subió, fechas, origen, enlaces, versiones y acciones permitidas.",
  "category": "files",
  "articleSlug": "file-details",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/file-detail-panel.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions/restore.ts, apps/api/src/pages/api/files/[id]/download.ts y apps/api/src/pages/api/files/[id]/editor-config.ts. No se volvió a probar producción. Comprobación puntual el 2026-10-23: apps/api/src/pages/api/files/[id]/versions/restore.ts confirma la restauración antes de responder; apps/web/src/components/file-detail-panel.tsx gestiona fallos del cliente. Se distinguió el rechazo de una respuesta incierta. Limpieza automática de papelera confirmada en apps/api/src/pages/api/internal/files/purge-trash.ts. Se conserva la fecha original de revisión integral; no se actuó en producción.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "detalles de archivo",
    "detalles y copia de archivos",
    "ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "bbe4c7471b1df8a592b08170f33a13a89bb8b541c6d8ff476a112a04cab85f75"
}
---
Los detalles de archivo identifican el objeto en la nube y reúnen acciones principales, versiones y entrada al editor según el formato. Comprueba los campos de identidad antes de descargar, compartir, copiar, restaurar, editar o eliminar. El servidor vuelve a comprobar el acceso al pulsar un control visible.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-details-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-details-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-details-workflow-map-2026-10-14.webp" alt="Detalles de archivo: campos de identidad, enlaces, historial, cuatro acciones principales según el rol y controles de versión comprobados por el servidor." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirma varios campos de identidad antes de usar acciones principales, versiones anteriores o la entrada al editor de Office. <a class="workflow-map-full" href="/screenshots/file-details-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-details-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-details-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Dónde aparecen los detalles

En la lista web, elegir un archivo abre **Detalles del archivo** al lado en pantallas grandes y como panel inferior en pequeñas. El visor tiene otro inspector: pulsa **Mostrar u ocultar inspector** o `i` y elige **Detalles**, **Versiones** o **Comentarios**. Empieza abierto en pantallas de escritorio y cerrado en pantallas pequeñas salvo que una pestaña enlazada lo requiera.

Los dos paneles comparten datos, pero difieren. El de la lista añade acciones y tarjetas de enlaces activos. El inspector del visor añade **Modificado**, recuentos de enlaces activos y comentarios, información del vídeo de Foto en directo si existe y un indicador **Origen**.

## Pasos

1. Abre **Archivos** en el espacio de trabajo previsto y selecciona un archivo. Revisa el nombre completo arriba en **Detalles del archivo**.
2. Compara el tamaño, MIME y el tiempo relativo de creación. Aparece `vN` si la versión actual es mayor que uno.
3. Revisa **Propiedades**: **Subido por**, **Región** de almacenamiento, **Creado** y **Extensión**. Los sincronizados añaden **Sincronizado — Sí**; los importados pueden añadir **Origen** y **Cuenta**.
4. Con varias versiones, revisa **Versiones**. Cada fila tiene número, tamaño, persona que la subió, tiempo relativo y descarga. Todas las no actuales muestran **Restaurar**; usarlo sigue exigiendo `upload_files` en la API.
5. En **Enlaces para compartir**, revisa la URL activa, las visitas, la caducidad y el indicador **Contraseña**. Usa **Copiar** solo si quieres distribuir ese enlace exacto.
6. Comprueba las acciones disponibles. Archivos solo ofrece **Descargar**, **Copiar archivo**, **Compartir** y **Eliminar archivo** si el rol tiene el permiso; **Ver archivo** siempre aparece. Descargas históricas, **Restaurar** en versiones no actuales y **Abrir en el editor** para nombres de Office aparecen aparte de esas cuatro acciones: el servidor aún puede rechazar la solicitud o limitar la edición.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Imagen de campaña abierta con inspector web: tamaño, tipo, región, persona que la subió y fechas de un archivo seleccionado." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La pestaña **Details** del visor une vista previa y metadatos para confirmar que pertenecen al mismo archivo. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Bloqueos, enlaces y versiones

Un bloqueo completo sustituye el panel por **Este archivo está bloqueado**, el campo **Contraseña** y **Desbloquear**. El rechazo de contraseña muestra el mensaje del servidor o **Contraseña incorrecta.** y vacía el campo. Tras desbloquear correctamente, el panel puede cargar versiones de esa sesión. Solo lectura conserva el archivo visible con **Solo lectura**. Las cuatro acciones principales dependen de Archivos; las de versiones y Office siguen visibles y dejan la decisión final a sus puntos de conexión.

**Revocar enlace** invalida esa URL: tras el éxito desaparece de la lista activa y sus destinatarios no pueden usarla. El fallo indica **No se pudo revocar. — No se ha podido revocar el enlace para compartir.** Copiar la URL solo cambia el portapapeles.

Restaurar una versión no actual envía otra solicitud con `upload_files` y, si se acepta, muestra **Se ha restaurado la versión vN.** Cambia el contenido actual: previsualiza la versión antes de **Restaurar**. Un rechazo indica **Error al restaurar.** sin cambiar la versión mediante esa solicitud. Si la respuesta se pierde o es incierta, puede haberse restaurado ya: actualiza Versiones e inspecciona el contenido antes de reintentar. Los enlaces de descarga histórica piden esa versión sin restaurarla; su presencia no garantiza que el punto de conexión entregue los bytes.

Eliminar desde el panel pide la confirmación normal y lleva el archivo primero a la papelera, donde sigue usando almacenamiento. La eliminación definitiva puede llegar después por vaciado explícito o limpieza automática según el plan y es irreversible. Ver metadatos, cerrar el panel o cambiar de pestaña no modifica los datos.

## Si falta información

**Desconocido** en el campo de quien subió el archivo significa que no se resolvió su nombre; no demuestra que no tenga creador. Enlaces y versiones se cargan aparte. Un fallo temporal puede dejarlos ausentes aunque sigan las propiedades básicas: actualiza Archivos antes de concluir que no hay historial o enlaces activos. Si falta una de las cuatro acciones, normalmente Archivos no habilitó esa acción para el rol actual; las versiones y el editor visibles aún deben superar los controles del servidor.

## Resultado esperado

El nombre y al menos dos campos independientes —tamaño, MIME, persona que lo subió, región o fecha— coinciden con el archivo previsto. Inspeccionarlos no crea versiones, enlaces para compartir, copias, descargas ni eliminaciones.

## Guías relacionadas

- [Previsualiza archivos](/files/preview-files)
- [Organiza archivos](/files/organize-files)
