---
{
  "articleId": "hc-lightroom-connection-browser-not-open",
  "locale": "es",
  "revision": 1,
  "title": "Soluciona el fallo al abrir la página de conexión de Lightroom",
  "summary": "Si Lightroom no abre el navegador, construye la URL oficial con el código, completa la aprobación y deja abierto el diálogo que espera la respuesta.",
  "category": "integrations",
  "articleSlug": "lightroom-connection-browser-not-open",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión frente a apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/lightroom/dosya.lrdevplugin/DosyaHttp.lua, apps/api/src/lib/lightroom/connect.ts y apps/web/src/pages/connect/lightroom.tsx el 14/10/2026. No se consultó el comportamiento de producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "navegador de conexión de Lightroom no se abre",
    "problemas de conexión y publicación de Lightroom",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "96c1700a94fcbed6450973fe3cd5ccc67410a57633f5a3f6363029773ba5e5ca"
}
---
Lightroom pide al sistema operativo abrir la URL de aprobación. Si falla, el complemento no muestra la URL ni ofrece copiarla. El diálogo sí muestra el código: puedes reconstruir la ruta oficial sin cancelar la solicitud activa.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" alt="Cuatro pasos en Lightroom: deja abierto el diálogo de conexión y copia su código XXXX-XXXX a mano. Inicia sesión en la ruta oficial sin perder el valor code. Vuelve al diálogo y espera Connected to dosya. Si caduca tras diez minutos, inicia otra solicitud sin reutilizar el código." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por «Deja abierto el diálogo y copia su código XXXX-XXXX a mano» y termina con «Si caduca tras diez minutos, inicia otra solicitud sin reutilizar el código». <a class="workflow-map-full" href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Deja abierto **Connect to dosya** y copia a mano el código `XXXX-XXXX`. Cancelar detiene la consulta local, aunque la solicitud siga pendiente en el servidor.
2. Abre un navegador actualizado e introduce `https://app.dosya.dev/connect/lightroom?code=XXXX-XXXX`. Sustituye el marcador por el código exacto de Lightroom.
3. Inicia sesión con una sesión normal del titular de la cuenta. Si la página dice que la solicitud está incompleta, revisa `code=`: conserva el guion o introduce los mismos ocho caracteres.
4. Compara el código grande del navegador con Lightroom, elige el espacio de trabajo necesario y pulsa **Permitir** solo si el dispositivo es tu ordenador con Lightroom Classic.
5. Vuelve a Lightroom sin cerrar el diálogo de progreso. El complemento consulta cada 3 segundos y debe mostrar **Connected to dosya** al recibir la clave mostrada una vez.
6. Si pasan 10 minutos, inicia otro proceso con **Connect...**. Una URL caducada no se reactiva ni debes reutilizar su código.

**Por qué puede no abrirse el navegador.** El complemento delega directamente en `LrHttp.openUrlInBrowser` de Lightroom. No tiene navegador interno ni llamada de retorno a Lightroom. Los problemas del navegador predeterminado o del manejador de URL del sistema quedan fuera del servicio de aprobación.

**No compartas la URL.** La página avisa de que, si alguien te envía el enlace, elijas **Denegar**. Comparar los códigos vincula la acción que iniciaste en local con la aprobación del navegador.

## Resultado esperado

La página introducida a mano acepta el código aún vigente. Lightroom recibe la aprobación antes de la caducidad y su sección de cuenta indica el espacio de trabajo elegido.

## Guías relacionadas

- [Conecta Lightroom](/integrations/lightroom-connect-catalog)
- [Publica una galería de Lightroom](/integrations/lightroom-publish-gallery)
