---
{
  "articleId": "hc-large-folder-download",
  "locale": "es",
  "revision": 1,
  "title": "Divide la descarga de una carpeta grande de la nube",
  "summary": "Compara una carpeta grande con los máximos por archivo comprimido de 10.000 archivos y 5 GiB, divídela con seguridad y recupera las descargas ZIP que no hayan empezado.",
  "category": "uploading",
  "articleSlug": "large-folder-download",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Se verificaron la transmisión, los límites por archivo comprimido, los tiempos entre partes y los mensajes exactos de recuperación en apps/web/src/lib/archive-download.ts, apps/api/src/pages/api/files/download-archive.ts y apps/api/src/lib/archive-stream.ts. Solo se usaron pruebas del repositorio local; no se hizo ninguna solicitud en producción.",
  "related": [
    "hc-download-folder-archive",
    "hc-slow-transfer"
  ],
  "keywords": [
    "descarga de carpeta grande",
    "dividir descarga ZIP",
    "límite de archivo comprimido de 5 GiB",
    "exportar almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "fcf238ac655988e0f588c7d77912518dc3d0d1cfcefa99b74ccaa53a657fa5b3"
}
---
dosya transmite los ZIP de carpetas directamente al navegador. Los bytes no se acumulan en Archivos antes de empezar a guardar. Los árboles grandes están sujetos a dos máximos por archivo comprimido: **10.000 archivos incluidos** y **5 GiB** de datos de origen.

El límite de cinco gibibytes se comprueba antes de transmitir. Puedes necesitar más disco local porque deben caber el ZIP y su copia extraída. Revisa el almacenamiento local antes de una exportación grande.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" alt="Carpeta grande de dosya dividida en ramas menores, cada una por debajo de 10.000 archivos y 5 GiB." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa subcarpetas como lotes estables si la carpeta superior completa no cabe en un archivo comprimido. <a class="workflow-map-full" href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/large-folder-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/large-folder-download-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Archivos**, busca la carpeta superior y consulta **Información** si necesitas el tamaño o número de elementos mostrado.
2. Elige **Descargar** en el menú de esa carpeta.
3. Observa la lista de descargas del navegador. La respuesta se transmite como `dosya-download.zip`; ese progreso indica de forma fiable cuándo acaba.
4. Si el ZIP se completa, ábrelo y verifica el árbol antes de hacer otra copia.

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Selección de Archivos preparada para descargar subcarpetas grandes como archivos comprimidos ZIP separados." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Elegir subcarpetas por separado da a cada ZIP su propio límite de tamaño y entradas. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Divide una carpeta que supera un máximo

Si la pestaña temporal muestra **«Archive too large (max 5 GiB)»**, vuelve a la carpeta superior y descarga las subcarpetas por separado. Ante **«Too many files to archive at once (max 10000)»**, divide por subcarpetas hasta que cada árbol tenga como máximo 10.000 archivos descargables.

Si un directorio tiene muchos archivos sueltos, elige grupos manejables y usa **Descargar ZIP**. El navegador coloca hasta **300 ID seleccionados** por solicitud. Puede iniciar hasta **20 ZIP** por acción. Si necesita más partes, rechaza la solicitud antes de empezar ninguna descarga.

Lleva una lista escrita de nombres de subcarpetas o rangos elegidos. Todos los ZIP reciben el nombre `dosya-download.zip`. Etiqueta las copias locales completadas según su lote de origen solo cuando el navegador indique que acabó cada descarga.

## Comprende el progreso de varias partes

Si una selección necesita varios ZIP, dosya escalona el inicio y anuncia el número previsto: **«Hay demasiados elementos para un solo archivo. Se descargarán en N archivos ZIP.»** El aviso de éxito significa que las solicitudes se iniciaron, no que acabara el guardado.

Si una parte devuelve una página de error en vez de un adjunto, **Problema con la descarga** informa después de cuántas de las descargas previstas empezaron y cuántas no pudieron prepararse. No identifica los ID fallidos. Recorre la lista de origen en grupos menores y compara las rutas de los ZIP completados para identificar duplicados locales.

## Resuelve otros bloqueos

- **No items found**: actualiza la carpeta. El contenido eliminado, inaccesible, oculto y bloqueado puede compartir esta respuesta neutra.
- **Mensaje de carpeta vacía**: no hay bytes de archivos bajo el árbol solicitado. Descarga otra subcarpeta en vez de repetir la misma.

## Resultado esperado

Cada lote de la lista tiene un archivo comprimido ZIP completado dentro de ambos máximos. Crea una carpeta local superior y extrae cada lote dentro. Compara las rutas descargadas con dosya y revisa nombres numerados por coincidencias o avisos `MISSING - <original filename>.txt`. Conserva el origen en la nube hasta abrir todos los lotes y leer una muestra de cada rama extraída.

## Guías relacionadas

- [Descarga una carpeta como ZIP](/uploading/download-folder-archive)
- [Soluciona una transferencia lenta](/troubleshooting/slow-transfer)
