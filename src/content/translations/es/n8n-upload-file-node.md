---
{
  "articleId": "hc-n8n-upload-file-node",
  "locale": "es",
  "revision": 1,
  "title": "Sube un archivo desde un proceso de n8n",
  "summary": "Configura File → Upload con un archivo como entrada binaria, una clave de acceso completo y tu espacio de trabajo. Verifica metadatos, transferencias multiparte, reintentos y versiones.",
  "category": "integrations",
  "articleSlug": "n8n-upload-file-node",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión de código del 14/10/2026. No se usó una cuenta de producción ni se instaló un cliente nativo. Afirmaciones comprobadas en apps/n8n/package.json, apps/n8n/credentials/DosyaApi.credentials.ts, apps/n8n/nodes/Dosya/Dosya.node.ts, apps/n8n/nodes/Dosya/actions.ts, apps/n8n/nodes/Dosya/transport.ts, apps/n8n/nodes/Dosya/methods.ts, apps/api/src/lib/upload/open.ts, apps/api/src/lib/upload/finalize-session.ts, apps/api/src/lib/access/rest-scope.ts, apps/n8n/test/actions.test.mts, apps/n8n/test/transport.test.mts y apps/n8n/test/package.test.mts. Proceso del cliente externo contrastado con https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.httpRequest/, https://docs.n8n.io/integrations/community-nodes/installation/gui-install/ y https://docs.n8n.io/code/expressions/. Los diagramas claros/oscuros representan controles y resultados documentados, sin capturas de interfaz.",
  "related": [
    "hc-n8n-connect",
    "hc-n8n-workflow"
  ],
  "keywords": [
    "subir archivo a almacenamiento en la nube con n8n",
    "campo Input Data Field Name",
    "datos binarios de n8n",
    "subida multiparte de n8n",
    "error No workspace selected"
  ],
  "sourceRevision": 6,
  "sourceHash": "8f74960593fb848ec08c600341491f0e5ae43a27bac4a59ab8a0d346eb8f8050"
}
---
El nodo **dosya.dev** de n8n sube un archivo binario de un paso anterior al espacio de trabajo elegido. Selecciona **Resource → File** y **Operation → Upload**. Una URL en un campo JSON no es la entrada binaria que espera esta operación.

## Configura el nodo y la credencial

En n8n alojado por ti, un Owner/Admin puede abrir **Settings → Community Nodes → Install**, introducir **n8n-nodes-dosya**, revisar la aceptación de código comunitario y elegir **Install**. La instancia debe permitir paquetes comunitarios. El paquete actual es **0.1.1** y exige Node.js **20.15 o posterior**. Si falta el nodo, revisa la instalación y la política del administrador, en vez de buscar el destino en otro nodo.

Crea una credencial **dosya.dev API**. Su único campo secreto es **API Key**. En dosya, en **Perfil → Claves API**, crea una clave con ámbito **Acceso completo**, **API REST** activo y sin carpeta de referencia. Puedes limitarla al espacio de trabajo del proceso. Usa el secreto completo, no su prefijo visible. La prueba rechaza una clave de solo lectura con **This key is read-only. Uploads, folders and share links need a key with Full access scope.** Las claves solo de subida no superan las operaciones de cuenta/listado que usa el nodo.

El rol en el espacio de trabajo del propietario de la clave debe permitir subidas y el destino debe estar dentro de la restricción de carpeta del miembro. Acceso completo es un ámbito de credencial, no un rol de administrador. Siguen aplicándose la caducidad, las direcciones/horas permitidas, la cuota de almacenamiento, la política de tipos y los límites explícitos de tamaño/transferencia. El nodo no los elude.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" data-light-href="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" data-dark-href="/screenshots/n8n-upload-file-node-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-upload-file-node-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" alt="Subida binaria de archivos n8n: HTTP Request devuelve data, File Upload de dosya apunta a una carpeta y la salida incluye id, tamaño y versión." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El nombre de la propiedad binaria viene de la pestaña Binary del nodo anterior. Es distinto de File Name del archivo subido. <a class="workflow-map-full" href="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" data-light-href="/screenshots/n8n-upload-file-node-process-2026-10-14.webp" data-dark-href="/screenshots/n8n-upload-file-node-process-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos para un proceso con un archivo pequeño

1. Añade un activador manual y un nodo **HTTP Request**. Usa **GET** con una URL HTTPS directa a un archivo pequeño que controles. En **Options → Response**, elige **Response Format → File** y **Put Output in Field → data**. Ejecútalo y abre **Binary** en la salida. Verifica que `data` contiene los bytes, el nombre y el tipo previstos. No incluyas secretos en la URL.
2. Conecta un nodo **dosya.dev** y elige la credencial **dosya.dev API** guardada. Configura **Resource → File** y **Operation → Upload**.
3. Configura **Workspace** con **From List** o **By ID** (`ws_…`). Pon el destino en **Folder**. Déjalo vacío o elige **Workspace Root** para la raíz del espacio de trabajo. Los ID de carpeta empiezan por `fld_`. Si eres miembro limitado a una carpeta, elige una donde puedas escribir, sin dar por accesible la raíz.
4. Pon `data` en **Input Data Field Name**. Si el nodo anterior usa `attachment_0` u otro nombre, introduce esa propiedad exacta de Binary. Es el nombre del campo, no el del archivo ni una expresión JSON que devuelva una URL.
5. Pon en **File Name** un nombre de prueba único con extensión, como `n8n-proof-20261014.txt`. Si lo dejas vacío, se conserva el nombre entrante. Si tampoco existe, se usa `file`. Si tu nombre carece de extensión, se añade la del binario si existe.
6. Ejecuta una vez el nodo de dosya. Compara `id`, `name`, `size`, `workspace_id` y `folder_id` devueltos con el destino previsto antes de activar ejecuciones programadas o por evento.

Para nombres variables, cambia **File Name** a una expresión como `{{ $json.outputName }}` si el JSON entrante contiene `outputName`. Los localizadores de espacio de trabajo/carpeta admiten **By ID** asignados desde pasos anteriores. Los parámetros se resuelven por elemento. Una expresión vacía no elige destino. Resource y Operation son opciones fijas, no expresiones.

## Verifica el resultado

Abre **Archivos** de dosya en el espacio de trabajo y la carpeta elegidos. Confirma el nombre único, el tamaño y el contenido. La salida de la subida son metadatos JSON, no bytes ni URL pública. Incluye `id`, `name`, `size`, `mime_type`, `version`, `is_new_version`, `workspace_id`, `folder_id`, `created_at`, `hash_verified`, `deduplicated` y `upload_method`. En la raíz, `folder_id: null`.

Un nombre nuevo crea un archivo. Un nombre visible existente en la misma carpeta crea otra versión del archivo. `is_new_version` indica si la versión devuelta supera 1. Usar otro nombre evita que la prueba sustituya el contenido actual de un archivo existente. Subir no crea un enlace para compartir: usa un paso **Share Link → Create** solo si quieres compartirlo.

## Tamaño, tiempos y nuevas ejecuciones

Hasta **52.428.800 bytes (50 MiB)** se usa una petición. Los binarios mayores usan una sesión multiparte con partes secuenciales del tamaño devuelto por dosya. Los binarios guardados en n8n se leen como flujo. Los base64 integrados ya están en memoria. La subida multiparte evita el máximo de una petición, pero siguen limitándola el plan, el espacio de trabajo o la clave y la capacidad del servidor n8n.

Subida, partes y finalización permiten **10 minutos** por petición. Las peticiones API normales, **60 segundos**. Las peticiones transitorias seguras se intentan hasta **3 veces**. Las esperas por límite de solicitudes de más de **30 segundos** se notifican al proceso, sin bloquear indefinidamente el nodo. Usa un nodo Wait o una política de reintentos deliberada para esperas mayores.

La subida de una petición deriva una clave de idempotencia de ejecución, nodo, elemento, destino, nombre y contenido. Reintentar la misma subida puede devolver el resultado guardado con `deduplicated: true`. Otra ejecución usa otra clave y el mismo nombre puede crear una versión. Las partes pueden reintentarse sin riesgo, pero un inicio o finalización ambiguos no se reenvían solos. Si falla, intenta abortar la sesión multiparte abierta. Revisa dosya antes de repetir una ejecución cuyo tiempo de espera se agotó: no presupongas que no se guardó ningún archivo.

## Corrige el campo o respuesta que falla

| Fallo | Acción |
| --- | --- |
| **No workspace selected** | Elige Workspace o corrige el ID asignado. **Workspace IDs start with ws_** indica ID manuales no válidos. |
| Falta entrada binaria para la subida | Ejecuta el paso que genera el archivo y revisa Binary. Copia la propiedad en Input Data Field Name. Un elemento solo JSON no sube archivos. |
| **dosya.dev did not accept the API key** | Sustituye la clave errónea, caducada o revocada en la credencial. |
| 403 con **anchored at a folder** | Usa una clave con API activa y sin carpeta de referencia. Estas restricciones funcionan en WebDAV/S3, no en este nodo REST. |
| Otro 403 o destino invisible | Revisa el espacio al que se limita la clave, el rol del miembro y el acceso a carpetas. Cambiar File Name no arregla un permiso caducado. |
| 413 | Revisa la restricción real de tamaño del plan, espacio de trabajo o clave. Multiparte no la elude. |
| Rechazo por almacenamiento | Libera espacio o pide al administrador que amplíe el límite. El límite del espacio no siempre es un problema que exija cambiar de plan. |
| **dosya.dev did not open a multi-part upload** | Reintenta tras revisar el estado del servicio. Si persiste, conserva los datos de ejecución para soporte. |
| 429 | Respeta la espera, reduce ejecuciones simultáneas o añade Wait entre lotes. |

## Resultado esperado

Cada elemento completado devuelve metadatos para el destino correcto, contrastables con el binario original. Desconectar la credencial de n8n o revocar su clave detiene futuros usos de API. Los archivos subidos siguen en dosya, incluidas las versiones de ejecuciones anteriores.

## Guías relacionadas

- [Conecta dosya con n8n](/integrations/n8n-connect)
- [Crea un proceso en n8n](/integrations/n8n-workflow)
