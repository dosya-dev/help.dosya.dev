---
{
  "articleId": "hc-desktop-store-updates",
  "locale": "es",
  "revision": 1,
  "title": "Instala una actualización desde una tienda de aplicaciones",
  "summary": "Actualiza las instalaciones de Microsoft Store, Mac App Store o Snap desde su tienda y verifica después la versión de dosya instalada y el estado de sincronización.",
  "category": "desktop",
  "articleSlug": "desktop-store-updates",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificación local con apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/renderer/lib/store-surfaces.ts, apps/desktop/src/main/distribution.ts y apps/desktop/src/main/updater.ts. Se inspeccionaron los controles de tienda, la detección del canal y los controladores de actualización. No se abrieron tiendas de producción ni se realizó ninguna acción en producción.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "actualizaciones de escritorio desde tienda",
    "ciclo de vida de la aplicación de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 8,
  "sourceHash": "1643431a3d5223586f8f3813074cd8fe7a1b3ca04c4d5115e0b5412805df6aff"
}
---
Las instalaciones de Microsoft Store, Mac App Store y Snap las gestiona su tienda. dosya desactiva su actualizador de descarga directa en ellas para que dos sistemas no compitan por sustituir la misma instalación.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" alt="Flujo de actualización de escritorio gestionado por Microsoft Store, Mac App Store o Snap." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa la acción de tienda de Acerca de dosya y vuelve para verificar la versión instalada. <a class="workflow-map-full" href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-store-updates-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Abre **Acerca de dosya** y lee **Canal** y **Versión** para confirmar la edición instalada. Microsoft Store y Mac App Store ofrecen abrir la página de actualizaciones de su tienda; Snap no ofrece esa acción en la aplicación.
- Guarda el trabajo abierto y deja que se completen las transferencias antes de actualizar.
- La entrega desde tienda no exige un plan de dosya ni un rol en el espacio de trabajo. La cuenta de tienda del sistema, las políticas del administrador y los permisos del gestor de paquetes deciden si puedes instalar.
- No instales una descarga directa sobre la copia de tienda. Las ediciones de tienda ocultan el actualizador directo en **Perfil → Info**.

## Pasos

1. En **Acerca de dosya**, anota **Versión** y **Canal**.
2. Para Microsoft Store, pulsa **Abrir Microsoft Store**. dosya abre la página de actualizaciones; solicítalas allí e instala la de dosya.
3. Para Mac App Store, pulsa **Abrir Mac App Store**. dosya abre la página de actualizaciones; instala la versión disponible con el Apple ID propietario de la aplicación.
4. Snap Store no tiene botón para abrir la tienda. snapd actualiza los paquetes según su calendario. Para solicitarlo de inmediato, ejecuta **snap refresh dosya** en una terminal con los permisos que exige ese ordenador.
5. Espera a que se complete la operación de tienda o el comando snap. Sal por completo de dosya y vuelve a abrirlo si la plataforma no lo reinició.
6. Vuelve a **Acerca de dosya** y compara **Versión** con el valor anotado antes.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Espacio de trabajo de dosya reabierto para confirmar la versión instalada desde tienda y la actividad de archivos reanudada." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Verifica la versión nueva en dosya y comprueba el espacio de trabajo previsto y el funcionamiento de las transferencias. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué controla la tienda

Una edición de tienda comunica internamente **store-managed**. Sus controladores de búsqueda, instalación y revelado del archivo de actualización no hacen nada, y el actualizador no consulta el canal de ejecutables de dosya. Microsoft Store y Mac App Store abren sus páginas nativas de actualización; Snap depende de snapd y no ofrece una página pulsable.

La tienda controla el tamaño de descarga, el calendario de despliegue, las confirmaciones, la posibilidad de volver atrás y los bloqueos de la versión por una organización. dosya muestra la versión instalada, pero no puede forzar la llegada de un despliegue aplazado.

## Resolución de problemas

- Si no puedes ver la versión instalada tras la operación de tienda, reinicia dosya por completo y comprueba de nuevo **Acerca de dosya** antes de dar por fallida la instalación.
- Si Microsoft Store o Mac App Store no ofrece una actualización de dosya, actualiza su lista y confirma que usas la cuenta que instaló la aplicación. Un despliegue gradual quizá aún no se ofrezca a ese dispositivo.
- Si **snap refresh dosya** indica falta de permisos, usa el procedimiento de administrador aprobado para ese ordenador. No sustituyas el snap por un AppImage salvo que quieras cambiar de canal.
- Si ves controles de descarga directa, la instalación se detectó como **direct**. Usa la guía de actualización directa.
- Si cambia la versión pero la sincronización sigue parada, abre el espacio de trabajo correspondiente y diagnostícala aparte; la instalación desde tienda no altera los archivos en la nube.

## Resultado esperado

La tienda responsable sustituye el paquete y Acerca de dosya muestra la versión instalada. Los datos en la nube permanecen en la cuenta. Volver a una versión anterior depende de las reglas de la tienda. Guarda el trabajo local sin sincronizar antes de sustituir el paquete.

## Guías relacionadas

- [Instala la aplicación de escritorio](/desktop/install-and-sign-in)
- [Diagnostica la sincronización](/desktop/sync-issues)
