---
{
  "articleId": "hc-lightroom-open-gallery-command",
  "locale": "es",
  "revision": 1,
  "title": "Abre una galería de dosya desde Lightroom",
  "summary": "Selecciona la colección publicada correcta, ejecuta Open dosya gallery en Lightroom y diagnostica una URL ausente sin cambiar la galería.",
  "category": "integrations",
  "articleSlug": "lightroom-open-gallery-command",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuentes revisadas el 14/10/2026; el comando no se ejecutó con una galería de producción. Datos contrastados con apps/lightroom/dosya.lrdevplugin/Info.lua; apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua; apps/lightroom/dosya.lrdevplugin/DosyaMenuOpenGallery.lua; apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua; apps/lightroom/dosya.lrdevplugin/DosyaHttp.lua; y apps/lightroom/README.md. Las imágenes del flujo y de la integración son recursos explicativos.",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "comando de Lightroom para abrir galería",
    "ciclo de vida de galerías de Lightroom",
    "abrir galería de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "bcfa44098563ba93d8f68e3932b103ca425834ab3556c91876c464916f5cb665"
}
---
Abre la URL pública guardada en una colección publicada de dosya sin copiarla y pegarla. El comando abre el navegador del sistema y no cambia la galería, los archivos ni el catálogo.

<figure class="help-screenshot"><a href="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp"><img src="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp" alt="Ruta de Lightroom Classic: de una colección publicada de dosya seleccionada a la galería en el navegador, mediante Plug-in Extras." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Selecciona la propia colección publicada y ejecuta **Open dosya gallery** para que Lightroom use su URL remota guardada. <a href="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Usa Lightroom Classic 10 o posterior con el complemento `dosya.dev` instalado. El complemento actual declara SDK 14 y versión 0.1.0.
- La colección debe pertenecer al servicio de publicación **dosya.dev** y haberse publicado al menos una vez. Una colección normal, de otro servicio o de dosya aún sin publicar no tiene una URL de galería válida.
- Para abrir el enlace guardado no hace falta que la clave de API de Lightroom siga siendo válida en ese momento. El acceso en el navegador sigue sujeto a la contraseña, caducidad y revocación actuales de la galería.

El repositorio verifica la selección y la lógica de URL del comando con pruebas Lua, pero no registra una prueba completada dentro de Lightroom. Pruébalo con una colección publicada prescindible antes de incluirlo en tu lista de entrega.

## Pasos

1. En el módulo **Library** de Lightroom Classic, busca **Publish Services → dosya.dev**.
2. Selecciona la colección publicada exacta cuya galería quieras abrir. Seleccionar solo una foto o un conjunto de colecciones superior no cumple la comprobación de colección del complemento.
3. Elige **Library → Plug-in Extras → Open dosya gallery**.
4. Da **Open dosya gallery** por completado solo cuando el navegador predeterminado cargue la URL remota guardada en esa colección.
5. Compara el título y las fotos visibles de la galería con la colección seleccionada en Lightroom antes de compartir la URL del navegador.

También puedes hacer clic derecho en una colección publicada de dosya y usar **Open gallery in browser**. Para una foto publicada, Lightroom ofrece **Show in dosya gallery**; ambas vías usan la URL que Lightroom proporciona para el elemento publicado.

<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Vista general de la integración de Lightroom Classic: servicio de publicación de dosya usado por el comando para abrir galerías." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El comando pertenece a la integración de publicación de Lightroom Classic. Está en sus menús, no en la navegación de la aplicación web de dosya. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Lightroom pasa al sistema operativo la URL remota existente de la colección seleccionada y el navegador predeterminado abre esa galería. No hace falta pedir un enlace nuevo a la API y el comando no publica fotos pendientes.

## Si la galería no se abre

- El complemento muestra **Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.** Selecciona la fila de la colección y completa su primer **Publish**.
- Si no se abre ninguna ventana, prueba otro enlace web normal desde Lightroom o el sistema operativo: el comando delega la apertura en la API de navegador de Lightroom.
- Si la página indica que el enlace no está disponible, vuelve a los ajustes de la colección. Si el enlace está revocado o caducado, hay que volver a publicar o enlazar la galería antes de poder usar esta URL guardada.
- Si hay cambios pendientes de publicar, el enlace abre la galería que está en línea. Pulsa **Publish** por separado para subir esos cambios.

## Guías relacionadas

- [Publica una galería](/integrations/lightroom-publish-gallery)
- [Edita las opciones de galería](/integrations/lightroom-edit-gallery-options)
