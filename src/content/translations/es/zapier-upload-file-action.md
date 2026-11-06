---
{
  "articleId": "hc-zapier-upload-file-action",
  "locale": "es",
  "revision": 1,
  "title": "Sube un archivo a dosya desde Zapier",
  "summary": "Usa Upload File de dosya en Zapier con un archivo descargable y un nombre y destino explícitos. Comprueba el límite de 50 MiB, los resultados, los reintentos y la publicación del Zap.",
  "category": "integrations",
  "articleSlug": "zapier-upload-file-action",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026, sin usar cuentas de producción ni instalar clientes nativos. Afirmaciones del producto contrastadas con apps/zapier/package.json; apps/zapier/src/authentication.js; apps/zapier/src/creates/upload-file.js; apps/zapier/src/creates/upload-file-from-url.js; apps/zapier/src/lib/files.js; apps/zapier/src/http.js; apps/zapier/src/lib/samples.js; apps/zapier/test/creates.upload-file.test.js; apps/api/src/lib/upload/open.ts; apps/api/src/lib/upload/finalize-session.ts; apps/api/src/lib/access/rest-scope.ts; apps/zapier/test/authentication.test.js; apps/zapier/test/connect-help.test.js; apps/web/src/lib/integrations.ts; src/lib/zapier-integration.ts; apps/help/src/content/articles/zapier-connect.md. Procedimiento del cliente externo contrastado con https://help.zapier.com/hc/en-us/articles/8496288813453-Send-files-in-Zap-workflows y https://docs.zapier.com/integrations/build/troubleshoot-action-timeouts. Los diagramas claros y oscuros representan controles y resultados documentados, no capturas de la interfaz.",
  "related": [
    "hc-zapier-connect",
    "hc-api-key"
  ],
  "keywords": [
    "subir archivos al almacenamiento en la nube desde Zapier",
    "acción Upload File",
    "límite de subida de 50 MB en Zapier",
    "File name en Zapier",
    "tiempo de espera en Zapier"
  ],
  "sourceRevision": 6,
  "sourceHash": "02da0f69b1d55735f1d8762ba59b38eeacdd8c8717821f9b00c84fc86d339fbd"
}
---
Usa **Upload File** de la aplicación **dosya** para copiar al almacenamiento de dosya un archivo de un activador o acción anterior del Zap. **File** acepta una referencia de archivo de Zapier o URL descargable, no datos binarios de n8n ni texto base64 pegado.

## Acepta la invitación de la aplicación privada y conecta la cuenta

dosya es una aplicación privada de Zapier y no aparece en su búsqueda pública. Inicia sesión en la cuenta de Zapier que será propietaria del proceso. En la web de dosya, abre **Integraciones → Zapier**, elige **Abrir la invitación de Zapier** y acepta con esa misma cuenta de Zapier. Si tu organización limita las aplicaciones privadas, pide al administrador que apruebe dosya antes de crear el Zap. Si dosya no aparece al elegir el paso, vuelve a la página de configuración y confirma que aceptaste la invitación con la cuenta abierta en Zapier.

Vuelve al editor del Zap, añade **dosya → Upload File** y conecta con **dosya API key**. Crea la clave en [Perfil → Claves API](https://app.dosya.dev/profile/api): elige **Acceso completo**, activa **API REST** y deja vacía la carpeta de referencia. Limítala a un espacio de trabajo si el Zap solo debe acceder a él. No uses tu contraseña de dosya. La conexión se identifica con el correo del propietario de la clave.

La autenticación exige ámbito completo porque la integración también se suscribe a eventos de archivos. Su error dice **This key has “…” scope. dosya needs a key with full scope to subscribe to file events. Create a full-scope key and reconnect.** Una clave de Acceso completo sigue necesitando el permiso de subida del miembro en el destino. Se aplican la restricción a un espacio de trabajo, la caducidad y los límites explícitos de la clave. Las claves WebDAV/S3 con carpeta de referencia no sirven para esta integración REST.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" data-light-href="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" data-dark-href="/screenshots/zapier-upload-file-action-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-upload-file-action-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" alt="Proceso Upload File de Zapier: elige un archivo descargable en File y configura Workspace y Folder; indica File name y revisa el File ID devuelto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Zapier descarga primero el origen. Indicar File name evita el nombre alternativo upload de la acción. Se verifica el destino antes de publicar. <a class="workflow-map-full" href="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" data-light-href="/screenshots/zapier-upload-file-action-process-2026-10-14.webp" data-dark-href="/screenshots/zapier-upload-file-action-process-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Configura y prueba Upload File

1. Prueba un activador o acción que genere archivos con un archivo nuevo y sin información confidencial. Busca en la muestra una referencia real de archivo o una URL de descarga directa. Una página de vista previa, inicio de sesión o enlace para compartir puede devolver HTML en vez del archivo.
2. Añade **dosya → Upload File**, elige la cuenta conectada y configura estos campos.

| Campo de la acción | Qué elegir |
| --- | --- |
| **Workspace** (obligatorio) | El espacio de trabajo previsto de la lista disponible de la cuenta. |
| **Folder** (opcional) | Una carpeta de ese espacio de trabajo. Vacío indica su raíz. |
| **File** (obligatorio) | La referencia de archivo del paso anterior o una URL que Zapier pueda descargar sin iniciar sesión de forma interactiva. |
| **File name** (opcional) | Un nombre explícito con extensión, como `zap-proof-20261014.pdf`. |

3. Usa un File name único en la primera prueba. Aunque la ayuda dice que conserva el nombre de entrada, la acción actual usa **upload** si File name queda vacío. Asigna el nombre del paso anterior o introduce uno para conservar la extensión y el tipo.
4. Ejecuta la prueba una vez. Lee **File ID**, **File name**, **Size in bytes** y **Folder ID** del resultado. Revisa ese archivo en dosya antes de repetir.
5. Comprueba los filtros del activador y las acciones posteriores de todo el Zap. Publícalo o actívalo solo tras verificar el destino real y qué ocurre al repetir. Una prueba correcta ya escribe un archivo real. Publicar no lo deshace.

Zapier convierte los objetos de archivo en URL para la acción. La integración descarga el origen sin enviar tu clave de API de dosya a ese servidor externo y sube los bytes recibidos. La URL pública debe devolver directamente el archivo y seguir vigente al ejecutar el Zap. Actualiza los datos de prueba antiguos si caducan las referencias. Evita enlaces que necesiten cookies del navegador. Usa la salida de archivo o descarga de la aplicación de origen. Una página de acceso o vista previa con HTTP 200 puede guardarse como archivo: verifica el contenido, no solo el estado correcto.

## Verifica el resultado y la asignación a pasos posteriores

El resultado incluye `id`, `file_id`, `name`, `size` y `folder_id`. `file_id` repite `id`. Los campos seleccionables son File ID, File name, Size in bytes y Folder ID. En una subida a la raíz, Folder ID es nulo. Esta acción no devuelve `version` ni un puntero deshidratado `file` que otra aplicación pueda descargar. No los asignes desde su muestra. Usa File ID en otra acción de dosya para operar sobre el archivo guardado.

Abre **Archivos** en el espacio de trabajo elegido, busca la carpeta y comprueba el nombre y el tamaño exactos. Descarga la muestra para verificar su contenido. Upload File no crea un enlace público: nadie recibe nada salvo que otro paso lo envíe o comparta expresamente.

## Límites de subida y reintentos

La acción admite hasta **52.428.800 bytes (50 MiB)**. El mensaje muestra **50 MB**. Comprueba el tamaño declarado del origen antes de cargarlo en memoria y también el tamaño real descargado. Sin Content-Length o con respuestas descomprimidas, mide los bytes reales. Para archivos mayores, elige **Upload File From URL**, que importa desde los servidores de dosya. Las políticas de subida y almacenamiento del plan también se aplican a esa importación.

Las acciones de Zapier tienen **30 segundos** para finalizar. Incluso por debajo del límite, una descarga y subida lentas pueden agotar el plazo. Tras **The app did not respond in-time. It may or may not have completed successfully.**, revisa dosya y el historial antes de repetir. Una clave de idempotencia basada en la ejecución permite reintentar la misma subida reutilizando su resultado guardado. Una ejecución nueva es distinta. No des por hecho que repetir manualmente conserva la identidad original. Si el mismo nombre visible ya existe en esa carpeta, dosya crea una versión, no otro archivo. Usa nombres estables para versiones y específicos del evento para archivos separados.

Una clave revocada no autoriza ejecuciones futuras. Quitar una cuenta conectada no borra archivos guardados. Actualizar con el mismo nombre cambia el contenido actual: prueba en una carpeta aparte antes de asignar nombres de producción.

## Recupera una prueba fallida

| Fallo | Solución |
| --- | --- |
| **Could not fetch the file: the source at … answered with status …** | Corrige la URL o el acceso al origen, o actualiza la referencia. Un 404/500 se rechaza antes de subir a dosya. |
| El archivo contiene una página web | Sustituye la URL de vista previa o acceso por una salida directa de archivo y prueba con otro nombre. Un 200 no demuestra que el contenido sea correcto. |
| **This file is larger than 50 MB, which is the limit for the Upload File action.** | Usa Upload File From URL. Confirma que el servicio de importación accede al origen y que el plan tiene capacidad. |
| Fallo de autenticación o mensaje de ámbito completo | Reconecta con una clave de API de Acceso completo vigente, completa y sin carpeta de referencia. |
| Falta Workspace/Folder o aparece 403 | Comprueba el correo de la cuenta, el espacio de trabajo fijado y los permisos del miembro. Recarga las opciones. No elijas una carpeta de nombre parecido en otro espacio de trabajo. |
| Rechazo por almacenamiento o política de archivos | Resuelve el límite real de cuenta, espacio de trabajo o clave indicado antes de repetir. |
| Se agota el tiempo de espera | Comprueba si se guardó un archivo o versión. Usa un origen más pequeño o rápido, o la acción asíncrona por URL. |

## Resultado esperado

La prueba devuelve un File ID real con los mismos bytes que el origen, en la carpeta elegida de dosya. Tras publicar, vigila la primera ejecución real y qué ocurre con nombres y versiones antes de dejar las subidas sin supervisión.

## Guías relacionadas

- [Conecta Zapier](/integrations/zapier)
- [Gestiona las claves de API](/developers/api-key)
