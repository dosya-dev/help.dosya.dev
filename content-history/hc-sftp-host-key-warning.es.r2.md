---
{
  "articleId": "hc-sftp-host-key-warning",
  "locale": "es",
  "revision": 2,
  "title": "Resuelve un aviso de clave del servidor SFTP",
  "summary": "Si tu cliente SFTP te avisa sobre la clave del servidor, detente. Compara la huella con el valor que publicamos y conéctate sin saltarte la comprobación de identidad SSH.",
  "category": "integrations",
  "articleSlug": "sftp-host-key-warning",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Código revisado localmente el 14/10/2026 con apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/help/src/content/articles/sftp-connect.md y apps/status/src/probes/sftp.ts. No se ha reproducido un aviso real de clave del servidor en ningún cliente. La huella de la clave del servidor de producción (sftp.dosya.dev puerto 2222, ED25519, SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw) se comprobó el 11/12/2026 con ssh-keyscan contra la pasarela de producción y coincide con el archivo de clave de la pasarela.",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-restricted-key"
  ],
  "keywords": [
    "aviso de clave del servidor SFTP",
    "operaciones de clientes SFTP",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "3048475d536d0fa83243a0f407c747bfbce6d1bb82e8c196f19d1c40cebe0a5c"
}
---
Un aviso de clave del servidor SSH se refiere a la identidad del servidor, no a tu contraseña ni a tu clave de API de dosya. Detente antes de autenticarte si es inesperado, indica otro host o puerto, o avisa de que cambió la clave guardada. Renovar la credencial `dos_…` no resuelve una discrepancia de clave del servidor.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" alt="Cuatro pasos: cancela ante el aviso de clave del servidor, confirma el punto de conexión de dosya, compara la huella con el valor publicado y acepta solo si coincide exactamente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: cancela ante el aviso de clave del servidor, confirma el punto de conexión de dosya, compara la huella con el valor publicado y acepta solo si coincide exactamente. <a class="workflow-map-full" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El destino de conexión de producción de la aplicación es `sftp.dosya.dev`, puerto `2222`. Ese destino usa una clave del servidor ED25519 con la huella `SHA256:on10rX3hp/rGeg5i9oZ6OUb5+mPgMKmvT/oH1U1k5Mw`. Publicamos este valor en el centro de ayuda por HTTPS y en nuestro documento técnico de seguridad, un canal independiente de la conexión SSH. El comando `ssh-keyscan -p 2222 -t ed25519 sftp.dosya.dev | ssh-keygen -lf -` muestra la clave que te llega por tu red. Por sí solo no prueba que sea de dosya; compararla con el valor publicado, sí.

## Pasos

1. Cancela sin aceptar la clave mostrada ni introducir la clave de API que usas como contraseña. Conserva host, puerto, algoritmo, huella, nombre del cliente y hora exactos del aviso.
2. Confirma que el sitio guardado apunta a `sftp.dosya.dev:2222`. Un aviso del puerto 22, una IP directa, host de proxy, FTP o FTPS no corresponde al punto de conexión SFTP documentado de dosya.
3. Determina si es la primera conexión, un dispositivo nuevo sin registro de confianza o **REMOTE HOST IDENTIFICATION HAS CHANGED!** para un registro existente. Trata el cambio de clave como un riesgo mayor.
4. Compara carácter por carácter la huella mostrada, y también el tipo de clave, con el valor publicado arriba. OpenSSH la muestra en este mismo formato `SHA256:`. El aviso en sí no sirve para confirmar nada.
5. Si coinciden, acepta la clave en el cliente original y sigue con la autenticación por contraseña. Si difieren, mantén cerrada la conexión, no envíes la clave de API y escribe a security@dosya.dev con la huella que viste, la hora y la red que usabas. Si algún día cambiamos la clave, el centro de ayuda y el documento técnico de seguridad lo anunciarán con antelación.
6. Tras aceptar, conecta con el correo exacto de la cuenta y la clave de API exclusiva. Lista el espacio de trabajo deseado y haz una prueba de solo lectura. Nunca actives permanentemente «aceptar cualquier clave del servidor» ni uses `StrictHostKeyChecking=no` para sortearlo.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Vista general SFTP de dosya: comando de consola del puerto 2222, cuyo host y puerto deben coincidir con el aviso de clave del servidor." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vista general SFTP de dosya: comando de consola del puerto 2222, cuyo host y puerto deben coincidir con el aviso de clave del servidor. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El primer aviso puede ser normal porque el cliente aún no tiene registro de confianza. Un cambio de clave también puede deberse a una renovación legítima del servidor. Borrar el registro anterior sin verificarlo de forma independiente elimina la protección del aviso. Tanto una interceptación de red como una conexión al host guardado equivocado producen el mismo síntoma. El aviso por sí solo no los distingue.

No pegues claves de API, archivos de servidores guardados ni registros de depuración completos en un informe. Para verificar la identidad bastan el servidor, el puerto, el algoritmo, la huella, la fecha y hora, la red y la versión del cliente.

## Resultado esperado

El cliente guarda la clave del servidor solo si la huella mostrada coincide con el valor publicado en este centro de ayuda. Después se autentica en `sftp.dosya.dev:2222`. Si no coincide, la sesión sigue cerrada y no se envían credenciales.

## Guías relacionadas

- [Conecta un cliente SFTP](/integrations/sftp-connect)
- [Conecta por SFTP con una clave restringida](/integrations/sftp-restricted-key)
