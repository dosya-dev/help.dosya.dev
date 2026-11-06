---
{
  "articleId": "hc-desktop-uninstall-preserve-cloud-files",
  "locale": "es",
  "revision": 1,
  "title": "Desinstala la aplicación de escritorio y conserva los archivos en la nube",
  "summary": "Verifica los archivos en la nube y los que solo están en local, quita cada emparejamiento de sincronización y desinstala sabiendo qué datos conserva Windows, macOS o Linux.",
  "category": "desktop",
  "articleSlug": "desktop-uninstall-preserve-cloud-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 15/10/2026 con apps/desktop/electron-builder.yml, apps/desktop/src/main/sync/index.ts y apps/desktop/src/renderer/pages/SyncPage.tsx; no se desinstaló ninguna instalación de producción.",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "desinstalar escritorio y conservar archivos en la nube",
    "ciclo de vida de la aplicación de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "b0c294fa3c3715d2f76de93027f0f9475a0c76f0e550e00878d98fce760b5945"
}
---
Desinstalar dosya no pide borrar en la nube ni elimina carpetas sincronizadas. Protege antes el trabajo que solo esté en local, quita los emparejamientos activos y aplica la desinstalación del sistema operativo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" alt="Desinstalación segura: anota los emparejamientos y los fallos, verifica los objetos en la nube desde la web, quita los emparejamientos sin borrar archivos y vuelve a comprobar las rutas en la nube." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Anota cada emparejamiento, verifica la nube por separado, quita emparejamientos sin borrar archivos y revisa la web tras desinstalar. <a class="workflow-map-full" href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-uninstall-preserve-cloud-files-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Revisa **Problemas** en cada emparejamiento y deja que se completen las subidas importantes. Verifica en la web las copias en la nube irremplazables: ruta, tamaño y contenido legible. Copia todo elemento fallido o solo local a una ubicación fuera de la raíz de sincronización.

Sincronización indica: **Quitar una pareja de carpetas detiene la sincronización, pero no borra archivos en ninguno de los dos lados.** Es la forma preferida de impedir que una configuración conservada se reanude al reinstalar.

## Pasos

1. Enumera cada emparejamiento de sincronización, raíz local, destino en la nube, modo y archivos de **N archivos sin sincronizar**.
2. Abre la web y verifica los objetos importantes en la nube sin depender del cliente de escritorio.
3. Haz una copia de seguridad de los elementos solo locales o fallidos en una carpeta que no gestione dosya.
4. Elige **Quitar** en el menú de cada emparejamiento y confirma que siguen los archivos locales y en nube en sus ubicaciones.
5. Desinstala dosya con el procedimiento habitual del sistema.
6. Inicia sesión en la web y verifica las mismas rutas en la nube. Decide después si reutilizarás las carpetas locales conservadas al reinstalar.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Referencia de «Desinstala la aplicación y conserva archivos en la nube»: vista general de dosya en escritorio." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Desinstala la aplicación y conserva archivos en la nube»: vista general de dosya en escritorio. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

En Windows, el desinstalador NSIS borra `%APPDATA%/dosya`, incluidos sesión, configuración de emparejamientos e índice local de sincronización; las carpetas sincronizadas quedan intactas. Los paquetes de macOS y Linux no piden ese borrado automático de datos de usuario, por lo que puede quedar configuración en disco.

## Resultado esperado

Los archivos en la nube siguen disponibles: quitar emparejamientos y desinstalar no los borra. También quedan las carpetas locales de sincronización. Windows borra los datos de dosya; macOS o Linux pueden conservarlos.

Si falta un archivo en la nube antes de desinstalar, detente y busca cómo recuperarlo a partir de la copia local o la información del fallo. Quitar el cliente no completa una subida que nunca llegó al servicio.

## Guías relacionadas

- [Instala la aplicación de escritorio e inicia sesión](/desktop/install-and-sign-in)
- [Busca actualizaciones de escritorio](/desktop/desktop-check-updates)
