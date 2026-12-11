---
{
  "articleId": "hc-api-list-files",
  "locale": "es",
  "revision": 2,
  "title": "Lista carpetas y archivos con la API REST",
  "summary": "Llama a GET /api/files con clave de lectura, recorre por páginas los archivos de un espacio de trabajo o carpeta e interpreta errores de acceso, bloqueo, contenido oculto y ámbito.",
  "category": "developers",
  "articleSlug": "api-list-files",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Código revisado el 14/10/2026. Se verificaron parámetros, límites de paginación, campos, orden, controles de espacio de trabajo y carpeta, carpetas ocultas/bloqueadas, permisos del rol y ámbito REST en apps/api/src/pages/api/files/index.ts; apps/api/src/lib/listing/folder-listing-core.ts; apps/api/src/lib/paging.ts; apps/api/src/lib/list-sort.ts; apps/api/src/lib/access/rest-scope.ts; apps/api/src/lib/access/rest-scope.unit.test.ts; apps/api/src/pages/api/files/index.homes.unit.test.ts; apps/api/src/pages/api/files/index.hidden-parent.unit.test.ts y apps/api/src/pages/api/files/index.folder-lock-ancestor.unit.test.ts. Solo evidencia local del repositorio, sin solicitudes de producción. Corrección del ejemplo del 22/10/2026: se exportó DOSYA_WORKSPACE_ID para el ejemplo de paginación Python y se verificó la propagación en un intérprete local aislado, sin solicitudes API.",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "consulta GET /api/files",
    "listar archivos de almacenamiento en la nube por API",
    "listado de archivos por API REST",
    "paginación de archivos por API",
    "parámetro de carpeta folder_id"
  ],
  "sourceRevision": 8,
  "sourceHash": "6c92d9f8cae89f38d41e9acf10ac28d88ef3aebe92379e349fbb7ca389e0f161"
}
---
Usa `GET https://api.dosya.dev/api/files` para listar carpetas y archivos visibles en una ubicación del espacio de trabajo. Devuelve metadatos, ruta de navegación, permisos y paginación de archivos. No devuelve sus bytes ni crea enlaces para compartir.

## Requisitos de credencial y acceso

Crea una clave de API **Solo lectura**, **Copia de seguridad** o **Acceso completo** con **API REST** permitido en **Protocolos**. Fíjala al espacio de trabajo previsto si no debe enumerar otros. REST rechaza claves normales ancladas a carpetas. Para este punto de conexión, fija el espacio de trabajo sin carpeta de referencia.

La clave limita el acceso de la cuenta que la creó. Debe seguir siendo miembro del espacio de trabajo y su rol necesita `access_files`. Antes de devolver el listado se aplican pertenencia, restricción de carpetas, reglas de carpetas ocultas y bloqueos completos.

Una clave **Solo subidas** no puede llamar a este punto de conexión GET. El rechazo nombra la operación exacta: `This credential's scope is 'upload' and cannot perform GET /api/files`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-list-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-list-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-list-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-list-files-workflow-map-2026-10-14.webp" alt="Listado de archivos REST: ID de espacio de trabajo y clave de lectura, metadatos paginados y comprobaciones de límites de acceso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lista la raíz de un espacio de trabajo conocido, sigue la paginación y comprueba que no aparezca contenido restringido u oculto. <a class="workflow-map-full" href="/screenshots/api-list-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-list-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

Define el secreto de forma privada y usa un ID de espacio de trabajo devuelto por `GET /api/workspaces`:

```bash
read -r -s -p 'API key: ' DOSYA_API_KEY
printf '\n'
export DOSYA_API_KEY
export DOSYA_WORKSPACE_ID='ws_REPLACE_ME'

curl --fail-with-body --silent --show-error --get \
  'https://api.dosya.dev/api/files' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  --data-urlencode "workspace_id=$DOSYA_WORKSPACE_ID" \
  --data-urlencode 'page=1' \
  --data-urlencode 'per_page=100' \
  --data-urlencode 'sort=name' \
  --data-urlencode 'dir=asc' \
  -o files-page-1.json

python3 -m json.tool files-page-1.json
```

`workspace_id` es obligatorio. Si lo omites, devuelve `workspace_id is required`. Sin `folder_id`, lista la raíz del espacio de trabajo o la raíz permitida del miembro si su cuenta tiene restricción de carpeta.

El JSON correcto contiene:

- `folders`: metadatos de carpetas hijas en la ubicación actual.
- `files`: página actual de metadatos de archivos, con IDs para otras rutas de archivos.
- `breadcrumbs`: nombres de la ruta de navegación desde la raíz al listar una subcarpeta.
- `workspace_id` y el `folder_id` resuelto.
- `can_lock`, `can_hide` y `folder_view_only` según el rol actual y estado de carpeta.
- `pagination.page`, `per_page`, `total_files` y `total_pages`.

Carpetas y archivos son arrays separados. `total_files` y `total_pages` describen la página de archivos, no el número de carpetas hijas.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-12-11.webp"><img src="/screenshots/api-key-permission-2026-12-11.webp" alt="Selector de permisos de clave de API de dosya con Solo lectura para listar metadatos de carpetas y archivos por REST." width="580" height="737" loading="lazy" decoding="async" /></a><figcaption>Una clave **Solo lectura** basta para listar e impide usar la misma credencial para subir, mover, compartir o eliminar contenido. <a href="/screenshots/api-key-permission-2026-12-11.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Lista una subcarpeta o filtra por nombre

Pasa un ID de carpeta conocido para listar sus hijos directos:

```bash
DOSYA_FOLDER_ID='fld_REPLACE_ME'
curl --fail-with-body --silent --show-error --get \
  'https://api.dosya.dev/api/files' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  --data-urlencode "workspace_id=$DOSYA_WORKSPACE_ID" \
  --data-urlencode "folder_id=$DOSYA_FOLDER_ID" \
  --data-urlencode 'q=invoice' \
  --data-urlencode 'page=1' \
  --data-urlencode 'per_page=100'
```

Se quitan espacios iniciales/finales de `q` y se buscan nombres sin distinguir mayúsculas. Los comodines se tratan como texto de búsqueda, no como patrones SQL. Si un miembro restringido indica una carpeta fuera de su rama permitida, recibe `This folder is outside the folder you're confined to` con HTTP 403.

Puedes ordenar por `name`, `size`, `created`, `modified`, `taken`, `type`, `extension`, `version`, `uploader`, `region`, `origin`, `shares` y `comments`. Usa `dir=asc` o `dir=desc` con una clave simple. También admite valores anteriores como `newest`, `oldest`, `largest` y `smallest`. Si el orden no se reconoce, se muestran primero los más recientes.

## Obtén todas las páginas de archivos

El tamaño predeterminado es 100. `per_page` se limita a **10–500** y `page` empieza en 1. Continúa hasta alcanzar `pagination.total_pages` en la página devuelta:

```python
import json, os, urllib.parse, urllib.request

base = 'https://api.dosya.dev/api/files'
workspace = os.environ['DOSYA_WORKSPACE_ID']
key = os.environ['DOSYA_API_KEY']
page = 1

while True:
    query = urllib.parse.urlencode({
        'workspace_id': workspace,
        'page': page,
        'per_page': 500,
        'sort': 'name',
        'dir': 'asc',
    })
    req = urllib.request.Request(base + '?' + query,
        headers={'Authorization': 'Bearer ' + key})
    with urllib.request.urlopen(req) as response:
        body = json.load(response)
    for item in body['files']:
        print(item['id'], item['name'], item['size_bytes'])
    if page >= body['pagination']['total_pages']:
        break
    page += 1
```

Los archivos pueden cambiar entre páginas con paginación por desplazamiento. Para una exportación estable, evita renombrar, subir o eliminar a la vez y elimina duplicados de las filas obtenidas por ID de archivo.

## Interpreta respuestas de acceso y bloqueo

| Respuesta | Significado y siguiente paso |
| --- | --- |
| **401**, `Not authenticated` o texto de clave inválida | Restablece el token Bearer completo y revisa caducidad o revocación. |
| **403**, `This API key is not permitted to use the api surface` | Crea una clave que incluya API REST en sus protocolos. |
| **403**, `Not a member of this workspace` | Confirma el ID del espacio de trabajo y recupera la pertenencia. Una clave no te hace miembro. |
| **403**, `You don't have access to the files page` | Al rol actual le falta `access_files`. Pide el ajuste a un administrador del espacio de trabajo. |
| **403** con `error: "folder_locked"` y `lock_mode: "full_lock"` | Desbloquea la carpeta mediante un flujo autorizado y pasa su token `ut` actual si la integración admite carpetas bloqueadas. |
| **404**, `Folder not found` | La carpeta no existe para quien solicita, también si está oculta o bajo una carpeta superior oculta. No deduzcas contenido oculto de la respuesta. |

Archivos y carpetas ocultos se excluyen salvo que tengas permiso para gestionarlos. Una carpeta `view_only` se puede listar. La respuesta incluye `folder_view_only: true` para que el cliente oculte las acciones de descarga.

## Resultado esperado

Cada solicitud devuelve HTTP 200 solo con carpetas y archivos que el propietario de la credencial puede ver en la ubicación pedida. Seguir `pagination.total_pages` obtiene los archivos accesibles sin descargar bytes ni modificar el espacio de trabajo.

## Guías relacionadas

- [Empieza con la API REST](/developers/rest-api-quickstart)
- [Elige una clave de API que permita leer](/developers/api-key-scopes)
- [Gestiona errores y paginación de API](/developers/api-errors-pagination)
