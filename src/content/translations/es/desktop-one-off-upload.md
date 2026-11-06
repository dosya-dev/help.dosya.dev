---
{
  "articleId": "hc-desktop-one-off-upload",
  "locale": "es",
  "revision": 1,
  "title": "Sube desde escritorio sin crear un emparejamiento de sincronización",
  "summary": "Elige una carpeta del espacio de trabajo en Subir de escritorio, arrastra o busca archivos y verifica que se completan sin crear una relación permanente con una carpeta local.",
  "category": "desktop",
  "articleSlug": "upload-without-sync",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se verificó Subir de macOS nativo actual frente a API/D1/R2 locales aislados el 12/10/2026. Una muestra de texto de 31 bytes se subió a la raíz elegida y llegó a Completado en la cola. Selección de carpeta, reintento, pausa, cancelación, umbral multiparte y cancelación al cambiar de espacio de trabajo se revisaron en código. No se probaron Windows/Linux ni producción. Se revisaron imagen y textos repetidos frente a las instrucciones y el tema de captura de esta guía; migración: apps/help/scripts/rewrite-task-copy.mjs. Sin cambios de comportamiento ni imágenes.",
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
  "sourceRevision": 3,
  "sourceHash": "1f9ba51fcbab7cd55902f3e65d8ef2019fc8e70645701b348d2df6273d7af555"
}
---
Abre **Subir** en la barra lateral para enviar archivos una vez sin emparejar una carpeta local. Elige el destino antes de añadirlos y espera a que cada fila llegue a **Completado**. Verifica la copia en la nube en Archivos.

## Subida puntual frente a sincronización

Una subida puntual envía el archivo elegido a la carpeta prevista del espacio de trabajo. Los cambios posteriores del original local no se vigilan ni suben automáticamente.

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
  <figcaption>Elige primero el destino en <strong>Opciones de subida</strong>. El ejemplo usa <strong>Raíz</strong>. La zona acepta arrastrar y soltar o el selector de archivos. <a href="/screenshots/desktop-one-off-upload-empty-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Sube los archivos

1. Arrastra archivos desde el gestor a **Drop files here to upload** o pulsa la zona y búscalos en el ordenador.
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

El destino se guarda al entrar el archivo en la cola. Cambiar después el selector de carpeta no redirige los ya encolados. Elige el nuevo destino antes de añadir los siguientes.

Cambiar de espacio de trabajo con elementos en cola cancela esa cola, en vez de enviarlos sin avisar al anterior. Elige el nuevo espacio de trabajo y añade los archivos otra vez tras revisar el destino.

## Resultado esperado

Cada fila prevista llega a **Completado** y el archivo aparece en la carpeta elegida del espacio de trabajo. No se crea un emparejamiento de sincronización y los cambios locales posteriores no actualizan la copia en la nube automáticamente.

## Límites y precauciones

- La página sube archivos; no crea una relación continua ni reproduce un árbol de carpetas.
- Salir de la página aborta solicitudes activas. Espera a que finalicen antes de irte.
- La pausa afecta a esta cola, aparte de los controles de pausa de Sincronización.
- Quitar una fila pendiente o con error la elimina de la cola actual, no de la nube si ya se completó.
- **Quitar los completados** solo quita filas completadas de la pantalla.
- Las subidas usan la ubicación de almacenamiento del espacio de trabajo. Subir elige carpeta, no región.

## Resolución de problemas

**El archivo fue a otra carpeta.** Revisa el destino elegido al entrar en cola. Mueve el archivo completado en Archivos y elige el destino previsto antes de añadir otro.

**La cola está en pausa.** Pulsa Reanudar. Si la aplicación o el ordenador estaban sin conexión, reconecta antes.

**Un elemento dio error.** Léelo y revisa conexión, almacenamiento y permiso. Usa Reintentar. Si persiste, prueba un archivo pequeño sin importancia en la raíz del espacio de trabajo.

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
