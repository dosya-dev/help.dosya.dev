---
{
  "articleId": "hc-workspace-invite-review-pending",
  "locale": "es",
  "revision": 1,
  "title": "Revisa todas las invitaciones pendientes al espacio de trabajo",
  "summary": "Audita las invitaciones pendientes al espacio de trabajo, detecta accesos inesperados y revoca o sustituye los enlaces vinculados al correo antes de que se acepten.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-review-pending",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en local el 14/10/2026 con la interfaz Equipo, las rutas de listado y aceptación de invitaciones, los avisos de revocación, los controles de permisos y las pruebas del ciclo de invitación. No se abrió ningún enlace de invitación de producción.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "revisar invitaciones pendientes al espacio de trabajo",
    "seguridad de las invitaciones al espacio de trabajo",
    "auditar invitaciones pendientes",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "47c6104b1ee3d12045ee7a0682ccf6d90b776bc08dd380a3697b819371a317b1"
}
---
Una auditoría periódica de invitaciones detecta accesos que aún no se han convertido en pertenencias. Trata cada enlace activo como una credencial pendiente: puede añadir al destinatario con el rol elegido hasta que caduque a los siete días o hasta que un administrador lo revoque.

<figure class="help-screenshot"><a href="/screenshots/workspace-invite-review-pending-help-workflow-2026-10-14.webp"><img src="/screenshots/workspace-invite-review-pending-help-workflow-2026-10-14.webp" alt="Auditoría de seguridad para cotejar cada invitación pendiente al espacio de trabajo con la persona autorizada, su rol, quién invita y la caducidad." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Coteja toda la lista de invitaciones activas y retira las filas que ya no correspondan a una solicitud de acceso autorizada. <a href="/screenshots/workspace-invite-review-pending-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Prepara la auditoría

Usa una cuenta con **Acceder a Equipo** y **Ver miembros del equipo** para abrir **Equipo**. Para cancelar o volver a emitir el acceso necesitas también **Invitar miembros** en esa cuenta. Confirma el distintivo del espacio de trabajo antes de anotar resultados, sobre todo si perteneces a varios espacios de trabajo.

Consulta el registro de personal o proveedores para reunir el destinatario autorizado, el rol previsto, el responsable de la solicitud y el periodo de acceso necesario. El producto muestra quién invita y la validez restante, pero no puede decidir si la empresa sigue necesitando ese acceso.

Una invitación por correo está vinculada a una identidad. Al aceptar, dosya compara el correo de la sesión con la dirección invitada. Si no coinciden, devuelve **This invite was sent to _invited address_. You're logged in as _current address_. Please log in with the correct account.**

## Pasos

1. Anota el recuento de **Invitaciones pendientes · N** para detectar altas o bajas durante la revisión.
2. Coteja cada correo de **Invitaciones pendientes** con una persona que siga autorizada.
3. Compara **Invitado por** con quien debía solicitarlo. Investiga **Desconocido** o un remitente desconocido antes de dejar activo el enlace.
4. Revisa los permisos del rol. Si es personalizado, abre la vista de permisos de solo lectura y comprueba los de páginas, archivos, uso compartido, equipo y protocolos.
5. Lee **caduca en**. Deja activa una fila próxima a caducar solo si la persona aún necesita unirse.
6. Revoca las direcciones erróneas, los roles excesivos, las invitaciones de contratistas que se han ido, las solicitudes duplicadas o las invitaciones sin justificación.
7. Actualiza **Equipo** y coteja el nuevo recuento con tu lista autorizada.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Lista de invitaciones pendientes al espacio de trabajo con direcciones, roles, caducidad y controles para auditar el acceso." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La auditoría termina cuando cada invitación visible corresponde a una solicitud de acceso vigente y autorizada, con el rol correcto. <a href="/screenshots/workspace-pending-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Corrige un hallazgo

Si un campo que no se puede editar es incorrecto, selecciona **Revocar** y confirma el diálogo. La revocación es inmediata e irreversible. La URL antigua no se puede reactivar. Crea otra invitación por correo con la dirección o el rol correctos cuando la invitación no deseada desaparezca de la lista activa.

Usa **Reenviar** solo para una solicitud válida cuyo destinatario no haya recibido el mensaje. No amplía el plazo y solo permite un envío por invitación cada cinco minutos. **Copiar enlace** sirve para la entrega manual controlada, pero expone la misma URL de acceso activa. Envíala solo al destinatario autorizado.

No puede haber dos invitaciones activas para el mismo correo y espacio de trabajo. dosya indica **An invite is already pending for this email**. Si la persona ya se ha unido, el punto de conexión de creación devuelve **This person is already a member**. Revisa su rol de miembro en lugar de enviar otra invitación.

Tras revocar, si la dirección invitada tiene una cuenta, recibe un aviso de cancelación en la aplicación. A quien no tiene cuenta no se le envía otro mensaje de retirada. Registra la autorización y las pruebas fuera de dosya si tu política de revisión de accesos lo exige. **Equipo** muestra el estado actual del producto, sin certificar el cumplimiento normativo.

## Resultado esperado

El recuento actualizado coincide con el inventario de invitaciones autorizadas. Cada fila activa tiene un destinatario autorizado y el rol con los mínimos permisos necesarios. Todas las URL revocadas dejan de permitir el acceso de inmediato.

## Guías relacionadas

- [Revisa las invitaciones pendientes](/workspaces/workspace-pending-invites)
- [Usa enlaces de invitación](/workspaces/invite-links)
