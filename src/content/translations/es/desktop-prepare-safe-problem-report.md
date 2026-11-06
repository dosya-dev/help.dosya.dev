---
{
  "articleId": "hc-desktop-prepare-safe-problem-report",
  "locale": "es",
  "revision": 1,
  "title": "Prepara un informe seguro de problemas de escritorio",
  "summary": "Prepara una solicitud útil sobre un error de dosya y controla la captura, el diagnóstico, los nombres del registro reciente, la longitud y los datos sensibles expuestos.",
  "category": "desktop",
  "articleSlug": "desktop-prepare-safe-problem-report",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local con apps/desktop/src/renderer/components/ReportProblemDialog.tsx, apps/desktop/src/renderer/components/ReportProblemDialog.test.tsx, apps/desktop/src/renderer/lib/bug-report.ts, apps/desktop/src/main/bug-report.ts y apps/desktop/src/main/bug-report.test.ts. No se envió ninguna solicitud al punto de conexión de soporte en producción.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "preparar un informe seguro de problemas de escritorio",
    "diagnóstico y recuperación de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "f647628b48405173cbc82b3da66fa733510615be015beb6359a4174fda150ef8"
}
---
El formulario de errores de escritorio envía una solicitud de soporte autenticada. La captura y el diagnóstico están activados por defecto; el registro reciente es opcional porque puede revelar nombres de archivos de las carpetas sincronizadas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" alt="Cuatro paneles: abre Informar de un error, describe cómo reproducirlo, revisa Diagnóstico activado y decide si incluir el registro reciente con nombres de archivos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Describe cómo reproducir el fallo y revisa el origen de cada prueba antes de enviar la solicitud de soporte vinculada a tu cuenta. <a class="workflow-map-full" href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Antes de empezar**

- Inicia sesión primero; si no, el diálogo te indica que lo hagas y vuelvas a abrir **Ayuda → Informar de un problema…**.
- Prepara la ventana para que su contenido visible sea seguro: la captura se toma al enviar y no tiene vista previa.

## Pasos

1. Abre **Ayuda → Informar de un problema…** o pulsa `Cmd/Ctrl+Shift+B`. El diálogo se titula **Informar de un error** y crea una solicitud de soporte vinculada a la cuenta.
2. En **¿Qué ha pasado? ¿Qué esperabas que ocurriera?**, indica la secuencia mínima reproducible, qué esperabas, qué ocurrió y la hora aproximada. Si está vacío, **Enviar informe** sigue desactivado.
3. Revisa **Adjuntar una captura de esta ventana**, activado por defecto. Oculta nombres o contenido ajenos al problema antes de enviar; la captura solo se toma tras pulsar **Enviar informe**.
4. Inspecciona las filas de **Diagnóstico**, activado: **Aplicación**, **Sistema**, **Espacio de trabajo**, **Página**, **Referencia del error**, **Error** y **Sincronización** aparecen si tienen valores. Desmarca **Incluir** si no hace falta ese contexto.
5. Deja **Incluir las últimas 200 líneas del registro reciente** apagado salvo que soporte lo necesite. Se leen como máximo 64 KiB del final del registro; esas líneas pueden contener nombres de archivos sincronizados.
6. Pulsa **Enviar informe**. Tu texto más el registro opcional tienen un límite de 9.500 caracteres; si la captura supera 4.500.000 bytes o falla, se omite y la solicitud se envía igualmente.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Actividad de sincronización de escritorio para reunir solo horas y errores necesarios para un informe seguro." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Reúne una reproducción mínima y las horas relevantes antes de abrir el formulario; evita detalles de archivos ajenos al problema. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Si se envía, muestra **Informe enviado**, indica que responderán al correo de la cuenta e incluye los primeros ocho caracteres del identificador, si está disponible. **Captura omitida** explica si falló la captura o era demasiado grande.

Si aparece **No se ha podido enviar el informe.**, deja el diálogo abierto, revisa la descripción recibida e inténtalo más tarde. Se ocultan rutas habituales de carpetas de usuario en el diagnóstico, pero no se garantiza eliminar todos los secretos del texto, las capturas o los registros.

## Guías relacionadas

- [Resuelve problemas de sincronización](/desktop/sync-issues)
- [Crea un informe de problemas de escritorio](/desktop/desktop-problem-report)
