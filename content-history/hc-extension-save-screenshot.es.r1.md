---
{
  "articleId": "hc-extension-save-screenshot",
  "locale": "es",
  "revision": 1,
  "title": "Guarda en dosya una captura de la página visible",
  "summary": "Captura el área visible de la pestaña activa como PNG con fecha y hora, sigue su subida en Recent saves y verifica el archivo completado en la nube.",
  "category": "extension",
  "articleSlug": "extension-save-screenshot",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con apps/extension/src/lib/capture/capture.ts, capture/filename.ts, lib/background/handlers.ts, lib/queue/runner.ts y popup/components/RecentSaves.tsx: captura PNG de la pestaña visible, nombre, límite de 50 MiB, cola de dos subidas y estados de finalización. Solo se usaron pruebas del repositorio local; no se hizo ninguna solicitud en producción.",
  "related": [
    "hc-extension-save",
    "hc-extension-save-folder",
    "hc-extension-save-confirmation-missing"
  ],
  "keywords": [
    "guardar captura del navegador",
    "captura de la página visible",
    "subir captura al almacenamiento en la nube",
    "guardar captura visible",
    "captura PNG del navegador"
  ],
  "sourceRevision": 6,
  "sourceHash": "e033607ece55aa4b0ccf0853473490eced89672cfe02840e89ef5139278379e1"
}
---
**Save visible screenshot** captura el área visible de la pestaña activa y la sube como PNG. Empieza de inmediato. La extensión no incluye recorte ni vista previa: prepara la página antes de pulsarlo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-save-screenshot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" alt="Secuencia de captura desde preparar el área visible del navegador hasta la fila de subida de Recent saves y el PNG completado en dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Prepara el área visible, usa <strong>Save visible screenshot</strong> y confirma en dos puntos: la fila de la cola y el archivo abierto en dosya. <a class="workflow-map-full" href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-save-screenshot-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Prepara la página

1. Abre la pestaña del sitio web normal cuya área visible necesitas. Las páginas internas, las tiendas de extensiones y algunos documentos protegidos pueden impedir la captura.
2. Desplázate hasta mostrar la sección necesaria. Una página larga requiere capturas aparte de las secciones que quedan fuera del área visible actual.
3. Cierra menús, avisos de cookies, paneles de cuenta o notificaciones que no quieras grabar. El PNG incluye los datos privados visibles en ese momento.
4. Abre **Save to dosya** y revisa el espacio de trabajo y la carpeta junto a **Saving to**. El cambio de destino se aplica a esta nueva captura al seleccionarlo.

## Pasos: captura y sube el área visible

1. Elige **Save visible screenshot**. En macOS puedes usar **Command + Shift + S**; en los demás sistemas, **Ctrl + Shift + S**.
2. Si hay texto seleccionado, el atajo lo guarda como archivo de texto. Quita la selección o usa el botón de captura si necesitas una imagen.
3. Abre **Recent saves** en la extensión. Los bytes capturados y el registro de cola se guardan en el navegador antes de la transferencia a la nube. Cerrar la ventana no cancela la subida.
4. Espera a la marca verde. La extensión admite dos subidas a la vez, revisa cada minuto el trabajo pendiente y espacia los reintentos de fallos de red temporales desde dos segundos hasta cinco minutos.
5. Selecciona la fila completada para abrir el archivo en dosya y revisa la imagen antes de compartirla.

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Ventana de Save to dosya con el botón oscuro de captura Save visible screenshot bajo la ruta del destino elegido." width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>Elige el control oscuro <strong>Save visible screenshot</strong> tras revisar el destino que aparece justo encima. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Identifica el archivo generado

El nombre usa el título de la página seguido de la fecha y hora locales de captura, por ejemplo `Studio 2026-10-07 09.05.png`. Se sustituyen los caracteres rechazados por los sistemas de archivos y la parte del título tiene un máximo de 200 caracteres. Si no contiene letras ni números válidos, pasa a `untitled`.

La fila completada de Recent saves muestra el nombre, el destino y una marca verde. El enlace del nombre abre `app.dosya.dev` con ese archivo seleccionado. **Open dosya**, sobre la lista, abre el área general de archivos.

Cada captura tiene un máximo de 50 MiB (52.428.800 bytes), aunque la interfaz dice 50 MB. El espacio de trabajo también puede imponer un tamaño menor por archivo, reglas de tipos, capacidad de almacenamiento o cuota por miembro. El nombre `.png` debe estar permitido allí.

## Resultado esperado

Recent saves contiene un PNG con fecha y hora, la carpeta elegida y una marca verde de finalización. Abrir su fila muestra la misma área visible que había al iniciar la captura.

## Corrige una captura fallida

**This page cannot be captured.** Cambia a una página web normal y repite la acción. El navegador no permite a las extensiones acceder a las pestañas protegidas.

**La imagen omite contenido que queda más abajo.** La acción registra un área visible sin desplazar el documento. Ve a la sección que falta y crea otro PNG.

**La fila indica Waiting for network o Upload interrupted.** Mantén el navegador activo para permitir los reintentos automáticos o elige **Retry now** al recuperar la conexión. Tras reiniciar, la recuperación devuelve la subida interrumpida a la cola y está diseñada para no crear otra captura.

**El elemento indica Rate limited.** Deja la fila existente. Respeta el plazo de reintento del servidor o, si no lo proporciona, 30 segundos.

**Recent saves indica Signed out.** Reconecta la extensión, confirma su correo y destino y usa **Retry now** en la captura conservada.

**El servidor rechaza el archivo.** Lee el mensaje exacto. La cuota de almacenamiento, el permiso de subida, el destino disponible, las reglas de `.png` y el tamaño máximo del espacio de trabajo son comprobaciones independientes. Corrige la regla indicada antes de reintentar.

**La captura contiene datos privados.** Elimina el archivo de dosya y repítela tras quitar el contenido sensible. La captura no permite ocultar contenido una vez generado el PNG.

## Guías relacionadas

- [Guarda imágenes, texto y capturas desde el navegador](/extension/save-from-browser)
- [Elige el destino de la extensión del navegador](/extension/extension-save-folder)
- [Verifica lo guardado cuando falta la confirmación](/extension/extension-save-confirmation-missing)
