---
{
  "articleId": "hc-request-resend-invitation",
  "locale": "es",
  "revision": 1,
  "title": "Recupera una invitación de solicitud de archivos no recibida",
  "summary": "Reenvía una invitación de solicitud de archivos pendiente, verifica su hora Enviado y distingue un recordatorio entregado de un problema de buzón o dirección.",
  "category": "sharing",
  "articleSlug": "request-resend-invitation",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código actual el 14/10/2026; no se verificó el despliegue en producción. Referencias: apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/recipients.ts. Se revisaron hora de recordatorio y excepciones el 22/10/2026 con apps/api/src/lib/email/send.ts, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/resend.repo.unit.test.ts, apps/api/src/lib/email/send.unit.test.ts y apps/api/src/lib/email/send.retry.unit.test.ts. Los envíos suprimidos o fallos gestionados pueden resolverse antes de registrar sent_at; ese dato no demuestra aceptación del proveedor ni entrega en el buzón.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "reenviar invitación de solicitud",
    "controles del propietario de solicitud de archivos",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "beb70c9be9206cca1491426ff62482b792efd5d24e31eec64f6f808d07812286"
}
---
Usa **Reenviar** solo si la fila del destinatario sigue en **Pendiente**. Un recordatorio correcto conserva la solicitud y la URL de destinatario, sin duplicar la solicitud.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" alt="Cuatro pasos: abrir Recipients, buscar una dirección Pending, reenviar la invitación existente y revisar hora Sent y entrega en el buzón." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Reenvía solo invitaciones pendientes y verifica tanto el registro Enviado actualizado de dosya como el mensaje más reciente del destinatario. <a class="workflow-map-full" href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invitation-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Solicitudes de archivos** en la web, identifica la solicitud activa y elige **Destinatarios**. Se aplican los mismos permisos de gestión y ámbito de carpeta que para quitar destinatarios.
2. Busca el correo previsto. **Reenviar** solo aparece en estado **Pendiente**; una fila en **Subido** ya no ofrece la acción.
3. Confirma la dirección antes de reenviar. Si es incorrecta, quita la fila y usa **Añadir dirección de correo…** y **Añadir y enviar**. Los duplicados devuelven **This email is already a recipient**.
4. Elige **Reenviar** para una dirección o **Reenviar a todos** para intentar reenviar todas las pendientes en secuencia. El recordatorio lleva la misma URL personalizada y la caducidad actual.
5. Abre de nuevo **Destinatarios** y comprueba que muestre **Enviado** con una hora relativa reciente. El servidor la registra al resolverse la función de correo, incluidas direcciones suprimidas y fallos gestionados de proveedor o red. No prueba aceptación del proveedor ni entrega en el buzón.
6. Pide al destinatario que revise el correo no deseado y abra el mensaje más reciente. Aunque **Reenviar a todos** indique éxito, verifica filas y buzones: el control en lote continúa tras fallos y su aviso cuenta intentos.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Lista File requests desde la que se abre Recipients de una solicitud activa." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Desde la lista abre **Destinatarios**. Las filas pendientes ofrecen **Reenviar** y **Reenviar a todos** intenta todas las invitaciones pendientes. <a href="/screenshots/file-request-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El destinatario pendiente recibe otro recordatorio de la solicitud existente. Un envío correcto actualiza la hora Enviado de su fila sin crear otra solicitud.

La API puede devolver **Failed to send email** al reenviar una invitación.
Una solicitud revocada devuelve **Request not found or revoked** y no admite recordatorios.

## Guías relacionadas

- [Crea una solicitud de archivos](/sharing/file-request)
- [Gestiona una solicitud](/sharing/manage-file-request)
