---
{
  "articleId": "hc-workspace-invite-link-policy-test",
  "locale": "es",
  "revision": 1,
  "title": "Prueba la política de un enlace de invitación al espacio de trabajo",
  "summary": "Prueba un enlace de invitación en una sesión privada. Comprueba el rol, la caducidad y el límite de usos y revoca el enlace de prueba al finalizar.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-link-policy-test",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 14/10/2026 de apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/invite-link.ts, apps/api/src/pages/api/join/[token].ts y packages/test-harness/tests/team.int.test.ts. No se usaron enlaces de invitación de producción.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "prueba de política de enlace de invitación al espacio de trabajo",
    "seguridad de invitaciones al espacio de trabajo",
    "ayuda de dosya",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "44da1cd6bd6d1c3aa3835fa8dd5bbb836decad6fc67c14fcfc12a91275c29cc3"
}
---
Un enlace de invitación es una credencial al portador: una persona apta que no sea miembro ni lo haya creado puede unirse con el rol guardado hasta que lo impida la caducidad, el límite de usos, la revocación o el límite de miembros del espacio de trabajo. Los miembros reciben `already_member`. Un antiguo creador no puede usar su propia URL.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" alt="Mapa en cuatro pasos: rol y límites del enlace de invitación, revisión, prueba con una persona que cumple los requisitos y no es miembro y baja y revocación finales." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Haz la prueba con alguien que no sea miembro ni haya creado el enlace. Los miembros actuales y el creador no sirven para comprobar la aceptación. <a class="workflow-map-full" href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Necesitas **Invitar miembros** y solo puedes crear enlaces para roles cuyos permisos no superen los tuyos.
- Elige una cuenta de prueba que no sea miembro del espacio de trabajo ni haya creado el enlace.
- En la web puedes elegir Sin límite, 1, 5, 10, 25 o 100 usos y Nunca, 1, 7, 30 o 90 días.

## Pasos

1. Abre **Equipo → Invitar al espacio de trabajo → Enlace de invitación** en el espacio de trabajo correcto.
2. Elige **Rol de los miembros nuevos**, **Máximo de usos** y **Caduca** y pulsa **Crear enlace de invitación**.
3. En **Enlaces de invitación**, comprueba el rol, los usos y la caducidad antes de copiar la URL.
4. Ábrela en una sesión privada del navegador e inicia sesión con la cuenta de prueba. Confirma el espacio de trabajo y el rol antes de unirte.
5. Acepta una vez, vuelve a **Equipo** y comprueba la nueva fila del miembro y el aumento del contador de usos.
6. Quita al miembro de prueba si procede y pulsa **Revocar** en el enlace probado. No reutilices esa URL.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Referencia de la prueba de política de un enlace de invitación: lista de invitaciones pendientes del espacio de trabajo con destinatario, rol y controles." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Referencia de la prueba de política de un enlace de invitación: lista de invitaciones pendientes del espacio de trabajo con destinatario, rol y controles. <a href="/screenshots/workspace-pending-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Límites y medidas de seguridad

La API acepta `max_uses` entero de 1 a 10.000 o null para usos ilimitados y `expires_in_days` de 1 a 3.650 o null sin caducidad. La interfaz ofrece menos opciones predefinidas a propósito. El rol asignado no puede ser Propietario ni conceder permisos que el creador no tenga.

Quitar a la persona de prueba tras unirse no revoca el enlace automáticamente. Revocarlo es irreversible para esa URL, crea un evento de actividad y no quita a quienes ya se hayan unido.

## Resultado esperado

La sesión privada muestra el espacio de trabajo y el rol previstos. Una aceptación correcta aumenta los usos y la URL de prueba revocada ya no admite otra cuenta.

## Resolución de problemas

**You don’t have invite permission.** El rol actual no tiene **Invitar miembros**.

**You don’t have permission to invite this role.** Elige un rol cuyos permisos estén incluidos en los tuyos.

**No se puede aceptar el enlace.** Puede haber caducado, estar revocado o haber alcanzado el límite de usos o de miembros del espacio de trabajo. Revisa su fila antes de crear otro.

**La cuenta conectada no sirve para la prueba.** Un miembro actual recibe `already_member`. Un antiguo creador recibe **You created this invite link. Ask another member to invite you.** Usa otra cuenta que no sea miembro.

## Guías relacionadas

- [Revisa las invitaciones pendientes](/workspaces/workspace-pending-invites)
- [Usa enlaces de invitación](/workspaces/invite-links)
