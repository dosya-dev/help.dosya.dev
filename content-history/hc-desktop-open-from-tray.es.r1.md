---
{
  "articleId": "hc-desktop-open-from-tray",
  "locale": "es",
  "revision": 1,
  "title": "Abre dosya desde la bandeja del sistema o la barra de menús",
  "summary": "Abre o recrea la ventana de dosya desde la bandeja del sistema de Windows o Linux o la barra de menús de macOS mientras sigue la sincronización en segundo plano.",
  "category": "desktop",
  "articleSlug": "desktop-open-from-tray",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local en apps/desktop/src/main/tray.ts, apps/desktop/src/main/index.ts, apps/desktop/src/main/window-show.ts, apps/desktop/src/main/window-reclaim.ts y apps/desktop/src/main/window-reclaim.test.ts. No se controlaron entornos nativos de bandeja del sistema en producción.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "abrir escritorio desde la bandeja del sistema",
    "navegación y notificaciones de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "55e7850db770091be3f89ba10ade9e5772cd91d5d258202b521c5150432502e5"
}
---
Cerrar la ventana normalmente la oculta sin salir de dosya. El icono de la bandeja del sistema o la barra de menús permite mostrarla de nuevo y sigue reflejando el estado de sincronización con la ventana oculta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" alt="Cuatro paneles: texto del icono, Abrir dosya, recrear ventana tras liberar memoria a los cinco minutos y Salir de dosya solo para detener el proceso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abre la ventana desde la bandeja tras cerrarla o liberar su memoria; usa Salir de dosya para detener el proceso. <a class="workflow-map-full" href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-open-from-tray-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Antes de empezar**

- Busca el icono **dosya** en la bandeja del sistema de Windows/Linux o la barra de menús de macOS.
- Si Linux no muestra el icono, abre dosya de nuevo para pedir a la instancia residente que muestre o recree la ventana oculta.

## Pasos

1. Comprueba el texto al pasar por el icono. Muestra **dosya** antes de recibir el estado, o `dosya - _sync summary_` cuando el motor informa de su estado actual.
2. Haz un clic en el icono o abre su menú y pulsa **Abrir dosya**. Windows también admite doble clic.
3. Espera a que aparezca la ventana y reciba el foco. Si el proceso de interfaz oculto se destruyó para liberar memoria tras el plazo inicial de cinco minutos, dosya crea otra ventana.
4. Tras recrearla, confirma la cuenta y el espacio de trabajo previstos. Se guarda la geometría de la ventana; la autenticación y el motor de sincronización del proceso principal sobreviven a la ocultación y liberación de memoria normales.
5. Consulta los controles de sincronización cuando los necesites: **Reanudar** o **Pausar**, **Sincronizar todo ya** y **Abrir carpeta de sincronización** aparecen si hay emparejamientos; **Subir archivo…** abre la página de subida.
6. Usa **Salir de dosya** solo para detener el proceso. Cerrar la ventana devuelve las versiones con bandeja compatibles al segundo plano, sin ejecutar el proceso de salida.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vista general de escritorio tras reabrir la ventana desde la bandeja del sistema o la barra de menús." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Confirma que la ventana recreada o mostrada vuelve al espacio de trabajo previsto con sesión iniciada. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

dosya se hace visible y actualiza su estado de sincronización al recibir el evento de apertura. La sincronización puede haber seguido aunque la liberación de memoria destruyera la interfaz tras cinco minutos oculta.

Si falta el icono tras cerrar la ventana, abre dosya otra vez. En Windows y Linux, el gestor de instancia única pide al proceso residente que muestre o recree la ventana. macOS usa su vía de activación habitual.

## Guías relacionadas

- [Usa la bandeja del sistema](/desktop/desktop-system-tray)
- [Busca actualizaciones de escritorio](/desktop/desktop-check-updates)
