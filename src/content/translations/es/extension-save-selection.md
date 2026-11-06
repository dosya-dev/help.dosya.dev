---
{
  "articleId": "hc-extension-save-selection",
  "locale": "es",
  "revision": 1,
  "title": "Guarda texto seleccionado de una página web",
  "summary": "Guarda el texto elegido como un archivo con título y URL de origen y verifica en dosya el resultado, limitado a un millón de caracteres.",
  "category": "extension",
  "articleSlug": "extension-save-selection",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/extension/src/entrypoints/popup/components/Actions.tsx, apps/extension/src/lib/background/menus.ts, apps/extension/src/lib/capture/selection.ts, apps/extension/src/lib/capture/filename.ts, apps/extension/src/lib/config.ts, apps/extension/src/lib/background/handlers.ts. No se probó en producción el comportamiento de «Guarda texto seleccionado de una página web»; esta revisión está pendiente de publicación.",
  "related": [
    "hc-extension-connect",
    "hc-extension-save"
  ],
  "keywords": [
    "guardar selección con extensión",
    "procesos de la extensión del navegador",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "a9ce9898daba4a2468f515579d5af46c88f6bb67dfbdf2122f99ebf1ecb3da54"
}
---
La captura de una selección guarda texto sin formato, el título y la URL de origen de la página. No conserva HTML, imágenes, colores ni el formato visual.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" alt="Cuatro paneles: seleccionar texto, elegir Save selection, esperar el archivo generado y verificar Title, Source y contenido." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Guarda una selección limitada de texto sin formato con el contexto de la página y revisa el archivo generado en dosya. <a class="workflow-map-full" href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-selection-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Selecciona el texto exacto de la página que quieres conservar, sin datos sensibles. No se puede guardar una selección que solo contenga espacios.
2. Abre **Save to dosya**, confirma **Saving to** y elige **Save selection**. Su texto de ayuda dice **Select text on the page first**.
3. También puedes hacer clic derecho en el texto y elegir **Save selection to dosya**. El atajo global guarda la selección si no está vacía.
4. Si aparece **Select some text first**, vuelve a seleccionar texto visible en una página compatible y reintenta una vez.
5. Espera a que termine la subida del archivo generado `<page title>.txt`. El contenido se recorta a 1.000.000 de caracteres.
6. Abre el archivo y verifica el formato exacto: `Title: <document title>`, `Source: <page URL>`, una línea en blanco y el texto capturado.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Ventana de Save to dosya con Save selection y el destino seleccionado." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Save selection crea un archivo de texto con contexto sin una fase aparte de formato o vista previa. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

dosya contiene un archivo `.txt` en el destino elegido, con el título, la URL de la página y el texto seleccionado. El contenido sigue siendo texto sin formato y respeta el máximo de un millón de caracteres.

Si el atajo global no encuentra una selección, captura el área visible. Usa la acción **Save selection** si quieres asegurarte de guardar el texto.

## Guías relacionadas

- [Conecta la extensión](/extension/install-and-connect)
- [Guarda desde el navegador](/extension/save-from-browser)
