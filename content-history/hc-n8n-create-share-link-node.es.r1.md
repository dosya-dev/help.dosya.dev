---
{
  "articleId": "hc-n8n-create-share-link-node",
  "locale": "es",
  "revision": 1,
  "title": "Crea un enlace para compartir de dosya en n8n",
  "summary": "Configura Share Link Create de dosya para un archivo o carpeta. Aplica opciones de caducidad y acceso. Verifica los campos devueltos del enlace público.",
  "category": "integrations",
  "articleSlug": "n8n-create-share-link-node",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/test/actions.test.mts y apps/api/src/lib/share/create.ts. No se creó ningún enlace ni se ejecutó n8n en producción.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "nodo n8n para crear enlace para compartir",
    "operaciones de flujos n8n",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "473211d190316f5661a7d03d856e0a72cdadb75a7e7766e601cc32769d4e43e3"
}
---
Usa el nodo comunitario **dosya.dev** con **Resource: Share Link** y **Operation: Create**. Cada ejecución correcta crea un enlace público nuevo. Prueba con un elemento controlado e inspecciona el registro devuelto antes de activar reintentos.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" alt="Cuatro pasos: añade Share Link Create, asigna un ID de elemento estable, fija caducidad y View Only y prueba la URL devuelta sin sesión iniciada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: añade Share Link Create, asigna un ID de elemento estable, fija caducidad y View Only y prueba la URL devuelta sin sesión iniciada. <a class="workflow-map-full" href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-light-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/n8n-create-share-link-node-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Añade un nodo **dosya.dev** para **Share Link → Create** y elige una credencial **dosya.dev API** probada.
2. En **Share**, elige **File** o **Folder**. Asigna un ID `file_…` o `fld_…` de un nodo anterior. **Workspace** es opcional si introduces el ID directamente. Solo limita los selectores de listas.
3. Abre **Options**. Si hace falta, introduce al menos 8 caracteres en **Access Code**. Este código de destinatario no es la contraseña de tu cuenta de dosya.
4. Fija **Expires In Days**. `0` omite el valor y usa el ajuste por defecto del espacio de trabajo. El plan Free limita enlaces a 7 días. Activa **View Only** para solicitar vista previa sin descarga.
5. Ejecuta el nodo una vez e inspecciona `id`, `url`, `target_type`, `target_id`, `expires_at`, `view_only`, `access_code_required`, `access_mode` y `created_at`.
6. Abre `url` en un navegador sin sesión iniciada, introduce el código si se configuró y verifica el archivo o carpeta esperado antes de pasar la URL a otro nodo.

El rol del espacio de trabajo debe permitir crear enlaces para compartir. La clave necesita acceso completo. REST rechaza las claves con carpeta de referencia: solo funcionan por WebDAV o S3. Las cuentas gratuitas admiten cinco enlaces activos. Revoca uno o deja que caduque antes de crear otro si la API devuelve `share_free_link_limit`.


<figure class="help-screenshot"><a href="/screenshots/n8n-integration-overview-2026-10-13.webp"><img src="/screenshots/n8n-integration-overview-2026-10-13.webp" alt="Referencia de «Crea un enlace para compartir de dosya en n8n»: página de la integración de dosya con n8n." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Crea un enlace para compartir de dosya en n8n»: página de la integración de dosya con n8n. <a href="/screenshots/n8n-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El nodo devuelve un registro de enlace creado por el servidor para el destino deseado, con la caducidad efectiva y los campos de acceso. La prueba pública solo llega a ese archivo o carpeta. El flujo no expone claves de API ni códigos de acceso en la salida normal.

**The access code is shorter than 8 characters** se valida antes de cualquier solicitud. **No folder selected** indica que el destino Folder está vacío o corresponde a la raíz. Tras **Could not reach dosya.dev**, inspecciona primero los enlaces existentes: puede que el enlace se haya creado aunque no llegara una respuesta clara.

## Guías relacionadas

- [Conecta dosya a n8n](/integrations/n8n-connect)
- [Crea un flujo de n8n](/integrations/n8n-workflow)
