---
{
  "articleId": "hc-n8n-connect",
  "locale": "es",
  "revision": 1,
  "title": "Conecta dosya a n8n",
  "summary": "Instala el nodo comunitario actual de dosya, añade una credencial REST dedicada y verifica el acceso al espacio de trabajo antes de activar la automatización de archivos.",
  "category": "integrations",
  "articleSlug": "n8n-connect",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuentes revisadas en local el 14/10/2026: apps/n8n/package.json; apps/n8n/README.md; apps/n8n/credentials/DosyaApi.credentials.ts; apps/n8n/nodes/Dosya/Dosya.node.ts; apps/n8n/nodes/Dosya/methods.ts; apps/n8n/nodes/Dosya/transport.ts; apps/n8n/test/package.test.mts; apps/n8n/test/actions.test.mts; apps/n8n/test/transport.test.mts; apps/api/src/lib/access/rest-scope.ts; apps/api/src/lib/plans.ts; apps/api/src/lib/kv-cache.ts; apps/api/src/pages/api/me/api-keys/index.ts; apps/api/src/pages/api/me/api-keys/[id].ts. Se revisaron contratos del paquete, solicitudes simuladas e invalidación de caché de claves de API. No se consultaron el registro público, una instancia de n8n en producción ni la API real de dosya.",
  "related": [
    "hc-api-key-scopes",
    "hc-zapier-connect"
  ],
  "keywords": [
    "n8n dosya",
    "credencial n8n",
    "nodo n8n",
    "subida de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "e85eed11a23be8f11e4d33ba869d3aedd69500b1683553398ea6da17a44137bf"
}
---
El paquete comunitario `n8n-nodes-dosya` conecta n8n a dosya por la API REST. Permite subir, descargar y listar archivos, crear o reutilizar carpetas y crear enlaces para compartir archivos o carpetas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" alt="Esquema de conexión n8n: instalación del nodo comunitario, creación de clave REST de dosya, validación de credenciales y prueba limitada de un espacio de trabajo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Instala el paquete en n8n, guarda una credencial dedicada de dosya y comprueba el límite exacto del espacio de trabajo con una operación inocua. <a class="workflow-map-full" href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-connect-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Requisitos y límites

- El paquete del repositorio es `n8n-nodes-dosya`, versión **0.1.1**. Su compatibilidad prevista es n8n **2.42** con Node.js **22**; la instalación de nodos comunitarios depende de la política de tu despliegue de n8n.
- El nodo usa una clave de API de dosya, nunca tu contraseña. Para las cinco operaciones actuales, usa **Acceso completo**, incluye el protocolo **API REST** y deja **Folder access** sin definir. Puedes fijar un espacio de trabajo.
- Siguen aplicándose la pertenencia y el rol en el espacio de trabajo del propietario de la clave. El ámbito de acceso completo no permite acciones prohibidas al miembro.
- Las operaciones actuales son **File: Upload**, **File: Download**, **File: Get Many**, **Folder: Create** y **Share Link: Create**. Esta versión no incluye activadores de dosya ni operaciones de borrado, movimiento, cambio de nombre, sincronización o solicitudes de archivos.
- dosya aplica los límites del plan y del espacio de trabajo. Los valores por defecto del plan gratuito en el código son **5 GB** de almacenamiento y **100 GB** diarios de transferencia de salida, un máximo de **5 enlaces activos para compartir** y caducidad máxima de **7 días**. El espacio de trabajo y cada archivo pueden tener máximos inferiores.

## Pasos

1. En una instancia propia de n8n que permita paquetes comunitarios, abre **Settings → Community Nodes → Install**.
2. Introduce `n8n-nodes-dosya` y confirma la instalación. El selector de nodos debe incluir **dosya.dev** y el de credenciales, **dosya.dev API**.
3. En dosya, abre **Perfil → Claves API → Crear clave API**. Nombra la clave para esta instancia de n8n, elige **Acceso completo**, limita **Protocolos** a **API REST** y, si quieres, fija un espacio de trabajo.
4. Genera la clave y copia el secreto mostrado una vez. No añadas una carpeta de referencia: la API rechaza esas claves fuera de WebDAV y S3.
5. En n8n, crea una credencial **dosya.dev API** y pega el token en **API Key**. Al guardarla, se prueba con `GET https://api.dosya.dev/api/me`.
6. Crea un proceso temporal y añade un nodo **dosya.dev**. Elige la credencial guardada, **File** como **Resource** y **Get Many** como **Operation**.
7. En **Workspace**, usa **From List** y elige el nombre deseado. Selecciona **Workspace Root** en **Folder**, desactiva **Return All** y fija un **Limit** pequeño, como `1`.
8. Ejecuta el nodo. Compara `workspace_id`, `folder_id`, `id`, `name` y `type` devueltos con el elemento inocuo esperado antes de añadir escrituras.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Página de configuración de Zapier en dosya frente al proceso separado de instalación del nodo comunitario y credenciales de n8n." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Zapier usa esta página de integración de dosya; n8n se instala desde Community Nodes y se autentica con la credencial **dosya.dev API** descrita arriba. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La prueba de credencial funciona y **Get Many** devuelve como máximo el límite elegido de la raíz seleccionada. El nodo solo recibe recursos accesibles al propietario de la clave según el espacio de trabajo fijado y su rol.

Los selectores admiten **From List** y **By ID**. Los ID empiezan por `ws_` en espacios de trabajo, `fld_` en carpetas y `file_` en archivos. Las carpetas muestran rutas como `Clients / Acme / Final`. Sin texto, la búsqueda lista los archivos más recientes de la raíz; al escribir, busca en todo el espacio de trabajo por páginas de **50**.

## Diagnostica una conexión fallida

- **dosya.dev did not accept the API key** indica que el token puede estar incompleto, caducado o revocado. Sustituye la credencial guardada en n8n por un secreto válido mostrado una vez.
- **This key is read-only. Uploads, folders and share links need a key with Full access scope.** aparece en la prueba con una clave de solo lectura, aunque `GET /api/me` se autenticase.
- Un `403` que menciona **api surface** indica que la clave excluye REST. Genera una que incluya **API REST**.
- Un `403` con **anchored at a folder** requiere una nueva clave sin carpeta de referencia. El destino se elige seleccionando esa carpeta en el nodo.
- **No workspace selected** es un error de validación de n8n. Elige un espacio de trabajo de la lista o introduce su ID `ws_…`.
- Si falta un espacio de trabajo, la clave puede estar fijada a otro o puede que su propietario no pertenezca a ese espacio de trabajo. Una credencial válida no garantiza acceso a todos los espacios.
- El cliente reintenta un `429` hasta **3 veces en total** si `Retry-After` es de **30 segundos o menos**. Si es mayor, lo comunica a la ejecución en vez de esperar en silencio.

Quitar el paquete de n8n no revoca su clave de dosya. La revocación es definitiva, pero una validación correcta en caché puede seguir aceptándose hasta **5 minutos**. Identifica los procesos afectados antes de renovar la clave y vuelve a probar tras ese plazo.

## Guías relacionadas

- [Elige los permisos de una clave de API](/developers/api-key-scopes)
- [Conecta Zapier](/integrations/zapier)
