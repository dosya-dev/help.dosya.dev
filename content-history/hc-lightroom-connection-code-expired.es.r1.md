---
{
  "articleId": "hc-lightroom-connection-code-expired",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve la caducidad del código de conexión de Lightroom",
  "summary": "Sustituye la solicitud caducada de Lightroom por un código nuevo que caduca en diez minutos, apruébalo una vez y verifica la nueva conexión al espacio de trabajo.",
  "category": "integrations",
  "articleSlug": "lightroom-connection-code-expired",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/api/src/lib/lightroom/connect.ts, apps/api/src/pages/api/lightroom/connect/poll.ts, apps/web/src/pages/connect/lightroom.tsx el 14/10/2026. No se consultó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "código de conexión Lightroom caducado",
    "resolver conexión y publicación Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "2a1d888e83da4c5690a8d44eab3a99736dd346805f908f6cbd30ff8dc4d3e128"
}
---
Cada solicitud de conexión de Lightroom caduca a los 600 segundos. Una solicitud caducada, denegada o ya consumida es definitiva: el complemento no puede ampliarla y el navegador indica empezar de nuevo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" alt="Cuatro pasos para la conexión de Lightroom: cierra la solicitud caducada, cuyo código ya no sirve. Comprueba el nuevo código del navegador e ignora las pestañas anteriores. Espera a Connected to dosya sin reutilizar una solicitud consumida. Ejecuta Check connection tras aprobar y confirma la nueva credencial del espacio de trabajo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza en «Cierra la solicitud caducada, cuyo código ya no sirve» y termina en «Ejecuta Check connection tras aprobar y confirma la nueva credencial del espacio de trabajo». <a class="workflow-map-full" href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-code-expired-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Cierra el diálogo de progreso fallido cuando Lightroom indique `The connection request expired. Start again.` Una pestaña anterior puede mostrar **Esta solicitud ha caducado.**
2. Vuelve a **File > Plug-in Manager > dosya.dev** y elige **Connect...** para crear otro token de solicitud y otro código de ocho caracteres.
3. Espera a la pestaña nueva y comprueba que su código coincide con el nuevo diálogo de Lightroom. No apruebes la pestaña anterior aunque siga abierta.
4. Selecciona el espacio de trabajo deseado en **Publicar galerías en el espacio de trabajo** y elige **Permitir** antes de que terminen los nuevos 10 minutos.
5. Deja que Lightroom consulte hasta ver **Connected to dosya**. `This connection request was already used. Start again.` significa que otra consulta ya consumió la solicitud.
6. Ejecuta **Check connection** y confirma usuario y espacio de trabajo. Si la aprobación falla por el límite de claves de API, revoca una sin usar en **Settings > API keys** y crea otra solicitud.

**Otros mensajes definitivos.** `The connection was declined in the browser.` aparece tras **Denegar**. `Canceled.` significa que se canceló el diálogo de progreso de Lightroom. Ninguno de estos resultados guarda una clave utilizable.

**Errores temporales.** Un error de red o servidor durante las consultas no descarta la solicitud de inmediato. Se sigue consultando hasta su caducidad. Pulsar **Connect...** repetidamente crea más solicitudes activas y facilita aprobar el código equivocado.

## Resultado esperado

Solo se aprueba y consume la nueva solicitud. Lightroom guarda la clave emitida y **Check connection** indica el espacio de trabajo elegido sin error de caducidad.

## Guías relacionadas

- [Conecta Lightroom](/integrations/lightroom-connect-catalog)
- [Publica una galería de Lightroom](/integrations/lightroom-publish-gallery)
