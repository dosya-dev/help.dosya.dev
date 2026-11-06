---
{
  "articleId": "hc-sftp-verify-host-key-change",
  "locale": "es",
  "revision": 1,
  "title": "Verifica un cambio de clave del servidor SFTP",
  "summary": "Verifica el cambio de clave del servidor SFTP por un canal de dosya de confianza. Sustituye la guardada solo si coincide exactamente y vuelve a conectarte.",
  "category": "integrations",
  "articleSlug": "sftp-verify-host-key-change",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/status/src/probes/sftp.ts y apps/help/src/content/articles/sftp-connect.md. No se verificaron la huella de producción ni una renovación real.",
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
  "sourceRevision": 5,
  "sourceHash": "5a36b9186a8c80a0cc4eb602eca9131636303a4e93388df054ade725335abafb"
}
---
**REMOTE HOST IDENTIFICATION HAS CHANGED!** indica que la clave presentada difiere de la guardada para ese servidor y puerto. Puede deberse a una renovación legítima, un alias desfasado o una conexión al servidor equivocado. También puede indicar una interceptación. No borres el registro guardado hasta que una comparación de confianza explique el cambio.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" alt="Cuatro pasos: cancela la sesión con clave cambiada, pide aparte la huella de producción, compara cada carácter y sustituye solo el registro verificado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: cancela la sesión con clave cambiada, pide aparte la huella de producción, compara cada carácter y sustituye solo el registro verificado. <a class="workflow-map-full" href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-verify-host-key-change-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El destino documentado de dosya es `sftp.dosya.dev`, puerto `2222`. En puertos no estándar, los registros de servidores conocidos suelen identificar nombre y puerto juntos. Confirma qué entrada cuestiona el cliente. El repositorio guarda configuración de arranque, pero no una huella de producción certificada.

## Pasos

1. Cancela la conexión antes de enviar la clave de API como contraseña para autenticarte con el correo de la cuenta. Guarda el aviso, algoritmo y huella presentados, servidor, puerto, versión del cliente y hora.
2. Revisa el sitio guardado: alias, IP directas, proxies o puerto 22. Es más seguro corregir un punto de conexión erróneo que cambiar la confianza del servidor equivocado.
3. Pide la huella de producción actual a soporte de dosya o a tu administrador por un canal aparte de esta conexión SFTP. Pregunta si hubo una renovación prevista y qué tipo de clave debería presentarse.
4. Compara carácter por carácter la huella de confianza y el valor nuevo. Otro algoritmo o un carácter cambiado significa que no se supera la prueba. Mantén el registro de confianza antiguo y la conexión cerrada.
5. Solo si coincide exactamente, quita o sustituye la entrada única de `sftp.dosya.dev:2222` con el gestor de claves del servidor del cliente. No vacíes toda la base de servidores conocidos ni actives la confianza automática.
6. Vuelve a conectar. Verifica que el aviso muestra la clave confirmada, autentícate con la clave de API dedicada y lista el espacio de trabajo en solo lectura. Informa de inmediato de un segundo cambio.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Página SFTP de dosya con el punto de conexión documentado, puerto 2222, que se comprueba antes de cambiar la clave guardada del servidor." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Página SFTP de dosya con el punto de conexión documentado, puerto 2222, que se comprueba antes de cambiar la clave guardada del servidor. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Cambiar el registro de clave del servidor SSH no afecta a la validez, el ámbito, el espacio de trabajo fijado ni los permisos del rol de la clave de API. Revocar esta tampoco actualiza la confianza SSH. Son comprobaciones de identidad independientes.

No envíes a soporte el secreto `dos_…`, la configuración completa del cliente ni la base privada de servidores conocidos. Para verificarlo, bastan las huellas públicas anterior y nueva, el algoritmo, el punto de conexión, la fecha y hora y el nombre del cliente.

## Resultado esperado

El registro de confianza solo cambia si la huella nueva coincide con un valor de dosya confirmado aparte. La conexión siguiente llega a `sftp.dosya.dev:2222`, presenta la clave verificada y completa un listado inocuo del espacio de trabajo.

## Guías relacionadas

- [Conecta un cliente SFTP](/integrations/sftp-connect)
- [Resuelve problemas SFTP](/troubleshooting/sftp)
