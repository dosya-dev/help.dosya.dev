---
{
  "articleId": "hc-sftp-resolve-authentication-failure",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve un error de autenticación SFTP",
  "summary": "Corrige los errores de contraseña SFTP de dosya: revisa el correo exacto, las restricciones de la clave de API, los bloqueos temporales de IP y la autenticación solo con contraseña.",
  "category": "integrations",
  "articleSlug": "sftp-resolve-authentication-failure",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuentes revisadas localmente el 14/10/2026 frente a apps/web/src/pages/integrations/sftp.tsx, apps/web/src/lib/integrations.ts, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/api.ts y apps/ftp-server/src/config.ts. No se intentó autenticar en producción.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "resolver error de autenticación SFTP",
    "fiabilidad de conexión SFTP",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "169157ae947c6e5462c3656e39f82db9de52734e9550ead525dba725d5607647"
}
---
SFTP de dosya solo admite autenticación con contraseña: el usuario debe ser exactamente el correo del propietario de la clave de API y la contraseña, el valor completo que empieza por `dos_`. Se rechazan la contraseña de cuenta, una clave privada SSH, el método de clave pública, el nombre del espacio de trabajo o el correo de otro miembro.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" alt="Cuatro pasos: comprueba la autenticación SFTP con contraseña, usa el correo exacto del propietario de la clave, quita restricciones incompatibles y espera a que pase el bloqueo de 15 minutos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: comprueba la autenticación SFTP con contraseña, usa el correo exacto del propietario de la clave, quita restricciones incompatibles y espera a que pase el bloqueo de 15 minutos. <a class="workflow-map-full" href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-resolve-authentication-failure-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Distingue un error de inicio de sesión de un rechazo posterior de ruta. Puedes autenticarte y aun así no ver un espacio de trabajo o recibir **Permission denied** si tu rol no permite SFTP. Cambiar de cliente no evita las restricciones del espacio de trabajo.

## Pasos

1. Verifica que el perfil usa SFTP en `sftp.dosya.dev`, puerto `2222`, autenticación con contraseña y sin exigir solo clave pública SSH. El puerto 22 y el protocolo FTP quedan fuera de este servicio.
2. En **Perfil → Claves API**, identifica la clave por nombre o prefijo visible. Confirma que no ha caducado ni está revocada y escribe el correo del propietario con las mismas mayúsculas y minúsculas que devuelve dosya para esa clave.
3. Despliega las restricciones. **Protocolos** debe incluir SFTP. Una referencia de **Carpeta** o un valor no vacío en **Rangos de IP permitidos** hace que la credencial sea incompatible. Si está limitada a un espacio de trabajo, debe ser el que quieras usar.
4. Revisa horas activas y condiciones de uso. Confirma que el secreto es el valor completo `dos_…` mostrado una sola vez, no el prefijo oculto posterior. Nunca muestres la clave en los argumentos del terminal ni en los registros de diagnóstico.
5. Deja de probar tras varios errores. Cinco rechazos de credenciales desde una dirección en un minuto bloquean esa IP 15 minutos. Corrige el perfil y espera todo el intervalo.
6. Reconecta una vez. Si accedes, ejecuta `ls` y entra en el espacio de trabajo. Si falla de nuevo, anota la hora y si el cliente indicó tiempo de espera agotado o contraseña rechazada. Revoca y recrea la clave dedicada en vez de seguir probando.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Página SFTP de dosya con Get API Key seguido del comando de conexión correo-servidor en el puerto 2222." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Página SFTP de dosya con Get API Key seguido del comando de conexión correo-servidor en el puerto 2222. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El servidor finaliza los intentos que no completan la autenticación en 30 segundos. Un tiempo de espera agotado del servidor o un 5xx aún puede rechazar la sesión, pero estos errores de disponibilidad no cuentan como credenciales erróneas. Otro intento posterior puede funcionar. Las respuestas API 401 y 403 por clave incompatible sí cuentan para el bloqueo de la dirección.

Tras acceder, **access to that workspace is not permitted for this credential** indica que ha fallado la pertenencia o `access_sftp`. Pide al propietario o administrador que corrija el rol en vez de ampliar otra clave de API no relacionada.

## Resultado esperado

Una conexión corregida se autentica con el correo y la clave de API exactos y lista los espacios de trabajo permitidos por la clave y el rol. Si aún no puedes autenticarte, las pruebas recogidas distinguen rechazo de credenciales, bloqueo temporal y tiempo de espera agotado del servicio sin exponer el secreto.

## Guías relacionadas

- [Conecta un cliente SFTP](/integrations/sftp-connect)
- [Resuelve problemas de SFTP](/troubleshooting/sftp)
