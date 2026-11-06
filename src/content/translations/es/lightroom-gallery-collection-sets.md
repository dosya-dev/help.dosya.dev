---
{
  "articleId": "hc-lightroom-gallery-collection-sets",
  "locale": "es",
  "revision": 1,
  "title": "Organiza galerías de Lightroom con conjuntos de colecciones",
  "summary": "Organiza los conjuntos de colecciones de Lightroom en una jerarquía de carpetas de dosya, respeta el máximo de cuatro niveles y verifica la ruta de la galería publicada.",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-collection-sets",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado frente a apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaUtil.lua el 14/10/2026. No se consultó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "conjuntos de colecciones para galerías de Lightroom",
    "publicación de galerías de Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "8fbcbfb67660b1657e5ad91575e57f079cc11eb697a149c2dd354ad755417e04"
}
---
Los conjuntos de colecciones se convierten en carpetas superiores bajo la raíz **Folder in dosya** del servicio. La colección publicada final se convierte en la carpeta de la galería. Lightroom permite anidar conjuntos hasta cuatro niveles con este complemento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" alt="Cuatro pasos para organizar galerías con conjuntos de colecciones: confirma Folder in dosya del servicio, con Lightroom como raíz por defecto. Limita el anidamiento a cuatro niveles. Publica la Gallery hija y deja que dosya normalice segmentos inseguros. Verifica la jerarquía completa de carpetas y anota cualquier sufijo por colisión." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa empieza en «Confirma Folder in dosya del servicio, con Lightroom como raíz por defecto» y acaba en «Verifica la jerarquía completa de carpetas y anota cualquier sufijo por colisión». <a class="workflow-map-full" href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Edita el servicio de publicación de dosya y confirma **Folder in dosya**, por defecto `Lightroom`. Es el inicio de la ruta de cada colección.
2. Crea un conjunto **Gallery folder** y dale un nombre duradero de proyecto o cliente. Anida conjuntos solo si cada nivel ayuda a destinatarios u operadores a encontrar el contenido.
3. No superes cuatro niveles de conjuntos de colecciones. El proveedor declara `maxCollectionSetDepth = 4`: no se admite una jerarquía más profunda.
4. Crea una **Gallery** hija y fija el nombre de colección y, si quieres, **Gallery title** para los clientes. El título no sustituye los segmentos de carpeta de la ruta.
5. Añade fotos válidas y pulsa **Publish**. dosya normaliza caracteres de ruta inseguros entre clientes antes de crear o encontrar la jerarquía.
6. Abre dosya y verifica `<root>/<set>/<nested set>/<collection>` y el enlace de galería. Si otra galería ya usa esa carpeta, espera un sufijo identificador, no que adopte la galería anterior.

**Al renombrar.** Renombrar una colección publicada puede actualizar el título de galería si no hay uno personalizado. No mueve la carpeta existente de dosya. Planifica la jerarquía antes de publicar si importa la ruta en la nube.

**Protección de identidad.** Una referencia de origen por catálogo, servicio y colección impide que otro catálogo adopte la galería sin avisar solo porque coincidan la carpeta y los nombres.

## Resultado esperado

La colección hija se publica en una ruta de carpetas normalizada bajo la raíz configurada. Los niveles de conjuntos aparecen en orden y su galería de clientes se abre de forma independiente.

## Guías relacionadas

- [Conecta un catálogo de Lightroom](/integrations/lightroom-connect-catalog)
- [Crea un enlace para compartir](/sharing/create-link)
