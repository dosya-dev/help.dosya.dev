---
{
  "articleId": "hc-archive-preview",
  "locale": "es",
  "revision": 1,
  "title": "Examina un archivo comprimido antes de extraer archivos",
  "summary": "Examina ZIP, ISO e IMG sin extraer todo el archivo. Conoce los límites del listado, las reglas de vista previa y las opciones seguras de guardado en dosya.",
  "category": "files",
  "articleSlug": "archive-preview",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/api/src/pages/api/files/[id]/archive/index.ts, apps/api/src/lib/zip/central-directory.ts y apps/api/src/lib/container/iso/directory.ts. No se repitieron pruebas en producción.",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "vista previa de archivo comprimido",
    "archivo zip",
    "extraer archivo comprimido",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "c0a407fc96b1cbc6d98ad1fa070674c0967262ee0b8043f62227b9979c1c8d0e"
}
---
Con dosya puedes examinar archivos `.zip`, `.iso` y `.img` en el navegador y la aplicación de escritorio sin extraer todo el contenedor. EPUB y CBZ usan sus lectores. Un `.img` debe contener una imagen ISO 9660: este visor no admite imágenes FAT o ext4 sin procesar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-preview-workflow-map-2026-10-14.webp" alt="Examina un archivo comprimido: árbol de entradas, selección, vista previa y decisión segura de guardado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Examina nombres, tamaños y tipos de entrada compatibles antes de descargar o guardar algo del archivo comprimido. <a class="workflow-map-full" href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Necesitas acceso al archivo comprimido y a todas las carpetas que lo contienen. Un bloqueo completo o una carpeta superior oculta puede impedir abrirlo.
- Consultar el listado es de solo lectura. Las descargas y **Guardar en dosya** tienen comprobaciones de permisos independientes.
- Desconfía de nombres desconocidos. dosya neutraliza nombres de presentación inseguros e identifica entradas por su índice en el directorio, pero no evalúa por ti un archivo extraído.

## Pasos

1. Abre el ZIP, ISO o IMG en **Archivos**. Espera a que **Abriendo…** termine de cargar solo el directorio del archivo comprimido.
2. Lee el resumen sobre el árbol: total de entradas, tamaño almacenado y si dosya lo abrió como comprimido o imagen de disco.
3. Despliega carpetas en **Contenido del archivo comprimido**. Empiezan cerradas para no dibujar todas las filas anidadas a la vez.
4. Escribe parte de un nombre en **Filtrar entradas** si el árbol es largo. El filtro abre las carpetas superiores de los descendientes coincidentes para poder llegar a ellos.
5. Elige un archivo apto. Se abren entradas sin compresión o Deflate, métodos 0 y 8. El candado marca entradas cifradas y su aviso indica **Esta entrada está protegida por contraseña**. Otros métodos aparecen no disponibles con su número.
6. Revisa la vista previa de la derecha. Admite imágenes, PDF, vídeo, audio y texto legible. Otros formatos muestran **Descargar este archivo**.
7. Elige **Descargar** para una copia local o **Guardar en dosya** para un archivo nuevo en la nube solo tras confirmar la ruta, el nombre mostrado y el tamaño sin comprimir.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Vista previa de una imagen para comparar el nombre y el tamaño de una entrada del archivo comprimido con su contenido." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Una entrada de imagen debe mostrar su propio contenido y un pie con su nombre normalizado y tamaño sin comprimir. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Límites del listado y errores

dosya lista hasta 20.000 entradas. El directorio central ZIP y los directorios ISO tienen un límite de procesamiento de 16 MiB cada uno; los nombres decodificados suman como máximo 2 MiB. El recorrido ISO se detiene tras 400 lecturas de directorio. Si un contenedor válido supera un límite de directorio, el servicio lo rechaza con 413 y el visor pide descargar el archivo. Un resultado recortado indica **Se muestran las primeras X de Y entradas**; el filtro solo busca en las entradas devueltas.

**Este archivo no es un zip válido** o su equivalente de imagen de disco indica que el analizador rechazó el contenedor. **No se pudo abrir este archivo comprimido.** también puede deberse al acceso, almacenamiento o red. Confirma la versión y la conexión y reintenta una vez. Si persiste el mensaje 413, descarga el archivo comprimido original y examínalo con una herramienta local de confianza.

Las respuestas del índice y las entradas del archivo comprimido admiten caché privada hasta 3.600 segundos. dosya incluye la versión elegida en las solicitudes. Si otra subida crea una nueva, cierra el visor y abre la versión deseada: no asumas que el árbol anterior describe los nuevos bytes.

## Resultado esperado

El panel izquierdo muestra la parte permitida del árbol del archivo comprimido; elegir un archivo que se pueda abrir muestra esa misma entrada indexada a la derecha. Examinar no crea carpetas ni archivos extraídos ni modifica el comprimido de origen.

## Guías relacionadas

- [Previsualiza archivos](/files/preview-files)
- [Organiza archivos](/files/organize-files)
