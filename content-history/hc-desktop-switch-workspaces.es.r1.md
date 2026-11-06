---
{
  "articleId": "hc-desktop-switch-workspaces",
  "locale": "es",
  "revision": 1,
  "title": "Cambia de espacio de trabajo en la aplicación de escritorio",
  "summary": "Cambia de espacio de trabajo en dosya de escritorio, verifica la selección guardada y las consultas asociadas, e interpreta sus indicadores de almacenamiento y sincronización.",
  "category": "desktop",
  "articleSlug": "desktop-switch-workspaces",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente en apps/desktop/src/renderer/components/layout/Sidebar.tsx, apps/desktop/src/renderer/lib/workspace-context.tsx, apps/desktop/src/renderer/pages/FileBrowserPage.tsx y apps/desktop/src/renderer/pages/SearchPage.tsx. No se seleccionó ningún espacio de trabajo de producción.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "cambiar de espacio de trabajo en escritorio",
    "navegación y notificaciones de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "7a12de128f1c4ceab28b06d44a6a77e580dcd7460a687ca7420fb9c8b6a2143d"
}
---
El selector de espacios de trabajo cambia el ID activo de las consultas de archivos, carpetas, búsquedas y panel de escritorio. Sus filas pueden mostrar el almacenamiento disponible y un indicador de sincronización compacto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" alt="Cuatro paneles: abre el selector, compara los espacios de trabajo autorizados, espera el cambio y comprueba el contenido de Archivos o Buscar del espacio de trabajo elegido." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Selecciona un espacio de trabajo autorizado, espera a que desaparezca la pantalla de cambio y comprueba una página cuya consulta use el ID nuevo. <a class="workflow-map-full" href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-switch-workspaces-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Antes de empezar**

- Inicia sesión en una cuenta que pertenezca al menos a dos espacios de trabajo.
- Antes de cambiar, completa cualquier formulario cuyos valores sin guardar deban seguir asociados al espacio de trabajo actual.

## Pasos

1. Selecciona el espacio de trabajo actual en la parte superior de la barra lateral. El menú solo incluye los que devuelve el servidor para la cuenta con sesión iniciada.
2. Revisa el nombre y el icono de cada fila. Si hay datos de almacenamiento, muestra `_free_ libres de _total_`; un punto o un indicador giratorio puede señalar emparejamientos con errores, sincronizándose, en pausa o sincronizados.
3. Elige otro espacio de trabajo. Una marca señala la fila activa y dosya muestra **Cambiando de espacio de trabajo…** con el nombre y el icono elegidos.
4. Espera a que se cierre la pantalla de cambio tras dos segundos. La selección se guarda como `dosya_active_workspace`, para solicitar el mismo espacio de trabajo al volver a abrir la aplicación si aún perteneces a él.
5. Abre **Archivos**, **Panel** o Buscar y comprueba que el contenido sea del espacio de trabajo elegido. Las claves de las consultas de archivos y búsquedas incluyen su ID activo, por lo que los datos se obtienen por separado.
6. Si el espacio de trabajo guardado no está disponible, deja que dosya use el primero autorizado. Abre el menú y comprueba la marca antes de subir, eliminar o compartir.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vista de dosya de escritorio tras cambiar, para comprobar el nombre del espacio de trabajo y su contenido." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Comprueba el nombre del espacio de trabajo y una página con sus datos antes de realizar una acción sobre un archivo. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La barra lateral identifica el espacio de trabajo activo y sus páginas usan su ID. La lista se considera actualizada durante 10 segundos, se vuelve a consultar al enfocar la ventana y reintenta tres veces un fallo inicial tras iniciar sesión, a intervalos de 500 ms.

El indicador de sincronización describe los emparejamientos de ese espacio de trabajo. Actividad puede incluir otros espacios de trabajo. Comprueba el nombre del emparejamiento antes de actuar.

## Guías relacionadas

- [Usa la bandeja del sistema de escritorio](/desktop/desktop-system-tray)
- [Busca actualizaciones de escritorio](/desktop/desktop-check-updates)
