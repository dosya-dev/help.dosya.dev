---
{
  "articleId": "hc-request-remove-uploader",
  "locale": "es",
  "revision": 1,
  "title": "Impide el uso de una invitación de solicitud de archivos",
  "summary": "Detén nuevos correos de invitación, comprende qué cambia al quitar destinatarios y revoca la solicitud cuando deba dejar de funcionar la URL de subida existente.",
  "category": "sharing",
  "articleSlug": "request-remove-uploader",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código actual revisado localmente el 14/10/2026; no se verificó el despliegue en producción. Referencias: apps/web/src/pages/file-requests.tsx, apps/api/src/pages/api/file-requests/[id]/recipients.ts, apps/api/src/pages/api/upload-request/[token].ts, apps/api/src/pages/api/upload-request/[token]/upload.ts.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "quitar remitente de solicitud",
    "controles del propietario de solicitud de archivos",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "d9722cb9c8e90564f759438dcb8c12557c35560cb105cff79e70025e8b25458a"
}
---
Quitar una dirección deja de mostrarla en **Destinatarios**, pero no invalida una URL que esa persona ya tenga. Revoca la solicitud entera si ese enlace de subida debe dejar de aceptar archivos de quien lo posea.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" alt="Cuatro pasos: buscar destinatario, quitar su invitación, reconocer que la URL sigue dando acceso y revocar la solicitud si debe cesar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Quita el registro del destinatario previsto y revoca toda la solicitud si la antigua URL de subida debe dejar de aceptar archivos. <a class="workflow-map-full" href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-light-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/request-remove-uploader-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Inicia sesión en la web, abre **Solicitudes de archivos** y elige la solicitud. Necesitas `view_all_shares` o `view_own_shares` y haberla creado. Un miembro limitado a una carpeta solo gestiona solicitudes dentro de su rama permitida.
2. Elige **Destinatarios**, busca el correo exacto y anota si indica **Pendiente** o **Subido**. Quitar la fila no quita archivos recibidos.
3. Usa el botón rojo de papelera de la fila. El destinatario desaparece al instante, sin confirmación. La API devuelve éxito aunque otra sesión ya lo haya quitado.
4. No equivale a revocar por destinatario. El token `?r=` del correo ya no identifica la dirección, pero el token de solicitud sigue siendo una URL de subida para quien la posea y admite subidas anónimas.
5. Si la invitación antigua debe dejar de funcionar, vuelve a la fila de solicitud y elige **Revocar**. Cierra toda la solicitud para cada destinatario y visitante futuro. La página pública indica **This request was closed**.
6. Abre la invitación antigua en privado. Un destinatario quitado aún puede acceder a una solicitud activa; una revocada muestra el cierre. Crea otra solicitud para quienes deban conservar acceso.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Lista File requests con filas de solicitudes y el control Recipients para gestionar invitaciones." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Abre **Solicitudes de archivos** y usa **Destinatarios** para invitaciones. Usa **Revocar** de la solicitud si hay que desactivar la URL de subida para quien la posea. <a href="/screenshots/file-request-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Quitar destinatarios solo borra el seguimiento de invitación. Revocar cierra la solicitud para todos, conserva los archivos entregados y no se puede deshacer.

**Borrar un destinatario emite `file_request_recipient_removed` solo si existía una fila.**
**La solicitud pública dice expresamente que los archivos enviados siguen con quien los solicitó tras revocarla.**

## Guías relacionadas

- [Crea una solicitud de archivos](/sharing/file-request)
- [Gestiona una solicitud](/sharing/manage-file-request)
