---
{
  "articleId": "hc-desktop-one-off-upload",
  "locale": "es",
  "revision": 2,
  "title": "Sube desde escritorio sin crear un emparejamiento de sincronización",
  "summary": "Elige una carpeta del espacio de trabajo en la página Subir de la aplicación de escritorio, arrastra archivos o carpetas o búscalos en el ordenador, y comprueba que se suben sin vincular de forma permanente ninguna carpeta local.",
  "category": "desktop",
  "articleSlug": "upload-without-sync",
  "status": "published",
  "lastReviewed": "2026-11-10",
  "verification": "Se verificó la página Subir actual de la aplicación nativa de macOS con API/D1/R2 locales aislados el 12/10/2026. Una muestra de texto de 31 bytes se subió a la raíz elegida y llegó a Completado en la cola. Selección de destino, reintento, pausa, cancelación, umbral multiparte y cancelación al cambiar de espacio de trabajo se revisaron en el código. La subida de carpetas se revisó en el código el 10/11/2026 con apps/desktop/src/renderer/pages/UploadPage.tsx y apps/desktop/src/renderer/lib/dropped-entries.ts. No se probaron Windows/Linux ni producción. Las capturas son del 12/10/2026 y anteriores a la etiqueta actual de la zona de arrastre y a sus botones Elegir archivos y Seleccionar carpeta.",
  "related": [
    "hc-upload-files",
    "hc-desktop-sync-folder",
    "hc-desktop-sync-control",
    "hc-failed-upload"
  ],
  "keywords": [
    "subida de escritorio",
    "subida puntual",
    "arrastrar y soltar",
    "subir sin sincronizar",
    "aplicación de escritorio",
    "elegir carpeta"
  ],
  "sourceRevision": 4,
  "sourceHash": "ed7ab8e793010cff1e7c818e5c2875608d2d087276686cf6e5e9543cda42115e"
}
---
Abre **Subir** en la barra lateral para enviar archivos o carpetas una sola vez, sin emparejar una carpeta local. Elige el destino antes de añadirlos, espera a que cada fila llegue a **Completado** y verifica la copia en la nube en Archivos.

## Subida puntual frente a sincronización

Una subida puntual envía los archivos o carpetas elegidos a la carpeta prevista del espacio de trabajo. Los cambios posteriores de los originales locales no se vigilan ni se suben automáticamente.

Un emparejamiento de sincronización mantiene una relación entre una carpeta local y otra en la nube. Según el modo, transfiere cambios posteriores y, en algunos modos, eliminaciones. Usa subidas puntuales para entregas ocasionales y Sincronización si quieres ese comportamiento continuo.

## Antes de empezar

- Elige el espacio de trabajo correcto en la barra lateral.
- Decide la carpeta en la nube que recibirá el archivo. Por defecto es **Raíz**.
- Mantén la aplicación abierta y el ordenador activo durante la transferencia.
- Revisa almacenamiento y permiso de subida del espacio de trabajo.
- Prueba antes con una muestra pequeña sin importancia si el destino o la cuenta son nuevos.

## Pasos: elige el destino

1. Elige **Subir** en la barra lateral o **Subir archivos** en Panel.
2. En **Opciones de subida**, pulsa **Carpeta**.
3. Elige **Raíz** o una carpeta y pulsa **Seleccionar carpeta**. También puedes crear una carpeta desde Subir.
4. Comprueba el nombre de destino junto al título Subir antes de añadir archivos.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp">
    <img src="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp" alt="Página Subir de escritorio con zona de arrastre y Raíz elegida en Opciones de subida." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption>Elige primero el destino en <strong>Opciones de subida</strong>. El ejemplo usa <strong>Raíz</strong>. Puedes arrastrar y soltar o usar los selectores de archivos y carpetas. Las versiones actuales de la aplicación muestran los botones <strong>Elegir archivos</strong> y <strong>Seleccionar carpeta</strong> en la zona de arrastre. <a href="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Sube los archivos

1. Arrastra archivos o carpetas desde el gestor de archivos a **Suelta aquí archivos o carpetas para subirlos** o usa **Elegir archivos** o **Seleccionar carpeta** para buscarlos en el ordenador.
2. Sigue cada elemento de la cola. Se pueden transferir hasta tres a la vez.
3. Usa la pausa de cola para dejar de iniciar tareas pendientes temporalmente. Cancelar devuelve las activas a pendientes y pausa la cola.
4. Si hay un error, corrige la causa y usa **Reintentar** o **Reintentar los fallidos**.
5. Espera a que la cabecera diga **Completado** y todas las filas previstas tengan una marca.
6. Abre **Archivos**, ve al destino y abre o descarga la muestra para verificarla.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp">
    <img src="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp" alt="Cola Subir de escritorio en Completado con one-off-project-note.txt al 100 %." width="1100" height="800" loading="lazy" decoding="async" />
  </a>
  <figcaption><strong>Completado</strong>, la marca y el 100 % indican que terminó ese elemento. Verifica el destino elegido en Archivos antes de quitar la fila. <a href="/screenshots/desktop-one-off-upload-complete-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Qué ocurre durante la transferencia

Los archivos de más de 50 MiB (50 × 1024 × 1024 bytes) usan la subida multiparte reanudable de escritorio. Los menores usan una sola solicitud. El servicio sigue aplicando los límites actuales de subida y del espacio de trabajo.

Al añadir una carpeta, la aplicación primero la recrea con sus subcarpetas en el destino elegido, reutiliza cualquier carpeta que ya tenga el mismo nombre y luego pone en cola cada archivo en su carpeta correspondiente. Puedes añadir hasta 2.000 archivos a la vez. La aplicación te indica cuántos ha dejado fuera.

El destino se guarda al entrar el archivo en la cola. Cambiar después el selector de carpeta no cambia el destino de los que ya están en la cola. Elige el nuevo destino antes de añadir los siguientes.

Cambiar de espacio de trabajo con elementos en cola cancela esa cola, en vez de enviarlos sin avisar al anterior. Elige el nuevo espacio de trabajo y añade los archivos otra vez tras revisar el destino.

## Resultado esperado

Cada fila que querías subir llega a **Completado** y los archivos aparecen en la carpeta elegida del espacio de trabajo, dentro de las carpetas que hayas añadido. No se crea un emparejamiento de sincronización y los cambios locales posteriores no actualizan las copias en la nube automáticamente.

## Límites y precauciones

- La página copia los archivos y su estructura de carpetas una sola vez. No crea ningún vínculo permanente ni reproduce cambios posteriores en un árbol de carpetas.
- Salir de la página aborta solicitudes activas. Espera a que finalicen antes de irte.
- La pausa afecta a esta cola, aparte de los controles de pausa de Sincronización.
- Quitar una fila pendiente o con error la elimina de la cola actual, no de la nube si ya se completó.
- **Quitar los completados** solo quita filas completadas de la pantalla.
- Las subidas usan la ubicación de almacenamiento del espacio de trabajo. Subir elige carpeta, no región.

## Resolución de problemas

**El archivo fue a otra carpeta.** Revisa el destino elegido al entrar en cola. Mueve el archivo completado en Archivos y elige el destino previsto antes de añadir otro.

**La cola está en pausa.** Pulsa Reanudar. Si la aplicación o el ordenador estaban sin conexión, reconecta antes.

**Un elemento dio error.** Lee el mensaje y revisa la conexión, el almacenamiento y los permisos. Usa Reintentar. Si el error persiste, prueba con un archivo pequeño sin importancia en la raíz del espacio de trabajo.

**No se pudieron crear algunas carpetas.** Los archivos que se quedaron sin carpeta de destino se omiten y la aplicación indica cuántos. Comprueba tus permisos y los nombres de las carpetas y vuelve a añadir la carpeta.

**La cola se borró al cambiar de espacio de trabajo.** Es intencionado: evita subir pendientes a uno que ya no está activo. Añádelos de nuevo en el espacio de trabajo nuevo.

**Veo Completado pero no el archivo.** Revisa espacio de trabajo y carpeta elegidos al encolarlo, actualiza Archivos y busca el nombre exacto. No crees un emparejamiento de sincronización para compensar un destino desconocido.

## Preguntas frecuentes

### ¿Una subida puntual sincroniza cambios posteriores?

No. Sube el archivo modificado para crear otra versión en la nube o usa un emparejamiento de sincronización configurado a propósito.

### ¿Puedo subir sin abrir Sincronización?

Sí. Usa **Subir** en la barra lateral o **Subir archivos** en Panel.

### ¿Puedo cambiar el destino tras encolar archivos?

La nueva selección se aplica a los añadidos después. Cada elemento en cola conserva el espacio de trabajo y la carpeta guardados al añadirlo.

## Guías relacionadas

- [Sube archivos y carpetas](/uploading/files-and-folders)
- [Configura la sincronización de escritorio](/desktop/sync-folder)
- [Pausa, reanuda o detén la sincronización](/desktop/pause-resume-sync)
- [Corrige una subida con error](/troubleshooting/failed-upload)
