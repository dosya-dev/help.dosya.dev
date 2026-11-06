---
{
  "articleId": "hc-desktop-sync-local-permission",
  "locale": "es",
  "revision": 1,
  "title": "Corrige un error de permisos locales de sincronización",
  "summary": "Distingue entre un permiso de carpeta de macOS perdido y un archivo ilegible, recupera el acceso necesario y comprueba que la ruta corregida vuelva a sincronizarse.",
  "category": "desktop",
  "articleSlug": "desktop-sync-local-permission",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 15/10/2026 en apps/desktop/src/main/sync/bookmarks.ts, apps/desktop/src/main/sync/index.ts y apps/desktop/src/renderer/pages/SyncPage.tsx; no se volvió a probar la recuperación de permisos de macOS en producción.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "permisos locales de sincronización de escritorio",
    "detalles de fallos de sincronización de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "e2f5c538ac8bd670a9bf1017e560d3b55c4ec4304c25602e116cc3260c6e2bc8"
}
---
Un problema de autorización de carpetas en macOS se recupera de otra forma que un archivo bloqueado o ilegible. Lee el estado del emparejamiento y el error del elemento antes de cambiar permisos del sistema.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" alt="Cuatro pasos: distingue el permiso del emparejamiento de un archivo fallido, vuelve a autorizar la carpeta, usa Reintentar tras corregir el acceso y comprueba el resultado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Sigue el estado exacto, corrige todas las causas listadas, usa Reintentar del emparejamiento y comprueba el archivo de destino. <a class="workflow-map-full" href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Una instalación de macOS aislada puede mostrar **Requiere permiso** con **macOS necesita permiso para acceder de nuevo a esta carpeta.** La acción es **Elegir otra carpeta**. Los fallos de acceso habituales aparecen en **N archivos sin sincronizar**; la fila incluye la ruta local, el error y el estado de reintento.

Cierra editores, aplicaciones multimedia, herramientas de copia de seguridad o analizadores de seguridad que puedan retener el archivo. No concedas acceso a todo el disco hasta identificar la ruta y la denegación concretas del sistema.

## Pasos

1. Abre **Sincronización** y comprueba si el emparejamiento indica **Requiere permiso** o si hay un archivo en la lista de fallidos.
2. Si indica **Requiere permiso**, selecciona **Elegir otra carpeta** y autoriza la carpeta original o su ubicación nueva si se movió o renombró.
3. Si un elemento de sincronización no se puede leer, cierra el proceso que lo retiene y recupera el acceso de lectura o escritura de la aplicación para el usuario con sesión iniciada en el sistema.
4. Vuelve a abrir el emparejamiento y confirma que la raíz local mostrada sea la prevista antes de dejar continuar las transferencias.
5. Lee el estado **Se reintentará** o **Sin reintento** de cada fila, corrige todas las causas listadas y selecciona el único control **Reintentar** del emparejamiento para restablecer y reintentar todos los errores.
6. Comprueba que salga de **Requiere permiso** o desaparezca la fila fallida y verifica el archivo en el destino.

Fuera del proceso de marcadores de acceso de macOS, una raíz inaccesible puede mostrar **No se encontró la carpeta de sincronización: <path>**. Comprueba que la unidad esté montada y la carpeta exista antes de recrear el emparejamiento.

## Resultado esperado

El proceso de escritorio vuelve a leer o escribir en la ruta elegida. El emparejamiento se reanuda con su relación original y el elemento antes bloqueado llega al destino previsto.

No todas las rutas de transferencia clasifican igual los fallos de acceso: las ramas de archivos grandes y cambios en directo pueden marcar como permanentes los mensajes con `permission` o `EPERM`; otras usan un clasificador de errores de subida más restrictivo. Prevalece la etiqueta **Se reintentará** o **Sin reintento** de la fila. Tras reparar, **Reintentar** restablece incluso las filas permanentes listadas.

## Guías relacionadas

- [Diagnostica problemas de sincronización](/desktop/sync-issues)
- [Resuelve conflictos](/desktop/sync-conflicts)
