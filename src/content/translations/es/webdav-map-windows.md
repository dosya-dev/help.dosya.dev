---
{
  "articleId": "hc-webdav-map-windows",
  "locale": "es",
  "revision": 1,
  "title": "Asigna WebDAV de dosya como unidad en Windows",
  "summary": "Asigna la URL HTTPS WebDAV copiada en el Explorador de archivos de Windows. Revisa límites de WebClient y verifica el árbol remoto correcto sin dar por probada la compatibilidad.",
  "category": "integrations",
  "articleSlug": "webdav-map-windows",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código local revisado el 14/10/2026: apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/lib/webdav/auth.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/path-resolver.ts; apps/api/src/lib/webdav/methods/propfind.ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/webdav/views.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/lib/folder-trash.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/lib/repo/repo-d1/files.ts. No se probó la asignación nativa en Windows. El esquema ilustra pasos documentados, no la interfaz de Windows. Referencias oficiales: https://learn.microsoft.com/en-us/iis/publish/using-webdav/using-the-webdav-redirector; https://support.microsoft.com/en-us/windows/experience/connectivity-networking/file-sharing-over-a-network-in-windows; https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features; https://docs.cyberduck.io/cyberduck/bookmarks/.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "asignar WebDAV en Windows",
    "operaciones con unidad WebDAV montada",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "789ec750f0aa2b2340257ab1da427195fe6aca27acc04f0c35a3d3ba5b275708"
}
---
El Explorador de archivos de Windows puede asignar una dirección HTTPS WebDAV si el servicio **WebClient** y su componente de redirección están disponibles. Usa la URL de montaje completa de dosya y una clave de API como contraseña. Microsoft ha declarado obsoleto WebClient. Esta vía integrada depende de tu instalación y política de Windows. [Cyberduck](/integrations/webdav-cyberduck) es una alternativa si falta ese componente.

El procedimiento combina la asignación WebDAV documentada por Microsoft con controles actuales del Explorador de archivos. No se ha probado con dosya en un ordenador con Windows. El diagrama es un esquema del proceso, no una captura de un diálogo de Windows.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-light-href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-dark-href="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-map-windows-process-2026-10-14.webp" alt="Proceso WebDAV en Windows: comprueba WebClient, asigna la URL HTTPS copiada, autentícate con correo y clave de API y verifica el árbol All." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Asignar crea una conexión a una unidad remota. Prueba el destino All antes de abrir archivos importantes de la nube. <a class="workflow-map-full" href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-light-href="/screenshots/webdav-map-windows-process-2026-10-14.webp" data-dark-href="/screenshots/webdav-map-windows-process-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Prepara la conexión en Windows

En el espacio de trabajo correcto de dosya, abre **Integraciones → WebDAV**. Copia toda la URL bajo **Punto de conexión y credenciales**, con la ruta de montaje y la barra final. Usa `https://api.dosya.dev/…`, no una página comercial, un enlace para compartir ni solo el nombre del servidor.

Crea una clave dedicada en **Perfil → Claves API → Crear clave API**. Para explorar, elige **Solo lectura**. Para subir y gestionar, elige **Acceso completo**. Selecciona **Restricciones y caducidad → Protocolos → Solo los que elija → WebDAV** y fija el **Espacio de trabajo** deseado. Copia el secreto entero tras **Generar clave**. Tu rol debe permitir por separado WebDAV y las acciones de archivo solicitadas.

En Windows, abre **Services** e inspecciona **WebClient**. Si existe, pero está detenido, un administrador puede iniciarlo si lo permite la política de la organización. Si el servicio falta o la política lo desactiva, usa otro cliente HTTPS WebDAV. No presupongas que todas las ediciones actuales lo incluyen. Microsoft lo declara obsoleto en su [aviso de funciones Windows](https://learn.microsoft.com/en-us/windows/whats-new/deprecated-features).

## Pasos: asigna una letra de unidad en el Explorador de archivos

1. Abre **File Explorer → This PC**. Elige **More (…) → Map network drive** o haz clic derecho en **This PC** para ver ese comando. Estos controles actuales figuran en las [instrucciones de unidad de red de Microsoft](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/file-sharing-over-a-network-in-windows).
2. Elige una letra **Drive** libre. En **Folder**, pega la URL HTTPS WebDAV copiada con su ruta completa. El [procedimiento del componente WebDAV de Microsoft](https://learn.microsoft.com/en-us/iis/publish/using-webdav/using-the-webdav-redirector) documenta usar una URL web en este asistente.
3. Usa **Connect using different credentials** si aparece. Decide si marcar **Reconnect at sign-in**. Esta opción pide a Windows que vuelva a conectarse después, pero una clave caducada, la falta de red o la política aún pueden impedirlo.
4. Selecciona **Finish**. Cuando pida credenciales, usa el correo exacto del propietario de la clave como usuario y la clave de API `dos_…` completa como contraseña. No uses la contraseña de Windows ni la de dosya. Evita guardarla en un ordenador compartido.
5. Abre la unidad resultante. En un montaje normal, entra en **All** para acceder al árbol real. **Documents**, **Videos**, **Images**, **Shared** y **Deleted** son vistas de solo lectura. Una clave con carpeta de referencia muestra directamente los hijos de su carpeta permitida.

**Add a network location** crea una ubicación con nombre, no esta asignación con letra. No hace falta para el procedimiento **Map network drive** documentado. No alternes entre ambos y des por asignada una letra. Si el asistente no acepta la URL HTTPS copiada, detente y usa Cyberduck. No inventes una dirección de recurso SMB.

## Resultado esperado: verifica la ubicación remota

Abre primero un archivo pequeño conocido y descarga una copia a otra carpeta local. Compara tamaño en bytes y contenido. Con acceso completo y permiso de subida, copia un archivo de texto de prueba con un nombre único en **All** o una carpeta permitida. Espera a que acabe, actualiza **Archivos** en el mismo espacio de trabajo de dosya y comprueba allí nombre, tamaño y contenido descargado.

El Explorador accede a archivos de la nube. Asignar una unidad no establece sincronización sin conexión. Abrir un editor y guardar con un nombre remoto existente puede sustituir su contenido. Prueba antes cómo guarda tu aplicación con un archivo desechable. Las versiones tienen límites de conservación. Guarda originales independientes para recuperarlos. Borrar puede mover elementos a la papelera de dosya y revocar enlaces para compartir. Las copias purgadas no se restauran.

## Límites y errores de Windows

Microsoft documenta **FileSizeLimitInBytes** de WebClient en **50.000.000 bytes** por defecto para transferencias y **FileAttributesLimitInBytes** en **1.000.000 bytes** para propiedades de una colección. Son ajustes del cliente Windows, no cuotas de almacenamiento de dosya. Que funcione una muestra pequeña no demuestra que funcionen archivos o listados grandes. Usa Cyberduck en esos casos antes de plantear cambios del registro gestionados por un administrador.

El valor documentado por defecto **1** de **BasicAuthLevel** permite autenticación Basic solo por HTTPS. **0** la desactiva. Mantén HTTPS para autenticar en dosya con correo y clave de API. **2** también permitiría HTTP sin cifrar y no es necesario para este punto de conexión. La política local puede diferir de esos valores.

| Síntoma | Qué comprobar |
| --- | --- |
| **System error 67** / **The network name cannot be found** | Comprueba WebClient y la URL HTTPS completa. No prueba que la clave sea incorrecta. |
| **System error 5** / **Access is denied** o pide iniciar sesión repetidamente | Introduce de nuevo correo del propietario y clave entera. Revisa caducidad, permiso WebDAV y acceso del rol. |
| Solo funciona con archivos pequeños | Revisa límites Windows de transferencia y colección. Repite la tarea con un cliente dedicado. |
| Puedes explorar, pero no copiar a la raíz | Entra en All o en el destino restringido. Las vistas de solo lectura rechazan escrituras. |
| **429**, **413**, **423** o **507** de dosya | Respeta espera, política de tamaño, bloqueos o rechazo de almacenamiento. No cambies los ajustes de autenticación Windows. |

La documentación de redirección de Microsoft se dirige a versiones antiguas de Windows. Los nombres actuales del Explorador de archivos y el aviso de obsolescencia tienen fuentes separadas. Ninguna de esas fuentes demuestra la compatibilidad de dosya en tu dispositivo. Si hace falta diagnosticar más, captura el error local exacto y la hora.

## Desconecta sin borrar archivos de la nube

Al acabar, desconecta la unidad asignada en This PC. `net use Z: /delete` es una alternativa si creaste la asignación Z:. Si Windows guardó el acceso, quita la entrada correspondiente en **Credential Manager → Windows Credentials**. Revoca la clave dedicada en dosya para impedir su uso futuro. Quitar estas conexiones no borra los archivos subidos. Trata aparte la eliminación de la nube.

## Guías relacionadas

- [Configura Cyberduck por WebDAV](/integrations/webdav-cyberduck)
- [Límites y recuperación WebDAV completos](/integrations/webdav)
