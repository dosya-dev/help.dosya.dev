---
{
  "articleId": "hc-request-password",
  "locale": "es",
  "revision": 1,
  "title": "Protege una solicitud de archivos con contraseña",
  "summary": "Añade, cambia o quita la contraseña y entiende los intentos, acceso concedido al navegador, seguimiento de invitados y cierre inmediato de la solicitud de archivos.",
  "category": "sharing",
  "articleSlug": "request-password",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código local revisado el 2026-10-14 con apps/web/src/pages/file-requests.tsx, apps/web/src/components/file-request-edit-dialog.tsx, src/pages/upload-request/[token].astro, apps/api/src/pages/api/file-requests/create.ts, apps/api/src/pages/api/file-requests/[id].ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/unlock.ts, apps/api/src/lib/upload-request/access.ts, apps/api/src/lib/auth.ts, apps/api/src/lib/rate-limit.ts y pruebas de creación, permisos, desbloqueo y repositorio. Confirmados recorte de espacios y mínimo de ocho caracteres, resultados distintos por correo/enlace, crear/editar/quitar, permiso de subida al cambiar acceso, cinco intentos por token/IP en 15 minutos, permiso firmado de solicitud de 30 minutos, independencia de token de destinatario y revocación. Las capturas de ajustes y desbloqueo siguen vigentes.",
  "related": [
    "hc-file-request",
    "hc-request-manage",
    "hc-request-recipients",
    "hc-request-upload",
    "hc-request-troubleshoot"
  ],
  "keywords": [
    "contraseña de solicitud de archivos",
    "solicitud de subida con contraseña",
    "cambiar contraseña de solicitud",
    "quitar contraseña de solicitud",
    "error al desbloquear solicitud",
    "subida segura de cliente",
    "acceso de subida de 30 minutos"
  ],
  "sourceRevision": 3,
  "sourceHash": "21c5a08c1bc3ba0a164321b445b0a08590f7434bbce9f6499770ad42269d4b61"
}
---
La contraseña de una solicitud de archivos oculta mensaje, reglas y controles de subida hasta desbloquearla. Es un secreto compartido distinto de cualquier contraseña de cuenta de dosya; no identifica a quien lo introduce.

Usa una invitación por correo para atribuir la entrega y los envíos. Usa una contraseña para que poseer solo la URL no revele instrucciones de recogida ni permita subir.

## Pasos: protege una solicitud nueva

1. Abre **Solicitudes de archivos** y elige **Nueva solicitud**.
2. Selecciona **Por correo** para invitaciones con seguimiento o **Mediante enlace** si entregarás tú la URL.
3. Completa título, mensaje, caducidad y **Destino de subida**.
4. Introduce el secreto en **Contraseña (opcional)**. La web quita espacios al principio y final: deben quedar al menos ocho caracteres.
5. Fija **Opciones avanzadas** si hacen falta.
6. **Termina según el modo.** En **Por correo**, pulsa **Enviar solicitud**: cierra y muestra **Solicitud enviada**. Busca la fila en **Solicitudes de archivos** y pulsa **Copiar enlace** para probar la URL. En **Mediante enlace**, pulsa **Generar enlace**, copia **Enlace de la solicitud** mostrado y pulsa **Listo**.
7. **Haz una prueba privada.** Pega la URL copiada en una ventana privada nueva.
8. **Inspecciona el bloqueo.** Debe nombrar solicitante si existe, indicar destino y ocultar mensaje y reglas.
9. Introduce la contraseña en **Password**, verifica que eres humano si se pide y pulsa **Unlock**.

El creador debe ser miembro del espacio de trabajo cuyo rol permita subir: delega esa capacidad al visitante. Si está limitado a una rama de carpetas, solo puede elegir ese ámbito. Una carpeta de destino o una carpeta superior con bloqueo completo no recibe solicitudes de archivos públicas aunque el creador lo desbloqueara personalmente.

<figure class="help-screenshot">
  <a href="/screenshots/request-password-settings-2026-10-12.webp"><img src="/screenshots/request-password-settings-2026-10-12.webp" alt="Diálogo Solicitar archivos de Brand asset collection con contraseña oculta, siete días de caducidad y carpetas por remitente." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Introduce la contraseña exclusiva de solicitud antes de <strong>Enviar solicitud</strong> o <strong>Generar enlace</strong>. <a href="/screenshots/request-password-settings-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

<figure class="help-screenshot">
  <a href="/screenshots/request-password-unlock-2026-10-12.webp"><img src="/screenshots/request-password-unlock-2026-10-12.webp" alt="Solicitud pública de archivos bloqueada con campo de contraseña Password, botón Unlock y espacio de trabajo de destino debajo." width="1440" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Antes de desbloquear, muestra destino y oculta mensaje, reglas de archivos y selector tras la contraseña. <a href="/screenshots/request-password-unlock-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Cambia la contraseña de una solicitud activa

1. Vuelve a **Solicitudes de archivos** y elige **Editar** en la fila correcta.
2. Deja **Quitar contraseña** sin marcar.
3. **Fija la nueva.** Al menos ocho caracteres tras quitar espacios exteriores.
4. Pulsa **Guardar cambios** y espera **Solicitud actualizada — Se han guardado tus cambios.**
5. **Prueba la URL.** En una ventana privada nueva, prueba la contraseña antigua y la nueva.
6. **Entrega la nueva contraseña.** Usa un canal de confianza; evita ponerla en el mismo mensaje público que la URL.

Cambiar acceso exige permiso de subida además de gestionar la solicitud. **view_all_shares** permite gestionar la ajena; **view_own_shares**, la propia. Si el miembro creador pierde el permiso de subida, aún puede cambiar texto o revocar si su rol lo permite, pero no contraseña, caducidad, destino ni límites de subida.

Se guarda el hash de la contraseña; no se revela. Si la pierdes, fija otra.

## Quita la protección por contraseña

Abre **Editar**, marca **Quitar contraseña** y guarda. Dejar el campo vacío sin marcarla conserva la contraseña actual.

Sin protección, cualquiera con la URL activa puede usarla, sujeto a caducidad, límites de archivo, destino y almacenamiento del espacio de trabajo. Prueba en ventana privada antes de distribuirla otra vez.

## Límites y duración en el navegador

El punto de conexión público de desbloqueo admite cinco intentos por token de solicitud e IP en 15 minutos. Al alcanzar el límite muestra **Too many attempts. Unlocking is paused for 15 minutes - ask the sender for the password rather than guessing.**

La contraseña correcta concede acceso firmado al navegador por 30 minutos. Solo sirve para ese token de solicitud, no para otra solicitud ni enlace para compartir.

Si caduca con archivos pendientes, dice **Your access timed out**. Introduce la contraseña actual y pulsa **Unlock and continue**. Los ya registrados siguen en el comprobante y continúa la cola restante en memoria.

Cambiar o quitar la contraseña no invalida el acceso ya concedido. Un navegador desbloqueado antes puede seguir hasta agotar sus 30 minutos. Revoca para cortar al instante.

## Contraseñas e invitaciones son independientes

Las invitaciones **Por correo** incluyen un parámetro de URL propio del destinatario. Abrirlo asocia el correo invitado con los envíos completados: no manda código de un solo uso ni prueba el control del buzón. Si hay contraseña, también se exige.

Con URL de destinatario y contraseña, cualquiera puede subir con ese correo invitado. Con URL base y contraseña puede subir sin atribución. Por eso:

- Envía a cada destinatario su propia invitación.
- Interpreta **Subido** como atribución por token, no identidad verificada.
- No reenvíes URL personales.
- Confirma nombres y cantidades reales en la tabla de comprobantes.

Difiere de compartir archivos restringidos, donde se verifica un código de seis dígitos por correo. Las invitaciones de solicitud no usan ese proceso a propósito.

## Cierre inmediato y efectos irreversibles

Pulsa **Revocar** si se expusieron URL o contraseña y no puedes esperar a que caduque el acceso del navegador. Es permanente para ese token: la página dice **This request was closed** y el propietario debe crear otra para recoger más archivos.

Revocar no borra envíos completados: siguen en destino y registro. El propietario puede enviarlos a **Eliminado** con borrado recuperable. Quitar como remitente público original es distinto: retira definitivamente el archivo, libera almacenamiento, devuelve una plaza y no permite recuperarlo desde Papelera.

## Solución de problemas

**Password must be at least 8 characters.** Cuenta el valor recortado. Añade caracteres en vez de apoyarte en espacios exteriores.

**Incorrect password.** Confirma el secreto actual y mayúsculas con el solicitante. Verifica la URL de la solicitud prevista.

**Cambió contraseña, pero un navegador sigue subiendo.** Usa acceso previo de 30 minutos. Revoca para cortar el acceso de inmediato.

**Solicitante o espacio de trabajo inesperados.** No introduzcas contraseña. Confirma la URL por un canal conocido con el remitente.

**Desbloquea, pero rechaza archivo.** La contraseña no evita reglas de extensión, tamaño, cantidad, destino o almacenamiento. Sigue el mensaje bajo el nombre.

## Resultado esperado

Sin acceso vigente, el visitante ve el bloqueo. La contraseña correcta revela el mensaje, condiciones de subida y selector hasta 30 minutos en ese navegador; la incorrecta no revela esos detalles.

## Guías relacionadas

- [Crea una solicitud de archivos de cliente](/sharing/file-request)
- [Edita o cierra una solicitud](/sharing/manage-file-request)
- [Invita y sigue remitentes](/sharing/request-recipients)
- [Completa una subida por solicitud](/sharing/request-upload)
- [Recupera una subida rechazada o incompleta](/sharing/troubleshoot-file-request)
