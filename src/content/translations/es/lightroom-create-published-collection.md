---
{
  "articleId": "hc-lightroom-create-published-collection",
  "locale": "es",
  "revision": 1,
  "title": "Crea una colección publicada de Lightroom",
  "summary": "Crea una colección publicada de dosya con los ajustes de galería elegidos, añade fotos compatibles y confirma que Lightroom las deja en cola para la primera publicación.",
  "category": "integrations",
  "articleSlug": "lightroom-create-published-collection",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión de apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua y apps/lightroom/README.md el 14/10/2026. No se consultó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "crear colección publicada de Lightroom",
    "Publicación de galerías de Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "d0e1454dc3c64e106ffee8e0aa1569e2d44dcae9c8341343db1b796fc87bb487"
}
---
En su primera publicación, una colección publicada de dosya crea una carpeta en la nube, una galería para clientes y un enlace para compartir. Crear la colección en Lightroom es preparación local; la galería no existe en línea hasta que **Publish** termina correctamente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" alt="Cuatro pasos para crear una colección publicada en Lightroom: Crea una colección publicada de tipo Gallery con el nombre predeterminado Client gallery. Elige los ajustes de acceso y una caducidad de 0 a 365 días. Revisa New Photos to Publish, el orden y la portada deseada. Antes de Publish, comprueba la ruta de la carpeta y el acceso del cliente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza con «Crea una colección publicada de tipo Gallery con el nombre predeterminado Client gallery.» y acaba con «Antes de Publish, comprueba la ruta de la carpeta y el acceso del cliente.». <a class="workflow-map-full" href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En el servicio **dosya.dev** configurado en Publish Services, crea una **Gallery**. El nombre predeterminado de la colección en Lightroom es **Client gallery**.
2. Ponle un nombre interno claro. Rellena **Gallery title** solo si el título para el cliente debe ser distinto; si lo dejas en blanco, se usa el nombre de la colección.
3. Elige **Let clients pick favourites**, un modo de **Downloads**, **Link expires after** de 0 a 365 días, la eliminación de metadatos y cualquier contraseña antes de la primera publicación.
4. Añade las fotos deseadas del catálogo. El servicio solo genera JPEG, usa sRGB y no publica vídeo. Los elementos incompatibles no producirán imágenes válidas para la galería.
5. Revisa **New Photos to Publish** y el orden. Se admite el orden personalizado. El primer elemento activo será la portada si aún no hay ninguna.
6. Detente antes de **Publish** si la ruta de la carpeta o los ajustes de acceso son incorrectos. Puedes deshacer la creación local; el siguiente paso crea archivos remotos y un enlace para compartir.

**Ruta de carpeta.** El destino empieza por **Folder in dosya**, cuyo valor predeterminado es `Lightroom`, seguido de los nombres de los conjuntos de colecciones y de la colección. Se normalizan los caracteres no seguros de la ruta. Si la carpeta ya tiene otra galería, el complemento prueba sufijos basados en identificadores.

**Diferencia al borrar.** Borrar esta colección antes de la primera publicación solo afecta al catálogo local. Después, borrar la colección de Lightroom mantiene en línea su galería, archivos y enlace de dosya.

## Resultado esperado

La nueva colección Gallery aparece bajo el servicio de publicación de dosya, con sus opciones guardadas. Todas las fotos compatibles añadidas esperan en **New Photos to Publish**, aún sin enlace en línea.

## Guías relacionadas

- [Conecta un catálogo de Lightroom](/integrations/lightroom-connect-catalog)
- [Crea un enlace para compartir](/sharing/create-link)
