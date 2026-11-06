---
{
  "articleId": "hc-share-recipient-report-problem",
  "locale": "es",
  "revision": 1,
  "title": "Comunica un problema de acceso a un enlace para compartir",
  "summary": "Anota el estado exacto y el contexto sin secretos, contacta con el remitente o con dosya y usa el formulario de denuncia rellenado sin exponer contraseña ni códigos.",
  "category": "sharing",
  "articleSlug": "share-recipient-report-problem",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código actual revisado localmente el 2026-10-14; sin verificar despliegue de producción. Referencias: src/components/share/ShareShell.astro, src/pages/report-abuse.astro, apps/api/src/pages/api/share/[token].ts, apps/api/src/pages/api/share/[token]/download.ts. Corrección puntual comprobada el 2026-10-23 con src/components/share/ShareShell.astro, apps/api/src/pages/api/share/[token]/download-all.ts, apps/api/src/pages/api/share/[token]/unlock.ts y apps/api/src/lib/share/apply-update.ts. Se alinearon ZIP de conjuntos y recuperación de red: una respuesta ausente no prueba que no se procesara y cambiar contraseña no reinicia el límite independiente de token/IP. Fecha completa y capturas conservan su alcance. Sin acciones de destinatario en producción.",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "comunicar problema de destinatario de enlace",
    "acceso de destinatario a enlace para compartir",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "289b7c3886bfa66b3dd9044a90bb3441f811a4ae682795e8df846f9766010427"
}
---
Comunica título visible, hora, navegador y URL sin secretos. La página pública ofrece **Contact** y un formulario **Report abuse** con el enlace actual ya rellenado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" alt="Cuatro pasos: anotar el error sin secretos, reintentar un fallo transitorio, elegir Contact y usar Report abuse ante contenido dañino." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conserva el contexto exacto sin secretos y envíalo por la vía adecuada sin exponer contraseña, código de correo ni URL pública de acceso. <a class="workflow-map-full" href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Copia el título y la descripción exactos del error, la hora y zona horaria, el dispositivo y la versión del navegador. Anota si ocurrió antes o después de verificar correo o contraseña.
2. Guarda la URL completa en privado para el remitente o el soporte de dosya. No la publiques: quien posea una URL pública puede abrir el contenido.
3. Comprueba la conexión y reintenta una vez ante **Could not reach the server. Try again.**, **Could not load that folder.** o **Something went wrong**. No recibir respuesta no prueba que el servidor no haya procesado la solicitud. Evita repetir contraseñas o códigos. Conserva estados finales como **Link expired**, **Link revoked**, **File deleted** y **Region restricted** sin insistir.
4. Contacta primero con el remitente por enlace caducado o revocado, correo invitado incorrecto, contraseña, solo lectura, descargas agotadas u origen borrado. Solo el propietario cambia esas condiciones.
5. Elige **Contact** al pie por un problema del servicio dosya. Incluye el contexto del paso 1, nunca contraseña ni código de seis dígitos.
6. Elige **Report abuse** ante contenido dañino o no autorizado. El formulario se abre con la URL actual rellenada: revísala, añade la descripción pedida y envíalo desde esa página.

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="Control de acceso del destinatario donde anotar el error exacto de contraseña o verificación antes de contactar con el remitente." width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>Captura título y mensaje del control, no la contraseña ni los seis dígitos introducidos. <a href="/screenshots/password-recipient-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El remitente o dosya recibe el estado exacto necesario para investigar, sin secretos. Contraseñas y códigos de un solo uso quedan fuera.

**Copy link** puede copiar la URL para comunicarla en privado, pero reenviarla puede ampliar acceso si es pública.
**Una captura puede revelar nombres de archivo, identidad visual o correo de destinatario. Ocúltalos si no hacen falta.**

## Guías relacionadas

- [Abre un enlace no disponible](/sharing/unavailable-link)
- [Usa la verificación de destinatario](/sharing/share-recipient-verification)
