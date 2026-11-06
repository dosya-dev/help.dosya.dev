---
{
  "articleId": "hc-desktop-sync-local-disk-space",
  "locale": "es",
  "revision": 1,
  "title": "Recupera la sincronización si queda poco espacio en disco",
  "summary": "Recupera una descarga bloqueada por falta de espacio: reserva su tamaño más el margen de 256 MiB de dosya, reintenta y comprueba el archivo local final.",
  "category": "desktop",
  "articleSlug": "desktop-sync-local-disk-space",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 15/10/2026 en apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/remote-client.ts y apps/desktop/src/renderer/pages/SyncPage.tsx; no se repitió la recuperación por falta de espacio en producción.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "espacio en disco local para sincronización de escritorio",
    "detalles de fallos de sincronización de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 6,
  "sourceHash": "9bc1c8383f32bd0a156f5e470c9a16706a07f423cfe93f73e3704df6b0caab28"
}
---
dosya comprueba el espacio libre antes de descargar. El volumen de destino debe admitir la descarga más 256 MiB de margen de seguridad; un lote necesita espacio para todas sus acciones de descarga antes de empezar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" alt="Cuatro pasos para recuperar espacio: anota el requisito, pausa el emparejamiento, borra datos o muévelos a otro volumen y comprueba el archivo descargado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El requisito mostrado ya incluye el margen de 256 MiB de dosya. Borra datos del volumen de destino o muévelos a otro antes de comprobar la descarga. <a class="workflow-map-full" href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Busca el emparejamiento o archivo en **Sincronización**. El aviso previo exacto es **Queda poco espacio en disco: {freeMB} MB libres; se necesitan unos {needMB} MB. Libera espacio para continuar la sincronización.** Solo se comprueban las descargas; una acción de solo subida no necesita copia local de destino.

La descarga guarda datos reanudables en un archivo temporal de la misma carpeta, terminado en `.dosya-sync-tmp`, con un archivo asociado `.meta`. Después lo renombra a su ubicación final. dosya limpia los temporales abandonados al iniciar el emparejamiento, pero el archivo final y el trabajo temporal necesitan espacio en el mismo volumen de destino.

## Pasos

1. Anota la ruta de sincronización, el tamaño de la descarga, los megabytes libres y los necesarios aproximados del error de escritorio.
2. Pausa el emparejamiento para que nuevos cambios en la nube no añadan descargas mientras liberas espacio.
3. Borra datos prescindibles del volumen de destino o muévelos a otro. Deja al menos el espacio indicado, que incluye los 256 MiB de margen de dosya.
4. Si no puedes ampliar ese volumen, elige **Quitar** para el emparejamiento y añade una carpeta en la nube menor o más exclusiones. Quitar no borra archivos locales ni de la nube.
5. Reanuda el emparejamiento y selecciona su único control **Reintentar** para reintentar todos los errores listados, o usa **Sincronizar** si no conserva una lista de archivos fallidos.
6. Comprueba que la ruta local final se abra, coincida con el tamaño del archivo en la nube y ya no exista solo como datos temporales.

En algunos sistemas de archivos de red, el sistema operativo no puede informar de los bytes libres. dosya omite entonces la comprobación inicial de espacio y la escritura puede fallar después con el mensaje del sistema de archivos.

## Resultado esperado

La descarga finaliza cuando el destino tiene la capacidad necesaria. El archivo queda en su ruta final, se abre normalmente y desaparece el problema de espacio.

Si vuelve a faltar espacio durante un lote, pausa el emparejamiento y libera más del mínimo. Borrar el error una y otra vez sin reservar espacio puede dejar bloqueadas las descargas pendientes.

## Guías relacionadas

- [Diagnostica problemas de sincronización](/desktop/sync-issues)
- [Resuelve conflictos](/desktop/sync-conflicts)
