---
{
  "articleId": "hc-request-remove-recipient",
  "locale": "es",
  "revision": 1,
  "title": "Quita un destinatario de una solicitud de archivos",
  "summary": "Quita un destinatario con seguridad, entiende por qué puede seguir abriendo el enlace público y conserva los archivos que ya subió.",
  "category": "sharing",
  "articleSlug": "request-remove-recipient",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con apps/web/src/pages/file-requests.tsx, apps/desktop/src/renderer/pages/FileRequestsPage.tsx, apps/mobile/app/file-requests/[id].tsx, apps/api/src/pages/api/file-requests/[id]/recipients.ts y apps/api/src/lib/repo/repo-d1/requests.ts. No se probó el comportamiento en producción.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "quitar destinatario de solicitud",
    "gestión de solicitudes de archivos",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "d80e8ed525533da0acee50664d4af0a5d2c2e3da53571238954b1c1341732bd6"
}
---
Quitar un correo borra su registro de destinatario e invalida el token de identidad personalizado. No cierra la solicitud de archivos, borra sus subidas completadas ni convierte en privada la URL pública base.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" alt="Mapa de eliminación claro y oscuro: comprobar correo, explicar acceso al enlace, quitar fila y verificar archivos conservados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Revisa las consecuencias de acceso antes de quitar la fila, sobre todo si la solicitud pública aún admite subidas anónimas. <a class="workflow-map-full" href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-light-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/request-remove-recipient-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Decide si basta con quitarlo

Quita el destinatario para dejar de seguir sus invitaciones o de identificar sus subidas con el token personalizado. La invitación antigua aún contiene la URL pública base y puede abrirse mientras la solicitud esté activa. Sin token reconocido, el visitante puede subir anónimamente si cumple la contraseña y las reglas de archivos vigentes.

Revoca la solicitud para detener todos los envíos futuros. Para mantenerla disponible a otros con un secreto compartido, fija o cambia la contraseña. Quitar solo una fila no garantiza que esa persona deje de acceder a un enlace público copiado en otro sitio.

Puedes quitar destinatarios en la web, el escritorio y el móvil. El móvil muestra **¿Quitar destinatario?** y explica que se conservan los archivos ya subidos. La papelera de web y escritorio quita la fila sin esa pantalla de confirmación: comprueba antes el correo exacto.

## Pasos

1. Abre la solicitud y elige **Destinatarios**.
2. Comprueba el correo completo y si está **Pendiente** o **Subido**. Si subió archivos, identifícalos antes de quitar su fila de seguimiento.
3. Decide si la solicitud pública debe seguir activa. Si nadie debe añadir archivos, revócala en vez de confiar en quitar al destinatario.
4. En móvil, elige quitar y confirma **¿Quitar destinatario?**. En web o escritorio, pulsa la papelera junto al correo: se aplica al instante.
5. Actualiza el panel de destinatarios y comprueba que no esté el correo.
6. Revisa **Archivos subidos** para confirmar que los anteriores siguen disponibles. El punto de conexión no los borra.
7. Si procede, prueba la invitación personalizada antigua en un navegador privado. Ya no debe identificar a ese destinatario, aunque la solicitud base activa aún cargue.

<figure class="help-screenshot"><a href="/screenshots/request-recipient-management-2026-10-12.webp"><img src="/screenshots/request-recipient-management-2026-10-12.webp" alt="Lista con correo, estado pendiente o subido y control de eliminación por fila para quitar un destinatario." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Usa el correo y estado de este panel para evitar quitar otra identidad. En web no hay confirmación aparte. <a href="/screenshots/request-recipient-management-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Permisos y efectos permanentes

Necesitas **Ver todos los enlaces compartidos**, o **Ver enlaces compartidos propios** si creaste la solicitud, y que esté dentro del ámbito de carpetas. Normalmente Propietarios y Administradores gestionan todas; Miembros, las propias; Lectores, ninguna. El gestor de eliminación no añade una restricción por plan.

No se puede deshacer la eliminación de la fila. Añadir el mismo correo crea una fila y token personalizados nuevos: no recupera el token, la fecha de envío ni el estado de subida anteriores. dosya no avisa al correo eliminado.

Los archivos aceptados permanecen en el almacenamiento del espacio de trabajo con sus registros de subida. Quitar un destinatario no es borrar ni retirar un archivo. Tampoco cambia título, mensaje, destino, caducidad, contraseña, regla de extensiones, tamaño máximo ni plazas restantes.

## Resultado esperado

El correo desaparece del seguimiento y su token deja de aportar la identidad verificada del destinatario. Las subidas previas siguen en el espacio de trabajo. La solicitud pública admite envíos permitidos hasta caducar o revocarse.

## Solución de problemas

**La persona aún abre el enlace.** Es lo esperado con una solicitud pública activa. Revócala para cerrar a todos o pon contraseña y comparte el nuevo secreto solo con los remitentes previstos.

**Reaparece la fila o no se puede quitar.** Recarga y confirma el espacio de trabajo activo. Necesitas gestionar enlaces propios o todos, según corresponda, y acceso al ámbito de la carpeta.

**Quitaste el correo equivocado.** Añádelo otra vez. Recibe una nueva URL personalizada y empieza con estado nuevo; el token borrado no se recupera.

**Parecen faltar archivos después.** Quitar un destinatario no los borra. Revisa **Archivos subidos**, carpeta de destino original, visibilidad de ocultos y Papelera. Uno eliminado por separado puede estar en Papelera; quitar un destinatario nunca los mueve allí.

## Guías relacionadas

- [Crea una solicitud de archivos](/sharing/file-request)
- [Gestiona una solicitud de archivos](/sharing/manage-file-request)
