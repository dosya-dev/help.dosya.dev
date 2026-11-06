---
{
  "articleId": "hc-n8n-workflow",
  "locale": "es",
  "revision": 1,
  "title": "Crea un proceso seguro de archivos en n8n",
  "summary": "Configura una operación de dosya con etiquetas reales. Prueba los datos del archivo de salida y revisa versiones de subida, esperas de reintento y enlaces duplicados.",
  "category": "integrations",
  "articleSlug": "n8n-workflow",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/n8n/nodes/Dosya/Dosya.node.ts; apps/n8n/nodes/Dosya/actions.ts; apps/n8n/nodes/Dosya/methods.ts; apps/n8n/nodes/Dosya/transport.ts; apps/n8n/test/actions.test.mts; apps/n8n/test/transport.test.mts; apps/n8n/examples/01-archive-gmail-attachments.json; apps/n8n/examples/02-store-and-share-pdf.json; apps/n8n/examples/03-create-client-folder.json; apps/n8n/README.md. Se comprobaron el nodo y las pruebas HTTP simuladas. No se activó ningún proceso ni se crearon archivos o enlaces para compartir en producción.",
  "related": [
    "hc-n8n-connect",
    "hc-webhook-events",
    "hc-upload-files"
  ],
  "keywords": [
    "proceso de n8n",
    "automatización de archivos",
    "subida desde n8n",
    "subida de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "54985d53004fb4f869e195055a9099d5ec502b6080774bd1f1d51e7a120b8f31"
}
---
Crea el proceso de dosya para una operación explícita y revisa una ejecución manual antes de activarlo. El nodo comunitario tiene acciones, pero no activador de dosya. Empieza con un activador de n8n o de la aplicación anterior.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-workflow-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/n8n-workflow-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" alt="Esquema seguro de automatización de archivos en n8n: salida del activador, destino de dosya, ejecución manual, revisión de la salida y activación." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa una entrada desechable para demostrar la asignación del campo binario, el destino y el efecto antes de dejar el activador sin supervisión. <a class="workflow-map-full" href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-light-href="/screenshots/n8n-workflow-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/n8n-workflow-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Elige la operación expresamente

| Recurso y operación | Entrada y efecto |
| --- | --- |
| **File → Upload** | Lee un campo binario de entrada, por defecto `data`, y lo guarda en **Workspace** y **Folder**. Si ya existe un archivo del mismo nombre en esa carpeta, añade una versión. |
| **File → Download** | Usa el ID de archivo elegido o asignado y escribe sus bytes en **Output Data Field Name** para otros nodos. |
| **File → Get Many** | Lista una carpeta o **Workspace Root**. **Return All** recorre todas las páginas. Si no, **Limit** vale `50` por defecto. |
| **Folder → Create** | Crea la carpeta bajo **Parent Folder** o devuelve la existente. La opción de sustituir barras permite conservar nombres como `A/B` en una sola carpeta. |
| **Share Link → Create** | Crea un enlace público de archivo o carpeta, con caducidad, código de acceso de al menos **8 caracteres** y **View Only** opcionales. Cada llamada correcta crea otro enlace. |

Usa **From List** para un destino fijo. Usa **By ID** o una expresión si un nodo anterior aporta el ID. El identificador es más estable que el nombre visible.

## Pasos

1. Crea un proceso en n8n con un activador manual o específico de la aplicación. Obtén un elemento desechable para ver sus campos JSON y binarios.
2. Añade **dosya.dev**, elige **Resource** y **Operation** y la credencial dedicada **dosya.dev API**.
3. Elige **Workspace** y **Folder** de destino. Si no eliges carpeta o seleccionas **Workspace Root**, el destino es la raíz. Para descargar o compartir, basta un ID de destino asignado. **Workspace** solo sirve para explorar sus selectores.
4. Para **Upload**, revisa **Binary** del nodo anterior e indica el campo en **Input Data Field Name**. Son habituales `data` y nombres de adjuntos de Gmail como `attachment_0`. Deja **File Name** vacío para conservar el nombre de entrada o asigna otro expresamente.
5. Ejecuta solo el nodo dosya y revisa la salida antes de conectar pasos posteriores. La subida devuelve `id`, `name`, `size`, `mime_type`, `version`, `is_new_version`, `workspace_id`, `folder_id`, `created_at`, `hash_verified`, `deduplicated` y `upload_method`.
6. Añade bifurcaciones o un proceso de error para rechazos. Excluye credenciales y contenido de archivos de los mensajes. Conserva estado HTTP, frase de dosya e ID de ejecución de n8n.
7. Prueba la misma entrada otra vez solo tras revisar los efectos descritos abajo. Confirma el resultado en la carpeta prevista de dosya y activa el proceso.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Configuración de Zapier en dosya frente a los controles Resource y Operation de un nodo dosya de n8n." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>La captura es de Zapier. Crea el proceso en el editor de n8n con un nodo **dosya.dev** y verifica la salida en el registro de ejecución. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La ejecución manual solo cambia el destino elegido y devuelve ID que otros pasos pueden asignar. En una subida, `hash_verified: true` confirma que dosya verificó el SHA-256 aportado. `is_new_version: true` identifica una versión del mismo nombre y `deduplicated: true`, la repetición idempotente de una solicitud dentro de esa ejecución.

Crear una carpeta devuelve `created: false` si reutilizó una existente del mismo nombre. Crear un enlace devuelve `url`, `target_type`, `target_id`, `expires_at`, `view_only`, `access_code_required`, `access_mode` y `created_at`. Envía el enlace solo tras comprobar destino y restricciones.

## Tiempos, reintentos y efectos al repetir

- Hasta **50 MiB** (**52.428.800 bytes**), se usa una solicitud de subida con suma de comprobación y tiempo de espera de **10 minutos**. Los archivos mayores usan partes de **10 MiB** (**10.485.760 bytes**) y se finalizan tras completar todas.
- Las solicitudes normales tienen **60 segundos** de plazo. Para `429`, se respeta `Retry-After` hasta **30 segundos**, con **3 intentos en total**.
- Lecturas autenticadas, incluida la solicitud de URL firmada de descarga temporal, creación de carpetas y partes de subida pueden reintentar una desconexión o `502`, `503` o `504`. La descarga de bytes desde la URL tiene **10 minutos** de plazo y ningún reintento interno. Reejecuta el nodo tras revisar el fallo. Crear carpetas es seguro al repetir porque se reutiliza el nombre existente.
- Una subida de una solicitud lleva una clave de idempotencia derivada de ejecución, nodo, destino, nombre y contenido. **Retry On Fail** de n8n en esa ejecución puede recibir la subida completada sin escribir dos veces.
- **Create Share Link** no se reintenta tras un fallo de red ambiguo. Comprueba dosya antes de repetir: otro intento puede crear un segundo enlace activo.
- Repetir todo el proceso crea otra ejecución. Subir con el mismo nombre añade otra versión y volver a compartir crea otra URL.

Activar el proceso hace que futuros eventos del activador generen efectos externos. Subir o crear carpetas puede cambiar el estado del espacio de trabajo compartido. Los destinatarios pueden abrir un enlace hasta su caducidad o revocación. Desactivar detiene ejecuciones nuevas de n8n, pero no quita archivos, versiones, carpetas ni enlaces ya creados.

## Fallos habituales

- **No workspace selected**, **No file selected** o **No folder selected** indican un selector obligatorio vacío. Comprueba la expresión con el elemento fallido.
- **The folder name is empty** indica que el nombre o su expresión no tenía un segmento válido.
- **The access code is shorter than 8 characters** se valida antes de compartir. Alarga el código del destinatario.
- Un `401` genera **dosya.dev did not accept the API key**. Sustituye la credencial caducada, revocada o mal escrita.
- Un `403` puede indicar ámbito, permiso del miembro, espacio de trabajo fijado o carpeta de referencia no admitida. Sigue la frase concreta del servidor, sin ampliar todas las restricciones.
- Un `404` puede indicar ID erróneo, elemento borrado o en la papelera, o que la clave no puede verlo.
- Un `413` indica que se supera el máximo por archivo del plan, espacio de trabajo o clave de API. Los errores de almacenamiento remiten al propietario a facturación o al administrador del espacio de trabajo a su límite configurado.

## Guías relacionadas

- [Conecta n8n](/integrations/n8n-connect)
- [Elige eventos de webhook](/developers/webhook-events)
- [Sube archivos](/uploading/files-and-folders)
