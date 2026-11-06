---
{
  "articleId": "hc-sftp-fix-restricted-folder",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve el acceso SFTP a una carpeta restringida",
  "summary": "Diagnostica una restricción SFTP, distingue espacios de trabajo fijados de carpetas de referencia no admitidas y recupera el acceso sin volver a ampliar la clave.",
  "category": "integrations",
  "articleSlug": "sftp-fix-restricted-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuente revisada localmente el 14/10/2026 frente a apps/web/src/pages/integrations/sftp.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/lib/access/anchor.ts, apps/ftp-server/src/api.ts, apps/ftp-server/src/access.ts y apps/ftp-server/src/vfs.ts. No se cambió ninguna restricción de producción.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "resolver acceso SFTP a carpeta restringida",
    "fiabilidad de conexión SFTP",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "3a4e8f6d573511e404c30e29b636ad0fc5c0fb18f7279e69a5ca4a11734d7494"
}
---
SFTP no admite credenciales de dosya limitadas a una carpeta. Rechaza deliberadamente su autenticación porque la pasarela no puede aplicar ese límite. Sí respeta la fijación a un espacio de trabajo, la pertenencia actual, la decisión `access_sftp` del rol y sus permisos habituales sobre archivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" alt="Cuatro pasos: revisa las restricciones de la clave, detecta una carpeta de referencia incompatible, crea una clave SFTP fijada a un espacio de trabajo y prueba la ruta prevista." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: revisa las restricciones de la clave, detecta una carpeta de referencia incompatible, crea una clave SFTP fijada a un espacio de trabajo y prueba la ruta prevista. <a class="workflow-map-full" href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-fix-restricted-folder-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Esta distinción evita una solución peligrosa: quitar todas las restricciones para iniciar sesión expondría más espacios de trabajo de los necesarios. Sustituye solo la parte incompatible de la credencial y limita al mínimo la selección del protocolo SFTP, caducidad, horas activas, ámbito y alcance en espacios de trabajo.

## Pasos

1. Abre **Perfil → Claves API**, busca la credencial del cliente que falla y despliega su configuración. Anota **Permiso**, **Protocolos**, **Alcance**, caducidad, horas activas y prefijo de la clave sin revelar el secreto.
2. Si **Alcance** indica una carpeta, deja de reintentar por SFTP. El formulario indica que esa restricción funciona con WebDAV o la pasarela S3. SFTP la rechaza en vez de ignorarla.
3. Crea otra clave para el mismo cliente. Incluye **SFTP**, fíjala al **Espacio de trabajo** necesario, deja **Carpeta** sin asignar y **Rangos de IP permitidos** vacío: la pasarela no puede reenviar la dirección original del cliente.
4. Elige **Solo lectura** para listar y descargar o **Acceso completo** para escribir. Guarda el secreto que se muestra una sola vez. Confirma que el rol del usuario en ese espacio de trabajo permite SFTP y la acción prevista sobre archivos.
5. Sustituye la contraseña del cliente, conservando `sftp.dosya.dev`, puerto `2222` y el correo exacto de la cuenta. Conecta en `/`: el servidor lista raíces de espacios de trabajo permitidos, no una carpeta de referencia.
6. Entra en el espacio de trabajo fijado y lista la carpeta de destino. Prueba a leer un archivo conocido o a escribir un archivo de prueba no vacío. Si funciona, revoca la clave incompatible anterior para impedir su reutilización por WebDAV o S3.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Página general de SFTP de dosya con Get API Key y las etapas de conexión por el puerto 2222 tras sustituir una credencial incompatible." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Página general de SFTP de dosya con Get API Key y las etapas de conexión por el puerto 2222 tras sustituir una credencial incompatible. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Permission denied** en la ruta de un espacio de trabajo indica que el rol o la clave no pueden usarlo. **No such file or directory** indica que el segmento no existe en el árbol visible. Los nombres y slugs de espacios de trabajo distinguen mayúsculas. Mover o renombrar una carpeta puede invalidar un marcador antiguo del cliente aunque la clave sea correcta.

La nueva clave limita el acceso al espacio de trabajo elegido, no a una subcarpeta. Si necesitas un límite estricto por carpeta, usa WebDAV con una carpeta de referencia. SFTP no ofrece ese límite.

## Resultado esperado

La nueva clave se autentica por SFTP, `/` muestra solo los espacios de trabajo permitidos y la ruta prevista funciona dentro del correspondiente. La credencial SFTP no conserva una carpeta de referencia ni una lista de IP permitidas no admitidas.

## Guías relacionadas

- [Conecta un cliente SFTP](/integrations/sftp-connect)
- [Resuelve problemas de SFTP](/troubleshooting/sftp)
