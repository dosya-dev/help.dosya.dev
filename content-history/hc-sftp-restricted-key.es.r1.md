---
{
  "articleId": "hc-sftp-restricted-key",
  "locale": "es",
  "revision": 1,
  "title": "Conecta por SFTP con una clave restringida",
  "summary": "Crea una clave de API de dosya solo para SFTP, conecta al puerto 2222 con tu correo y entiende qué restricciones bloquean la autenticación SFTP.",
  "category": "integrations",
  "articleSlug": "sftp-restricted-key",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuente revisada localmente el 14/10/2026 frente a apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/access/anchor.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts y apps/ftp-server/src/sftp.ts. No se intentó iniciar sesión SFTP en producción. Se comprobó una corrección limitada del código el 23/10/2026 frente a apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts, apps/ftp-server/src/config.ts, apps/api/src/lib/api-key-auth.ts y apps/api/src/lib/kv-cache.ts. Se distinguieron los TTL de caché SFTP de la propagación de caché de autorización API, y se precisaron la latencia configurable de listas y la sustitución de versiones cuando corresponde. La fecha de revisión completa y las capturas conservan su alcance original. No se actuó en producción.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "clave SFTP restringida",
    "clave de API solo SFTP",
    "sftp.dosya.dev puerto 2222",
    "transferencia segura de almacenamiento en la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "1e52d2795ef343b02f7359d5ea8d8008d71912d99f472d64415ed573749e2db3"
}
---
SFTP de dosya se autentica con contraseña mediante una clave de API. No usa una clave privada SSH. Tu correo de dosya es el usuario y la clave de API `dos_…` completa se introduce al pedir la contraseña.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" alt="Flujo de credencial solo SFTP: restricción de protocolo, fijación opcional a un espacio de trabajo, inicio con correo, puerto 2222 y lista de espacios permitidos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Limita la credencial a SFTP, sin restricciones incompatibles de carpeta o IP. Verifica después que puedes listar el espacio de trabajo previsto. <a class="workflow-map-full" href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sftp-restricted-key-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Crea restricciones compatibles

En **Perfil → Claves API**, crea una credencial específica y abre **Restricciones y caducidad**:

1. En **¿Cuál es su alcance? → Protocolos**, elige **Solo los que elija** y marca solo **SFTP**. El formulario indica que los protocolos no seleccionados rechazan la clave.
2. Usa **Espacio de trabajo** para fijarla a un espacio de trabajo si hace falta. SFTP lo admite y evita acceder a otros espacios de trabajo.
3. No elijas una **Carpeta** de referencia. Las credenciales limitadas a carpetas solo funcionan con WebDAV y la pasarela S3. SFTP las rechaza deliberadamente.
4. Deja **Rangos de IP permitidos** vacío. El formulario avisa **SFTP deja de funcionar con esta clave**: el servidor SFTP conecta a la API en tu nombre y no puede presentar tu dirección.
5. **Horas activas:** puedes aplicar una franja semanal a la credencial. Fuera de ella, la autenticación u operaciones se rechazan.
6. Elige **Solo lectura** para listar y descargar. Usa **Acceso completo** solo si necesitas subir, crear carpetas, renombrar, mover o borrar. El rol del espacio de trabajo aún puede impedir esas acciones.

Tu rol en cada espacio de trabajo visible debe permitir `access_sftp`. La página muestra **Tu rol no permite usar SFTP.** si el espacio actual lo rechaza. Un propietario o administrador debe cambiar el rol. Otra clave no evita ese permiso.

## Pasos

1. Desde un terminal, inicia la conexión `sftp` documentada:

   ```sh
   sftp -P 2222 your-email@example.com@sftp.dosya.dev
   ```

2. Introduce la clave de API `dos_…` al pedir la contraseña. No la pongas en el comando: el historial y la salida de procesos pueden revelarla.
3. En `sftp>`, ejecuta `ls` para ver las raíces permitidas por la credencial y tus pertenencias.
4. Entra en el espacio de trabajo fijado o previsto, lista una ruta conocida y descarga un archivo de prueba inocuo con `get`.
5. Si la clave tiene acceso completo y necesitas escribir, sube un archivo pequeño desechable con `put`, verifícalo en Archivos de dosya y bórralo después por una vía autorizada.

Para guardar un acceso directo de OpenSSH, usa:

```text
Host dosya
    HostName sftp.dosya.dev
    Port 2222
    User your-email@example.com
```

Después ejecuta `sftp dosya` e introduce la clave de API de forma interactiva.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Página general de integración SFTP de dosya con servidor sftp.dosya.dev, puerto 2222, usuario por correo y clave de API como contraseña." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa los valores SFTP exactos: servidor `sftp.dosya.dev`, puerto `2222`, correo del propietario de la clave como usuario y clave de API completa como contraseña. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resolución de problemas

- Un rechazo inmediato de contraseña puede indicar clave inválida o revocada, usuario distinto del correo del propietario, protocolo SFTP excluido, carpeta de referencia, restricción de IP o franja horaria inactiva.
- Cinco fallos de credenciales desde una dirección en **1 minuto** provocan un bloqueo temporal de IP de **15 minutos**. Corrige la credencial, sin seguir probando al azar.
- Si inicias sesión pero se rechaza una ruta de espacio de trabajo, queda fuera de la fijación de la clave, de tu restricción de pertenencia o no tiene permiso SFTP en el rol.
- Una clave de solo lectura conecta y descarga, pero no escribe. Conceder **Acceso completo** tampoco evita permisos de subida/eliminación ni bloqueos.
- dosya solo ofrece el subsistema SFTP. Rechaza canales de intérprete y ejecución remota: `ssh host command` no es una prueba de conectividad admitida.
- SFTP guarda inicios de sesión correctos en caché hasta **60 segundos**. La autorización de la API tiene cachés aparte. Ese plazo no es un máximo total para la revocación. Tras propagarse la invalidación, verifica el rechazo con una conexión nueva y una operación inocua. Las operaciones existentes también revisan el acceso al espacio de trabajo en puntos sensibles.

Revocar o dejar caducar esta clave de API detiene el acceso futuro. No borra archivos transferidos. Eliminar desde una sesión autorizada de acceso completo cambia la nube de verdad. La recuperación sigue la retención aplicable de dosya, si la hay.

## Resultado esperado

El cliente se autentica en `sftp.dosya.dev:2222`, lista solo espacios de trabajo permitidos por la fijación de la clave y el acceso actual del miembro, y permite solo acciones autorizadas por el ámbito de la clave de API y el rol.

## Guías relacionadas

- [Conecta por WebDAV](/integrations/webdav)
- [Restringe el acceso por protocolo](/developers/api-key-protocols)
