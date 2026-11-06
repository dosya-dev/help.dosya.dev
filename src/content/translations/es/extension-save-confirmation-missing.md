---
{
  "articleId": "hc-extension-save-confirmation-missing",
  "locale": "es",
  "revision": 1,
  "title": "Verifica lo guardado con la extensión si falta la confirmación",
  "summary": "Usa Recent saves si no aparece una notificación, consulta el estado exacto y reintenta la fila existente sin crear otra captura.",
  "category": "extension",
  "articleSlug": "extension-save-confirmation-missing",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/extension/src/entrypoints/popup/components/RecentSaves.tsx, apps/extension/src/entrypoints/popup/state.ts, apps/extension/src/lib/upload/one-shot.ts, apps/extension/src/lib/queue/runner.ts, apps/extension/src/lib/background/handlers.ts, apps/extension/src/entrypoints/background.ts. No se probó en producción el comportamiento de «Verifica lo guardado con la extensión si falta la confirmación»; esta revisión está pendiente de publicación.",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "falta confirmación de guardado en extensión",
    "solución de problemas de la extensión del navegador",
    "ayuda de dosya",
    "subida de archivos desde el navegador"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebbb33fb36f9995721a42a8a20a3aebc65b8e1add16e0c727d6ddc7b3b14b86d"
}
---
Que falte una notificación del sistema no significa que haya fallado el guardado. Safari no tiene API de notificaciones para extensiones. Otros navegadores pueden ocultarlas aunque el registro de la subida siga en **Recent saves**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" alt="Cuatro paneles: buscar el nombre generado, leer el estado, reintentar la fila existente y abrir el archivo completado por su ID." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa Recent saves como confirmación si falta una notificación y reintenta la subida registrada en lugar de volver a capturar la página. <a class="workflow-map-full" href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-save-confirmation-missing-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre la extensión y busca el nombre generado en **Recent saves**, no uno introducido por ti. La extensión no permite elegir el nombre antes de guardar.
2. Espera si está activo **Waiting for network**, **Rate limited** o **Finishing an earlier attempt**. La ventana actualiza la cola aproximadamente cada dos segundos.
3. Si la fila muestra **Signed out**, inicia sesión y vuelve a ella. **Capture is gone** indica que ya no hay bytes guardados y no se puede completar.
4. Ante un fallo recuperable de subida, pulsa **Retry now** una vez para conservar la identidad de idempotencia del elemento. Un reintento por permisos de imagen bloqueada vuelve a capturar el origen y sustituye la fila fallida. Repetir tú la acción de la página siempre crea otro elemento.
5. Cuando aparezca la marca de completado, abre el cuerpo de la fila. Enlaza directamente con `app.dosya.dev/files?view=<fileId>`.
6. Confirma el archivo y el destino exactos en dosya. Da prioridad a la fila si no apareció la notificación **Saved to dosya** del sistema operativo.

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Página de autorización de la extensión de dosya cuando el estado Signed out exige iniciar sesión de nuevo." width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>Tras iniciar sesión, vuelve a la fila fallida existente y elige Retry now en lugar de repetir la captura. <a href="/screenshots/extension-consent-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La fila original abre un archivo completado o muestra una causa final concreta. Una notificación oculta, especialmente en Safari, ya no provoca una segunda captura innecesaria.

La ventana muestra solo las diez filas locales más recientes. Los comprobantes anteriores pueden seguir en dosya aunque ya no aparezcan en esa vista reducida.

## Guías relacionadas

- [Reconecta la extensión del navegador](/extension/extension-reconnect)
- [Revisa los permisos de la extensión](/extension/extension-permissions)
