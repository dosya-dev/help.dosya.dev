---
{
  "articleId": "hc-upload-confirm-workspace",
  "locale": "es",
  "revision": 1,
  "title": "Elige el espacio de trabajo y la carpeta correctos antes de subir",
  "summary": "Cambia al espacio de trabajo previsto, elige una carpeta con acceso de escritura y verifica una subida de prueba antes de transferir archivos importantes.",
  "category": "uploading",
  "articleSlug": "upload-confirm-workspace",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14 con apps/web/src/components/layout/dashboard-sidebar.tsx, apps/web/src/router.tsx, apps/web/src/pages/uploads.tsx, apps/web/src/components/folder-picker-dialog.tsx, apps/web/src/hooks/use-permissions.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/pages/api/upload/init.ts y apps/api/src/lib/access/scope.ts. Se verificaron la transición de dos segundos entre espacios de trabajo, las rutas del espacio activo, las etiquetas Subidas y Subir archivos, el destino Raíz, los controles de búsqueda y creación de carpetas, los permisos access_upload y upload_files, la restricción a carpetas, los rechazos exactos por permisos, las acciones de finalización y la ubicación de subidas a grupos. Se inspeccionó la captura del destino y sigue siendo correcta.",
  "related": [
    "hc-upload-files",
    "hc-switch-workspaces",
    "hc-upload-destination-locked",
    "hc-upload-test-one-file"
  ],
  "keywords": [
    "elegir espacio de trabajo para subir a la nube",
    "seleccionar carpeta de destino de subida",
    "subir archivos al espacio de trabajo correcto",
    "subir a la raíz del espacio de trabajo",
    "subir carpeta al almacenamiento en la nube",
    "destino de Subidas en dosya"
  ],
  "sourceRevision": 3,
  "sourceHash": "3cd00f7e6eb42df2f1b0a4018ca99b88cd72c64d5d7a74ea7393129dd8670a12"
}
---
Cada subida queda vinculada al espacio de trabajo activo al crear su elemento de cola. Elige el espacio antes de seleccionar archivos y después configura **Carpeta** en **Opciones de subida**. Una carpeta con el mismo nombre en otro espacio de trabajo es un destino distinto.

## Antes de empezar

- Inicia sesión con la cuenta que pertenece al espacio de trabajo de destino.
- Pide al propietario el espacio de trabajo y la ruta exacta de la carpeta si otra persona te ha asignado el destino.
- Prepara un archivo pequeño, sin datos confidenciales y con un nombre reconocible, como `destination-check-2026-10-14.txt`.
- Confirma que tu rol permite abrir **Subidas** y subir archivos. Son permisos distintos: `access_upload` muestra la página y `upload_files` permite la transferencia.

## Pasos

### Cambia al espacio de trabajo previsto

1. Lee el nombre del espacio de trabajo en la parte superior de la barra lateral izquierda.
2. Abre el selector de espacios de trabajo y elige el previsto.
3. dosya muestra **Cambiando de espacio de trabajo…** durante al menos dos segundos y después abre el panel de ese espacio.
4. Lee de nuevo el nombre de la barra lateral. Los datos de **Archivos**, **Subidas**, **Compartido**, **Equipo** y los ajustes del espacio de trabajo pertenecen ahora al espacio activo.
5. Si falta el espacio de trabajo, comprueba el correo de la sesión y si se aceptó su invitación. Pide al propietario que confirme tu pertenencia en lugar de subir a otro espacio con un nombre parecido.

Al cambiar de espacio de trabajo, sales de la página del anterior. Vuelve a abrir **Subidas** tras la transición, sin fiarte de un control de destino antiguo que quede en otra pestaña.

### Selecciona la carpeta de destino

1. Elige **Subidas** en la barra lateral. El título de la página es **Subir archivos**.
2. Busca el control **Carpeta** en **Opciones de subida** antes de añadir archivos.
3. **Raíz** es el nivel superior disponible para este miembro en el espacio de trabajo activo. Si está restringido a una carpeta, se usa la carpeta de referencia asignada y no puede escribir en la raíz general.
4. Abre el control de carpeta. El título del diálogo y la acción de confirmación son **Seleccionar carpeta**.
5. Recorre el árbol de carpetas o usa **Buscar carpetas…**. Los resultados incluyen la ruta para distinguir nombres repetidos.
6. Selecciona la carpeta prevista y elige **Seleccionar carpeta**. dosya indica **Subiendo aquí** y que los archivos nuevos irán al nombre seleccionado.
7. Si puedes crear carpetas, usa **Nueva carpeta en la raíz** o **Nueva carpeta en «_nombre_»**, introduce el nombre y elige **Crear**. Si se crea correctamente, aparece **Carpeta creada**.

<figure class="help-screenshot">
  <a href="/screenshots/upload-destination-2026-10-10.webp"><img src="/screenshots/upload-destination-2026-10-10.webp" alt="Página de subida de dosya con opciones de archivos y carpetas y el destino establecido en la raíz del espacio de trabajo." width="1160" height="570" loading="lazy" decoding="async" /></a>
  <figcaption>Comprueba el control <strong>Carpeta</strong> antes de elegir los archivos de origen. <strong>Raíz</strong> pertenece al espacio de trabajo cuyo nombre aparece ahora en la barra lateral. <a href="/screenshots/upload-destination-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

### Comprueba el destino con un archivo

1. Con el espacio de trabajo y la carpeta visibles, elige **Elegir archivos** y añade el archivo de prueba sin datos sensibles.
2. Sigue su fila en **Cola de subida**. **En cola** o un porcentaje no demuestran que haya una copia guardada.
3. Espera a **Hecho**.
4. Elige **Ver archivo** para abrir el resultado o **Ir a la ubicación** para abrir su carpeta.
5. Compara el nombre y el tamaño exactos. Después, vuelve a **Subidas** y selecciona de nuevo el mismo destino para la transferencia importante.

Los archivos elegidos desde la vista de un grupo también se guardan en una carpeta real. Si el encabezado indica que irán al nivel superior y se añadirán a un grupo, comprueba tanto la ubicación en la nube como su inclusión en el grupo.

## Reglas de permisos y carpetas

- Un rol sin `access_upload` no dispone de la ruta ni del elemento Subidas en la barra lateral.
- Un rol que llega a la página sin `upload_files` ve **Tu rol no permite subir archivos** y **Pide acceso a un propietario o administrador del espacio de trabajo si necesitas añadir archivos aquí.**
- El servidor puede devolver **You don't have access to the upload page** o **You don't have upload permission in this workspace** si el rol cambió después de cargar la interfaz.
- Un miembro restringido a una carpeta recibe **This folder is outside the folder you're confined to** si una solicitud indica un destino fuera de la rama asignada.
- Una carpeta oculta, eliminada o de otro espacio no sirve como destino. Un bloqueo completo devuelve el estado de bloqueo de la carpeta, sin escribir dentro de ella.
- Las políticas de almacenamiento del espacio de trabajo, tamaño de archivo, extensiones, almacenamiento por miembro y subidas simultáneas siguen activas tras elegir el destino.

## Si has elegido el lugar equivocado

No inicies otra copia hasta saber si la primera se completó. Usa **Ver archivo** o **Ir a la ubicación** en su fila, o busca en **Archivos** dentro del espacio de trabajo registrado en ella. Mueve el elemento completado si tu rol lo permite. Si no, pídeselo a un propietario o administrador. Borrar la primera copia antes de comprobar que está en el destino correcto puede eliminar la única transferencia correcta.

## Resultado esperado

La fila de prueba llega a **Hecho** y aparece una sola vez en la carpeta y el espacio de trabajo previstos. Después se inicia la transferencia importante con ese mismo destino confirmado y cada fila completada se puede abrir desde su ubicación registrada.

## Solución de problemas

**El espacio de trabajo activo es incorrecto tras cambiarlo.** Espera a que termine **Cambiando de espacio de trabajo…** y lee el nombre de la barra lateral. Cierra las pestañas antiguas si es fácil confundir dos espacios.

**La búsqueda de carpetas no encuentra coincidencias.** Confirma el espacio de trabajo activo y la escritura del nombre. Tu rol puede estar restringido a otra rama, o la carpeta puede haberse ocultado, movido o eliminado.

**No se puede crear la carpeta nueva.** Puede que a tu rol le falte el permiso para crear carpetas, que la carpeta superior esté bloqueada o que el nombre coincida con otro existente. Elige un destino donde puedas escribir o pide a un administrador que lo cree.

**El archivo completado no está donde esperabas.** Comprueba **Raíz**, el espacio de trabajo de la fila y **Ir a la ubicación** antes de volver a subirlo. Puede que la primera copia sea válida en otra carpeta.

## Guías relacionadas

- [Sube archivos y carpetas](/uploading/files-and-folders)
- [Cambia de espacio de trabajo con seguridad](/account/switch-workspaces)
- [Resuelve el bloqueo del destino de una subida](/uploading/upload-destination-locked)
- [Verifica una subida de muestra](/uploading/upload-test-one-file)
- [Elige una descarga directa o un archivo comprimido ZIP](/uploading/download-choose-method)
