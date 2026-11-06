---
{
  "articleId": "hc-desktop-choose-update-path",
  "locale": "es",
  "revision": 1,
  "title": "Elige cómo actualizar la aplicación de escritorio",
  "summary": "Identifica el canal instalado de dosya y sigue su actualización directa, de Microsoft Store, Mac App Store, Snap o AppImage de Linux, sin mezclar orígenes.",
  "category": "desktop",
  "articleSlug": "desktop-choose-update-path",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificación local con apps/desktop/src/main/distribution.ts, apps/desktop/src/main/updater.ts, apps/desktop/src/main/update-install.ts, apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/renderer/lib/store-surfaces.ts y apps/desktop/src/main/menu-template.ts. Se inspeccionaron los controles directos de Perfil → Info, las acciones de tienda de Acerca de dosya, Snap, la confirmación de salida del instalador y las vías de actualización por plataforma. No se abrieron páginas de tienda, canales activos de actualización ni instaladores de producción.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "elegir cómo actualizar escritorio",
    "ciclo de vida de la aplicación de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 7,
  "sourceHash": "0bdc90ef1551c5206957cf7f1d80f3ec3bed671a7dc3c0066b1a85d7378a30e2"
}
---
dosya elige cómo actualizar según la distribución instalada. Lee primero **Canal** en **Acerca de dosya**: las ediciones directas usan el actualizador de dosya, Microsoft Store y Mac App Store usan su tienda y Snap usa su entorno de instalación.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" alt="Cuatro paneles: lee Versión y Canal en Acerca de dosya, comprueba Descarga directa, sustituye un AppImage de Linux y abre la tienda correspondiente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lee primero el canal instalado y sigue su vía de actualización directa, AppImage o de tienda. <a class="workflow-map-full" href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-choose-update-path-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Antes de empezar**

- Abre **Acerca de dosya** y lee **Canal**: indica **Descarga directa**, **Microsoft Store**, **Mac App Store** o **Snap Store**.
- Guarda el trabajo pendiente antes de reiniciar para instalar en Windows o macOS directos. Revisar o actualizar el cliente no exige rol del espacio de trabajo ni plan de pago.

## Pasos

1. Abre **Acerca de dosya** en el menú de la aplicación y anota **Versión** y **Canal**. Identifican la distribución del paquete, no tu espacio de trabajo ni tu cuenta.
2. Para **Descarga directa**, abre **Perfil → Info** y pulsa **Buscar actualizaciones**. Espera a que busque y descargue la actualización.
3. En ediciones directas de Windows o macOS, guarda lo editado, pulsa **Instalar y reiniciar** y sigue la confirmación de trabajo sin guardar. Se cierra y reabre al completarse la instalación.
4. En un AppImage directo de Linux, pulsa **Mostrar archivo descargado** cuando esté listo. Sustituye a mano el AppImage anterior, conserva el permiso de ejecución y abre el nuevo.
5. Para **Microsoft Store** o **Mac App Store**, abre **Acerca de dosya** y pulsa **Abrir Microsoft Store** o **Abrir Mac App Store**. La tienda gestiona su edición; Perfil → Info oculta el actualizador directo.
6. Para **Snap Store**, ejecuta `snap refresh dosya` en el entorno de instalación de Snap. No tiene acción de actualización en la aplicación.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vista general de dosya tras actualizar para confirmar que vuelven a abrirse la cuenta y el espacio de trabajo previstos." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Cuando se complete la actualización del canal, vuelve a abrir dosya y comprueba que regresa a un espacio de trabajo utilizable. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

**Canal** en **Acerca de dosya** identifica la distribución instalada. Las ediciones directas de Windows y macOS reabren la versión actualizada, Linux ejecuta el AppImage nuevo y cada tienda comunica su resultado.

Si falta el control esperado, revisa **Acerca de dosya** y **Perfil → Info**. Microsoft Store y Mac App Store muestran botones de tienda en Acerca de dosya y ocultan el actualizador directo en Perfil. Snap no tiene acción de actualización en la aplicación.

## Guías relacionadas

- [Instala la aplicación de escritorio e inicia sesión](/desktop/install-and-sign-in)
- [Busca actualizaciones de escritorio](/desktop/desktop-check-updates)
