---
{
  "articleId": "hc-workspace-invite-correct-email",
  "locale": "es",
  "revision": 2,
  "title": "Corrige una invitación al espacio de trabajo enviada al correo equivocado",
  "summary": "Revoca la invitación pendiente incorrecta, comprueba que su enlace ya no sirve y crea otra con la dirección y el rol previstos. El acceso a las carpetas se configura por separado después de que la persona se una al espacio de trabajo.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-correct-email",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se revisaron la página web Equipo actual, los controles de invitaciones pendientes, la API de revocación, el flujo de creación y los permisos con el código local y las pruebas pertinentes el 14/10/2026. La interfaz actual no permite editar la dirección de una invitación pendiente. Las capturas usan datos de un espacio de trabajo aislado.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links",
    "hc-workspace-folder-access"
  ],
  "keywords": [
    "correo equivocado en invitación al espacio de trabajo",
    "corregir dirección de invitación al equipo",
    "revocar invitación de dosya",
    "invitación segura al espacio de trabajo",
    "invitar al miembro correcto"
  ],
  "sourceRevision": 2,
  "sourceHash": "6dcb7161213389184bde8904e83a1f5b6bb2ddbc3a2b2018acd5d016ac849083"
}
---
No se puede editar la dirección destinataria de una invitación pendiente de dosya. Si se ha enviado al correo equivocado, revócala primero y crea otra para la dirección verificada. Así evitas que ambas direcciones tengan enlaces de acceso válidos.

## Antes de empezar

- Confirma el espacio de trabajo activo en la parte superior de la barra lateral.
- Obtén la dirección prevista por un canal de confianza con el destinatario.
- Anota el rol y cualquier límite de carpetas que deba tener.
- Trata las URL de invitación copiadas como credenciales de acceso hasta que caduquen, se acepten o se revoquen.

## Pasos: revoca la invitación incorrecta

1. Abre **Equipo** en el espacio de trabajo previsto.
2. En **Invitaciones pendientes**, busca el correo incorrecto. Compara quién envió la invitación, el rol y la caducidad para no revocar una invitación de nombre similar.
3. Selecciona **Revocar** en esa fila.
4. En **Revocar invitación**, lee la dirección y confirma la acción.
5. Espera a **Invitación revocada** y comprueba que la fila desaparece de **Invitaciones pendientes**.
6. Si el enlace antiguo se ha copiado o enviado por otro medio, ábrelo en una ventana privada. Ya no debe permitir aceptar la invitación.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Lista Pending invites de Team en dosya con correo del destinatario, rol y controles de invitación." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Coteja la dirección incorrecta y el rol en <strong>Invitaciones pendientes</strong> antes de revocarla. <a href="/screenshots/workspace-pending-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Crea la invitación corregida

1. Selecciona **Invitar al espacio de trabajo**.
2. Introduce la dirección verificada exactamente.
3. Elige el rol previsto. El acceso a las carpetas se configura por separado después de que la persona se una al espacio de trabajo.
4. Envía la invitación y comprueba que aparece una sola fila nueva para la dirección correcta.
5. Pide al destinatario que confirme el nombre del espacio de trabajo y el rol antes de aceptar.

<figure class="help-screenshot"><a href="/screenshots/workspace-invite-2026-10-10.webp"><img src="/screenshots/workspace-invite-2026-10-10.webp" alt="Diálogo Invite to workspace de dosya con controles de correo y rol." width="454" height="508" loading="lazy" decoding="async" /></a><figcaption>Revisa de nuevo el correo y el rol de la nueva invitación antes de enviar la nueva invitación. <a href="/screenshots/workspace-invite-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La invitación incorrecta está revocada y su URL antigua ya no permite aceptarla. **Invitaciones pendientes** contiene una nueva invitación para la dirección prevista con el rol correcto. El acceso a las carpetas se configura por separado después de que la persona se una al espacio de trabajo.

## Límites y detalles importantes

- Revocar una invitación no quita a una cuenta que ya la haya aceptado. Revisa **Miembros** por separado.
- Si tienes un rol personalizado, solo puedes invitar o revocar invitaciones con el permiso `invite_members`.
- Si la dirección incorrecta pertenece a un usuario de dosya, puede recibir un aviso de revocación en la aplicación.
- La caducidad no corrige la dirección. Revoca sin demora si la persona equivocada pudiera acceder al buzón.

## Solución de problemas

**La cuenta con la dirección incorrecta ya es miembro.** Revisa su fila, el acceso a carpetas y la actividad. Si el acceso no era intencionado, sigue el procedimiento para quitar miembros.

**Revocar no está disponible o se rechaza.** Confirma el espacio de trabajo y tu permiso de invitación. Pide a un propietario o administrador autorizado que la revoque.

**La invitación corregida también parece incorrecta.** Revócala antes de que se acepte y verifica la dirección fuera de dosya.

## Guías relacionadas

- [Revisa las invitaciones pendientes](/workspaces/workspace-pending-invites)
- [Crea y controla enlaces de invitación](/workspaces/invite-links)
- [Configura el acceso a carpetas de un miembro](/workspaces/folder-access)
