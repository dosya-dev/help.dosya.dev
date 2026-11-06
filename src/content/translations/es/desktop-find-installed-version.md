---
{
  "articleId": "hc-desktop-find-installed-version",
  "locale": "es",
  "revision": 1,
  "title": "Busca la versión instalada de dosya para escritorio",
  "summary": "Busca la versión exacta de dosya para escritorio, el canal de distribución, la arquitectura, las versiones de motores, la cuenta de la sesión y el resumen de sincronización.",
  "category": "desktop",
  "articleSlug": "desktop-find-installed-version",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en código local: apps/desktop/src/renderer/pages/AboutPage.tsx, apps/desktop/src/renderer/lib/about-info.ts, apps/desktop/src/main/about-window.ts y apps/desktop/src/main/menu-template.ts. No se ejecutaron los paquetes de escritorio publicados en producción.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "buscar versión de escritorio instalada",
    "ciclo de vida de la aplicación de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c0c19c101223a82fa57786f36a1b582ea2c0dfd51eee5292fa0ee8f7ceb30f6"
}
---
**Acerca de dosya** es la referencia dentro de la aplicación para el cliente en ejecución. Distingue la versión y el canal de distribución y ofrece un bloque que puedes copiar para soporte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" alt="Cuatro paneles: abre Acerca de dosya, lee la Versión en ejecución, identifica el Canal del paquete y confirma Copiar detalles con Copiado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa Acerca de dosya para identificar el ejecutable y quién gestiona sus actualizaciones. Copia el bloque de soporte en privado. <a class="workflow-map-full" href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-find-installed-version-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Antes de empezar**

- Abre el cliente en ejecución cuya versión necesitas. No te fíes del nombre del instalador ni de una descarga antigua.
- Esta consulta es local: no requiere un rol del espacio de trabajo, buscar actualizaciones ni cambiar producción.

## Pasos

1. Abre el menú de la aplicación y elige **Acerca de dosya**. El panel mide 400 por 540 píxeles y se abre sobre la ventana principal si existe.
2. Lee la primera línea: `Versión _version_`. Identifica el ejecutable en uso, también tras una actualización completada.
3. Lee **Canal**: **Descarga directa**, **Mac App Store**, **Microsoft Store** o **Snap Store**. Es parte de los datos cargados, no una etiqueta opcional de versión publicada.
4. Anota **Sistema**, con plataforma y arquitectura CPU, y **Motor**, con versiones de Electron y Chromium. Usa el diagnóstico de Informar de un problema si soporte necesita la versión del núcleo del sistema operativo.
5. Revisa **Conectado como** y **Sincronización** para vincular la versión a la sesión observada. Sincronización puede indicar **Sin carpetas**, **En pausa**, errores, sincronización activa, archivos sin sincronizar o **Sincronizado**.
6. Pulsa **Copiar detalles**. Confirma que aparece **Copiado** durante 1,5 segundos. Pega el bloque en una nota privada o informe de soporte y quita los datos de cuenta innecesarios.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vista general de dosya de escritorio como referencia del cliente instalado identificado en Acerca de." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Abre Acerca de desde el cliente en ejecución para registrar la versión del ejecutable en uso. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El registro copiado identifica la versión de dosya en uso, el canal, la arquitectura, los motores, la cuenta y el resumen de sincronización. La fila opcional **Ubicación de Finder** también puede identificar la ubicación de la aplicación macOS.

Si Acerca de no carga, anota lo visible y usa **Ayuda → Informar de un problema…** para el diagnóstico. No sustituyas la versión del ejecutable activo por la de un instalador descargado.

## Guías relacionadas

- [Instala e inicia sesión en escritorio](/desktop/install-and-sign-in)
- [Busca actualizaciones de escritorio](/desktop/desktop-check-updates)
