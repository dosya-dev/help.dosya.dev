---
{
  "articleId": "hc-zapier-map-file-identifier",
  "locale": "es",
  "revision": 1,
  "title": "Asigna un identificador de archivo de dosya en Zapier",
  "summary": "Asigna el File ID estable de dosya en Zapier. Distingue la raíz de una carpeta desconocida y dirige las acciones al mismo archivo aunque tenga nuevas versiones.",
  "category": "integrations",
  "articleSlug": "zapier-map-file-identifier",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/zapier/src/lib/file-row.js, apps/zapier/src/triggers/new-file.js, apps/zapier/src/searches/find-file.js, apps/zapier/src/lib/files.js. No se probó «Asigna un identificador de archivo de dosya en Zapier» en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-zapier-connect",
    "hc-zapier-troubleshoot"
  ],
  "keywords": [
    "asignar identificador de archivo Zapier",
    "fiabilidad de flujos Zapier",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "6a307458d91413f172844e7b51a473d35354969fbec6bb9e4d9fd51b786a40a6"
}
---
Los nombres de archivos de dosya pueden repetirse y cambiar. Zapier devuelve el identificador estable en `id` y `file_id`. Ambos identifican el mismo registro de archivo. `name` es un dato para mostrar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" alt="Cuatro paneles: prueba un archivo único, asigna File ID o file_id, interpreta folder_id nulo como raíz y compara el ID del paso posterior con el origen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: prueba un archivo único, asigna File ID o file_id, interpreta folder_id nulo como raíz y compara el ID del paso posterior con el origen. <a class="workflow-map-full" href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-light-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/zapier-map-file-identifier-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En el activador de dosya de origen o en el paso **Find a File**, prueba un archivo no confidencial de nombre único y examina los campos devueltos.
2. Asigna **File ID** (`file_id`) a las acciones posteriores de dosya que pidan un archivo. El `id` de nivel superior es idéntico y permite a Zapier deduplicar los envíos del activador.
3. No uses **File name** como identidad. Dos carpetas pueden contener el mismo nombre. Renombrar después no cambia el ID estable del archivo.
4. Usa `folder_id` solo para el enrutamiento. Un ID de carpeta `null` significa expresamente raíz del espacio de trabajo, no que la integración no examinara la carpeta.
5. Si importa la versión, usa `version` de un webhook **New File** o muestra del activador. **Find a File** no garantiza una versión: sus dos rutas de búsqueda no devuelven un campo de versión uniforme.
6. Ejecuta una prueba del paso posterior y compara el ID de archivo con la salida de origen. Si usas una muestra guardada, actualízala antes de publicar para que el registro siga existiendo y pertenezca al espacio de trabajo elegido.

El campo `file` del activador es un puntero diferido. Zapier descarga los bytes solo cuando otro paso usa ese campo. Asignar solo nombre o ID no transfiere el archivo ni consume cuota de transferencia de salida.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Referencia de «Asigna un identificador de archivo de dosya en Zapier»: página general de la integración con Zapier." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Asigna un identificador de archivo de dosya en Zapier»: página general de la integración con Zapier. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La acción recibe el ID estable exacto del archivo de dosya y apunta al registro deseado aunque se repitan nombres o haya nuevas versiones. El enrutamiento de carpetas interpreta `null` como raíz. Los flujos no inventan una versión si la búsqueda no la devuelve.

## Guías relacionadas

- [Conecta dosya con Zapier](/integrations/zapier)
- [Resuelve problemas de Zapier](/troubleshooting/zapier)
