---
{
  "articleId": "hc-desktop-search-shortcut",
  "locale": "es",
  "revision": 1,
  "title": "Busca en la aplicación de escritorio con el teclado",
  "summary": "Abre la búsqueda del espacio de trabajo con Command-K o Control-K, escribe y espera 250 ms, filtra por tipo y navega al resultado correcto.",
  "category": "desktop",
  "articleSlug": "desktop-search-shortcut",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local de apps/desktop/src/renderer/components/layout/AppShell.tsx, apps/desktop/src/renderer/pages/SearchPage.tsx, apps/desktop/src/main/menu-template.ts y apps/desktop/tests/e2e/search-shortcut.spec.ts. No se consultaron datos de búsqueda de producción.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "atajo de búsqueda de escritorio",
    "navegación y notificaciones de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "3e10f8db5d41f6b151f0f4c7e925d171367a7c4fd27c3eb8a5b83d4e9e24e7ff"
}
---
La interfaz de escritorio con sesión iniciada reserva `⌘K` en macOS y `Ctrl+K` en el resto para buscar en dosya. Los resultados proceden del espacio de trabajo activo y se dividen en archivos, carpetas, enlaces y solicitudes de archivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" alt="Cuatro paneles: Command-K o Control-K, el campo Buscar archivos enfocado, la pausa de consulta de 250 milisegundos y la navegación a carpeta tras verificar el resultado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abre la búsqueda del espacio de trabajo, escribe una consulta distintiva y verifica el tipo antes de seguir una fila de archivo a su carpeta. <a class="workflow-map-full" href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-search-shortcut-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Antes de empezar**

- Enfoca la ventana principal de dosya y confirma el espacio de trabajo previsto en la barra lateral.
- El atajo global funciona en la interfaz con sesión iniciada; no funciona sin sesión.

## Pasos

1. Pulsa `⌘K` en macOS o `Ctrl+K` en Windows y Linux. También puedes usar **Buscar en dosya…** en el menú.
2. Confirma que se abre `/search` y se enfoca **Buscar archivos, carpetas y enlaces…**. La barra lateral muestra el atajo de tu plataforma junto a **Buscar…**.
3. Escribe un nombre distintivo completo o parcial. La aplicación actualiza la URL y consulta el espacio de trabajo tras una pausa de 250 ms. Intro envía la consulta de inmediato.
4. Comprueba el total y filtra con **Todos**, **Archivos**, **Carpetas**, **Compartido** o **Solicitudes**. Cada aviso indica el número de coincidencias de ese grupo.
5. Elige la fila tras confirmar el tipo y los metadatos identificativos. Un archivo lleva a su carpeta contenedora; no promete abrir directamente el visor.
6. Si falta el resultado, vacía el campo con `X`, verifica el espacio de trabajo activo y prueba un término menos restrictivo. Una consulta vacía no envía ninguna solicitud.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vista general de dosya desde la que se abre la búsqueda global con Command-K o Control-K." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El atajo funciona desde el panel y las páginas internas con sesión iniciada cuando la ventana de dosya tiene el foco del teclado. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La búsqueda devuelve coincidencias del espacio de trabajo entre archivos, carpetas, enlaces para compartir y solicitudes de archivos. El resultado elegido lleva a la ubicación correspondiente para seguir revisándolo.

Si `Cmd/Ctrl+K` no hace nada, enfoca la ventana de dosya con sesión iniciada y usa **Buscar en dosya…**. Los atajos del sistema u otra aplicación en primer plano pueden recibir las pulsaciones antes.

## Guías relacionadas

- [Usa la bandeja del sistema](/desktop/desktop-system-tray)
- [Busca actualizaciones de escritorio](/desktop/desktop-check-updates)
