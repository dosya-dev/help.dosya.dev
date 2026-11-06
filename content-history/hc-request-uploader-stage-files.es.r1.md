---
{
  "articleId": "hc-request-uploader-stage-files",
  "locale": "es",
  "revision": 1,
  "title": "Añade varios archivos a una solicitud",
  "summary": "Revisa archivos antes de añadirlos por selector, carpeta, arrastre, pegado, fototeca o cámara. Vigila después la cola automática de hasta tres subidas simultáneas.",
  "category": "sharing",
  "articleSlug": "request-uploader-stage-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código actual revisado localmente el 2026-10-14; sin verificar despliegue de producción. Referencias: src/pages/upload-request/[token].astro, apps/api/src/lib/upload-request/relative-path.ts, apps/api/src/lib/upload-request/uploader-folder.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts. Corrección puntual automática revisada el 2026-10-22 con src/pages/upload-request/[token].astro (addFiles, start, render, cancelación y comprobantes), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts y pruebas públicas. Los añadidos aceptados empiezan solos; filas activas muestran porcentaje/bytes. Cancelar quita activas y Cancel all descarta pendientes. Imágenes históricas inspeccionadas, referencias obsoletas quitadas; lo conservado describe solo el estado coincidente. lastReviewed completo no cambia. Sin solicitudes ni subidas en producción.",
  "related": [
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "añadir archivos a solicitud",
    "proceso de remitente de solicitud de archivos",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "55b50f1fe41f98bcbcee6115223a8a2840517ecfebf5b5dfdba037a196e31d29"
}
---
Los archivos aceptados empiezan a subir al añadirlos, sin botón Upload aparte ni pausa de revisión garantizada. Revisa los archivos de origen, el destino y las reglas antes de confirmar la selección, soltar una carpeta o pegar archivos.

## Pasos

1. Abre la solicitud activa y lee destino, remitente, mensaje y condiciones. Rellena **Your name (optional)** y **Your email (optional)** solo si quieres usarlos para nombrar la carpeta del remitente.
2. Revisa archivos y árbol de carpetas en tu dispositivo antes de añadirlos. En escritorio, usa **Browse files** o **Choose a folder**, pulsa la zona, arrastra un árbol o pega archivos copiados. En dispositivos táctiles aparecen **Photo library**, **Take a photo** y **Browse files** en vez de arrastrar. Cada añadido puede enviar lo aceptado al instante.
3. Vigila el registro. Las filas activas muestran porcentaje y bytes. Elegir o soltar carpetas conserva directorios relativos. Se omite una selección si nombre, tamaño, modificación y ruta coinciden con una fila de la cola local. Esta comprobación detecta selecciones duplicadas, pero no compara los bytes del contenido.
4. Quita una fila pendiente no deseada o rechazada con ×. Una activa ofrece **Cancel _filename_** y desaparece al cancelarla. Al empezar automáticamente, cancelar no garantiza que no llegaran bytes ni que se revirtiera la finalización del servidor.
5. Lee cada **cannot be sent**. Corrige el problema del archivo antes de añadir otro, que también empieza automáticamente. Los aceptados en cola ocupan plazas provisionales; los rechazados y fallidos no reducen el cálculo local de plazas restantes.
6. Mantén abierta la página. dosya envía hasta tres archivos a la vez. Los archivos de más de 50 MiB se dividen en partes de 10 MiB, hasta tres simultáneas por archivo. Espera las marcas de éxito y el comprobante antes de dar los archivos por entregados.

## Resultado esperado

Los archivos aceptados entran en cola automáticamente y conservan las carpetas. Los rechazados de antemano no envían contenido. Quitar una fila pendiente impide su inicio local; cancelar una activa no prueba ausencia de copia en el servidor. Revisa los archivos recibidos y el comprobante antes de reenviar o retirar.

**Cancel all** cancela solicitudes activas y quita pendientes. Añade otra vez un archivo cancelado solo tras comprobar que el servidor no lo recibió. No se garantiza que se aborte la subida multiparte ni se libere la plaza; consulta la guía de subida para resultados ambiguos.
**Con carpetas por remitente, dosya elige según el nombre, el correo invitado resuelto del token `?r=`, correo escrito, carpeta raíz soltada y código de invitado, en ese orden.**

## Guías relacionadas

- [Subir archivos a una solicitud](/sharing/request-upload)
- [Resuelve problemas de solicitud](/sharing/troubleshoot-file-request)
