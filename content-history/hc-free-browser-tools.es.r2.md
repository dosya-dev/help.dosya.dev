---
{
  "articleId": "hc-free-browser-tools",
  "locale": "es",
  "revision": 2,
  "title": "Usa las herramientas gratuitas de dosya en el navegador",
  "summary": "Seis herramientas gratuitas en dosya.dev/tools: quita los metadatos de las fotos, verifica sumas de comprobación y haz cálculos de RAID, descargas y vídeos. Sin cuenta y sin subidas.",
  "category": "files",
  "articleSlug": "free-browser-tools",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "Revisión local del código el 2026-11-27 frente a src/lib/tools/registry.ts, src/pages/tools/index.astro, src/pages/tools/exif-remover.astro, src/pages/tools/checksum-calculator.astro, src/pages/tools/raid-calculator.astro, src/pages/tools/download-time-calculator.astro, src/pages/tools/file-size-converter.astro, src/pages/tools/video-file-size-calculator.astro y src/components/tools/ToolInvite.astro. Para esta guía las herramientas no se ejecutaron en un navegador y no se probó el funcionamiento sin conexión.",
  "related": [
    "hc-create-link",
    "hc-large-upload",
    "hc-nas-backup"
  ],
  "keywords": [
    "herramientas gratuitas para archivos",
    "eliminador de EXIF",
    "calculadora de suma de comprobación",
    "calculadora RAID",
    "conversor de tamaño de archivo"
  ],
  "sourceRevision": 2,
  "sourceHash": "b8b4f88823012de60087a39692245f1f1afd8678e167170a7ba7161e0f6db081"
}
---
Tenemos un pequeño conjunto de herramientas gratuitas en [dosya.dev/tools](https://dosya.dev/tools/). Sirven para resolver dudas rápidas sobre archivos, fotos y almacenamiento. Funcionan sin iniciar sesión y no tienen límite diario.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-light-href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" alt="Cuatro paneles: abrir dosya.dev/tools, usar una herramienta en la misma página, los archivos se quedan en el navegador y descargar el resultado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Las herramientas no necesitan cuenta, y los archivos que sueltas nunca salen de tu navegador. <a class="workflow-map-full" href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-light-href="/screenshots/free-browser-tools-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/free-browser-tools-help-workflow-2026-11-27-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Tus archivos se quedan en tu dispositivo

Dos herramientas trabajan con un archivo: el eliminador de EXIF y la calculadora de sumas de comprobación. Las dos leen el archivo dentro de la pestaña del navegador. El archivo nunca se envía a dosya ni a nadie.

Las otras cuatro son calculadoras. Solo introduces números y no se sube nada. Cada calculadora muestra también la fórmula que usa, para que puedas comprobar el resultado.

## Las seis herramientas

### Eliminador de EXIF

El [eliminador de EXIF](https://dosya.dev/tools/exif-remover/) muestra lo que una foto dice de ti y después te da una copia sin esos datos.

- Suelta en la página una o varias fotos JPEG, PNG o WebP. Las fotos HEIC del iPhone aún no son compatibles, así que expórtalas antes como JPEG.
- Para cada foto se muestra lo que se ha encontrado, como la cámara, la fecha y la posición GPS. Si hay una posición, **See the location on a map** la abre en un sitio público de mapas.
- Selecciona **Download clean copy**. El archivo nuevo conserva el nombre original con **-clean** añadido. Con varias fotos, **Download all clean copies** las guarda todas juntas.
- La imagen no se vuelve a codificar, así que la calidad no cambia. El perfil de color y la orientación se mantienen. Se eliminan las miniaturas incrustadas, las notas del fabricante y los datos extra que haya tras la imagen, como el vídeo de una foto con movimiento.
- Cada foto puede ocupar hasta 200 MB.

La herramienta no puede ocultar lo que se ve en la propia imagen, como una señal de tráfico.

### Calculadora de sumas de comprobación

La [calculadora de sumas de comprobación](https://dosya.dev/tools/checksum-calculator/) confirma que una descarga está completa y sin cambios.

- Suelta cualquier archivo. La página calcula MD5, SHA-1, SHA-256 y SHA-512.
- Pega el valor que te dieron en **Compare with a checksum you were given**. Las mayúsculas, las minúsculas y los espacios no importan.
- Para archivos de más de 2 GB solo se calcula MD5, porque los valores SHA necesitan el archivo entero en memoria.
- Si puedes elegir, usa SHA-256. MD5 y SHA-1 detectan una descarga dañada, pero se pueden falsificar a propósito.

### Calculadora RAID

La [calculadora RAID](https://dosya.dev/tools/raid-calculator/) calcula cuánto espacio te da un conjunto de discos. Elige RAID 0, 1, 5, 6, 10 o JBOD, el número de discos y el tamaño de cada uno. Muestra el espacio útil, lo que se dedica a protección y cuántos discos pueden fallar. Los resultados aparecen en TB y en TiB.

RAID mantiene un NAS en marcha cuando falla un disco. No sustituye a una copia de seguridad fuera de casa.

### Calculadora de tiempo de descarga

La [calculadora de tiempo de descarga](https://dosya.dev/tools/download-time-calculator/) estima cuánto tarda una transferencia. Introduce el tamaño del archivo y la velocidad de tu conexión en kbps, Mbps, Gbps o MB/s. Sirve tanto para subidas como para descargas, e incluye una comparativa con velocidades de conexión habituales.

### Conversor de tamaño de archivo

El [conversor de tamaño de archivo](https://dosya.dev/tools/file-size-converter/) convierte entre bytes, KB, MB, GB, TB y PB, y las unidades binarias de KiB a PiB. Todas las unidades se actualizan mientras escribes. También explica por qué un disco nuevo de 1 TB aparece con unos 931 GB.

### Calculadora de tamaño de vídeo

La [calculadora de tamaño de vídeo](https://dosya.dev/tools/video-file-size-calculator/) estima cuánto ocupará un vídeo. Elige la resolución, la frecuencia de imagen, el códec y la duración. Entre los códecs están H.264, H.265, AV1 y ProRes. También puedes escribir tu propia tasa de bits de vídeo y audio para obtener una cifra más ajustada.

## Pasos: usar una herramienta

1. Ve a [dosya.dev/tools](https://dosya.dev/tools/) y selecciona **Open tool** en la tarjeta que necesites.
2. Suelta un archivo o rellena los campos. Los resultados aparecen en la misma página.
3. Con el eliminador de EXIF, descarga la copia limpia antes de salir de la página. Al cerrar la pestaña no se conserva nada.

## Resultado esperado

Obtienes la respuesta o el archivo limpio en tu navegador. No aparece nada en tu cuenta de dosya, porque las herramientas son independientes de ella.

## Usar los resultados con dosya

- **Guarda una foto limpia.** Sube la copia limpia como cualquier otro archivo. Cuando compartes fotos por enlace, la opción **Remove photo metadata.** también quita esos datos para los destinatarios. Consulta [cómo crear un enlace para compartir](/sharing/create-link).
- **Planifica una subida grande.** Usa la calculadora de tiempo de descarga y después lee [cómo subir archivos grandes](/uploading/large-files) para saber qué esperar.
- **Haz una copia de un NAS.** Después de calcular el conjunto de discos, sigue [la guía de copia de un NAS](/integrations/nas-backup) para enviar una copia fuera de casa.

Cada página de herramienta termina con una invitación a crear una cuenta gratuita. Es opcional, y las herramientas funcionan igual sin ella.

## Guías relacionadas

- [Crea un enlace seguro para compartir archivos](/sharing/create-link)
- [Sube archivos grandes con el almacenamiento disponible](/uploading/large-files)
- [Hacer una copia de un NAS Synology, QNAP o ASUSTOR](/integrations/nas-backup)
