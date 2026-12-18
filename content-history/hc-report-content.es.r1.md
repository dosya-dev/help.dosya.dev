---
{
  "articleId": "hc-report-content",
  "locale": "es",
  "revision": 1,
  "title": "Denuncia un archivo, un comentario o un enlace compartido",
  "summary": "Avísanos de algo que otra persona te ha mostrado en la aplicación del móvil o de escritorio de dosya, elige un motivo y cuéntanos qué pasa.",
  "category": "account",
  "articleSlug": "report-content",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a apps/mobile/app/report.tsx, apps/mobile/src/moderation/{api,openReport}.ts, apps/mobile/src/files/{FileActionsSheet,FolderActionsSheet}.tsx, apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/app/comments.tsx, apps/mobile/app/shares/index.tsx, apps/desktop/src/renderer/lib/safety-api.ts, apps/desktop/src/renderer/components/safety/ReportDialog.tsx, apps/desktop/src/renderer/components/files/{FileContextMenu,FileDetailPanel}.tsx, apps/desktop/src/renderer/pages/{FileBrowserPage,SharedLinksPage}.tsx, apps/api/src/pages/api/reports.ts y the mobile and desktop en.json catalogs. La aplicación web no tiene una acción Denunciar para el contenido (su botón Report this de las páginas de error envía un informe de errores). No se probó en producción. Los plazos de revisión y las respuestas no están definidos en el código.",
  "related": [
    "hc-block-people",
    "hc-share-recipient-report-problem",
    "hc-report-security-issue",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "denunciar un archivo",
    "denunciar abuso",
    "denunciar un comentario",
    "denunciar un enlace compartido",
    "marcar contenido",
    "denunciar acoso",
    "denunciar spam",
    "contenido inapropiado"
  ],
  "sourceRevision": 1,
  "sourceHash": "7c001920aee1a99f59ae4c9588e149237e1ff5518c7f43260924e340c2a019b5"
}
---
Si alguien de un espacio de trabajo sube un archivo dañino, escribe un comentario ofensivo o te envía un enlace no deseado, puedes denunciarlo desde la aplicación del móvil o la aplicación de escritorio de dosya. La denuncia llega a nuestro equipo con el motivo que elijas. Denunciar no oculta el elemento, así que bloquea también a la persona si no quieres saber más de ella.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-light-href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/report-content-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/report-content-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/report-content-help-workflow-2026-12-18.webp" alt="Cuatro paneles: abrir el menú del archivo de otra persona, elegir un motivo, añadir detalles y el mensaje de agradecimiento tras enviarla." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Una denuncia llega a nuestro equipo, pero el archivo, el comentario o el enlace sigue donde está hasta que actuemos. <a class="workflow-map-full" href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-light-href="/screenshots/report-content-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/report-content-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué puedes denunciar

- **Aplicación del móvil:** un archivo o una carpeta que haya añadido otra persona (abre su menú de acciones, o abre el archivo y usa su menú), el comentario de otra persona (el botón **Más acciones** que tiene al lado) y un enlace de **Compartidos conmigo** en la pantalla **Enlaces compartidos**.
- **Aplicación de escritorio:** un archivo (haz clic derecho en él en Archivos), el comentario de otra persona en el panel de detalles del archivo (el icono de la bandera) y un enlace de la pestaña **Conmigo** de la página **Compartido**.

Denuncias el elemento, no la cuenta. La denuncia registra quién lo hizo, así que nuestro equipo puede ver a la persona que hay detrás. La aplicación del navegador en app.dosya.dev aún no tiene esta acción. Si has recibido un enlace público para compartir, usa **Denunciar abuso** en la parte inferior de la página del enlace.

## Motivos que puedes elegir

La aplicación del móvil ofrece: Contenido ilegal, Abuso sexual infantil, Malware o virus, Phishing o estafa, Acoso o intimidación, Discurso de odio, Contenido sexual, Información privada, Violación de derechos de autor, Spam y Otro motivo.

La aplicación de escritorio llama a algunos de otra forma, por ejemplo **Material de abuso sexual infantil**, **Acoso o amenazas**, **Odio o violencia**, **Vulneración de la privacidad** e **Infracción de derechos de autor**. Corresponden a las mismas opciones.

## Pasos

1. Busca el archivo, la carpeta, el comentario o el enlace compartido que quieres denunciar, en los sitios indicados arriba.
2. Selecciona **Denunciar**. La pantalla muestra el elemento e indica que nuestro equipo revisa todas las denuncias.
3. En **¿Por qué lo denuncias?**, elige el motivo que mejor encaje.
4. En **Detalles (opcional)**, añade lo que nos ayude a revisarlo, como dónde lo viste o por qué es dañino. Puedes escribir hasta 5000 caracteres.
5. Selecciona **Enviar denuncia**.
6. Comprueba que aparece el mensaje **Gracias por avisarnos. Nuestro equipo lo revisará.** Si ves un error, vuelve a intentarlo un poco más tarde.

## Qué pasa después

Tu denuncia entra en la misma cola que las denuncias enviadas desde el formulario público de abusos, junto con tu nombre y el correo de tu cuenta. A la persona denunciada no se le dice que la has denunciado. La aplicación no muestra el estado de tu denuncia, pero podemos escribirte al correo de tu cuenta si necesitamos más detalles. Puedes enviar hasta 20 denuncias por hora.

Si se trata de una vulnerabilidad de seguridad de dosya, sigue [Comunica una vulnerabilidad de forma segura](/troubleshooting/report-security-issue).

## Resultado esperado

Ves el mensaje de agradecimiento y vuelves a donde estabas. El elemento sigue visible hasta que nuestro equipo actúe. Para dejar de ver ya los comentarios, archivos compartidos e invitaciones de esa persona, [bloquéala](/account/block-people).

## Guías relacionadas

- [Bloquea o desbloquea a alguien](/account/block-people)
- [Comunica un problema de acceso a un enlace para compartir](/sharing/share-recipient-report-problem)
- [Abre el hilo de comentarios de un archivo](/files/comments-open-file-thread)
