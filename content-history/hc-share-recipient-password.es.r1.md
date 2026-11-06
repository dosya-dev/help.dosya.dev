---
{
  "articleId": "hc-share-recipient-password",
  "locale": "es",
  "revision": 1,
  "title": "Introduce con seguridad la contraseña de un enlace",
  "summary": "Introduce la contraseña del remitente, resuelve fallos de red y bloqueo y entiende el acceso de 30 minutos y la privacidad del bloqueo completo.",
  "category": "sharing",
  "articleSlug": "share-recipient-password",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código vigente revisado localmente el 2026-10-14; no se verificó despliegue en producción. Código: src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/unlock.ts, apps/api/src/lib/unlock-throttle.ts, apps/api/src/lib/auth.ts y apps/api/src/lib/share/apply-update.ts. Corrección concreta el 2026-10-23 con src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/share/[token]/unlock.ts y apps/api/src/lib/share/apply-update.ts: ZIP de conjuntos y recuperación de errores de red actuales. Sin respuesta no se prueba que no se procesara la solicitud; cambiar contraseña no reinicia límite independiente por token/IP. Fecha de revisión completa y capturas conservan ámbito original. No se actuó como destinatario en producción.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "contraseña como destinatario de enlace",
    "acceso de destinatario de enlace",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "763f66b10734627a22a5f10f4ac22999261f79c29fb50a3e906e7a6fd663b77e"
}
---
La contraseña de acceso es distinta de la contraseña de tu cuenta de dosya. La página quita espacios exteriores, limita intentos y concede 30 minutos al navegador actual tras acertar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" alt="Cuatro pasos: confirmar bloqueo, obtener contraseña aparte, evitar bloqueo de cinco intentos y comprobar sesión de 30 minutos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Introduce la contraseña recibida aparte sin adivinar repetidamente. Verifica el contenido previsto mientras dure el acceso firmado del navegador. <a class="workflow-map-full" href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Ante **This file is password protected** o **This file is fully locked**, confirma que la marca coincide con el remitente. El bloqueo completo oculta a propósito detalles del archivo hasta desbloquear.
2. Pide la contraseña por el canal separado acordado. Pégala en **Password**: quita espacios al principio y final.
3. Pulsa **Unlock** una vez. Una errónea muestra **Incorrect password** o, si no hay mensaje, **That password is not correct.** **Could not reach the server. Try again.** indica respuesta incompleta o ilegible; no prueba que el servidor no procesara el intento. Comprueba la conexión antes de reintentar una vez después.
4. No adivines. Hay cinco intentos por token e IP en 15 minutos; cinco errores seguidos bloquean el enlace mismo por 15 minutos.
5. Ante **Too many attempts, try again later.**, espera o pide que cambien la contraseña en el móvil. Cambiarla borra el bloqueo guardado del enlace, no el límite separado por token/IP.
6. Tras acertar, confirma el contenido. La cookie firmada dura 30 minutos: actualizar salta el control hasta caducar; una ventana privada nueva debe desbloquear de nuevo.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Control de contraseña previo a revelar el contenido protegido." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Introduce la contraseña recibida aparte. Un enlace con bloqueo completo no revela metadatos del archivo antes, a propósito. <a href="/screenshots/password-recipient-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La contraseña correcta revela el contenido y concede acceso temporal solo a ese navegador. Fallos repetidos acaban en el bloqueo indicado de 15 minutos.

**Un enlace restringido y con contraseña exige verificar el correo antes de este control.**
**No incluyas la contraseña en un informe de problemas ni en el mismo mensaje que la URL.**

## Guías relacionadas

- [Abre un enlace no disponible](/sharing/unavailable-link)
- [Usa verificación de destinatario](/sharing/share-recipient-verification)
