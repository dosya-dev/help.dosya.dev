---
{
  "articleId": "hc-sftp-host-key-warning",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve un aviso de clave del servidor SFTP",
  "summary": "Detente ante un aviso de clave del servidor SFTP. Verifica la huella por un canal de dosya de confianza y conecta sin omitir la comprobación de identidad SSH.",
  "category": "integrations",
  "articleSlug": "sftp-host-key-warning",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/web/src/lib/integrations.ts, apps/ftp-server/src/sftp.ts, apps/ftp-server/src/config.ts, apps/help/src/content/articles/sftp-connect.md y apps/status/src/probes/sftp.ts. No había una huella certificada de producción ni un aviso real de clave del servidor disponibles en local.",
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
  "sourceRevision": 5,
  "sourceHash": "d918ae14151998b6d8bec0d6023d37ed9aa92e85406bcd9dc27685deb539f482"
}
---
Un aviso de clave del servidor SSH se refiere a la identidad del servidor, no a tu contraseña ni a tu clave de API de dosya. Detente antes de autenticarte si es inesperado, indica otro host o puerto, o avisa de que cambió la clave guardada. Renovar la credencial `dos_…` no resuelve una discrepancia de clave del servidor.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" alt="Cuatro pasos: cancela ante el aviso de clave del servidor, confirma el punto de conexión de dosya, obtén la huella de confianza por separado y acepta solo si coincide exactamente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: cancela ante el aviso de clave del servidor, confirma el punto de conexión de dosya, obtén la huella de confianza por separado y acepta solo si coincide exactamente. <a class="workflow-map-full" href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-host-key-warning-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El destino de conexión de producción de la aplicación es `sftp.dosya.dev`, puerto `2222`. El servidor carga su clave al arrancar, pero el repositorio no incluye una huella certificada de producción que esta guía pueda publicar. `ssh-keyscan` obtiene la clave presentada en la misma ruta de red. Por sí solo, no prueba que pertenezca a dosya.

## Pasos

1. Cancela sin aceptar la clave mostrada ni introducir la clave de API que usas como contraseña. Conserva host, puerto, algoritmo, huella, nombre del cliente y hora exactos del aviso.
2. Confirma que el sitio guardado apunta a `sftp.dosya.dev:2222`. Un aviso del puerto 22, una IP directa, host de proxy, FTP o FTPS no corresponde al punto de conexión SFTP documentado de dosya.
3. Determina si es la primera conexión, un dispositivo nuevo sin registro de confianza o **REMOTE HOST IDENTIFICATION HAS CHANGED!** para un registro existente. Trata el cambio de clave como un riesgo mayor.
4. Obtén la huella actual de soporte de dosya o de un administrador por un canal de confianza aparte. Compara cada carácter y el tipo de clave. El propio aviso no sirve como origen de confirmación.
5. Si coinciden, acepta la clave en el cliente original y sigue con la autenticación por contraseña. Si difieren o no hay un valor de confianza, mantén cerrada la conexión y envía los datos no secretos recogidos a soporte.
6. Tras aceptar, conecta con el correo exacto de la cuenta y la clave de API exclusiva. Lista el espacio de trabajo deseado y haz una prueba de solo lectura. Nunca actives permanentemente «aceptar cualquier clave del servidor» ni uses `StrictHostKeyChecking=no` para sortearlo.

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="Vista general SFTP de dosya: comando de consola del puerto 2222, cuyo host y puerto deben coincidir con el aviso de clave del servidor." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vista general SFTP de dosya: comando de consola del puerto 2222, cuyo host y puerto deben coincidir con el aviso de clave del servidor. <a href="/screenshots/developer-sftp-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El primer aviso puede ser normal porque el cliente aún no tiene registro de confianza. Un cambio de clave también puede deberse a una renovación legítima del servidor. Borrar el registro anterior sin verificarlo de forma independiente elimina la protección del aviso. Tanto una interceptación de red como una conexión al host guardado equivocado producen el mismo síntoma. El aviso por sí solo no los distingue.

No pegues claves de API, archivos de servidores guardados ni registros de depuración completos en una solicitud de soporte pública. Bastan host, puerto, algoritmo, huella, fecha y hora y versión del cliente para verificar la identidad.

## Resultado esperado

El cliente guarda la clave del servidor solo si una huella obtenida de forma independiente coincide con la mostrada. Después se autentica en `sftp.dosya.dev:2222`. Si no coincide, la sesión sigue cerrada y no se envían credenciales.

## Guías relacionadas

- [Conecta un cliente SFTP](/integrations/sftp-connect)
- [Conecta por SFTP con una clave restringida](/integrations/sftp-restricted-key)
