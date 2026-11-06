---
{
  "articleId": "hc-archive-preview-supported-entry",
  "locale": "es",
  "revision": 1,
  "title": "Previsualiza una entrada compatible de un archivo comprimido",
  "summary": "Previsualiza una entrada apta de un archivo comprimido: comprueba la ruta, la compresión, el tamaño y los límites del visor sin cambiar el original de la nube.",
  "category": "files",
  "articleSlug": "archive-preview-supported-entry",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/web/src/lib/archive-tree.ts, apps/api/src/pages/api/files/[id]/archive/entry.ts y apps/api/src/lib/container/refusals.ts. No se repitieron pruebas de vista previa en producción.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "vista previa de entrada compatible de archivo comprimido",
    "Detalles de examen y extracción de archivos comprimidos",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "2bf3ca65facb40a37c757b6aad703d9b609017c57d4fd0161af6fac37a55a994"
}
---
dosya previsualiza entradas elegidas de ZIP o imágenes de disco compatibles. Lee una entrada sin extraer el archivo comprimido al almacenamiento en la nube.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" alt="Entrada de archivo comprimido: elige una fila de archivo apto con Store o Deflate, verifica la ruta y el tamaño, abre el visor correspondiente y conserva el contenedor de origen intacto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Entrada de archivo comprimido: elige una fila de archivo apto con Store o Deflate, verifica la ruta y el tamaño, abre el visor correspondiente y conserva el contenedor de origen intacto. <a class="workflow-map-full" href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Antes de empezar

- Elige un archivo sin cifrar. Las entradas ZIP deben usar Store (0) o Deflate (8); otros métodos siguen visibles pero no disponibles.
- La solicitud hereda las reglas de visualización del archivo comprimido, incluidos bloqueos superiores y rutas ocultas.
- Las vistas compatibles incluyen imagen, PDF, vídeo, audio y texto reconocido. La compatibilidad multimedia también depende de la decodificación del navegador.

## Pasos

1. Abre el archivo comprimido en **Archivos** y despliega **Contenido del archivo comprimido** hasta la carpeta correcta.
2. Elige la fila final cuya ruta y tamaño sin comprimir correspondan al elemento previsto.
3. Comprueba que no lleve candado ni indicador de compresión no compatible. Si lo lleva, descarga el contenedor completo y usa una herramienta local de confianza.
4. Espera a la vista de la derecha. Una imagen, PDF, audio o vídeo abre el visor correspondiente; un nombre de texto reconocido abre la vista de texto.
5. Compara la vista previa con la fila elegida antes de usar **Descargar** o **Guardar en dosya**.


### Límites de vista previa y recuperación

Solo se obtiene texto de hasta 2 MiB para mostrarlo en el visor. Aun dentro del límite, el visor muestra hasta 200.000 caracteres e indica **Se muestran los primeros 200.000 caracteres. Descarga el archivo para ver el resto.** Se reconoce por nombre o extensión: la vista previa del archivo comprimido no aporta un tipo MIME.

Una entrada apta mayor muestra **Demasiado grande para previsualizarlo aquí (size).** con **Descargar este archivo**. Un tipo no compatible también recibe la tarjeta de descarga. **No se pudo abrir esta entrada.** indica que falló la obtención de la entrada. Vuelve a abrir el contenedor para actualizar el índice y confirma que no hayas cambiado de versión del archivo.

La protección por contraseña produce un rechazo 409. La compresión no compatible devuelve 415 e indica el método. Un contenedor mal formado o modificado puede devolver 422 aunque el archivo exterior aún exista.

## Resultado esperado

La vista muestra la entrada elegida por índice numérico y la identifica por su nombre normalizado y su tamaño. El archivo comprimido sigue idéntico byte a byte y no existe un archivo independiente en dosya salvo que después elijas **Guardar en dosya**.

## Guías relacionadas

- [Examina un archivo comprimido antes de extraer](/files/archive-preview)
- [Guarda una entrada del comprimido](/files/archive-save-entry)
