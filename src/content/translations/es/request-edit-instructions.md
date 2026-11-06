---
{
  "articleId": "hc-request-edit-instructions",
  "locale": "es",
  "revision": 1,
  "title": "Edita las instrucciones de una solicitud de archivos",
  "summary": "Edita el título y el mensaje de una solicitud de archivos en los clientes compatibles, conoce los permisos y confirma qué cambia para quienes ya estaban invitados.",
  "category": "sharing",
  "articleSlug": "request-edit-instructions",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con apps/web/src/components/file-request-edit-dialog.tsx, apps/desktop/src/renderer/pages/FileRequestsPage.tsx, apps/mobile/app/file-requests/[id].tsx, apps/api/src/pages/api/file-requests/[id].ts y apps/api/src/lib/access/manage-own.ts. No se probó comportamiento en producción.",
  "related": [
    "hc-file-request",
    "hc-request-manage"
  ],
  "keywords": [
    "editar instrucciones de solicitud",
    "controles del propietario de solicitud de archivos",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "b801e24ddb342385925f82dd531016423db08eb19f514a2eb9190beb681ad5c1"
}
---
**Título (opcional)** identifica la recogida a quien sube; **Mensaje (opcional)** da instrucciones como nombres o plazo. Cambiarlos actualiza la página pública al recargar. No sustituye el enlace, no mueve archivos ni envía un correo actualizado a los invitados anteriores.

<figure class="help-screenshot"><a href="/screenshots/request-edit-instructions-help-workflow-2026-10-14.webp"><img src="/screenshots/request-edit-instructions-help-workflow-2026-10-14.webp" alt="Cuatro pasos: abrir solicitud de archivos, cambiar título o mensaje, guardar y comprobar página de subida." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Sigue el flujo del propietario desde la lista al texto público vigente sin cambiar destino de subida ni enlace de acceso. <a href="/screenshots/request-edit-instructions-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Quién puede editar el texto

Propietario y Administrador suelen gestionar todas las solicitudes del espacio de trabajo. Un Miembro edita la que creó con **Ver enlaces compartidos propios**. Un Lector no gestiona propias ni todas por defecto. Un rol personalizado con **Ver todos los enlaces compartidos** gestiona cualquiera; **Ver enlaces compartidos propios**, solo las creadas.

Cambiar solo título o mensaje no exige **Subir archivos**. Cambiar caducidad, contraseña, destino, extensión, tamaño o cantidad de archivos sí exige ese permiso adicional. Estos campos de texto no tienen condición de plan de pago en los puntos de conexión: deciden los permisos del espacio de trabajo.

Hazlo en la web, escritorio o móvil. En la web es **Editar**; escritorio y móvil agrupan campos en **Editar título y mensaje**.

## Pasos

1. Abre **Solicitudes de archivos** en el espacio de trabajo de la solicitud.
2. En la web, localízala y pulsa **Editar**; en escritorio o móvil, abre los detalles y **Editar título y mensaje**.
3. Cambia **Título (opcional)** o **Mensaje (opcional)**. Se quitan espacios exteriores al guardar; vaciar un campo lo borra.
4. Pulsa **Guardar cambios** en la web o la acción de guardar nativa. La web confirma **Solicitud actualizada** y **Se han guardado tus cambios.**
5. Abre el enlace existente en una ventana privada y recarga. Revisa título y mensaje como remitente.
6. Si necesitan el texto nuevo por correo, reenvía invitaciones aparte: guardar campos no envía correo.

<figure class="help-screenshot"><a href="/screenshots/file-request-overview-2026-10-13.webp"><img src="/screenshots/file-request-overview-2026-10-13.webp" alt="Lista Solicitudes de archivos con Editar para abrir título y mensaje de una solicitud." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vista mantiene **Edit** junto a la solicitud elegida. Comprueba el título de la fila antes de abrir para no cambiar otra activa. <a href="/screenshots/file-request-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué cambia para los remitentes

La próxima carga pública muestra el título y el mensaje vigentes. La invitación por correo ya entregada conserva el texto antiguo, aunque el enlace abre la página actualizada. No cambian token de solicitud ni destinatario, contraseña, caducidad, extensiones, tamaño máximo de archivo, cantidad máxima ni carpeta receptora.

Editar texto no renombra ni mueve archivos. Tampoco cambia registros de subida ni estados de destinatarios. Vaciar mensaje solo quita ese párrafo opcional de la página pública.

## Resultado esperado

El propietario ve el texto guardado al reabrir el formulario; el remitente, al actualizar la página pública. No se reenvían invitaciones y los archivos previos siguen donde se guardaron.

## Solución de problemas

**Ves «You don't have permission to change this file request.»** Confirma que la creaste y tienes **Ver enlaces compartidos propios** o pide editar a un rol con **Ver todos los enlaces compartidos**. Tener solo **Subir archivos** no da gestión de solicitudes de archivos.

**No abre la solicitud.** El detalle web dice **Esta solicitud de archivos no existe o no tienes acceso a ella.** Comprueba espacio de trabajo y cuenta. Pide al Administrador que verifique que aún exista y esté en tu ámbito de carpetas.

**Un destinatario ve texto antiguo.** Pídele que recargue el enlace público. Si lee la invitación por correo antigua, usa **Destinatarios** y **Reenviar** tras confirmar el texto nuevo.

**Necesitas cambiar destino o límites.** Usa **Editar solicitud** web con permiso **Subir archivos**. Estos ajustes cambian el comportamiento de subida y deben verificarse aparte.

## Guías relacionadas

- [Crea una solicitud de archivos](/sharing/file-request)
- [Gestiona una solicitud de archivos](/sharing/manage-file-request)
