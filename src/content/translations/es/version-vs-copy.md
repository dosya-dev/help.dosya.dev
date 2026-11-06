---
{
  "articleId": "hc-version-vs-copy",
  "locale": "es",
  "revision": 1,
  "title": "Distingue una versión de una copia de archivo",
  "summary": "Distingue una versión nueva de una copia por el ID de archivo, la carpeta, el historial independiente, quién la subió, el origen y las ediciones posteriores.",
  "category": "files",
  "articleSlug": "version-vs-copy",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión de apps/web/src/components/file-viewer.tsx, apps/web/src/pages/files.tsx, apps/api/src/pages/api/files/[id]/versions.ts, apps/api/src/pages/api/files/[id]/versions/restore.ts y apps/api/src/pages/api/files/[id]/copy.ts el 2026-10-14. No se consultó producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-version-history",
    "hc-file-details"
  ],
  "keywords": [
    "versión frente a copia",
    "operaciones del historial de versiones",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "b3f582020f461e83d34c8138e231ecd02a7bdfb0261c761f0d78afa18bf1f10f"
}
---
Una versión pertenece a un ID de archivo y a un historial de Versiones. **Copiar** crea otro registro con un ID y un historial futuro propios, aunque ambos tengan al principio los mismos bytes y el mismo nombre.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" alt="Mapa adaptado al tema: localizar dos registros homónimos, comparar detalles e historiales de versiones y confirmar cuál es la copia." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El mapa se basa en la identidad estable del registro, no solo en el nombre. <a class="workflow-map-full" href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-light-href="/screenshots/version-vs-copy-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/version-vs-copy-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Localiza ambos candidatos. Anota la carpeta o grupo de cada uno y ábrelos aparte para no confundirlos por el nombre repetido.
2. Compara los ID mediante la URL o la información del archivo. ID distintos prueban registros separados; las versiones no cambian el ID del archivo al que pertenecen.
3. Abre **Versiones** de cada uno. Subir un reemplazo amplía un historial; la copia empieza y evoluciona de forma independiente.
4. Compara **Creado**, **Modificado**, **Subido por** y **Origen** como pruebas adicionales. Copiar conserva internamente las fechas originales y el hash del contenido, pero registra al cliente y al usuario que crearon la copia.
5. Solo si hace falta, prueba sin riesgo: sube un reemplazo mínimo a la copia prescindible identificada y comprueba que solo cambie su recuento de Versiones.
6. Quita el registro de prueba o restaura sus bytes anteriores una vez identificado. No elimines definitivamente ningún candidato hasta distinguir sin dudas su ID e historial.

<figure class="help-screenshot"><a href="/screenshots/file-versions-2026-10-10.webp"><img src="/screenshots/file-versions-2026-10-10.webp" alt="Versiones de un ID de archivo: un historial de tres filas, de v1 a v3, con Última versión." width="400" height="560" loading="lazy" decoding="async" /></a><figcaption>Todas las filas del inspector pertenecen a un registro de archivo; la copia tiene otro inspector y otro ID. <a href="/screenshots/file-versions-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Mover es distinto.** Solo cambia la referencia de carpeta del mismo archivo; conserva el ID y el historial. Copiar crea otro registro; Subir nueva versión añade bytes al existente.

## Resultado esperado

Identificas qué registro continúa el historial original y cuál es la copia independiente por sus ID y versiones, sin depender de nombres o bytes coincidentes.

## Guías relacionadas

- [Revisa todo el historial de versiones de un archivo](/files/version-history)
- [Consulta la identidad y la ubicación](/files/file-details)
