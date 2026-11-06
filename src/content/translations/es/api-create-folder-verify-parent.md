---
{
  "articleId": "hc-api-create-folder-verify-parent",
  "locale": "es",
  "revision": 1,
  "title": "Crea una carpeta por API y verifica su carpeta superior",
  "summary": "Crea una carpeta por API REST, interpreta los segmentos de ruta reutilizados y verifica que la subcarpeta devuelta esté bajo la carpeta superior prevista.",
  "category": "developers",
  "articleSlug": "api-create-folder-verify-parent",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 15/10/2026 frente a apps/api/src/pages/api/folders/index.ts, apps/api/src/pages/api/folders/children.ts, apps/api/src/lib/listing/folder-children-core.ts y apps/api/src/pages/api/folders/index.create-gated.unit.test.ts. Estado en producción: aún no se ha probado en producción el flujo reescrito de verificación de carpeta superior.",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "crear carpeta por API y verificar su carpeta superior",
    "precauciones al cambiar datos por API REST",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebf9363cdb9bcaa1678d0fef6fcaee6f529478530841433f04c82f9c2b890b32"
}
---
La creación de carpetas acepta un nombre o una ruta anidada. La respuesta distingue la carpeta final que ya existe de los segmentos de ruta que esta solicitud ha insertado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" alt="Cuatro paneles: elige un ID superior, envía un nombre único, lee la carpeta final del 201 y created_count y busca ese ID en la respuesta de subcarpetas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: elige un ID superior, envía un nombre único, lee la carpeta final del 201 y created_count y busca ese ID en la respuesta de subcarpetas. <a class="workflow-map-full" href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Requisitos de acceso

Usa una clave **Acceso completo** con **API REST** para crear y leer con la misma credencial. **Solo subidas** permite crear, pero no hacer el GET de verificación. Puedes fijar la clave al espacio de trabajo de destino. Añadir una carpeta de referencia impide usar REST.

El rol del miembro necesita `create_folders` para el cambio y `access_files` para listar subcarpetas.

## Pasos

1. Elige una carpeta superior visible y copia su ID `fld_…`, o decide omitir `parent_id` para crear en la raíz del espacio de trabajo.
2. Elige un nombre de prueba único, de un solo segmento y de 100 caracteres como máximo, para que `created_count` sea inequívoco.
3. Envía `POST /api/folders` con `{ "workspace_id":"wks_…", "parent_id":"fld_…", "name":"API verification" }`.
4. Exige HTTP 201 y registra `folder.id`, `folder.parent_id`, `created_count` y el array `created_folders` de la respuesta.
5. Llama a `GET /api/folders/children?workspace_id=wks_…&parent_id=fld_…`. Omite `parent_id` solo si la carpeta superior elegida es la raíz del espacio de trabajo.
6. Busca una única carpeta devuelta cuyo ID sea `folder.id`. Compara nombre y carpeta superior antes de conservar la carpeta de prueba o enviarla a la papelera.

## Comportamiento de las rutas

La creación separa los segmentos por `/` y `\`. Así, `Reports/2026/October` puede crear varios niveles con una solicitud. La ruta completa admite máximo 500 caracteres y cada segmento 100. Reutiliza segmentos existentes: un reintento correcto puede devolver `created_count:0` y una ruta mixta crear menos carpetas que segmentos.

El cuerpo 201 contiene la carpeta final como `folder:{id,name,parent_id,workspace_id}`. `created_folders` solo contiene filas insertadas por esa solicitud. Crear cambia el árbol del espacio de trabajo de inmediato. Quitar la prueba después es otro cambio.

## Resultado esperado

El ID de la carpeta final de la respuesta de creación aparece como hijo directo de la carpeta superior solicitada. Una prueba única de un segmento devuelve `created_count:1` y una entrada en `created_folders`.

## Problemas

`workspace_id is required` o `Folder name is required` indican un cuerpo incompleto. Los fallos de pertenencia y rol dicen `Not a member of this workspace` o `You don't have permission to create folders`. Destinos ausentes o bloqueados devuelven `Parent folder not found` o un `folder_locked` estructurado. Una condición de carrera puede causar 409 `A folder named "<part>" already exists here`. Lista la carpeta superior antes de decidir si reintentas.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referencia para crear una carpeta por API y verificar su carpeta superior: página de API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia para crear una carpeta por API y verificar su carpeta superior: página de API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guías relacionadas

- [Usa operaciones de carpeta](/developers/api-folder-operations)
- [Empieza con la API REST](/developers/rest-api-quickstart)
