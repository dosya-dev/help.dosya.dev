---
{
  "articleId": "hc-lightroom-choose-workspace",
  "locale": "es",
  "revision": 1,
  "title": "Elige un espacio de trabajo para publicar desde Lightroom",
  "summary": "Vincula un catálogo de Lightroom Classic al espacio de trabajo de dosya correcto. Verifica el código del dispositivo y los permisos para subir, crear carpetas y compartir.",
  "category": "integrations",
  "articleSlug": "lightroom-choose-workspace",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/web/src/pages/connect/lightroom.tsx, apps/api/src/pages/api/lightroom/connect/decide.ts, apps/api/src/lib/lightroom/connect.ts, apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua, apps/lightroom/dosya.lrdevplugin/DosyaPluginInfoProvider.lua. No se probó en producción «Elige un espacio de trabajo para publicar desde Lightroom». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "elegir espacio de trabajo en Lightroom",
    "configuración de Lightroom Classic",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "19b67ae9dec57f9a8b809b2266de38f39a6f999cba0d89f707de01f8bd4b28dd"
}
---
El espacio de trabajo se elige al aprobar en el navegador de dosya, no en los ajustes de publicación tras conectar. La clave de API resultante de Lightroom queda fijada a todo ese espacio y no se puede editar. Para elegir otro, vuelve a conectar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" alt="Cuatro pasos: pulsa Connect en Lightroom y deja visible el código. Inicia sesión y compara códigos del navegador y Lightroom. Elige el valor exacto de Publicar galerías en el espacio de trabajo. Tras Permitir, vuelve a Lightroom o cierra la pestaña mientras Lightroom sigue consultando." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema empieza por «Pulsa Connect en Lightroom y deja visible el código» y termina en «Tras Permitir, vuelve a Lightroom o cierra la pestaña mientras Lightroom sigue consultando». <a class="workflow-map-full" href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-choose-workspace-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En Lightroom Classic, elige **Connect**, deja visible su código `XXXX-XXXX` y permite que el complemento abra la aprobación de dosya.
2. Inicia sesión como titular de la cuenta y compara el código del navegador con el de Lightroom. Deniega la solicitud si otra persona te dio el enlace.
3. En **Publicar galerías en el espacio de trabajo**, elige el espacio exacto. Se preselecciona el activo en dosya si está disponible. Si no, se usa el primero al que perteneces.
4. Confirma que tu rol sin restricción de carpeta tiene **upload_files**, **create_folders** y **create_share_links**. Después elige **Permitir**.
5. Lee **Volver a Lightroom Classic**. Puedes volver a Lightroom o cerrar la pestaña tras **Permitir**. El complemento consulta aparte cada 3 segundos y guarda la clave aprobada y el nombre del espacio de trabajo.
6. En File → Plug-in Manager, comprueba la conexión y confirma que usuario y espacio de trabajo conectados son correctos.

La solicitud caduca tras 600 segundos y usa un código de 8 caracteres. Vuelve a elegir **Connect** para generar otro. Una lista vacía indica **No tienes un espacio de trabajo donde publicar.** El plan gratuito admite 3 claves de API; el máximo general es 20. Si se alcanza el máximo, se indica revocar una sin uso en **Settings → API keys**. Para cambiar de espacio de trabajo después, desconecta y vuelve a conectar.

## Resultado esperado

El complemento guarda una clave llamada `Lightroom Classic: <device>` e indica el espacio de trabajo elegido. La publicación puede crear carpetas, subir archivos y generar enlaces de galería solo dentro de los permisos de ese espacio de trabajo.

## Guías relacionadas

- [Crea y gestiona claves de API](/developers/api-key)
- [Elige una aplicación de dosya](/account/choose-app)
