---
{
  "articleId": "hc-carplay-now-playing",
  "locale": "es",
  "revision": 1,
  "title": "Usa los controles Now Playing en el coche",
  "summary": "Controla el audio activo de dosya con CarPlay, conoce la cola y los metadatos y recupera la reproducción con seguridad si falla la transmisión o el acceso a la sesión.",
  "category": "files",
  "articleSlug": "carplay-now-playing",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/mobile/src/incar/nowPlayingScreen.ts, apps/mobile/src/player/controller.ts, apps/mobile/src/player/service.ts y apps/mobile/src/player/metadata/triggers.ts el 14/10/2026; no se probaron controles de vehículos en producción.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "CarPlay Now Playing",
    "audio en el coche",
    "Ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "4b55be5eeedddc8ce883c4872fbb54ce583b415c08b594ae050f34cffd077c47"
}
---
CarPlay usa la pantalla compartida Now Playing de Apple para una sesión de audio activa de dosya. dosya aporta cola y metadatos; el vehículo determina la distribución.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" alt="Now Playing de CarPlay con URL de audio vigentes, controles, metadatos y un reintento antes de saltar la pista." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sigue una pista de la nube hasta la cola nativa y usa los controles del vehículo mientras dosya resuelve URL y metadatos. <a class="workflow-map-full" href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-now-playing-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Comportamiento de reproducción

Solo funciona en iOS y requiere la autorización de audio CarPlay de Apple. La plantilla se abre en los estados Playing o Buffering. dosya desactiva los botones Up Next y álbum-artista.

Ofrece reproducción, pausa, siguiente, anterior y desplazamiento. Next remoto vuelve al inicio al final de una cola con pistas. La pista activa y la siguiente tienen URL vigentes; las demás se resuelven cuando se necesitan. Las colas de carpetas solo incluyen audio desbloqueado, hasta 500.

Título, artista, carátula, progreso y estado usan el centro multimedia nativo. Como alternativa se usan el nombre sin la última extensión y el de la carpeta u origen. Las etiquetas ID3 o MP4 en caché pueden sustituir título, artista y carátula.

## Pasos

1. Aparca, conecta el iPhone y abre **dosya**.
2. Elige audio desbloqueado y espera a que cargue el búfer.
3. Abre Now Playing y verifica el título.
4. Prueba Pause, Play y el desplazamiento si aparecen.
5. En una cola con varias pistas, usa Next y verifica audio y metadatos.
6. Guarda el teléfono antes de conducir.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Vista previa en el teléfono para examinar el archivo original si CarPlay muestra metadatos de audio inesperados." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Comprueba el original en el teléfono si CarPlay usa el nombre del archivo como título o no avanza a la pista esperada. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El coche y el teléfono controlan una misma sesión nativa: los controles cambian la misma cola sin modificar archivos en la nube.

Si falla, dosya resuelve una URL nueva y reintenta una vez desde la posición anterior. Si vuelve a fallar, el teléfono dice **No se pudo reproducir «title». Se omitirá.** y avanza si puede. El audio en caché puede seguir durante un corte; el resto necesita acceso.

## Solución de problemas

- **Now Playing nunca se abre.** Inicia primero el audio.
- **No aparece Up Next.** dosya lo desactiva expresamente.
- **Solo aparece un nombre de archivo.** Espera a que acaben la caché y la extracción de etiquetas.
- **dosya no aparece en el coche.** Confirma que la compilación de iOS tenga autorización y CarPlay sea compatible; aquí no se ha implementado Android Auto.

## Guías relacionadas

- [Controles de vista previa multimedia](/files/media-preview-controls)
- [Explora archivos en el móvil](/files/mobile-browse-files)
