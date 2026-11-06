---
{
  "articleId": "hc-archive-inspect-folder-tree",
  "locale": "es",
  "revision": 1,
  "title": "Examina el árbol de carpetas de un archivo comprimido",
  "summary": "Despliega el árbol del archivo comprimido con seguridad. Interpreta carpetas implícitas y rutas normalizadas y revisa filtros y límites antes de abrir una entrada anidada.",
  "category": "files",
  "articleSlug": "archive-inspect-folder-tree",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/web/src/lib/archive-tree.ts, apps/api/src/lib/zip/central-directory.ts y apps/api/src/lib/container/iso/directory.ts. No se repitieron pruebas del índice de archivos comprimidos en producción.",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "examinar árbol de carpetas de archivo comprimido",
    "Detalles de examen y extracción de archivos comprimidos",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "7d2b858ec73690b910b980935561e2a3676d837e54aea0277dfc11d9e271bb69"
}
---
El visor de archivos comprimidos construye un árbol seguro a partir de los registros del directorio y deja las carpetas cerradas al inicio. Muestra carpetas explícitas y carpetas superiores deducidas de las rutas anidadas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" alt="Examina el árbol: abre el archivo comprimido, despliega un nivel de carpetas cada vez, filtra las entradas devueltas y verifica la ruta completa normalizada antes de abrir una entrada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Examina el árbol: abre el archivo comprimido, despliega un nivel de carpetas cada vez, filtra las entradas devueltas y verifica la ruta completa normalizada antes de abrir una entrada. <a class="workflow-map-full" href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Antes de empezar

- El visor web reconoce ZIP y contenido ISO 9660 guardado como `.iso` o `.img`; EPUB y CBZ usan lectores aparte.
- El listado lee rangos del directorio del archivo comprimido sin extraer los datos de las entradas. Examinar es de solo lectura.
- Confirma la versión del archivo. Las respuestas del índice admiten caché privada durante 3.600 segundos e incluyen la versión en la solicitud.

## Pasos

1. Abre el contenedor desde **Archivos** y espera a que aparezcan el total de entradas, el tamaño y el tipo del archivo comprimido sobre **Contenido del archivo comprimido**.
2. Despliega el primer directorio. Avanza un nivel cada vez; con el foco en una carpeta puedes usar Intro o Espacio.
3. Compara todos los segmentos superiores antes de elegir el archivo final. El árbol sitúa las carpetas antes que los archivos y ordena los nombres de forma natural sin distinguir mayúsculas: una secuencia como `2` y `10` sigue siendo legible.
4. Usa **Filtrar entradas** si el árbol es largo. El filtro abre las carpetas superiores para mostrar coincidencias, pero solo busca en las entradas devueltas por el servidor.
5. Elige el archivo final y confirma su ubicación completa, su tamaño y su indicador de disponibilidad antes de previsualizarlo, descargarlo o guardarlo.


### Cómo se muestran las rutas

Las barras inversas se normalizan a `/`. Se descartan segmentos vacíos, `.` y `..`, y se quitan caracteres de control y formato bidireccional de los nombres mostrados. Puede aparecer una carpeta deducida sin registro de directorio propio en el archivo comprimido. Las operaciones usan el índice numérico del servidor: la ruta mostrada es descriptiva, no un destino local de extracción.

El procesamiento de directorios ZIP e ISO se detiene en 20.000 entradas y 16 MiB de datos de directorio cada uno. Los nombres decodificados comparten 2 MiB y el recorrido ISO permite hasta 400 lecturas de directorio. **Se muestran las primeras X de Y entradas** indica que el árbol está incompleto. **El archivo comprimido es demasiado grande para listar** exige descargar el original y usar una herramienta local de archivos comprimidos de confianza.

## Resultado esperado

Las filas desplegadas identifican la entrada prevista a través de todo su árbol normalizado. Desplegar, filtrar y elegir nodos no crea archivos extraídos ni cambia el objeto de origen.

## Guías relacionadas

- [Examina un archivo comprimido antes de extraer](/files/archive-preview)
- [Revisa rutas anidadas](/files/archive-review-nested-paths)
