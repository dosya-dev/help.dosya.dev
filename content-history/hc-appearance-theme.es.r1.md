---
{
  "articleId": "hc-appearance-theme",
  "locale": "es",
  "revision": 1,
  "title": "Elige la apariencia clara u oscura",
  "summary": "Cambia entre Claro, Oscuro y Sistema, elige uno de ocho temas de color, comprueba la sincronización de la cuenta y resuelve un fallo de guardado de apariencia.",
  "category": "account",
  "articleSlug": "appearance",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026: apps/web/src/pages/profile/appearance.tsx, apps/web/src/components/layout/profile-menu.tsx, apps/web/src/lib/theme.ts, apps/web/src/lib/themes.ts, apps/web/src/lib/boot.ts, apps/api/src/lib/appearance.ts y apps/api/src/pages/api/me/appearance.ts. No se actualizó ningún perfil de producción ni se aplicó un tema persistente al usuario durante la inspección.",
  "related": [
    "hc-profile-settings",
    "hc-navigate-web-app"
  ],
  "keywords": [
    "tema claro",
    "tema oscuro",
    "apariencia",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "02e9a1696c0575d9234a1a7d2e0e16301655c9377a75f127423468c4b909469a"
}
---
La apariencia es una preferencia de cuenta con dos partes: **Tema** de color y **Modo**. Puede ser **Claro**, **Oscuro** o **Sistema**; Sistema sigue el ajuste claro u oscuro del dispositivo. Cambia la interfaz de dosya, nunca los archivos, el diseño de los enlaces compartidos ni la vista del destinatario.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/appearance-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/appearance-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/appearance-workflow-map-2026-10-14.webp" alt="Flujo de apariencia: modo, tema de color, vista previa inmediata, guardado en la cuenta y comprobación al recargar." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elige modo y paleta por separado. Recarga para distinguir la preferencia guardada en la cuenta de una vista previa local. <a class="workflow-map-full" href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-light-href="/screenshots/appearance-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/appearance-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Opciones disponibles

La página completa de **Apariencia** ofrece ocho temas: **Por defecto**, **Mono**, **Claude**, **Ámbar**, **Océano**, **Chicle**, **Vercel** y **Neobrutalismo**. Todos funcionan con los tres modos. Una preferencia nueva o no válida usa **Por defecto** y el modo **Sistema**.

El menú del avatar tiene una fila compacta de **Aspecto** con solo **Modo claro** y **Modo oscuro**. Mantienen abierto el menú y conservan el tema de color. Abre la página enlazada de Apariencia si necesitas **Sistema** u otra paleta.

## Pasos

1. Abre el menú de cuenta y elige **Aspecto**, o ve a `/profile/appearance`.
2. En **Modo**, elige **Claro**, **Oscuro** o **Sistema**.
3. En **Tema**, elige una de las ocho muestras con nombre.
4. Revisa la navegación, Archivos, un formulario de ajustes, indicadores de foco, colores de estado y vistas previas de código o documentos que uses.
5. Recarga. El modo y el tema aplicados deberían volver desde el perfil de la cuenta.
6. Inicia sesión en otro navegador o dispositivo compatible y confirma que se aplica allí la preferencia de cuenta.

La página muestra cada cambio al instante, lo guarda en el almacenamiento local y envía tema y modo juntos a la API de cuenta. No requiere plan ni permisos de espacio de trabajo. Las opciones son reversibles y no modifican archivos.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Panel de cuenta del perfil para confirmar en qué cuenta se guardará la preferencia de apariencia de dosya." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La paleta y el modo guardados siguen esta identidad cuando otra sesión carga el perfil de cuenta. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guardado, movimiento y recuperación

En Apariencia, si se rechaza el guardado, vuelven el modo y la paleta anteriores. Aparece **No se pudo guardar.**, seguido del error del servidor o «No se ha podido guardar el tema.». Recupera la conexión, elige una opción y recarga antes de probar otro dispositivo.

El control claro u oscuro del avatar se aplica al instante y empieza a guardar en segundo plano. Ese acceso no muestra el resultado del guardado. Recargar es la comprobación decisiva.

Los navegadores compatibles animan el cambio de tema iniciado por el usuario con un breve barrido. dosya lo omite si el dispositivo indica **prefers-reduced-motion: reduce** o falta la API View Transitions. El modo Sistema escucha los cambios de esquema del sistema mientras la app está abierta.

Si una paleta dificulta leer un control, cambia a **Por defecto** y al modo más legible para tu entorno. Cambiar la apariencia no altera permisos, almacenamiento, subidas, enlaces ni envío de notificaciones.

## Resultado esperado

La paleta y el modo se aplican al instante, se mantienen al recargar tras guardarse y se sincronizan al iniciar otra sesión compatible en la misma cuenta. Sistema cambia con el esquema del dispositivo. Claro y Oscuro explícitos se mantienen fijos.

## Guías relacionadas

- [Actualiza los ajustes del perfil](/account/profile-settings)
- [Oriéntate en la app web](/account/navigate-web-app)
