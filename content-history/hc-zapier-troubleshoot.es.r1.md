---
{
  "articleId": "hc-zapier-troubleshoot",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve problemas de una automatización de dosya en Zapier",
  "summary": "Localiza el fallo de un Zap: invitación, conexión de cuenta, restricciones de clave, suscripción al activador, muestras, asignación de campos, subida y repetición.",
  "category": "troubleshooting",
  "articleSlug": "zapier",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026: apps/web/src/pages/integrations/zapier.tsx; apps/web/src/lib/integrations.ts; apps/zapier/src/authentication.js; apps/zapier/src/middleware.js; apps/zapier/src/lib/hooks.js; apps/zapier/src/lib/file-row.js; apps/zapier/src/triggers/new-file.js; apps/zapier/src/triggers/new-file-in-folder.js; apps/zapier/src/creates/upload-file.js; apps/zapier/src/creates/upload-file-from-url.js; apps/zapier/src/lib/files.js; apps/zapier/src/creates/create-share-link.js. No se publicó ni repitió ningún Zap real. Solo pruebas del repositorio local; no se hicieron solicitudes a producción.",
  "related": [
    "hc-zapier-connect",
    "hc-api-key-scopes",
    "hc-api-key-revoke"
  ],
  "keywords": [
    "fallo de dosya en Zapier",
    "error de autenticación de Zapier",
    "Zapier New File no se activa",
    "Zapier Upload File agota el tiempo"
  ],
  "sourceRevision": 6,
  "sourceHash": "bff738a742f115f1ed783e85515130708fd3f4a02cd29d1143a1ba893d361dc6"
}
---
Abre la ejecución fallida en **Zap history** y localiza el primer paso de dosya sin el resultado esperado. Anota hora, etiqueta de cuenta conectada, campos de entrada, estado y respuesta con datos privados ocultos. Un activador ausente, una acción fallida y una completada con campos mal asignados requieren soluciones distintas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-light-href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/zapier-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/zapier-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/zapier-workflow-map-2026-10-14.webp" alt="Diagnóstico de Zapier: confirma invitación privada y conexión, revisa la primera tarea fallida, corrige ámbito o campos asignados y prueba una muestra antes de publicar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa **Zap history** para saber si dosya no se activó, rechazó la autenticación, recibió un valor mal asignado o terminó antes de un aviso de tiempo agotado que no aclara el resultado. <a class="workflow-map-full" href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-light-href="/screenshots/zapier-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/zapier-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

dosya es una aplicación privada de Zapier. Inicia sesión en la cuenta de Zapier propietaria del Zap, abre **Integraciones → Zapier** en dosya, selecciona **Abrir la invitación de Zapier** y acepta la invitación en esa misma cuenta. No aparece en el directorio público. Tu organización puede exigir autorización administrativa para aplicaciones privadas.

La cuenta conectada usa una clave de API `dos_…` completa de **Perfil → Claves API**. Necesita **Acceso completo**, permitir **API REST** y no tener carpeta de referencia. Puede limitarse a un espacio de trabajo. La etiqueta de cuenta en Zapier es el correo del propietario de la clave; compárala antes de sustituir nada.

Guíate por el mensaje recibido:

- Un 401 pide a Zapier renovar la autenticación. Sustituye la clave caducada, revocada o incorrecta y prueba la conexión.
- **This key has “…” scope. dosya needs a key with full scope to subscribe to file events. Create a full-scope key and reconnect.** indica que **Solo lectura** o **Solo subidas** no permiten crear la suscripción del activador.
- **This dosya API key is anchored to a folder, which cannot be used over the REST API. Create a key with no folder anchor and full scope, then reconnect.** indica una carpeta de referencia de tipo WebDAV/S3 incompatible.
- Un 403 con otro mensaje puede deberse a protocolo, espacio de trabajo fijado, horario, política IP, pertenencia o rol. Corrige la restricción indicada en lugar de reconectar sin parar.
- Un 429 aparece como error de limitación de Zapier y usa `Retry-After` de la respuesta o 60 segundos. Espera; no repitas varias ejecuciones.

Si el Zap debe seguir disponible, crea antes una clave exclusiva de sustitución y luego revoca la anterior. Quitar una conexión de Zapier o revocar su clave detiene las solicitudes futuras, pero no elimina archivos ni enlaces para compartir ya creados.

## Si New File no se activa

Al activar un Zap, dosya crea un punto de conexión de webhook para ese Zap y evento. La suscripción exige acceso completo y **manage_settings** del espacio de trabajo. Por eso, el límite de puntos de conexión o un rechazo de rol pueden impedir poner en marcha el activador aunque la prueba de conexión funcione.

Confirma **Workspace** del activador. Para **New File in Folder**, confirma también **Folder**; si queda vacío, supervisa solo la raíz del espacio de trabajo. Sube un archivo nuevo con nombre único y espera a que termine de subirse a dosya.

`New File` y `New File in Folder` omiten deliberadamente sobrescrituras o versiones nuevas (`is_new_version: true`). Volver a subir a una ruta existente no sirve para probar el activador. Las muestras pueden incluir archivos recientes ya existentes; publicar no vuelve a procesar esas muestras antiguas.

Si **Test trigger** no ofrece un registro útil, añade un archivo nuevo sin datos sensibles al ámbito elegido y vuelve a solicitar muestras. El muestreo de todo el espacio de trabajo recoge hasta 25 archivos recientes explorando la raíz y hasta 12 carpetas; puede faltar uno antiguo aunque funcionen los eventos futuros.

## Si una acción apunta al elemento equivocado

Revisa **Data in** del paso fallido. Asigna **File ID** (`file_id`/`id`) o **Folder ID** desde la salida del activador o búsqueda, no desde el nombre visible. Los nombres pueden repetirse entre carpetas. En la raíz, Folder ID es null: es una ubicación real, no un dato ausente.

En **Create Share Link**, elige **Share a → File** o **Folder** y asigna el ID correspondiente. **Choose a file to share.** o **Choose a folder to share.** indica que falta el identificador obligatorio. La prueba crea un enlace para compartir público real: verifica destino y caducidad en dosya y revoca el enlace de prueba no deseado. **Access code** protege a los destinatarios; no es la contraseña de tu cuenta de dosya.

## Si Upload File falla o agota el tiempo

**File** debe ser un objeto de archivo de Zapier o una URL de descarga directa. Una página de vista previa o acceso puede responder HTTP 200 y subirse como HTML; comprueba los bytes guardados. Indica **File name**; si está vacío, el nombre alternativo actual es `upload`.

**Upload File** admite hasta 52.428.800 bytes (50 MiB) y tiene un plazo de 30 segundos en Zapier. Guíate por el resultado exacto:

| Fallo | Solución |
| --- | --- |
| **Could not fetch the file: the source at … answered with status …** | Renueva o autoriza la referencia al archivo externo. Las credenciales de dosya no se envían a ese servidor externo. |
| **This file is larger than 50 MB…** | Usa **Upload File From URL** con un origen HTTPS público; dosya realiza la importación de forma asíncrona. |
| **The app did not respond in-time. It may or may not have completed successfully.** | Revisa la carpeta de destino y Zap history antes de repetir. La primera subida puede haberse guardado. |
| Archivo guardado como página web | Sustituye la URL de vista previa o acceso por una salida de archivo de descarga directa y usa otro nombre de prueba. |
| Rechazo por almacenamiento, extensión o permisos | Resuelve la restricción aplicable del espacio de trabajo, la clave o el rol y prueba un elemento pequeño. |

La misma ejecución del Zap genera una clave de idempotencia estable para Upload File; repetirla puede recuperar el resultado guardado. Una ejecución nueva tiene otra identidad. Subir con el mismo nombre visible a la misma carpeta crea una versión en dosya; usa nombres propios de cada evento si quieres archivos separados.

**Upload File From URL** espera hasta que dosya avisa a Zapier. Un aviso fallido aparece como **dosya could not import that file: …**. Anota el ID de tarea y el código de error. Al probar mientras Zapier carga campos de ejemplo, se devuelven muestras sin iniciar una descarga larga real; verifica aparte una ejecución publicada real.

## Repite sin duplicar efectos

Antes de repetir una tarea, busca en dosya por File ID, Share ID, ID de solicitud o nombre exacto propio del evento. Si el recurso esperado existe, continúa desde el paso posterior fallido cuando Zapier lo permita. Repetir una acción de creación puede añadir una versión de archivo, enlace, carpeta o solicitud.

Tras corregirlo, prueba solo ese paso de dosya con un elemento no confidencial. Confirma los ID de salida y revisa el recurso real de dosya. Activa después el Zap y genera un evento nuevo real. Mantenlo apagado mientras corriges asignaciones que puedan afectar a archivos o destinatarios en producción.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Configuración de Zapier en Integrations de dosya con ayuda sobre claves de API y Open the Zapier invite para recuperar una conexión privada ausente." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>Vuelve a la invitación actual si dosya no aparece en el selector de Zapier. Una vez añadida la aplicación, investiga los errores de conexión y tareas en Zapier. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Si el fallo persiste, envía a soporte en privado: nombre del paso, operación, hora y zona horaria, etiqueta de cuenta, ID del espacio de trabajo, campos asignados, estado/error e ID de recurso o tarea no secretos. Oculta claves de API, URL privadas para compartir, códigos de acceso, URL externas firmadas y contenido de archivos.

## Resultado esperado

El Zap corregido usa la cuenta y el espacio de trabajo de dosya previstos, procesa un elemento de prueba controlado y deja un único resultado correspondiente en Task history y dosya.

## Guías relacionadas

- [Conecta Zapier](/integrations/zapier)
- [Elige los permisos de la clave](/developers/api-key-scopes)
- [Revoca una clave](/developers/revoke-api-key)
