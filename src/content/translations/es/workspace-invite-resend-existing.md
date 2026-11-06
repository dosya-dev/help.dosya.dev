---
{
  "articleId": "hc-workspace-invite-resend-existing",
  "locale": "es",
  "revision": 1,
  "title": "Reenvía una invitación pendiente al espacio de trabajo",
  "summary": "Reenvía una invitación activa de siete días sin cambiar su token, rol ni caducidad. Respeta los cinco minutos de espera y comprueba la fila pendiente.",
  "category": "workspaces",
  "articleSlug": "workspace-invite-resend-existing",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado en local el 14/10/2026 con apps/web/src/pages/teams.tsx, apps/api/src/pages/api/team/invites/[id]/resend.ts, apps/api/src/pages/api/team.ts y packages/test-harness/tests/team.int.test.ts. No se envió ningún correo en producción.",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-correct-email",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "reenviar invitación al espacio de trabajo",
    "correo de invitación pendiente al equipo",
    "invitación de dosya no recibida",
    "evitar invitaciones duplicadas",
    "invitar miembros al espacio de trabajo",
    "almacenamiento en la nube para equipos",
    "ayuda de dosya"
  ],
  "sourceRevision": 6,
  "sourceHash": "a9fa268d7503a47a25d27171a96c7dd4d78edd7c9c591b8a8e4ae7f1bed6876c"
}
---
El reenvío usa la misma invitación vinculada al correo y el tiempo de validez restante. Envía otro mensaje, pero no crea una segunda fila pendiente, no amplía los siete días de validez ni cambia el rol asignado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" alt="Esquema de reenvío en cuatro pasos: dirección exacta de la invitación pendiente, invitación activa, aviso Invite resent y aceptación desde el mensaje más reciente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Reenvía una vez la invitación activa existente, conserva su rol y caducidad y pide al destinatario que use el correo más reciente con la cuenta correspondiente. <a class="workflow-map-full" href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Tu rol necesita **Invitar miembros** y el envío de correo debe estar configurado.
- Confirma el destinatario exacto, el remitente, el rol y el tiempo hasta la caducidad en **Invitaciones pendientes**.
- Pide al destinatario que revise el correo no deseado, la cuarentena y los filtros antes de otro envío.

## Pasos

1. Abre **Equipo** y busca la dirección exacta en **Invitaciones pendientes**.
2. Revisa el rol y el valor de **caduca en**. No se puede reenviar una invitación aceptada, revocada o caducada.
3. Selecciona **Reenviar** una vez en esa fila, sin crear otra invitación.
4. Espera a **Invitación reenviada — Se ha vuelto a enviar el correo de invitación a _dirección_.**
5. Confirma que sigue habiendo una sola fila pendiente con el rol y la caducidad originales.
6. Pide al destinatario que use el mensaje más reciente e inicie sesión con el mismo correo antes de aceptar.

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="Lista Pending invites de Team en dosya, con destinatario, rol y controles Copy link, Resend y Revoke." width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>Usa <strong>Reenviar</strong> en la fila existente que has comprobado. Crear otra invitación es innecesario y puede dificultar la revisión del acceso. <a href="/screenshots/workspace-pending-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Entrega y plazos

El envío original y cada reenvío correcto inician un tiempo de espera de cinco minutos. Si lo intentas antes, aparece **This invite was just re-sent. Try again in … minute(s).** El servidor solo actualiza `last_sent_at` cuando el correo se envía correctamente.

El reenvío conserva la misma URL y fecha de caducidad. **Copiar enlace** expone esa URL de acceso. Úsalo solo por un canal directo de confianza.

## Resultado esperado

dosya muestra **Invitación reenviada**, queda un único registro pendiente y el destinatario puede abrir la misma invitación vinculada al correo antes de su caducidad original.

## Solución de problemas

**This invite has expired. Send a new one.** Crea otra invitación después de comprobar de nuevo la dirección y el rol.

**The email could not be sent. Try again later.** El envío ha fallado y no se ha actualizado la hora del último envío. Espera y vuelve a intentarlo una sola vez.

**El destinatario ve que el correo no coincide.** Debe iniciar sesión con la dirección exacta de la invitación. Reenviarla no cambia el destinatario.

## Guías relacionadas

- [Revisa las invitaciones pendientes](/workspaces/workspace-pending-invites)
- [Corrige una invitación enviada al correo equivocado](/workspaces/workspace-invite-correct-email)
- [Crea y controla enlaces de invitación](/workspaces/invite-links)
