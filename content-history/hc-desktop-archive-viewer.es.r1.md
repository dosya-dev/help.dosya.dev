---
{
  "articleId": "hc-desktop-archive-viewer",
  "locale": "es",
  "revision": 1,
  "title": "Explora un archivo comprimido en la aplicación de escritorio",
  "summary": "Explora ZIP, ISO e IMG sin extraerlos por completo, previsualiza entradas compatibles y guarda carpetas de hasta 500 archivos en dosya.",
  "category": "desktop",
  "articleSlug": "desktop-archive-viewer",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 14/10/2026: apps/desktop/src/renderer/components/files/ArchiveViewer.tsx, apps/desktop/src/renderer/lib/archive-tree.ts, apps/desktop/src/renderer/lib/archive-save.ts, apps/api/src/lib/archive-entries.ts, apps/desktop/src/renderer/components/files/ArchiveViewer.test.tsx, apps/desktop/src/renderer/lib/archive-tree.test.ts y apps/desktop/src/renderer/lib/archive-save.test.ts. Se verificaron contenedores y métodos de compresión admitidos, el límite de texto de 2 MiB, la visualización máxima de 200.000 caracteres, el máximo de 500 archivos al guardar carpetas y los textos de error. No se volvió a probar el comportamiento en producción.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "visor de archivos comprimidos de escritorio",
    "visor de archivos de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "6bddba2521e2416142200782207e2b130558578ee6536e5539fd60ca7a439fcc"
}
---
El visor de archivos comprimidos de escritorio lista ZIP e imágenes de disco ISO/IMG sin extraer todo el contenedor a una carpeta local. Explorar es de solo lectura; **Descargar este archivo**, **Guardar en dosya** y **Guardar todo en dosya** tienen efectos distintos.

<figure class="help-screenshot"><a href="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp" alt="Árbol de archivo comprimido ZIP o imagen de disco con vista previa de entradas, descarga y guardado en dosya." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Explora las entradas sin extraerlo todo y después elige expresamente una descarga local o una copia nueva en la nube. <a href="/screenshots/desktop-archive-viewer-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Abre un archivo `.zip`, `.iso` o `.img` que puedas ver. EPUB y CBZ usan el lector. La vista previa de entradas ZIP admite los métodos 0 (sin compresión) y 8 (deflate); las entradas cifradas se listan, pero no se abren.

## Pasos

1. Abre el archivo comprimido y revisa su número de entradas y tamaño. Las carpetas empiezan contraídas para no desplegar de golpe árboles muy grandes.
2. Despliega el directorio necesario y elige una entrada. Las imágenes, vídeos, audio, PDF y texto compatible pueden previsualizarse si la entrada es legible.
3. Para texto, la entrada sin comprimir debe ocupar como máximo **2 MiB**. La vista se corta a los **200.000 caracteres**, aunque la solicitud procesa toda la entrada elegida.
4. Pulsa **Descargar este archivo** para escribir esa entrada mediante el flujo de guardado del sistema.
5. Pulsa **Guardar en dosya** para una entrada o **Guardar todo en dosya** para una carpeta. Elige un destino en el espacio de trabajo activo. Una carpeta admite como máximo **500 archivos**; las copias creadas en la nube consumen almacenamiento y después se pueden borrar como archivos normales.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Biblioteca de escritorio de dosya con el archivo comprimido original y las copias extraídas guardadas expresamente." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Las entradas solo aparecen como archivos independientes en la nube tras una acción expresa Guardar en dosya. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El aviso final indica cuántos archivos se guardaron, se omitieron o no pudieron guardarse, y si se canceló, cuando corresponda. Listar o previsualizar no crea archivos extraídos en la nube.

## Resultado esperado

El árbol muestra entradas indexadas seguras sin desempaquetar todo el contenedor. Guardar expresamente crea elementos nuevos en dosya en el destino elegido; descargar solo crea una copia local.

## Resolución de problemas

Con estado 422, el visor dice **«Este archivo no es un ZIP válido»** o el mensaje de imagen de disco correspondiente. El 413 muestra **«El archivo comprimido es demasiado grande para listar»**; otros errores de índice, **«No se pudo abrir este archivo comprimido.»**. Usa **Descargar el archivo** si el contenedor no es compatible o está dañado.

Una carpeta con demasiados archivos muestra **«Esta carpeta contiene … archivos. Guarda carpetas más pequeñas (hasta 500) o descarga el archivo comprimido.»** Extrae entradas cifradas o con compresión ZIP no compatible con otra herramienta.

## Guías relacionadas

- [Instala la aplicación de escritorio](/desktop/install-and-sign-in)
- [Previsualiza archivos](/files/preview-files)
