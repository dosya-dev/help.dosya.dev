---
{
  "articleId": "hc-webdav-mount-finder",
  "locale": "es",
  "revision": 1,
  "title": "Monta WebDAV de dosya en Finder de macOS",
  "summary": "Monta el espacio de trabajo activo en Finder de macOS con la URL WebDAV de dosya, tu correo como usuario y una clave de API restringida. Diagnostica fallos del montaje.",
  "category": "integrations",
  "articleSlug": "webdav-mount-finder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/web/src/pages/integrations/webdav.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/webdav/auth.ts, apps/api/src/pages/webdav/[...path].ts y manejadores de métodos WebDAV. No se probó ningún montaje Finder ni credencial de producción.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "montaje webdav finder",
    "montaje de almacenamiento en la nube macOS",
    "URL WebDAV de dosya",
    "clave WebDAV restringida"
  ],
  "sourceRevision": 5,
  "sourceHash": "b70ebd1815f6ec8eeff1d55c6c73bccd463dc9c678d91e695bb0a9fcb597b626"
}
---
Finder puede montar un espacio de trabajo de dosya como volumen de red. Usa su punto de conexión en **Integraciones → WebDAV**: contiene el ID del espacio de trabajo, el nombre visible codificado y una barra final. El ID elige el espacio. El nombre final solo etiqueta el volumen: renombrar el espacio no invalida un montaje existente.

<figure class="help-screenshot"><a href="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp"><img src="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp" alt="Montaje WebDAV en Finder: punto de conexión del espacio de trabajo de dosya, correo de la cuenta como usuario, clave de API como contraseña y volumen montado." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Usa la dirección HTTPS del espacio de trabajo y credenciales HTTP Basic. Confirma después que Finder muestra el árbol de dosya previsto. <a href="/screenshots/webdav-mount-finder-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

El rol del espacio de trabajo debe incluir **Usar WebDAV**. Si no, la página muestra **Tu rol no permite usar WebDAV.** y explica que rechazará las credenciales. Pide al propietario o administrador que cambie el rol antes de diagnosticar Finder.

Crea una clave aparte en **Perfil → Claves API**. En **Restricciones y caducidad → ¿Cuál es su alcance?**, elige **Solo los que elija** y activa **WebDAV**. **Solo lectura** permite listar y descargar; usa **Acceso completo** solo para subir, mover, renombrar o borrar desde Finder. Puedes fijarla a este espacio de trabajo. Una carpeta de referencia opcional pasa a ser la raíz del montaje y oculta lo superior o paralelo, incluidas las vistas `Documents`, `Videos`, `Images`, `Shared` y `Deleted`.

Copia la clave cuando se muestre y guárdala de forma segura. Finder usa el correo de dosya del propietario de la clave como usuario y la clave `dos_…` completa como contraseña.

## Pasos

1. En dosya, cambia al espacio de trabajo que quieras montar y abre **Integraciones → WebDAV**.
2. Copia la dirección de **Punto de conexión y credenciales**. Su forma es `https://api.dosya.dev/webdav/mount/WORKSPACE_ID/WORKSPACE_LABEL/`; conserva la barra final.
3. En Finder, elige **Go → Connect to Server…** o pulsa <kbd>Command</kbd>+<kbd>K</kbd>.
4. Pega la dirección HTTPS y elige **Connect**.
5. Cuando Finder lo pida, elige autenticación de usuario registrado. Escribe el correo de la cuenta del propietario de la clave de API en **Name** y pega la clave `dos_…` en **Password**.
6. Completa la conexión y abre el volumen nuevo de Finder. Revisa una carpeta conocida y descarga un archivo pequeño de prueba. Si la clave permite escribir, crea una carpeta desechable y bórrala tras verificarla.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Integración WebDAV de dosya con punto de conexión del espacio de trabajo e instrucciones de conexión con Finder en macOS." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La página da el punto de conexión exacto del espacio de trabajo activo e indica autenticarse con correo y clave de API. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resuelve problemas

- Las peticiones repetidas de credenciales suelen indicar rechazo del par Basic. Confirma que el usuario es el correo del propietario de la clave, la contraseña empieza por `dos_`, la clave está activa y sus protocolos incluyen WebDAV. Un par inválido o mal formado devuelve `Unauthorized`.
- **This API key is pinned to a different workspace** indica que la dirección y la clave apuntan a espacios de trabajo distintos. Cambia al espacio fijado y vuelve a copiar el punto de conexión.
- **This role is not permitted to use WebDAV** es un problema de permiso de rol. Cambiar los ajustes de Finder no concede acceso.
- **This API key's anchor folder is no longer available** indica una carpeta de referencia borrada o en la papelera. Restáurala o crea otra clave con una carpeta activa.
- Una clave con carpeta de referencia falla deliberadamente en REST y SFTP, pero sirve para WebDAV y S3. Si Finder muestra la raíz en vez de la carpeta esperada, detente y revisa las restricciones **Espacio de trabajo** y **Carpeta**.
- Una clave `Read only` rechaza escrituras. Finder puede mostrar el volumen, aunque crear, renombrar o borrar fallen. No amplíes el ámbito solo para superar una prueba de lectura.

Desconectar el volumen de Finder no cambia datos en la nube. Borrar desde un montaje de acceso completo sí cambia contenido de dosya y queda sujeto a los permisos de borrado del miembro y a los bloqueos.

## Resultado esperado

Finder muestra un volumen con el nombre final del punto de conexión y solo lista el espacio de trabajo o la rama de referencia que permite la credencial. La pequeña prueba de lectura funciona; toda escritura intentada respeta el ámbito de la clave y los permisos de archivos del rol.

## Guías relacionadas

- [Conecta WebDAV](/integrations/webdav)
- [Usa Cyberduck](/integrations/webdav-cyberduck)
