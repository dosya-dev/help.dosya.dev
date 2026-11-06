---
{
  "articleId": "hc-request-upload",
  "locale": "es",
  "revision": 1,
  "title": "Sube archivos mediante una solicitud de archivos",
  "summary": "Envía sin cuenta, cumple las reglas de extensión, tamaño y plazas, recupera transferencias interrumpidas y conserva el comprobante de entrega.",
  "category": "sharing",
  "articleSlug": "request-upload",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código local revisado el 2026-10-14 con src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/pages/api/upload-request/[token]/unlock.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/part/[partNumber].ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts, apps/api/src/lib/upload-request/guard.ts, apps/api/src/lib/upload-request/visitor.ts y pruebas unitarias. Confirmados opciones de origen, cierres/errores exactos, tres archivos y tres partes simultáneos, umbral multiparte de 50 MiB y partes de 10 MiB, reutilización solo en misma página pidiéndolas todas desde la primera parte, reconocimiento del servidor de partes registradas sin resubir al almacén de objetos, pérdida de respuesta incierta y comprobación por envíos previos/comprobante, cancelación multiparte y liberación de plazas sin garantía, conflictos de sesión completa y acceso caducado, contraseña por 30 minutos, visitante por 30 días, reglas de plaza/extensión/tamaño/cuota/bloqueo de carpetas, comprobantes y retirada. Captura de selección obsoleta quitada con corrección siguiente; comprobante aún ilustra sello coincidente. Corrección de subida automática el 2026-10-22 con src/pages/upload-request/[token].astro (addFiles, start, render, cancelación y comprobantes), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts y pruebas públicas concretas. Aceptados empiezan al añadir; activas muestran porcentaje/bytes; cancelar quita activas y Cancel all descarta pendientes. Inspeccionadas capturas históricas y mapas, quitadas referencias obsoletas y conservadas solo imágenes coincidentes. lastReviewed completo sin cambios. Sin solicitudes ni subidas en producción.",
  "related": [
    "hc-file-request",
    "hc-request-limits",
    "hc-request-password",
    "hc-request-recipients",
    "hc-request-troubleshoot",
    "hc-request-uploader-save-receipt"
  ],
  "keywords": [
    "subir archivos sin cuenta",
    "subida de cliente por solicitud de archivos",
    "subida de invitado en nube",
    "límites de solicitud de archivos",
    "reanudar subida de archivo solicitado",
    "comprobante de subida de archivos",
    "enviar carpeta a dosya"
  ],
  "sourceRevision": 4,
  "sourceHash": "1301f0cacd1b61efeacdaf4c808e61dbf67a986f455d1ec32afabcc9c3e31b55"
}
---
Una solicitud de archivos de dosya permite subir a la carpeta en la nube del remitente sin crear cuenta. Los archivos aceptados empiezan al añadirlos, sin botón Upload aparte. Revisa solicitud y originales antes de añadirlos. El archivo se recibe cuando termina la fila y aparece un comprobante fechado.

## Pasos

### Verifica antes de enviar

- Confirma el remitente por un canal de confianza si no esperabas el enlace.
- Lee espacio de trabajo, solicitante, título, mensaje y condiciones.
- Revisa extensiones, máximo por archivo y plazas restantes.
- Mantén la página abierta hasta que cada fila prevista se reciba o muestre un fallo claro.
- Usa archivo original real. Renombrar extensión no convierte contenido.

Caducada dice **This request has expired**; revocada, **This request was closed**; URL rota o desconocida, **No request at this link**. En los tres, pide enlace actual al remitente en vez de insistir con el antiguo.

### Desbloquea una solicitud protegida

1. Pon la contraseña de la solicitud en **Password** y pulsa **Unlock**.
2. Si es incorrecta, muestra error del servidor sin revelar reglas.
3. **Too many attempts. Unlocking is paused for 15 minutes - ask the sender for the password rather than guessing.** Deja de introducir hasta que termine la pausa.

Acertar concede 30 minutos. Si caduca al transferir, muestra **Your access timed out** y **Unlock and continue**. Poner la contraseña actual continúa pendientes sin reenviar recibidos.

### Añade archivos o una carpeta

1. Antes de añadir, rellena **Your name (optional)** si ayuda. En un enlace público también puede haber **Your email (optional)**: son etiquetas sin verificar identidad.
2. Con carpetas por remitente, revisa **Your folder** y **Your code**. Separan envíos sin revelar el árbol del espacio de trabajo.
3. Revisa nombres, contenido, tamaños y árbol en selector de dispositivo antes de confirmar. En ordenador: **Drop files here**, **Browse files** o **Choose a folder**. Táctiles compatibles: **Photo library**, **Take a photo** y **Browse files**. Soltar o pegar añade al instante.
4. Los archivos aceptados empiezan solos. Vigila **This transfer**: activas muestran porcentaje/bytes; rechazadas, motivo.
5. Quita una fila pendiente o rechazada que no quieras conservar con **Remove _filename_**. Una fila activa ofrece **Cancel _filename_**. Puede haber empezado: cancelar no promete que no llegaran bytes. Revisa comprobante o envío previo antes de decidir retirada.

Al subir, la carpeta conserva subcarpetas relativas seguras bajo el destino. Si intenta salir de él, rechaza con **That folder path is not accepted - upload the files directly instead.**

### Sube y espera comprobante

1. Añadir archivos aceptados inicia la cola de subida automáticamente. Mantén la página abierta, sin botón Upload con recuento.
2. Vigila bytes y porcentaje de cada fila. Envía hasta tres archivos a la vez.
3. **Cancel** detiene la transferencia y quita la fila. **Cancel all** cancela activas y quita pendientes. Antes de volver a añadir un cancelado, comprueba que no haya copia recibida.
4. En una fila fallida, lee el motivo y pulsa **Retry** solo tras corregirlo.
5. Espera el sello verde: solicitante **has this file** o **has these _N_ files**. Incluye tamaño total recibido, fecha/hora locales y referencia de los primeros 12 caracteres del token.
6. Usa **Add more files** solo si quedan plazas y quieres otro envío.

<figure class="help-screenshot">
  <a href="/screenshots/request-upload-receipt-2026-10-12.webp"><img src="/screenshots/request-upload-receipt-2026-10-12.webp" alt="Solicitud de archivos completada con comprobante verde: solicitante, hora recibida, tamaño total y referencia." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>El comprobante fechado confirma entrega. Nombre en cola o porcentaje no prueban que el remitente recibiera el archivo en nube. <a href="/screenshots/request-upload-receipt-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Archivos grandes y reintentos

Los archivos de hasta 50 MiB usan una solicitud. Un corte de conexión puede decir **The connection dropped. Nothing was saved.**, sin probar que no guardara antes de perder la respuesta. Revisa comprobante y envíos anteriores al volver; pide verificar destino al remitente antes de repetir la subida con resultado incierto. Si no hay copia, **Retry** reenvía el archivo completo.

Los archivos de más de 50 MiB usan una subida multiparte reanudable con partes de 10 MiB, hasta tres simultáneas de un archivo. Mientras la misma página conserve el original y el ID de sesión, **Retry** reutiliza sesión y vuelve a pedir desde la parte 1. Reintenta todas; el servidor devuelve resultado guardado de números registrados sin resubir bytes al almacén de objetos. Completar verifica total antes de registrar. Actualizar pierde cola, bytes y contexto de sesión en memoria: volver a elegir inicia una subida nueva, no reanuda esa sesión. Un error tras pedir completar es incierto: antes de **Retry**, abre la misma solicitud en otra pestaña para ver envíos previos y consulta al remitente si no hay comprobante.

Cancelar o descartar una fila de subida multiparte detiene solicitudes del navegador e intenta cancelar en el servidor sin garantía. La cancelación aceptada intenta dos escrituras separadas: retirar sesión y liberar plaza reservada. Cualquiera puede quedar pendiente: ni cancelar localmente ni una respuesta correcta garantizan una plaza inmediata. Acceso por contraseña caducado puede impedir llegar a las escrituras; una sesión completa da conflicto porque su archivo conserva plaza legítima. Revisa estado sin suponer que cancelar localmente deshizo la finalización.

## Límites y comprobaciones del servidor

El remitente fija extensiones, máximo por archivo y cantidad. Se comprueban al subir: otro visitante puede gastar la última plaza después de cargar la página.

Respuestas exactas habituales:

- **This request has reached its file limit.** El propietario puede aumentar o quitar el máximo o crear otra. El remitente original puede retirar definitivamente uno no deseado en página aún activa; borrar normalmente como propietario no devuelve plaza.
- **File type ._ext_ is not allowed. Accepted: ...** Elige un original permitido o pide que cambien la regla.
- **File is too large. Maximum size is _N.N_ MB.** Usa un archivo menor o un máximo mayor.
- **This upload request can no longer accept files.** Se bloqueó destino después de crear.
- Mensaje de cuota: falta capacidad del plan o espacio de trabajo receptor. Solo el propietario libera o añade almacenamiento.

El servidor mide bytes recibidos, no confía en el tamaño del navegador. Puede rechazar un archivo tras comprobación inicial si la transferencia final incumple la regla vigente.

## Vuelve a tus envíos

En público normal, guarda un secreto de visitante de alta entropía en cookie HttpOnly por 30 días y solo su hash con la subida. Volver al mismo enlace en ese navegador lista y retira solo envíos de ese visitante. La URL invitada usa su token de destinatario para igual separación.

Borrar cookies, cambiar de navegador o perder la URL personal puede quitar vista anterior sin borrar archivos entregados. Nunca lista archivos de otros remitentes ni resto del espacio de trabajo de destino.

Retirar una subida anterior borra ese archivo del espacio de trabajo. Es irreversible desde la página pública: úsalo solo si el remitente acepta quitar la copia entregada.

## Resultado esperado

Todas las filas previstas llegan al estado de recibidas; el sello registra entrega y el remitente ve los archivos en los detalles de la solicitud y en el destino Archivos. No se exigió cuenta ni reveló contenido ajeno del espacio de trabajo.

## Solución de problemas

**Archivo con fila roja antes de subir.** Corrige extensión, vacío, tamaño o plazas según mensaje. Elegir el mismo original inválido no cambia la regla.

**Unos llegaron y otros fallaron.** Conserva el comprobante de los completados. Reintenta solo fallidas tras resolver sus mensajes.

**Caduca acceso a mitad.** Pulsa **Unlock and continue**. La contraseña válida continúa pendientes; recibidas siguen recibidas.

**Hay comprobante, pero no encuentra archivo.** Envía en privado referencia, nombre, tamaño y hora. El propietario debe revisar los detalles, espacio de trabajo activo y destino configurado.

## Guías relacionadas

- [Crea una solicitud de archivos](/sharing/file-request)
- [Fija límites de solicitud de archivos](/sharing/request-limits)
- [Protege una solicitud con contraseña](/sharing/request-password)
- [Invita y sigue remitentes](/sharing/request-recipients)
- [Resuelve una subida rechazada](/sharing/troubleshoot-file-request)
- [Guarda un comprobante de envío](/sharing/request-uploader-save-receipt)
