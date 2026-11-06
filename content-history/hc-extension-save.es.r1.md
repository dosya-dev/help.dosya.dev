---
{
  "articleId": "hc-extension-save",
  "locale": "es",
  "revision": 1,
  "title": "Guarda imágenes, texto y capturas desde tu navegador",
  "summary": "Usa Save to dosya para capturar texto seleccionado, una imagen o el área visible. Revisa el progreso y abre el archivo completado.",
  "category": "extension",
  "articleSlug": "save-from-browser",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se verificaron una selección real de texto y una captura visible con la extensión actual cargada localmente en Chrome y una API/R2 aislada el 10/10/2026. El texto guardado contenía la muestra elegida; la firma PNG y la longitud en bytes coincidían con el elemento completado. Una compilación temporal de captura cambió los orígenes de servicios y autorizó el servidor de la página local de prueba. La captura de imágenes por menú contextual, los permisos del navegador y los demás navegadores se revisaron en el código, sin verificación manual en producción.",
  "related": [
    "hc-extension-connect",
    "hc-create-link",
    "hc-upload-files"
  ],
  "keywords": [
    "extensión del navegador",
    "imagen",
    "selección de texto",
    "captura",
    "página web",
    "atajo Cmd Shift S",
    "atajo Ctrl Shift S",
    "reintentar",
    "guardados recientes"
  ],
  "sourceRevision": 2,
  "sourceHash": "b88db990d919fde890a0ee66e412712de7c4bc341f21d4d2e9d1ccc7bd37ae2b"
}
---
Abre **Save to dosya**, revisa **Saving to** y elige **Save selection** para texto seleccionado o **Save visible screenshot** para el área visible. Para una imagen, haz clic derecho y elige **Save image to dosya**. Revisa **Recent saves** antes de dar la transferencia por completada.

## Antes de empezar

- [Instala y conecta la extensión](/extension/install-and-connect). Revisa el correo, el espacio de trabajo y la carpeta de Saving to.
- Abre una página normal de la que tengas permiso para guardar contenido. Los ajustes del navegador, las tiendas y cierto contenido incrustado o protegido no se pueden capturar.
- Mantén una conexión de red para completar la subida. Un elemento en cola aún no es una copia completada en la nube.
- Usa una página sin datos sensibles para la primera prueba. La captura incluye todo lo visible en el área de la página, incluido cualquier texto privado.

## Pasos: guardar texto seleccionado

1. **Selecciona el texto de la página.** Elige el pasaje antes de abrir la extensión.
2. **Comprueba el destino.** Abre Save to dosya y revisa Saving to. Pulsa esa fila si necesitas otro espacio de trabajo o carpeta.
3. **Guarda la selección.** Elige **Save selection**. También puedes hacer clic derecho en el texto y usar **Save selection to dosya**.
4. **Sigue el resultado.** Busca una fila de texto en Recent saves. El nombre procede del título de la página y termina en .txt.
5. **Abre el archivo completado.** Cuando aparezca la marca verde, elige la fila. El archivo contiene el título, la URL de origen y el texto seleccionado sin formato.

El texto se guarda sin el diseño, las imágenes ni el formato enriquecido de la página. Si necesitas su aspecto visual, captura el área correspondiente.

## Pasos: guardar una captura visible

1. **Muestra el área necesaria.** Desplázate a la sección y cierra los menús o capas que no quieras capturar.
2. **Abre la extensión.** Revisa de nuevo Saving to y elige **Save visible screenshot**.
3. **Revisa Recent saves.** Espera a la fila PNG completada. Su nombre incluye el título y una marca de fecha y hora.
4. **Abre y revisa la imagen.** Elige la fila completada para abrirla en dosya. Confirma que la sección necesaria sea visible y legible.

Se captura el área visible de la pestaña activa. No se recorre la página, no se captura entera ni se guarda una copia HTML sin conexión. Para una página larga, ve a otra sección y haz otra captura.

<figure class="help-screenshot">
  <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">
    <img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="Ventana conectada de Save to dosya con destino de muestra, el botón de captura Save visible screenshot, Save selection e indicación de clic derecho en imágenes." width="360" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption>El <strong>destino está arriba</strong>. Debajo, elige <strong>Save visible screenshot</strong> o <strong>Save selection</strong>. La indicación para imágenes explica cómo guardarlas con clic derecho. <a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: guardar una imagen

1. **Busca la imagen en su página.** Haz clic derecho en la propia imagen, no en una zona vacía.
2. **Elige la acción de la extensión.** Selecciona **Save image to dosya** en el menú contextual. Algunos navegadores agrupan las acciones bajo el nombre de la extensión.
3. **Revisa los permisos que se soliciten.** Una imagen bloqueada puede exigir acceso a su sitio de origen. Abre la extensión, usa el aviso de permisos si aparece y reintenta. Si el sitio sigue bloqueando el guardado, la extensión no puede anularlo.
4. **Revisa la fila completada.** Abre la extensión, confirma el archivo en Recent saves y ábrelo en dosya.

El destino de Saving to también se aplica a esta acción de imagen. Las imágenes se guardan como archivos independientes, no como marcadores de la página.

## Atajo de teclado

Usa **Command + Shift + S** en macOS o **Ctrl + Shift + S** en otros sistemas. El atajo guarda el texto si hay una selección; si no, captura el área visible. Quita la selección si querías una imagen de la página.

Si otra herramienta o el navegador usa ese atajo, revisa los ajustes de atajos de extensiones o usa los botones. Cambiar el atajo no cambia la carpeta de destino.

## Resultado esperado

Recent saves muestra nombre, destino y marca verde en los elementos completados. Elige la fila para **Open in dosya** o usa **Open dosya** sobre la lista y ve a la misma carpeta. Confirma el texto o la imagen guardados antes de cerrar la página de origen.

La lista muestra actividad reciente de la extensión, no un inventario completo del almacenamiento. Puede haber una animación o notificación al guardar, pero la confirmación útil es el archivo completado.

<figure class="help-screenshot">
  <a href="/screenshots/extension-saved-2026-10-10.webp">
    <img src="/screenshots/extension-saved-2026-10-10.webp" alt="Recent saves con una captura PNG de muestra y el archivo de texto Help guide samples completados, ambos con marca verde." width="360" height="560" loading="lazy" decoding="async" />
  </a>
  <figcaption>Los elementos completados tienen <strong>marcas verdes a la derecha</strong>. Elige un nombre para abrir y comprobar el archivo en dosya. El icono de enlace inicia el proceso para compartirlo. <a href="/screenshots/extension-saved-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Compartir un guardado completado

El icono de enlace abre un diálogo para compartir. Revisa la caducidad y genera el enlace tras comprobarla: crea un enlace accesible para destinatarios, no copia la dirección de visualización del archivo en tu sesión. Consulta la [guía para compartir](/sharing/create-link) para decidir el acceso y la caducidad.

## Límites

Cada captura tiene un máximo de 50 MiB; el mensaje lo llama 50 MB. La selección de texto tiene un máximo de un millón de caracteres. Si lo supera, se recorta: elige un pasaje menor si necesitas conservarlo entero.

Las páginas normales suelen funcionar; las protegidas y algunas imágenes de otros orígenes pueden no hacerlo. La extensión guarda imágenes, texto seleccionado y capturas visibles. No exporta páginas completas como HTML o PDF. Usa el almacenamiento normal, separado de Vault.

## Solución de problemas

**Select some text first.** Selecciona un pasaje de la página activa y usa de nuevo Save selection. Abrir la extensión sin selección no crea una.

**This page cannot be captured.** Prueba con una web normal. Los ajustes del navegador, las tiendas de extensiones y otras páginas protegidas pueden denegar el acceso.

**Un guardado espera o ha fallado.** Revisa el mensaje de Recent saves, la red, el inicio de sesión, los permisos de destino y el almacenamiento. Corrige la causa y usa **Retry now** junto a esa fila. Algunos fallos temporales se reintentan solos.

**La imagen está bloqueada.** Revisa el aviso de permisos de su sitio de origen y reintenta tras autorizar el acceso necesario. Si la URL original ya no funciona, vuelve a la página e intenta otra captura.

**El archivo está en la carpeta equivocada.** Revisa Saving to. Cambiarlo afecta a capturas nuevas, sin mover las capturadas o en cola al nuevo destino. Mueve el archivo completado en dosya si hace falta.

**La captura omite parte de la página.** Desplázate hasta mostrarla y vuelve a capturar. Save visible screenshot cubre un área visible.

## Preguntas frecuentes

### ¿El atajo siempre hace una captura?

No. Guarda el texto seleccionado si lo hay; si no, captura el área visible.

### ¿Guardar texto conserva el formato?

Crea un archivo de texto sin formato con el título, la URL de origen y el texto seleccionado.

### ¿Una captura en cola ya está guardada en la nube?

Espera a la fila completada y confirma su archivo. Una captura en cola aún necesita completar la subida.

## Guías relacionadas

- [Instala y conecta Save to dosya](/extension/install-and-connect)
- [Crea un enlace para compartir](/sharing/create-link)
- [Sube archivos y carpetas](/uploading/files-and-folders)
