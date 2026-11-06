---
{
  "articleId": "hc-share-recipient-email-verification",
  "locale": "es",
  "revision": 1,
  "title": "Completa la verificación de destinatario concreto",
  "summary": "Usa el correo invitado, pide un código de seis dígitos, verifícalo en 15 minutos y con cinco intentos, y recupera el acceso sin revelar quién está invitado.",
  "category": "sharing",
  "articleSlug": "share-recipient-email-verification",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código vigente revisado localmente el 2026-10-14; no se verificó despliegue en producción. Código: src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/request-code.ts, apps/api/src/pages/api/share/[token]/verify-code.ts, apps/api/src/lib/share/recipients.ts y apps/api/src/lib/auth.ts.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "verificación de correo de destinatario",
    "acceso de destinatario de enlace",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "7e6fb91b394e963b827416aa80191b8e30214574a71901a977905d0bab3434f8"
}
---
Los enlaces privados exigen prueba del buzón invitado. dosya responde igual al pedir código: la página nunca revela si una dirección está en la lista.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" alt="Cuatro pasos: correo invitado, respuesta genérica, verificar en 15 minutos y cinco intentos y acceso por 30 minutos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa el buzón invitado y el mensaje más reciente de seis dígitos. Deja que Verify recargue el enlace con acceso temporal del navegador. <a class="workflow-map-full" href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Ante **This file was shared privately**, introduce el correo exacto de la invitación y pulsa **Send code**.
2. Lee la confirmación que aparece siempre: **If address was invited, a 6-digit code is on its way. It expires in 15 minutes.** Una persona no invitada ve lo mismo, sin recibir correo.
3. Abre el mensaje **Your dosya.dev access code** más reciente y confirma el remitente o elemento esperado. Otro código sustituye el pendiente.
4. Introduce seis dígitos y pulsa **Verify** antes de 15 minutos. Permite cinco errores; después pide código nuevo.
5. Ante **That code has expired. Request a new one.**, pulsa **Use a different email**, escribe correo y pide otro. Ante **That code is not correct**, borra y usa solo el mensaje más reciente.
6. Tras verificar, deja que se recargue la página. El navegador recibe acceso de destinatario por 30 minutos. El remitente ve el correo verificado, pero aperturas y descargas individuales siguen anónimas.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Página con el control de destinatario previo a revelar contenido protegido." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>En privado, el primer control es **This file was shared privately**. Usa el buzón invitado y el código actual de seis dígitos antes de la contraseña. <a href="/screenshots/password-recipient-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El correo invitado accede por 30 minutos en el navegador. Ni la respuesta de solicitud ni el registro de accesos revelan si pertenece a la lista.

**Se permiten cinco solicitudes de código por enlace e IP en 15 minutos y diez verificaciones por enlace e IP en ese intervalo.**
**El código es para ese único fin: nunca lo envíes al remitente ni a soporte.**

## Guías relacionadas

- [Abre un enlace no disponible](/sharing/unavailable-link)
- [Usa verificación de destinatario](/sharing/share-recipient-verification)
