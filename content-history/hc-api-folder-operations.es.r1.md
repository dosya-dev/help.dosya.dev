---
{
  "articleId": "hc-api-folder-operations",
  "locale": "es",
  "revision": 1,
  "title": "Crea y mueve carpetas con la API REST",
  "summary": "Crea, renombra y mueve carpetas con sus puntos de conexión REST exactos. Verifica después la carpeta superior de destino, conserva los nombres y evita conflictos en el árbol.",
  "category": "developers",
  "articleSlug": "api-folder-operations",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente el 15/10/2026 con apps/api/src/pages/api/folders/index.ts, apps/api/src/pages/api/folders/[id]/rename.ts, apps/api/src/pages/api/folders/[id]/move.ts, apps/api/src/lib/entity-name.ts y apps/api/src/pages/api/folders/[id]/move.conflict.unit.test.ts. Estado en producción: la secuencia revisada para crear, renombrar y mover está pendiente de verificación en vivo.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "operaciones de carpetas por API",
    "archivos con la API REST",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "57e7793c2962170f754cfe3e2f1bd12ff301a8f51d988d728a62add1dbbe8b67"
}
---
dosya tiene rutas distintas para crear, renombrar y mover carpetas. Al mover, también puedes aplicar el nombre final en una sola operación para evitar colisiones intermedias en el destino.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-folder-operations-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-folder-operations-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" alt="Cuatro paneles: crear la carpeta de origen, renombrarla, moverla y renombrarla en una sola operación, y confirmar el mismo ID bajo la carpeta superior final." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: crear la carpeta de origen, renombrarla, moverla y renombrarla en una sola operación, y confirmar el mismo ID bajo la carpeta superior final. <a class="workflow-map-full" href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-folder-operations-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Permisos y nombres

Usa una credencial de **Acceso completo** con REST activado. Crear requiere el permiso de rol `create_folders`; renombrar y mover, `rename_folders`; verificar mediante un listado, `access_files`. Puedes fijar el espacio de trabajo, pero REST no admite una carpeta de referencia en la clave de API.

La ruta de creación admite 500 caracteres repartidos en varios segmentos. Los nombres al renombrar o mover son de un solo segmento, con un máximo de 100 caracteres.

## Pasos

1. Crea una carpeta de prueba prescindible con `POST /api/folders`. Guarda el ID de la última carpeta de la ruta y su `parent_id` original.
2. Renómbrala con `PUT /api/folders/:id/rename` y `{ "name":"Quarterly archive" }`. Exige la respuesta `{ "ok":true,"name":"Quarterly archive" }`.
3. Elige una carpeta de destino visible fuera de la rama de origen y que no contenga ya el nombre final.
4. Muévela con `PUT /api/folders/:id/move` y `{ "parent_id":"fld_destination","name":"Published archive" }`. Usa null para moverla a la raíz del espacio de trabajo.
5. Confirma que la respuesta indica el `name` final, incluido el cambio de nombre opcional en esa misma operación, en vez del nombre anterior.
6. Lista las subcarpetas directas del destino y verifica que el ID aparece una sola vez y que ya no está en la lista de la carpeta superior anterior.

## Rechazos que debes gestionar

Si el destino es la propia carpeta, devuelve `Cannot move a folder into itself`; si está dentro de ella, `Cannot move a folder into its own subfolder`. dosya responde `Destination folder not found` si el destino no existe o está oculto, y `You don't have permission to move folders` si el rol actual no permite la operación.

Mover sin cambiar nada devuelve `Folder is already here`. Si el nombre ya existe en el destino, devuelve HTTP 409 con `A folder with this name already exists in the target folder`. Las ramas de copias de seguridad bloqueadas rechazan renombrados y movimientos. No generes otros nombres automáticamente ante estas respuestas salvo que quien hace la llamada lo acepte expresamente.

Al confirmarse, los movimientos y cambios de nombre modifican el árbol compartido e invalidan las listas afectadas. Puedes revertir esos cambios con otra operación autorizada, pero los clientes pueden ver la nueva ruta de inmediato.

## Resultado esperado

La carpeta conserva su ID. La respuesta del movimiento indica el nombre final y el listado confirma que está en el destino, sin duplicarla en el origen.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-10-10.webp"><img src="/screenshots/api-key-permission-2026-10-10.webp" alt="Referencia de «Crea y mueve carpetas con la API REST»: selector de permisos de clave de API de dosya con el acceso concedido a una integración." width="582" height="666" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Crea y mueve carpetas con la API REST»: selector de permisos de clave de API de dosya con el acceso concedido a una integración. <a href="/screenshots/api-key-permission-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guías relacionadas

- [Primeros pasos con la API REST](/developers/rest-api-quickstart)
- [Ámbitos de claves de API](/developers/api-key-scopes)
