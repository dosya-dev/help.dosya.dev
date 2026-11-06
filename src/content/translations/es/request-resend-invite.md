---
{
  "articleId": "hc-request-resend-invite",
  "locale": "es",
  "revision": 1,
  "title": "Reenvía una invitación de solicitud de archivos",
  "summary": "Reenvía una o todas las invitaciones de solicitud de archivos pendientes, verifica sus horas de entrega y comprende qué cambia el recordatorio para cada destinatario.",
  "category": "sharing",
  "articleSlug": "request-resend-invite",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con apps/web/src/pages/file-requests.tsx; apps/desktop/src/renderer/pages/FileRequestsPage.tsx; apps/mobile/app/file-requests/[id].tsx; apps/api/src/pages/api/file-requests/[id]/resend.ts; y apps/api/src/pages/api/file-requests/[id]/recipients.ts. No se probó en producción. Hora de recordatorio y excepciones revisadas el 2026-10-22 con apps/api/src/lib/email/send.ts, apps/api/src/pages/api/file-requests/[id]/resend.ts, apps/api/src/pages/api/file-requests/[id]/resend.repo.unit.test.ts, apps/api/src/lib/email/send.unit.test.ts y apps/api/src/lib/email/send.retry.unit.test.ts. Los envíos suprimidos o fallos gestionados pueden resolverse antes de registrar sent_at. Ese registro no demuestra aceptación del proveedor ni entrega al buzón.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "reenviar invitación de solicitud",
    "operaciones de solicitud de archivos",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "4e1df2c17fdc320849c35ed21eb01f79b3b945e8c6a3706b6db30ab72a6f546d"
}
---
Un recordatorio ayuda si el destinatario aún no ha subido archivos, ha perdido el correo o necesita otra invitación. Reutiliza la URL personalizada existente. No crea otro destinatario, reinicia acceso, amplía plazo ni cambia reglas de subida.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invite-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-resend-invite-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" alt="Mapa claro y oscuro para buscar un destinatario pendiente, reenviar la invitación y revisar la hora enviada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa la fila existente para el recordatorio y recarga el estado, sin dar por hecho que llegó al buzón. <a class="workflow-map-full" href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-resend-invite-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Acceso y aplicaciones compatibles

Web, escritorio y móvil gestionan destinatarios. En la web, elige **Destinatarios** en la fila. Las aplicaciones nativas muestran la lista dentro de los detalles. El destinatario sigue en **Pendiente** hasta la primera subida verificada con el token personalizado. Pasa a **Subido** tras aceptar ese primer archivo.

Para gestionar necesitas **Ver todos los enlaces compartidos** o **Ver enlaces compartidos propios** si creaste la solicitud, además del ámbito de carpeta permitido. Propietarios y administradores suelen gestionar todas; miembros, las propias; lectores, ninguna. La API no exige plan de pago aparte para reenviar.

## Pasos

1. Abre **Solicitudes de archivos**, elige la solicitud y entra en **Destinatarios**.
2. Confirma que esté activa. No reenvíes invitaciones de una caducada o revocada.
3. Verifica el correo completo. La web muestra **Enviado ...** o **No enviada** y **Pendiente** o **Subido**.
4. Para una dirección sin subida, pulsa **Reenviar**. Para todas, **Reenviar a todos** o **Reenviar las pendientes (n)** en aplicaciones nativas.
5. Espera y actualiza la lista. El móvil indica **Se reenvió a X de Y**, mostrando éxito parcial. La web puede mostrar **Recordatorios enviados**, más general: revisa horas individuales si importan ciertas entregas.
6. Pide al destinatario que busque el recordatorio y abra su enlace personalizado. La aceptación del proveedor y la hora registrada no garantizan evitar spam o filtros.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Gestión de destinatarios con estados pending/uploaded, horas de envío y Resend en filas aptas." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>El estado por dirección distingue intento de recordatorio y subida real. Solo una subida verificada cambia **Pendiente** a **Subido**. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué recibe el destinatario

El recordatorio incluye título, identidad de quien solicita, caducidad, identidad visual del espacio de trabajo y URL personalizada de subida existente. Omite el mensaje opcional, aunque la página muestra el actual al abrir. No crea un token nuevo. Una respuesta correcta actualiza **sent_at** tras resolverse la función de correo, incluso con direcciones suprimidas y fallos gestionados de proveedor o red. Ni la hora ni la respuesta prueban la aceptación o la entrega al buzón.

Siguen vigentes los ajustes de contraseña, destino, extensiones, máximo por archivo, plazas y caducidad actuales. Si cambiaron después de la invitación, la página aplica los valores presentes. Un recordatorio no reabre solicitudes caducadas o revocadas.

Reenviar no borra archivos ni reinicia la primera subida del destinatario. La acción individual no aparece tras **Subido**; el lote se dirige a filas con **uploaded_at** vacío.

## Resultado esperado

Cada recordatorio correcto usa la dirección personalizada original, registra una hora nueva y conserva las reglas y los archivos. El destinatario sigue en **Pendiente** hasta que dosya acepta su primera subida verificada.

## Solución de problemas

**Aparece «Request not found or revoked.»** Comprueba que exista y no esté cerrada. Crea otra si se revocó a propósito.

**La API indica «Recipient not found.»** Actualiza. Otro gestor pudo quitar la fila; añadir el correo crea otro destinatario y token personalizado.

**Reenviar devuelve «Failed to send email.»** Hubo una excepción normal; no prueba rechazo del proveedor. Revisa dirección y hora antes de reintentar después o compartir por un canal aprobado. Una hora sin cambios no es comprobante de entrega.

**Nunca ve el mensaje.** Pide revisar spam, cuarentena y filtros de la organización. Puedes copiar el enlace, pero la URL base permite envíos anónimos si la política activa lo admite.

**Falta el control.** El botón individual no permite enviar recordatorios a quien ya ha subido archivos. En pendientes, verifica permiso sobre elementos propios o todos y ámbito de carpeta.

## Guías relacionadas

- [Crea una solicitud de archivos](/sharing/file-request)
- [Gestiona una solicitud de archivos](/sharing/manage-file-request)
