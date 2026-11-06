---
{
  "articleId": "hc-favourite-folder",
  "locale": "es",
  "revision": 1,
  "title": "Añade una carpeta a Favoritos",
  "summary": "Añade un acceso a una carpeta por API REST: web y móvil actuales ofrecen favoritos de archivos, pero no un control de carpeta favorita.",
  "category": "files",
  "articleSlug": "favourite-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con código local el 2026-10-14: apps/api/src/pages/api/favourites.ts, apps/api/src/pages/api/favourites.unit.test.ts, apps/api/src/lib/access/rest-scope.ts, apps/web/src/components/files-sidebar.tsx, apps/web/src/pages/files.tsx, apps/mobile/src/files/FolderActionsSheet.tsx, apps/mobile/src/files/api.ts y apps/mobile/app/favourites.tsx. Sin solicitudes de modificación API en producción.",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "carpeta favorita",
    "favoritos y grupos",
    "ayuda de dosya",
    "almacenamiento en nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "9fb3526238870cb021450bc10e6a4dbce0a6e3a033a554698259ec3e1f9eef64"
}
---
El modelo admite carpetas favoritas personales, pero los menús de archivos web y móvil revisados no tienen **Añadir a favoritos** para carpetas. Usa un grupo personal para hacerlo gráficamente. Un usuario avanzado puede crear el acceso por API REST.

El favorito hace referencia a una carpeta existente: no copia contenido, cambia padre, consume almacenamiento ni da acceso ajeno.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/favourite-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" alt="Favorito de carpeta por REST: identificadores de espacio de trabajo y carpeta, acceso personal y comprobación móvil o API." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Crea acceso de carpeta con credencial API de ámbito completo fijada al espacio de trabajo y léelo sin cambiar árbol. <a class="workflow-map-full" href="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/favourite-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/favourite-folder-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Prefiere **Añadir al grupo** para acceso solo desde clientes: los menús web y móvil lo ofrecen para carpetas.
- Para POST, obtén ID del espacio de trabajo y carpeta activa. Usa clave de API Bearer con ámbito `full`, acceso API y fijada al mismo espacio. `read`, `upload`, `clipper` y `wp_site` no permiten este POST.
- El propietario de la clave debe ser miembro sin restricción de carpeta. POST comprueba pertenencia, visibilidad y cadena de bloqueo completo superior, no permiso de página Archivos del rol.
- GET `/api/favourites` es más estricto: rechaza miembro limitado y exige página Archivos antes de devolver filas visibles y desbloqueadas.
- No guardes la credencial en historial de terminal, capturas ni mensajes a soporte.

## Pasos

1. Guarda el secreto en una variable de entorno protegida y envía con identificadores reales:

       curl --fail-with-body --request POST "https://api.dosya.dev/api/favourites" \
         -H "Authorization: Bearer $DOSYA_API_KEY" \
         -H "Content-Type: application/json" \
         --data '{"workspace_id":"ws_...","folder_id":"fld_..."}'

2. El primer éxito devuelve HTTP 201 con objeto ok: true e ID de fila favorita nueva.
3. Verifica con GET /api/favourites?workspace_id=ws_.... Si el rol tiene acceso a página Archivos, el objeto está en el array folders con folder_id, folder_name, ID de padre y fecha reales.
4. En móvil, **Ajustes → Favoritos** muestra filas de carpeta devueltas por API. La barra web solo lee el array files: no muestra carpeta.
5. Abre la carpeta desde móvil o ruta normal de Archivos y confirma ruta y contenido originales.

Repetir POST para misma cuenta y carpeta da HTTP 409 y «Already in favourites.» Desconocida u oculta da «Folder not found.» Bloqueo completo superior da «folder_locked»; credencial de otro espacio de trabajo da «This API key is pinned to a different workspace.»

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="Controles de organización con alternativa Añadir al grupo cuando no hay control gráfico de favorito de carpeta." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Para navegar cada día, un grupo personal muestra acceso a carpeta en clientes gráficos actuales. <a href="/screenshots/organize-create-group-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Guarda una fila personal de favoritos; la carpeta original conserva ubicación, contenido y permisos. Quien supera pertenencia y página Archivos de GET puede leerla; el móvil muestra la fila devuelta. La barra web actual no.

Quitar es reversible y solo afecta al acceso: DELETE /api/favourites con los mismos workspace_id y folder_id de espacio de trabajo y carpeta; POST otra vez lo restaura.

## Solución de problemas

**No hay estrella de carpeta en Archivos.** Es el comportamiento actual esperado. Usa **Añadir al grupo** o REST de arriba.

**POST se rechaza antes de llegar a carpeta.** Confirma ámbito `full` y acceso a superficie API de clave Bearer. Operaciones REST no GET exigen ámbito completo por defecto salvo excepción explícita menor; el POST de favoritos no tiene ninguna.

**GET da «Not a member» o rechazo de Archivos.** Confirma ID del espacio de trabajo, fijación de clave, pertenencia activa como miembro, sin restricción de carpeta y permiso del rol de página Archivos. No invalidan retroactivamente POST correcto.

**Dice duplicado.** No repitas: lee el favorito existente. Solo permite un acceso por usuario y carpeta.

## Guías relacionadas

- [Organiza archivos](/files/organize-files)
- [Busca archivos](/files/search-files)
