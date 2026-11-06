---
{
  "articleId": "hc-desktop-problem-report",
  "locale": "es",
  "revision": 1,
  "title": "Envía un informe de problemas de escritorio",
  "summary": "Envía un informe de errores con sesión iniciada, diagnóstico, captura y final del registro opcionales. Controla exactamente qué datos privados se incluyen.",
  "category": "desktop",
  "articleSlug": "desktop-problem-report",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificación local con apps/desktop/src/renderer/components/ReportProblemDialog.tsx, apps/desktop/src/renderer/lib/bug-report.ts, apps/desktop/src/main/bug-report.ts y apps/api/src/pages/api/support/tickets/index.ts. No se probó el envío en producción ni se creó ninguna solicitud de soporte.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "informe de problemas de escritorio",
    "ciclo de vida de la aplicación de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 8,
  "sourceHash": "f643c1bf3f343af9fa49324296802ad925a1b81a500f72c2c25e8706bfd42b4c"
}
---
El formulario crea una solicitud privada de soporte en la cuenta con sesión iniciada. Controlas tres tipos de datos: descripción, captura opcional de la ventana actual y diagnóstico o registro reciente opcionales.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-problem-report-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-problem-report-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" alt="Diálogo Informar de un error con descripción, captura, registro reciente, Diagnóstico y Enviar informe." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Revisa cada adjunto seleccionado y fila de diagnóstico antes de crear la solicitud de soporte. <a class="workflow-map-full" href="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-problem-report-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-problem-report-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Reproduce una vez el problema y anota qué esperabas, qué ocurrió y la secuencia mínima que lo provoca.
- Inicia sesión primero. Sin sesión, el diálogo dice **Inicia sesión y vuelve a abrir Ayuda → Informar de un problema. El informe se enviará como un ticket de soporte asociado a tu cuenta.**
- Quita contraseñas, claves de recuperación, tokens de API y contenido personal de archivos de la ventana visible y de la descripción.
- Cualquier plan con sesión iniciada permite informar. La API admite 5 solicitudes nuevas por cuenta y hora, y un máximo de 10 sin cerrar.

## Pasos

1. Abre **Ayuda → Informar de un problema…**. El diálogo se titula **Informar de un error** y explica que crea una solicitud de soporte que puedes seguir en la web.
2. En **¿Qué ha pasado? ¿Qué esperabas que ocurriera?**, indica pasos exactos y hora del fallo. El cuerpo enviado se limita a 9.500 caracteres, con margen bajo los 10.000 del servidor.
3. Revisa **Adjuntar una captura de esta ventana**. Está activado por defecto y captura la ventana solo al pulsar **Enviar informe**. Desmárcalo si hay contenido privado visible.
4. Deja **Incluir las últimas 200 líneas del registro reciente** apagado salvo que soporte lo necesite. Se leen hasta 64 KiB del final del registro y se conservan las 200 líneas más recientes; pueden contener nombres de archivos de carpetas sincronizadas.
5. Revisa **Diagnóstico** y desmarca **Incluir** si hace falta. Puede incluir versión de aplicación, distribución, arquitectura de CPU, versión del sistema, configuración regional, ID del espacio de trabajo, ruta de página, referencia y mensaje de error, y resumen de sincronización solo con recuentos.
6. Pulsa **Enviar informe**. Mantén el diálogo abierto mientras lee los datos opcionales y sube la solicitud.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Espacio de trabajo de dosya para verificar cuenta y espacio de trabajo activos antes de abrir Informar de un error." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Confirma antes el espacio de trabajo activo para vincular el informe al contexto correcto. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Privacidad y límites de tamaño

El diagnóstico sustituye URL de archivo y rutas habituales de usuario de macOS, Linux y Windows por **<path>**, quita consultas de la página y limita cada texto a 300 caracteres. El panel indica **No se incluye nada de tus archivos.** Esto cubre el diagnóstico estructurado: la captura puede mostrar contenido visible de archivos y el registro opcional puede nombrarlos.

La captura se envía como un JPEG llamado **window.jpg**. Si falla o supera 4.500.000 bytes, el informe se envía y dosya muestra **Captura omitida** con el motivo. El punto de conexión de soporte admite hasta tres imágenes de 5 MiB (5 × 1024 × 1024 bytes) cada una, pero este formulario solo envía la captura de ventana.

## Envío y recuperación

Si se envía, cierra el diálogo y muestra **Informe enviado**. Incluye los primeros ocho caracteres del ID si está disponible e indica que soporte responderá al correo de la cuenta. Se guarda como solicitud abierta: usa soporte en la web para seguirla o cerrarla.

Si falla, el diálogo sigue abierto y muestra **No se ha podido enviar el informe.** con el motivo recibido. Copia tu descripción antes de reiniciar si necesitas conservarla. No puedes retirar un informe enviado desde este diálogo: cierra la solicitud o añade una corrección en la web.

## Resultado esperado

Se crea una solicitud sobre el error con la descripción y solo los datos opcionales activados. El ID del espacio de trabajo activo se adjunta solo si aún perteneces a él. Recibes una referencia de confirmación y las respuestas posteriores de soporte llegan al correo de la cuenta.

## Guías relacionadas

- [Instala la aplicación de escritorio](/desktop/install-and-sign-in)
- [Diagnostica la sincronización](/desktop/sync-issues)
