---
{
  "articleId": "hc-request-uploader-confirm-invite",
  "locale": "es",
  "revision": 1,
  "title": "Verifica una invitación de solicitud de archivos antes de subir",
  "summary": "Confirma remitente, espacio de trabajo, correo de destinatario, reglas y comprobante final antes de subir archivos por una invitación de cliente.",
  "category": "sharing",
  "articleSlug": "request-uploader-confirm-invite",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 2026-10-14 con src/pages/upload-request/[token].astro, apps/api/src/lib/email/file-request-templates.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/unlock.ts, apps/api/src/pages/api/upload-request/[token]/files.ts, apps/api/src/pages/api/upload-request/[token]/upload.ts, apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/complete.ts, apps/api/src/lib/upload-request/visitor.ts, apps/api/src/lib/upload-request/uploader-folder.ts y pruebas públicas. Se confirmó qué revelan páginas abiertas/bloqueadas, atribución por token sin verificar buzón, reglas y referencia visibles, selección frente a comprobante, subidas previas y retirada definitiva por remitente original. La captura manual obsoleta se quita con la corrección siguiente. Corrección automática revisada el 2026-10-22 con src/pages/upload-request/[token].astro (addFiles, start, render, cancelación y comprobantes), apps/api/src/pages/api/upload-request/[token]/multipart/[sessionId]/abort.ts y pruebas públicas. Añadidos aceptados empiezan solos; filas activas muestran porcentaje/bytes. Cancelar quita activas y Cancel all descarta pendientes. Se inspeccionaron imágenes históricas y quitaron referencias obsoletas; las conservadas solo describen el estado coincidente. lastReviewed completo no cambia. Sin solicitudes ni subidas en producción.",
  "related": [
    "hc-request-upload",
    "hc-request-password",
    "hc-request-troubleshoot",
    "hc-request-recipients",
    "hc-named-recipients"
  ],
  "keywords": [
    "verificar invitación de solicitud de archivos",
    "subida segura de archivos de cliente",
    "confirmar remitente de solicitud de subida",
    "enlace de subida de destinatario",
    "recogida segura de archivos",
    "revisar reglas de solicitud de archivos",
    "comprobante de subida"
  ],
  "sourceRevision": 4,
  "sourceHash": "4539f6d4288a41fb81d301e6651ba62b75847f9a9c2180b7070a6007d7d243db"
}
---
Una invitación permite enviar archivos al espacio de trabajo de otra persona sin unirte. Confirma el remitente y el contexto antes de elegir archivos. La URL personalizada es una credencial: da acceso a quien la posea y atribuye envíos al correo invitado, sin probar quién abrió el mensaje.

## Pasos: revisa la invitación

Confirma por conversación anterior u otro canal conocido que la persona u organización esperaba los archivos. Compara en la invitación:

- nombre del remitente;
- título y mensaje;
- caducidad si existe;
- dominio de destino del enlace de subida.

La página de subida de archivos debe estar en dosya.dev. Una copia, URL acortada o dominio parecido no inspira confianza por usar identidad visual de dosya. No introduzcas contraseña de cuenta, clave de API, clave de recuperación ni datos de pago.

Si no esperabas la solicitud, contacta por un correo o teléfono conocido, sin limitarte a responder al mensaje nuevo.

## Verifica la página antes de elegir archivos

1. Abre la URL completa en un navegador actual.
2. Lee el nombre del espacio de trabajo en la parte superior y **Requested by** si hay nombre de solicitante.
3. **Contrasta el propósito.** Compara título y mensaje con el trabajo acordado.
4. Revisa **Sending as**: la invitación personalizada debe mostrar tu correo previsto y ocultar el campo libre de correo.
5. Revisa **Accepts**, **Per file** y **Slots** si existen esas reglas.
6. Anota **Your folder** y **Your code** si se activaron carpetas por remitente.
7. Conserva **Reference** para describir la solicitud.
8. **Lee el destino.** Los archivos van al almacenamiento de dosya del espacio indicado. Solo sus miembros pueden abrirlos a través del espacio de trabajo.

El valor del destinatario corresponde directamente al correo guardado, sin código de verificación de seis dígitos por email. Reenviar la invitación puede mostrar otro correo y atribuirle la próxima subida completada. Pide una invitación propia si **Sending as** es incorrecto.

## Desbloquea con seguridad una solicitud protegida

Antes de introducir la contraseña, solo se muestran el título, el solicitante si existe y el espacio de trabajo de destino. Se ocultan el mensaje, las reglas y el selector de subida de archivos.

Pide la contraseña al remitente por el canal acordado. No es tu contraseña de cuenta. Escríbela en **Password**, completa la verificación humana si aparece y pulsa **Unlock**.

Hay cinco intentos por token e IP cada 15 minutos. Desbloquear da 30 minutos en ese navegador. Si aparece **Your access timed out** al transferir, escribe la actual y pulsa **Unlock and continue**.

Después repite las comprobaciones de remitente, destinatario y reglas de archivos: esos datos estaban ocultos.

## Revisa antes de añadir y vigila This transfer

Los archivos aceptados empiezan a subir al añadirlos, sin botón Upload final. Antes de confirmar selección, soltar o pegar archivos en la página:

1. Revisa nombres y contenido en tu dispositivo. Excluye los archivos ajenos o confidenciales antes de añadirlos.
2. **Comprueba tamaños.** Contrasta cada archivo de origen con el máximo individual y no superes las plazas restantes.
3. **Revisa rutas.** Comprueba el árbol de carpetas para incluir solo descendientes previstos.
4. Rellena **Your name (optional)** solo si ayuda a etiquetar para el destinatario. Es texto libre sin verificar.
5. Usa **Browse files**, **Choose a folder** o fotos/cámara en dispositivos táctiles. Al confirmar, se añaden los archivos aceptados y empiezan a subirse automáticamente.
6. Vigila **This transfer**: progreso, rechazos y éxitos. Se puede quitar una fila pendiente o cancelar una activa. Ni cancelar ni la ausencia de comprobante prueban que no haya copia en el servidor.

Un nombre listado no prueba entrega. Puede estar transfiriéndose: comprueba las filas completadas, el comprobante y los envíos anteriores al volver.

Para una recogida desconocida, una muestra pequeña no confidencial puede probar el formato esperado. No uses documentos de identidad, contraseñas ni secretos de producción.

## Confirma qué recibió dosya

Durante la transferencia se muestran bytes y porcentaje. Al acabar, los archivos pasan al registro fechado y se genera un sello que indica que el solicitante los tiene. Incluye bytes totales recibidos, fecha/hora locales y referencia.

El comprobante significa que dosya registró el archivo para la solicitud. No que el solicitante abriera, aprobara o conservara el contenido.

Al volver con la misma URL de destinatario puedes ver archivos anteriores de ese correo en otro dispositivo. Al visitante anónimo de URL base se le reconoce por cookie. Si cambias de navegador, puedes perder ese historial.

No reenvíes un archivo solo porque no llegó un acuse por correo. Revisa primero el comprobante o pide al propietario que revise los detalles.

## Retira un envío por error

Mientras siga activa, quitar un elemento anterior en **Received** permite retirarlo al remitente original. Se autoriza con el token de destinatario o cookie del navegador que lo subió.

Es definitivo: purga archivo, versiones y enlaces asociados, libera almacenamiento medido y devuelve una plaza. No lo mueve a **Eliminado**; el propietario del espacio de trabajo no lo restaura desde la papelera.

No puedes retirar archivos ajenos. Tampoco tras caducar o revocar. Contacta con el propietario al instante si una solicitud cerrada contiene un envío erróneo.

Borrar después como propietario del espacio de trabajo desde **Archivos** es distinto: se restaura mientras se conserve, ocupa almacenamiento y no devuelve plaza a la solicitud de archivos.

## Detente y verifica por otra vía si

- Llegó sin conversación previa.
- Espacio de trabajo, solicitante, título o propósito difieren de lo acordado.
- **Sending as** muestra otro correo.
- La URL es incompleta, acortada o fuera del dominio previsto de dosya.
- Las reglas piden tipos de archivo más amplios o más datos que lo acordado.
- Pide credenciales de cuenta, no solo contraseña de solicitud.
- Muestra **No request at this link**, **This request has expired** o **This request was closed**.

Si caducó, el propietario puede fijar un plazo futuro. Una revocada no se reactiva: debe emitir otro token.

## Solución de problemas

**Abre la URL, pero no aparece mi correo.** Puede ser la base o un valor inválido. Pide al propietario que reenvíe tu invitación personalizada si es importante atribuir los envíos.

**Muestra otro correo.** Cierra sin subir. Un enlace reenviado registraría tus archivos a esa dirección.

**Rechaza el archivo elegido.** Sigue el error exacto de extensión, tamaño, vacío o plazas. No disfraces contenido cambiando el sufijo.

**Se cortó la conexión tras empezar el progreso.** Mantén la página abierta. **Retry** de archivos grandes reutiliza la sesión en esa página; actualizar hace que se pierdan los objetos File elegidos. Revisa los archivos recibidos con fecha antes de reiniciar.

**No confirmas el remitente.** Sal y contacta con la organización por un canal oficial de confianza.

## Resultado esperado

El contexto coincide con lo acordado, **Sending as** muestra el correo previsto si se personalizó, cada elemento cumple las reglas y el registro final fechado nombra exactamente lo recibido.

## Guías relacionadas

- [Subir archivos mediante una solicitud](/sharing/request-upload)
- [Desbloquea una solicitud con contraseña](/sharing/request-password)
- [Resuelve una subida rechazada o incompleta](/sharing/troubleshoot-file-request)
- [Invita y sigue remitentes](/sharing/request-recipients)
- [Verifica una invitación de archivos para destinatarios concretos](/sharing/named-recipients)
