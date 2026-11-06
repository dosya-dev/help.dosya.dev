---
{
  "articleId": "hc-desktop-check-updates",
  "locale": "es",
  "revision": 1,
  "title": "Busca actualizaciones de la aplicación de escritorio",
  "summary": "Busca actualizaciones en una versión de descarga directa, sigue la descarga e instala sin perder trabajo en Windows, macOS y Linux.",
  "category": "desktop",
  "articleSlug": "desktop-check-updates",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificación local con apps/desktop/src/renderer/pages/ProfilePage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/main/updater.ts, apps/desktop/src/main/update-install.ts y apps/desktop/src/main/update-install.test.ts. Se revisaron controles y estados actuales, la confirmación de salida por cambios sin guardar, la apertura del AppImage en Linux para instalarlo a mano, las comprobaciones al arrancar y cada cuatro horas y la protección contra cierres repetidos. No se consultaron los canales de actualización ni se ejecutaron instaladores de producción; sin acciones en producción.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "buscar actualizaciones de escritorio",
    "ciclo de vida de la aplicación de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 8,
  "sourceHash": "bca5e253f1b46da2512843e88eb7b1432ea507c076f5ac2472d9520e3b9b77ab"
}
---
Una versión de descarga directa consulta el canal de actualización de dosya automáticamente y a petición. Haz una comprobación manual en **Perfil → Info**. Las versiones de tienda ocultan estos controles y se actualizan desde su tienda.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" alt="Actualización de descarga directa: Buscar actualizaciones, descarga, reinicio y comprobación de versión." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sigue el estado en directo e instala solo cuando las transferencias activas lleguen a un punto seguro. <a class="workflow-map-full" href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-check-updates-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Abre **Perfil → Info**. Confirma el nombre de la aplicación y la **Versión {version}** actual antes de buscar actualizaciones.
- Guarda el trabajo del editor y espera a que se completen subidas, descargas y cambios de sincronización antes de reiniciar. Pueden actualizar todos los planes con sesión iniciada, sin un rol de espacio de trabajo concreto.
- Estos pasos son para descargas directas en Windows, macOS y Linux. Las versiones de tienda ocultan los controles de actualización: consulta la guía de canales para Microsoft Store, Mac App Store o Snap.
- Mantén acceso de red a **api.dosya.dev**. La aplicación empaquetada consulta el canal 5 segundos después de cada arranque. Fuera de la protección contra cierres repetidos, también lo consulta cada 4 horas mientras está abierta.

## Pasos

1. En **Perfil → Info**, pulsa **Buscar actualizaciones**. El estado pasa a **Comprobando…**.
2. Si hay una actualización, aparece **Descargando {percent} %**. Espera a que termine la descarga.
3. En Windows o macOS, guarda el trabajo del editor, pulsa **Instalar y reiniciar** y responde a la confirmación de trabajo sin guardar. Al instalar, aparece **Instalando la versión {version}. dosya se volverá a abrir en breve.**; la aplicación se cierra, instala y vuelve a abrirse.
4. En Linux AppImage, pulsa **Mostrar archivo descargado**. El estado explica que debes instalar la versión descargada a mano. Sustituye el AppImage activo, conserva el permiso de ejecución y abre el nuevo.
5. Tras reabrir, vuelve a **Perfil → Info** y confirma que **Versión {version}** sea la versión prevista. Comprueba que los emparejamientos de sincronización vuelvan a su estado esperado.
6. Si ves **Tienes la versión más reciente**, no hace falta reiniciar. Si aparece **No se pudo actualizar: {message}**, anota el mensaje antes de reintentar.

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="Espacio de trabajo de escritorio tras reabrir para comprobar la versión instalada y la sincronización reanudada." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Tras instalar, abre el mismo espacio de trabajo y verifica la versión y el estado de sincronización. <a href="/screenshots/desktop-workspace-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Estados, plazos y medidas de protección

En **Perfil → Info**, el control puede mostrar **Buscar actualizaciones**, **Comprobando…**, **Descargando {percent} %** o **Instalar y reiniciar**. El área de estado muestra **La versión {version} está lista para instalarse**, **Tienes la versión más reciente** o **No se pudo actualizar: {message}**. En Linux aparece **Mostrar archivo descargado** y se explica que debes instalar a mano. Esta página no tiene una lista del historial de versiones.

Antes de reiniciar Windows o macOS, se comprueba si hay cambios sin guardar en el editor. El aviso ofrece **Seguir editando** o **Salir igualmente**: elige **Seguir editando** y guarda antes de reintentar. Si una ventana aún bloquea la instalación, un mecanismo de vigilancia puede forzar su cierre tras 15 segundos. En Linux se muestra el AppImage para sustituirlo a mano, sin usar este instalador con reinicio.

La protección contra cierres repetidos examina los arranques recientes. Si hay tres registros previos dentro de un intervalo de 30 segundos, el siguiente arranque desactiva la descarga e instalación automáticas y solo suprime la consulta periódica de cuatro horas. La consulta a los cinco segundos del arranque sí se hace. Tras 60 segundos de ejecución estable se borra el registro. Es más seguro diagnosticar a mano que reabrir una versión que se cierra repetidamente.

## Solución de problemas

- **No se pudo actualizar: {message}** incluye el error del actualizador. Confirma el acceso de red al canal, anota el mensaje y reintenta una vez.
- Si no aparece **Instalar y reiniciar**, espera a que esté lista. Las versiones de tienda ocultan los controles de actualización directa.
- En Linux, elige **Mostrar archivo descargado**, sustituye el AppImage activo, conserva el permiso de ejecución y abre el archivo nuevo antes de borrar el anterior.
- Para consultar cambios de la versión, usa **Notas de la versión**, que abre dosya.dev/changelog.

## Resultado esperado

Una versión directa muestra **Tienes la versión más reciente** o descarga la actualización para la plataforma instalada. Windows y macOS instalan y abren la versión nueva; Linux muestra el AppImage para sustituirlo a mano. Comprueba la versión final en **Perfil → Info**.

## Guías relacionadas

- [Instala escritorio](/desktop/install-and-sign-in)
- [Diagnostica la sincronización](/desktop/sync-issues)
