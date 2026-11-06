---
{
  "articleId": "hc-archive-review-nested-paths",
  "locale": "es",
  "revision": 1,
  "title": "Revisa rutas anidadas o inseguras de archivos comprimidos",
  "summary": "Revisa rutas normalizadas, carpetas deducidas, nombres duplicados y entradas anidadas inseguras antes de previsualizar o copiar una entrada fuera del archivo comprimido.",
  "category": "files",
  "articleSlug": "archive-review-nested-paths",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/lib/archive-tree.ts, apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/pages/api/files/[id]/archive/entry.ts, apps/api/src/pages/api/files/[id]/archive/save.ts y apps/web/src/lib/archive-save.ts. No se probó la extracción en producción.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "revisar rutas anidadas de archivo comprimido",
    "Detalles de examen y extracción de archivos comprimidos",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "436304cea2b560918599183a7f2a25ef10fa4ab3a4c97526177cd2b733854e8c"
}
---
Las rutas de un archivo comprimido pueden incluir muchos niveles, nombres finales repetidos, barras inversas, códigos de control o segmentos que parezcan salir de la ruta. dosya normaliza el árbol mostrado y actúa por índice de directorio.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" alt="Revisa las rutas anidadas del archivo comprimido: compara todo el árbol normalizado, elige por el índice del servidor, previsualiza contenido seguro y aísla los bytes descargados." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Revisa las rutas anidadas del archivo comprimido: compara todo el árbol normalizado, elige por el índice del servidor, previsualiza contenido seguro y aísla los bytes descargados. <a class="workflow-map-full" href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-review-nested-paths-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Antes de empezar

- Pide al remitente la estructura prevista del paquete si es posible.
- Usa una carpeta local aislada para descargar contenido no fiable. No abras ejecutables desconocidos solo porque el visor de archivos comprimidos los haya listado.
- Recuerda: **Guardar en dosya** crea un objeto nuevo en la nube; **Descargar** crea una copia local.

## Pasos

1. Abre el archivo comprimido y despliega las carpetas despacio. Compara todo el árbol, no solo el nombre final.
2. Busca elementos inesperados al mismo nivel, nombres repetidos, comprimidos dentro de otros, extensiones ejecutables o grandes diferencias entre el tamaño comprimido y sin comprimir.
3. Entiende la vista normalizada: `\` pasa a `/`; desaparecen segmentos vacíos, `.` y `..`, y caracteres de control y formato bidireccional. Las carpetas superiores sin registro pueden aparecer como deducidas.
4. Elige solo la fila cuya ruta normalizada y tamaño correspondan a la entrada prevista. dosya envía su índice numérico al punto de conexión de entradas, no una ruta de extracción controlada por el cliente.
5. Previsualiza primero el contenido compatible. Si una alternativa ofrece **Descargar este archivo**, guárdalo en la carpeta aislada y analízalo o examínalo con una herramienta local adecuada antes de moverlo.


### Qué hace y qué no hace dosya con las rutas

El índice numérico impide que un nombre manipulado como `../../report.pdf` elija una entrada o destino del servidor por ruta. Al guardar en dosya, la carpeta de destino elegida se indica aparte y el servidor valida el nombre resultante. Esos controles impiden salir de la ruta mediante el visor; no garantizan que los bytes sean inofensivos.

La extracción de carpetas conserva el árbol revisado para archivos aptos, omite los archivos cifrados y los que usan métodos ZIP no compatibles, y nunca revierte en silencio archivos ya guardados antes de cancelar o de un fallo posterior. Cada guardado de carpeta admite hasta 500 archivos aptos. Para paquetes desconocidos, revisa una entrada cada vez.

## Resultado esperado

Puedes indicar qué fila normalizada corresponde a la entrada prevista y por qué es aceptable previsualizarla, descargarla o guardarla. Examinar no modifica el archivo comprimido de origen ni los archivos locales de confianza.

## Guías relacionadas

- [Examina carpetas del archivo comprimido](/files/archive-inspect-folder-tree)
- [Guarda una entrada en dosya](/files/archive-save-entry)
