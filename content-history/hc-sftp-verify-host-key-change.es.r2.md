---
{
  "articleId": "hc-sftp-verify-host-key-change",
  "locale": "es",
  "revision": 2,
  "title": "Verifica un cambio de clave del servidor SFTP",
  "summary": "Si la clave del servidor SFTP ha cambiado, compara la huella nueva con la que publicamos. Sustituye la clave guardada solo si coincide exactamente y vuelve a conectarte.",
  "category": "integrations",
  "articleSlug": "sftp-verify-host-key-change",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Código revisado en local el 14/10/2026: apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/status/src/probes/sftp.ts y apps/help/src/content/articles/sftp-connect.md. No se probó una renovación real. La huella de la clave del servidor de producción (sftp.dosya.dev puerto 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) se comprobó el 11/12/2026 con ssh-keyscan contra la pasarela de producción y coincide con el archivo de clave de la pasarela.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "verificar cambio de clave del servidor SFTP",
    "fiabilidad de conexión SFTP",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "980b0e32f2559aa853cd44dca9a9b60645a7247577a174ac5836c25129525b6f"
}
---
**REMOTE HOST IDENTIFICATION HAS CHANGED!** indica que la clave presentada difiere de la guardada para ese servidor y puerto. Puede deberse a una renovación legítima, un alias desfasado o una conexión al servidor equivocado. También puede indicar una interceptación. No borres el registro guardado hasta que la huella nueva coincida con el valor que publicamos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" alt="Cuatro pasos: cancela la sesión con la clave cambiada, comprueba el punto de conexión, compara cada carácter con la huella publicada y sustituye solo el registro verificado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: cancela la sesión con la clave cambiada, comprueba el punto de conexión, compara cada carácter con la huella publicada y sustituye solo el registro verificado. <a class="workflow-map-full" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El destino documentado de dosya es `sftp.dosya.dev`, puerto `2222`, con una clave del servidor ED25519 cuya huella es `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Publicamos este valor en el centro de ayuda y en nuestro documento técnico de seguridad. Si algún día cambiamos la clave, ambos lo anunciarán con antelación. En puertos no estándar, los registros de servidores conocidos suelen identificar nombre y puerto juntos. Confirma qué entrada cuestiona el cliente.

## Pasos

1. Cancela la conexión antes de enviar la clave de API como contraseña para autenticarte con el correo de la cuenta. Guarda el aviso, algoritmo y huella presentados, servidor, puerto, versión del cliente y hora.
2. Revisa el sitio guardado: alias, IP directas, proxies o puerto 22. Es más seguro corregir un punto de conexión erróneo que cambiar la confianza del servidor equivocado.
3. Compara carácter por carácter la huella nueva con el valor publicado: ED25519, `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Para ver qué clave te llega por tu red, ejecuta `ssh-keyscan -p 2222 -t ed25519 sftp.dosya.dev | ssh-keygen -lf -`. El escaneo por sí solo no prueba nada; la comparación, sí.
4. Si no coincide con el valor publicado, aunque solo cambie un carácter o el tipo de clave, la comprobación falla. Conserva el registro de confianza antiguo, mantén la conexión cerrada, no envíes la clave de API y escribe a security@dosya.dev con la huella que viste, la hora y la red que usabas.
5. Solo si el valor nuevo coincide con la huella publicada, quita o sustituye la entrada única de `sftp.dosya.dev:2222` con el gestor de claves del servidor del cliente. No vacíes toda la base de servidores conocidos ni actives la confianza automática.
6. Vuelve a conectar. Verifica que el aviso muestra la clave confirmada, autentícate con la clave de API dedicada y lista el espacio de trabajo en solo lectura. Informa de inmediato de un segundo cambio.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Página SFTP de dosya con el punto de conexión documentado, puerto 2222, que se comprueba antes de cambiar la clave guardada del servidor." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Página SFTP de dosya con el punto de conexión documentado, puerto 2222, que se comprueba antes de cambiar la clave guardada del servidor. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Cambiar el registro de clave del servidor SSH no afecta a la validez, el ámbito, el espacio de trabajo fijado ni los permisos del rol de la clave de API. Revocar esta tampoco actualiza la confianza SSH. Son comprobaciones de identidad independientes.

No nos envíes el secreto `dos_…`, la configuración completa del cliente ni la base privada de servidores conocidos. Para investigar una discrepancia, bastan las huellas públicas anterior y nueva, el algoritmo, el punto de conexión, la fecha y hora, la red y el nombre del cliente.

## Resultado esperado

El registro de confianza solo cambia si la huella nueva coincide con el valor publicado en este centro de ayuda. La conexión siguiente llega a `sftp.dosya.dev:2222`, presenta la clave verificada y completa un listado inocuo del espacio de trabajo.

## Guías relacionadas

- [Conecta un cliente SFTP](/integrations/sftp-connect)
- [Resuelve problemas SFTP](/troubleshooting/sftp)
