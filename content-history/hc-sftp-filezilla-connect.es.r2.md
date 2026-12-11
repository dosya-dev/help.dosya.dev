---
{
  "articleId": "hc-sftp-filezilla-connect",
  "locale": "es",
  "revision": 2,
  "title": "Conecta FileZilla a dosya por SFTP",
  "summary": "Conecta FileZilla por SFTP a dosya en el puerto 2222, usa una clave de API como contraseña, verifica la clave del servidor SSH y abre el espacio de trabajo permitido con seguridad.",
  "category": "integrations",
  "articleSlug": "sftp-filezilla-connect",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Código revisado en local el 14/10/2026: apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/ftp-server/src/sftp.ts y apps/ftp-server/src/access.ts. No se ha probado con FileZilla. La huella de la clave del servidor de producción (sftp.dosya.dev puerto 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) se comprobó el 11/12/2026 con ssh-keyscan contra la pasarela de producción y coincide con el archivo de clave de la pasarela.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "conectar FileZilla por SFTP",
    "operaciones de clientes SFTP",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "2ee03dfa329f73a4c779aee6367c3230f3a93482685080744a2ccf552c10a9f2"
}
---
FileZilla debe usar **SFTP - SSH File Transfer Protocol**, no FTP ni FTPS. dosya escucha en `sftp.dosya.dev:2222`. Usa el correo exacto del propietario de la clave de API y pon la clave `dos_…` completa en el campo de contraseña. No se admiten el inicio de sesión con clave pública SSH ni una consola interactiva.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" alt="Cuatro pasos: crea el sitio de FileZilla en el puerto 2222, comprueba la clave del servidor SSH, abre un espacio de trabajo permitido y transfiere una muestra inocua." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: crea el sitio de FileZilla en el puerto 2222, comprueba la clave del servidor SSH, abre un espacio de trabajo permitido y transfiere una muestra inocua. <a class="workflow-map-full" href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-filezilla-connect-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Crea una credencial dedicada en **Perfil → Claves API → Crear clave API**. Elige **Solo lectura** para explorar y descargar, o **Acceso completo** si FileZilla debe subir, renombrar, mover o borrar. Incluye **SFTP** en los protocolos. Se admite fijar un espacio de trabajo, pero una carpeta de referencia o restricción de IP permitidas impide usar la clave en esta pasarela.

## Pasos

1. En FileZilla, abre **File → Site Manager**, elige **New site** y fija **Protocol** en **SFTP - SSH File Transfer Protocol**.
2. Introduce **Host** `sftp.dosya.dev` y **Port** `2222`. Usa inicio de sesión por contraseña, pon el correo exacto del propietario de la clave en **User** y no incluyas la clave en nombre ni comentarios del sitio.
3. Conecta y examina el aviso de clave del servidor SSH antes de enviar la contraseña. Debe indicar `sftp.dosya.dev` en el puerto `2222`, tipo de clave ED25519 y la huella SHA256 `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Publicamos este valor en el centro de ayuda y en nuestro documento técnico de seguridad, canales independientes de la propia conexión SSH.
4. Compara la huella carácter por carácter. Solo si coincide, acepta y guarda la clave del servidor. Después introduce la clave de API completa como contraseña. Si no coincide, cancela, no envíes la clave de API y escribe a security@dosya.dev con la huella que viste, la hora y la red que usabas.
5. En el panel remoto, abre un espacio de trabajo mostrado en `/` y lista una carpeta conocida. Si el rol no tiene `access_sftp`, se oculta o rechaza el espacio aunque se autentique correctamente.
6. Descarga un archivo inocuo conocido o sube una muestra no vacía con nombre único si clave y rol lo permiten. Verifica nombre y tamaño en bytes en **Archivos** de dosya antes de guardar el sitio para uso habitual.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Página de SFTP de dosya que admite FileZilla y muestra el comando de conexión por el puerto 2222." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Página de SFTP de dosya que admite FileZilla y muestra el comando de conexión por el puerto 2222. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Si FileZilla rechaza la autenticación, confirma SFTP en vez de FTP, mayúsculas del correo y clave completa. Revisa caducidad, horario, protocolo, espacio de trabajo fijado y condiciones incompatibles de carpeta o IP. Cinco credenciales rechazadas de una dirección en un minuto causan un bloqueo temporal de 15 minutos. Corrige el perfil antes de reintentar.

Si abre el listado pero rechaza escrituras, suele indicar **Solo lectura**, rol sin permiso para subir, bloqueo de contenido o rechazo de políticas o cuota. La subida SFTP se guarda al cerrar el archivo con CLOSE. Mantén FileZilla abierto hasta ver el resultado final de la cola.

## Resultado esperado

FileZilla se autentica con la clave de API dedicada. El panel remoto muestra solo espacios permitidos por pertenencia actual y acceso SFTP del rol. La prueba termina con bytes coincidentes.

## Guías relacionadas

- [Conecta un cliente SFTP](/integrations/sftp-connect)
- [Conecta por SFTP con una clave restringida](/integrations/sftp-restricted-key)
