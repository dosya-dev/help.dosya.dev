---
{
  "articleId": "hc-lightroom-connect-catalog",
  "locale": "es",
  "revision": 1,
  "title": "Conecta un catálogo de Lightroom a dosya",
  "summary": "Conecta Lightroom Classic con una solicitud que caduca en diez minutos. Verifica el código de ocho caracteres en el navegador, elige un espacio de trabajo y confirma la cuenta guardada.",
  "category": "integrations",
  "articleSlug": "lightroom-connect-catalog",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/lightroom/dosya.lrdevplugin/DosyaUI.lua, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/api/src/lib/lightroom/connect.ts, apps/web/src/pages/connect/lightroom.tsx, apps/api/src/pages/api/lightroom/connect/decide.ts el 14/10/2026. No se consultó el comportamiento en producción. Esta revisión está pendiente de publicación.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "conectar catálogo de Lightroom",
    "configuración de Lightroom Classic",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "72158d6b91ddce90cdd97338383e5c21bf679d00ca98be42aaaee5e340d15b9e"
}
---
El complemento usa un flujo de código de dispositivo: Lightroom Classic no puede recibir una redirección del navegador. La solicitud dura 600 segundos y se consulta cada 3 segundos. La aprobación web crea una clave de API de acceso completo aparte para el espacio de trabajo elegido.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" alt="Cuatro pasos para conectar un catálogo de Lightroom a dosya: elige Connect en Plug-in Manager e inicia una solicitud de diez minutos. Inicia sesión como titular, sin suplantación ni clave. Mantén las consultas de Lightroom cada tres segundos. Lee Connected as y el espacio de trabajo. Ejecuta Check connection una vez." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por «Elige Connect en Plug-in Manager e inicia una solicitud de diez minutos» y termina en «Lee Connected as y el espacio de trabajo. Ejecuta Check connection una vez». <a class="workflow-map-full" href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En Lightroom Classic, abre **File > Plug-in Manager**, selecciona **dosya.dev** y elige **Connect...** en **dosya account**.
2. Deja abierto el diálogo de progreso **Connect to dosya**. Cambia a `Waiting for approval in your browser, code XXXX-XXXX` cuando dosya crea la solicitud.
3. En el navegador abierto, inicia sesión como titular de la cuenta. No puedes aprobar desde una sesión suplantada, con una clave de API ni si tienes acceso limitado a una carpeta.
4. Confirma que el código de ocho caracteres del navegador coincide exactamente con el de Lightroom. Elige **Publicar galerías en el espacio de trabajo** y **Permitir**. Usa **Denegar** si la solicitud no es tuya.
5. Espera mientras Lightroom comprueba la aprobación. Los errores temporales de red o servidor se reintentan hasta el plazo de 10 minutos. Una respuesta de límite de solicitudes aumenta el intervalo 2 segundos, hasta 30 segundos.
6. Confirma **Connected to dosya** y lee `Connected as <user>, workspace <name>`. Ejecuta **Check connection** una vez si necesitas comprobar de nuevo servidor y almacenamiento.

**Permisos necesarios.** La aprobación exige pertenecer sin restricción a un espacio de trabajo y tener `upload_files`, `create_folders` y `create_share_links`. También se rechaza si la cuenta alcanzó el máximo de claves de API y se indica ir a **Settings > API keys**.

**Comprobante de seguridad.** La primera consulta tras aprobar recibe la clave sin cifrar una vez, la guarda en el almacén de contraseñas de Lightroom y consume la solicitud. dosya registra la creación de la clave de API y envía el mismo aviso obligatorio de integración que para otras claves nuevas.

## Resultado esperado

Lightroom muestra la cuenta y el espacio de trabajo deseados como conectados. **Check connection** se completa y el navegador indica volver a Lightroom Classic y cerrar la pestaña.

## Guías relacionadas

- [Crea y gestiona claves de API](/developers/api-key)
- [Elige una aplicación de dosya](/account/choose-app)
