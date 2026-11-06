---
{
  "articleId": "hc-download-retry-prepared-archive",
  "locale": "es",
  "revision": 1,
  "title": "Reintenta una descarga fallida de archivo comprimido",
  "summary": "Vuelve a crear la selección de Archivos e inicia otro ZIP por transmisión si falla el archivo comprimido. dosya no guarda una tarea preparada con caducidad que puedas reabrir.",
  "category": "uploading",
  "articleSlug": "download-retry-prepared-archive",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 15/10/2026; no se probó en producción esta revisión. Verificado con: apps/web/src/lib/archive-download.ts; apps/web/src/pages/files.tsx; apps/web/src/pages/files.download.test.tsx; apps/api/src/pages/api/files/download-archive.ts.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive"
  ],
  "keywords": [
    "reintentar descarga de archivo comprimido preparado",
    "preparar y verificar descarga",
    "ayuda de dosya",
    "subida de archivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "81b69200ece67f48f7fa7378ef7706ddb483fb6fc28828304fb1674e0b63977c"
}
---
El ZIP de dosya se transmite directamente al navegador. No hay una tarea de preparación guardada, página de finalización reutilizable ni plazo de caducidad del archivo comprimido. Si la pestaña o la transferencia fallan, vuelve a la vista actual de Archivos y envía una selección actualizada.

Las selecciones de más de 300 ID se dividen en partes de hasta 300 ID. Una acción inicia como máximo 20 descargas ZIP. Los ID de carpetas y archivos se agrupan por separado, por lo que puede haber más partes que el total dividido entre 300.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" alt="Reintento de archivo comprimido en cuatro pasos: fallo guardado, selección menor, inicios automáticos de partes durante hasta 11,6 segundos y revisión de errores solo por cantidades." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Inicia otra transmisión con una selección menor, deja que acabe la secuencia automática y compara los ZIP: el aviso de error indica cantidades, no bloques. <a class="workflow-map-full" href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-light-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/download-retry-prepared-archive-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Cierra la pestaña de error o cancela la transferencia fallida, pero anota su respuesta exacta antes de reintentar.
2. Vuelve a **Archivos** y abre la carpeta original para seleccionar elementos que aún existan y que tu rol pueda ver ahora.
3. Selecciona otra vez las filas de origen. Si la respuesta citó los límites de 10.000 entradas o 5 GiB, divide el contenido en carpetas o lotes menores.
4. Pulsa **Descargar ZIP** una vez. Si dosya rechaza más de 20 descargas del navegador, elige menos ID y repite cuando acabe ese lote menor.
5. Para una selección dividida, deja que el navegador siga la secuencia automática: las partes empiezan con 400 milisegundos de separación y el último marco oculto se estabiliza cuatro segundos después de empezar. Dura `(N - 1) × 400 ms + 4 s`, unos 11,6 segundos con el máximo de 20 partes.
6. Revisa la lista de descargas, abre cada ZIP completado y compara su contenido con la selección. Si falló una parte, dosya solo indica cantidades. Reintenta un subconjunto conocido y expresamente menor para identificar qué falta.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Barra de selección de Archivos de dosya con dos elementos y Download ZIP para iniciar otra descarga de archivo comprimido por transmisión." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Vuelve a crear la selección en Archivos y usa <strong>Descargar ZIP</strong>. Una transferencia anterior del navegador no es una tarea de archivo comprimido guardada en dosya. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Cada parte aceptada aparece como una descarga nueva. Para una, el aviso indica **El navegador está preparando tu ZIP.** Para varias, indica **Hay demasiados elementos para un solo archivo. Se descargarán en N archivos ZIP.**

**Esa selección necesita N descargas independientes. Una acción puede iniciar un máximo de 20.** es un rechazo del cliente: elige menos filas. **Se han iniciado X de N descargas.** indica que alguna parte del archivo comprimido mostró un error en vez de descargarse. El aviso no identifica el bloque fallido ni los ID de origen. Compara los ZIP completados con la selección original o reintenta lotes conocidos y expresamente menores. Reiniciar puede crear otro ZIP completo. Borra duplicados locales solo después de abrirlos y compararlos.

## Guías relacionadas

- [Inicia una descarga nueva desde Archivos](/uploading/download-files)
- [Verifica un archivo comprimido ZIP de dosya descargado](/uploading/verify-downloaded-archive)
