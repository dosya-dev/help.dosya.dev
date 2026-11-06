---
{
  "articleId": "hc-request-troubleshoot",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve una subida de archivos rechazada o incompleta a una solicitud",
  "summary": "Relaciona el error exacto con su causa, recupera una transferencia interrumpida y confirma si dosya recibió el archivo antes de reintentar.",
  "category": "sharing",
  "articleSlug": "troubleshoot-file-request",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con src/pages/upload-request/[token].astro, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/init.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/part/[partNumber].ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/lib/upload-request/access.ts, apps/api/src/lib/quota.ts y sus pruebas específicas. Se confirmaron mensajes exactos, selección multiparte a 50 MiB, partes de 10 MiB, tres tareas de archivo y tres de parte por archivo, reintento en la misma página desde parte 1 con confirmación idempotente de partes existentes, nuevo desbloqueo, retirada de sesión y liberación de plaza independientes sin garantía, comprobación de recibidos entre pestañas y retirada pública definitiva. Las capturas inspeccionadas siguen siendo válidas.",
  "related": [
    "hc-request-upload",
    "hc-request-limits",
    "hc-request-password",
    "hc-request-manage",
    "hc-storage-usage"
  ],
  "keywords": [
    "subida a solicitud de archivos fallida",
    "solicitud de archivos rechazada",
    "subida incompleta de cliente",
    "reintentar subida interrumpida",
    "límite de archivos de solicitud",
    "mensaje de error de subida",
    "cuota de almacenamiento en la nube"
  ],
  "sourceRevision": 2,
  "sourceHash": "137b9d3246fc9595f92a3c9f420c04774ee9b8abfb4744d81b2c55a536082f1a"
}
---
Lee el mensaje junto al archivo antes de iniciar otra transferencia. dosya revisa nombre, bytes, plazas restantes, estado, bloqueo de destino y almacenamiento del espacio de trabajo en distintos momentos. Reintentar solo ayuda tras un fallo de conexión; no elude las reglas ni reabre una solicitud cerrada.

## Pasos: identifica dónde se detuvo la subida

| Fase | Prueba en la página | Significado |
| --- | --- | --- |
| Antes de subir | Motivo rojo bajo el nombre preparado | No se enviaron bytes de ese archivo |
| Durante la subida | Porcentaje, después **Retry** y error | El navegador no completó la transferencia |
| Después de subir | Pasa a recibidos con fecha y la página dice que quien lo pidió ya lo tiene | dosya registró el archivo |
| Tras reabrir | Aparece con una fecha anterior con **Received** | Este navegador o enlace de destinatario ve el envío completado |

Si se corta la conexión puede aparecer **The connection dropped. Nothing was saved.** Es el texto de error de red del navegador, no prueba de que el servidor no completara antes de perder la respuesta. Mantén abierta la página original para conservar archivo y sesión multiparte. Abre la misma solicitud en otra pestaña y revisa los recibidos. Reintenta en la original solo si ningún comprobante confirma que se completó.

## Resuelve archivos rechazados antes de transferir

La página pública de subida comprueba lo básico antes de habilitar **Upload N files**:

- **This file has no extension, so its type cannot be checked** indica extensiones permitidas y un nombre sin sufijo. Pregunta al propietario qué formato real enviar.
- **.exe is not accepted here - send .pdf, .docx** indica extensión final fuera de **Accepts**. Cambiar la extensión del nombre no cambia el formato del contenido.
- **84 MB is over the 50 MB limit for this request** compara un archivo con el máximo **Per file**.
- **This file is empty** rechaza cero bytes.
- **There is no slot left on this request** indica que completados y reservas activas consumieron **Máx. archivos**.

Quita la fila rechazada, corrige el problema y elige el archivo otra vez. Las extensiones no distinguen mayúsculas. El servidor aún puede rechazarlo si otra persona ocupa la última plaza o el propietario cambia reglas tras cargar la página.

<figure class="help-screenshot">
  <a href="/screenshots/request-upload-ready-2026-10-12.webp">
    <img src="/screenshots/request-upload-ready-2026-10-12.webp" alt="Solicitud de archivos pública con un SVG aceptado listo para transferir y un EXE rechazado por la regla de extensión." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>El archivo aceptado sigue preparado. La fila rechazada indica la regla de extensión que hay que corregir. <a href="/screenshots/request-upload-ready-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Relaciona errores del servidor y acciones del propietario

| Error o estado | Qué cambió | Recuperación |
| --- | --- | --- |
| **This request has expired** | Pasó el plazo | El propietario puede poner fecha futura o **Nunca** |
| **This request was closed** | Se revocó | No se puede deshacer; debe crear otra solicitud |
| **This request has reached its file limit.** | La reserva atómica de subida no encontró plazas | Aumentar o vaciar **Máx. archivos**, o crear otra |
| **This upload request can no longer accept files.** | Destino o antecesora en bloqueo completo | Quitar o cambiar bloqueo configurado, o editar destino |
| **File is too large. Maximum size is N MB** | Tamaño medido o declarado supera máximo actual | Enviar un archivo menor permitido o pedir cambiar el límite |
| **File type .ext is not allowed. Accepted: ...** | Extensión final rechazada | Enviar un formato listado |
| Mensaje de límite de almacenamiento del espacio de trabajo | Falta asignación disponible en destino | Liberar almacenamiento definitivamente, cambiar cuota o elegir otro espacio |

El propietario puede abrir **Solicitudes de archivos**, elegir la solicitud y usar **Editar** para revisar **Caduca**, **Destino de subida**, **Extensiones permitidas**, **Tamaño máximo de archivo (MB)** y **Máx. archivos**. Editar no restaura un token revocado.

<figure class="help-screenshot">
  <a href="/screenshots/request-advanced-limits-2026-10-12.webp">
    <img src="/screenshots/request-advanced-limits-2026-10-12.webp" alt="Formulario de solicitud con extensiones y máximos de tamaño y cantidad configurados para recibir archivos." width="1440" height="1000" loading="lazy" decoding="async" />
  </a>
  <figcaption>Compara el archivo fallido con los controles actuales de extensión, tamaño por archivo y total de archivos del propietario antes de reintentar. <a href="/screenshots/request-advanced-limits-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Recupera una transferencia interrumpida

Los archivos de más de 50 MiB usan sesión reanudable. dosya crea partes de 10 MiB y envía hasta tres por archivo a la vez, con hasta tres archivos simultáneos. Si la página cargada conserva archivo de origen e ID de sesión, **Retry** reutiliza la sesión, pero repite solicitudes desde la parte 1. El navegador reenvía cada parte. Si el servidor ya registró su número, devuelve el resultado guardado sin volver a escribir sus bytes en el almacén de objetos.

1. Deja abierta la pestaña y conserva el archivo original en el dispositivo.
2. Cuando falle la fila, lee el error exacto.
3. Restablece una conexión estable y pulsa **Retry** en esa fila.
4. Si hay contraseña y aparece **Your access timed out**, introduce la actual y pulsa **Unlock and continue**. Los archivos restantes siguen; los recibidos completados no cambian.
5. Espera el comprobante fechado y el mensaje de que quien lo pidió ya tiene el archivo.

Actualizar cierra la cola en memoria y descarta el acceso a objetos File seleccionados. Una página nueva no reconstruye esa misma sesión desde disco. Tras recargar, revisa el comprobante. Si no está el archivo, selecciónalo e inicia otra subida.

Los pequeños usan una solicitud, sin sesión multiparte. No pueden reanudar desde un byte anterior. Reintentar envía todo el archivo tras confirmar que falta en los recibidos.

## Cancela, descarta o retira

- **Cancel all** detiene solicitudes activas del navegador. Un elemento preparado queda disponible para reenviar.
- Quitar una fila multiparte fallida intenta abortarla en el servidor sin garantía. Retirar la sesión y liberar plaza son escrituras independientes sin garantía: cualquiera puede quedar pendiente aunque el punto de conexión de aborto responda éxito. Una contraseña rechazada o solicitud inactiva puede detener la llamada antes de ambas. Si no se retira, la sesión pendiente o con una subida en curso queda para la limpieza de sesiones obsoletas. Si no se libera la plaza, puede seguir contando sin reducción automática por antigüedad; el propietario o soporte de dosya quizá deba conciliarla. Si ya se completó, abortar devuelve conflicto y el archivo conserva legítimamente su plaza.
- Quitar un elemento preparado que nunca empezó solo cambia la lista del navegador.
- Quitar un elemento anterior en **Received** lo retira. Solo puede hacerlo el mismo token de destinatario o identidad de visitante que lo subió.

Retirar purga definitivamente el archivo del espacio de trabajo, versiones y elementos compartidos asociados, reduce el contador y libera almacenamiento medido. No va a **Eliminado**: ni remitente ni propietario lo recuperan de la papelera. Borrar como propietario desde **Archivos** es distinto: mueve a papelera, sigue ocupando almacenamiento y no devuelve plaza a la solicitud.

La retirada pública deja de funcionar al caducar o revocar la solicitud. Pregunta al propietario por conservación si ya se cerró.

## Contraseña e invitación

La contraseña de solicitud es distinta de la de cuenta. Se permiten cinco intentos por token e IP cada 15 minutos. Al superarlos, indica desbloqueo pausado 15 minutos. Un desbloqueo correcto da 30 minutos de acceso a ese navegador.

La invitación por correo añade un token de destinatario a la URL. Asocia subidas al correo invitado sin enviar ni comprobar código de buzón. Reenviarla puede atribuir envíos ajenos a ese correo. Usa el enlace original para seguimiento, sin tomar **Subido** como prueba de identidad.

## Resultado esperado

La transferencia solo está completa cuando el archivo recibido aparece con fecha y la confirmación incluye cantidad, tamaño recibido, hora y referencia. El propietario también debe verlo en la tabla de subidas y carpeta de destino.

Si aún falla una prueba pequeña permitida, envía al propietario título, hora y zona horaria, navegador, tamaño aproximado, extensión real del archivo y mensaje exacto con los datos sensibles ocultos. No publiques URL, contraseña ni contenido. Debe verificar estado, acceso al destino y almacenamiento del espacio de trabajo antes de contactar con [soporte de dosya](https://dosya.dev/contact/).

## Guías relacionadas

- [Subir archivos mediante una solicitud](/sharing/request-upload)
- [Fija tipos, tamaños y cantidad de archivos](/sharing/request-limits)
- [Protege una solicitud con contraseña](/sharing/request-password)
- [Edita o cierra una solicitud](/sharing/manage-file-request)
- [Comprende el almacenamiento del espacio de trabajo](/uploading/storage-usage)
