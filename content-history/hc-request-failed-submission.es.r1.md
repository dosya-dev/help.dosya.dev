---
{
  "articleId": "hc-request-failed-submission",
  "locale": "es",
  "revision": 1,
  "title": "Sigue un envío fallido de solicitud de archivos",
  "summary": "Diagnostica subidas rechazadas o interrumpidas por mensajes exactos y reintenta con seguridad sin reenviar archivos recibidos.",
  "category": "sharing",
  "articleSlug": "request-failed-submission",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con src/pages/upload-request/[token].astro, apps/api/src/lib/upload-request/guard.ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts y apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts. No se probó comportamiento en producción.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "envío fallido de solicitud",
    "gestión de solicitudes de archivos",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "24316748a29cd239adca4053347ea1e77e74661280d62578484364ee09f0ccc0"
}
---
Un archivo fallido no ha llegado a la lista activa de subidas del propietario. Diagnostica el mensaje junto al archivo, conserva los completados y reintenta solo fallidos o cancelados. No necesita cuenta de dosya para usar una solicitud pública activa.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-failed-submission-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-failed-submission-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" alt="Mapa claro y oscuro: leer error de subida, corregir causa, reintentar un elemento y confirmar comprobante." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Empieza por respuesta exacta por archivo: corrige política, acceso, almacenamiento o conexión sin duplicar éxitos. <a class="workflow-map-full" href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-failed-submission-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-failed-submission-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Mantén la página abierta y busca el archivo fallido. Anota nombre, bytes y error completo.
2. Deja los completados: conserva éxitos, y repetir toda selección puede crear un segundo archivo del espacio de trabajo con nombre ajustado por colisión.
3. Corrige la causa indicada abajo. Si debe cambiar política el propietario, pídele que la actualice antes de reintentar.
4. Pulsa **Retry** en la fila fallida. Reintentos de subidas grandes reanudan sesión activa y envían solo partes ausentes.
5. Si ya no necesitas el atascado, pulsa **Discard**. Cancela sesión multiparte incompleta y libera plaza reservada; no borra otro archivo completado.
6. Espera el comprobante final: indica que solicitante tiene archivos, bytes totales, hora y referencia. Envíasela si debe conciliar entrega.

## Lee el rechazo exacto

El navegador comprueba reglas antes de transferir bytes:

- **This file has no extension, so its type cannot be checked**: solo admite extensiones listadas y falta en el elegido.
- **.ext is not accepted here - send ...**: extensión fuera de **Extensiones permitidas**.
- **This file is empty**: rechaza cero bytes.
- **This file is over the X limit for this request**: compara tamaño local con **Tamaño máximo de archivo (MB)**.
- **There is no slot left on this request**: alcanzó máximo de archivos.

El servidor comprueba datos recibidos otra vez. Puede dar **File type .ext is not allowed. Accepted: ...**, **File is too large. Maximum size is X.Y MB** o **This request has reached its file limit.** Manda el tamaño recibido real. Una subida simple directa de más de 50 MiB da **File exceeds the 50 MB limit for a single upload; use the multipart flow**.

Los archivos de más de 50 MiB usan una subida multiparte con partes de 10 MiB. Transfiere hasta tres archivos a la vez y tres partes simultáneas por archivo multiparte. Completar espera todas; **Only X of Y parts uploaded. Upload remaining parts before completing.** permite aún reanudar sesión.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Panel del propietario para ver si el destinatario personalizado afectado sigue pendiente tras fallo." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>El propietario contrasta comprobante con este panel. Una transferencia fallida no cambia al destinatario pendiente a **Uploaded**. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Fallos de acceso, almacenamiento y conexión

**This request has expired** o **This file request has expired**: pasó el plazo; solo el propietario puede ampliar o crear otra. **This request was closed** y **This file request has been revoked**: revocó acceso. En ambos conserva archivos recibidos en el espacio de trabajo.

**No request at this link** o **Request not found** indica token inválido o borrado. Pide un enlace nuevo sin editar la URL. **Could not reach dosya.dev** es problema de red al cargar.

Si caduca la contraseña al transferir, pausa pendientes y muestra **Your access timed out**. Pon la actual para continuar: no pierde recibidos. Tras errores repetidos: **Too many attempts. Unlocking is paused for 15 minutes - ask the sender for the password rather than guessing.** Espera el intervalo completo u obtén contraseña correcta.

**This upload request can no longer accept files.**: destino de subida recibió bloqueo completo tras crear. Errores de cuota del espacio de trabajo exigen liberar almacenamiento o ajustar capacidad al propietario. Ni cambiar de navegador ni insistir lo resuelven.

**The connection dropped. Nothing was saved.** corresponde al intento fallido. Reintenta con conexión estable. **Upload session is no longer active - start the upload again** no reanuda: selecciona el archivo para una sesión nueva. **Failed to finalize upload in storage** y **Failed to record file** requieren otra subida al recuperarse el servicio de almacenamiento.

## Plataformas y políticas

Se sube por navegador en ordenador o móvil. Con puntero: **Browse files** y **Choose a folder**; táctil: **Photo library**, **Take a photo** y **Browse files**. El propietario gestiona límites y carpeta de destino desde la web; escritorio y móvil no cambian destino.

No exige rol de destinatario ni plan de pago aparte. Propietario del espacio de trabajo sigue sujeto a cuota de almacenamiento, caducidad, contraseña, extensión, bytes, cantidad y bloqueo de destino. Rechazar o cancelar libera plaza reservada a propósito; completar una subida de archivo consume una.

## Resultado esperado

Solo se reintenta el archivo fallido, progresa hasta completar y el comprobante identifica bytes y hora aceptados. El propietario ve el archivo nuevo una vez, sin cambiar subidas correctas previas.

## Solución de problemas

**Retry repite error de extensión o tamaño.** Aún incumple reglas. Elige un archivo permitido o pide al propietario que cambie **Extensiones permitidas** o **Tamaño máximo de archivo (MB)**. Renombrar extensión no cambia contenido.

**Plazas llenas.** El propietario debe aumentar **Máx. archivos**, retirar una subida previa apta por vía autorizada o crear otra. Reintentar no supera el límite atómico.

**No encuentra archivo tras comprobante.** Da referencia, nombre, bytes y hora. El propietario debe revisar el destino actual, ámbito de visibilidad y Papelera en vez de pedir subir de nuevo al instante.

**Cancelado vuelve a listo.** Cancelar prepara el archivo para otro intento. Usa **Discard** para abandonar la sesión incompleta o quítalo de lista si ofrece control.

## Guías relacionadas

- [Crea una solicitud de archivos](/sharing/file-request)
- [Gestiona una solicitud de archivos](/sharing/manage-file-request)
