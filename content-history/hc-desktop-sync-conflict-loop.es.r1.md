---
{
  "articleId": "hc-desktop-sync-conflict-loop",
  "locale": "es",
  "revision": 1,
  "title": "Detén un bucle de conflictos de sincronización en escritorio",
  "summary": "Detén los conflictos recurrentes: pausa las ediciones, compara las copias en conflicto, elige el contenido que debe prevalecer y comprueba que la sincronización se estabilice.",
  "category": "desktop",
  "articleSlug": "desktop-sync-conflict-loop",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/deletion-guard.ts, apps/desktop/src/main/sync/conflict-name.ts, apps/desktop/src/main/sync/conflict-name.test.ts y apps/desktop/src/main/sync/upload-metadata.ts. No se resolvieron ni eliminaron archivos de producción.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "bucle de conflictos de sincronización de escritorio",
    "detalles de fallos de sincronización de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "31a2a432e33d43034ce0ea1c0e8939eda8970807ffd39f02287c867e36e68784"
}
---
Un conflicto puede repetirse si otro editor o dispositivo sigue cambiando la misma ruta. Detén primero las escrituras y elige después entre la versión remota original y la copia local en conflicto con fecha y hora.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" alt="Cuatro paneles: detén las ediciones simultáneas, compara las versiones, acepta el uso de la papelera o la eliminación permanente al elegir Conservar la copia remota y reanuda sin otro conflicto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Detén todas las escrituras antes de elegir el contenido. Conservar la copia remota puede ser irreversible si falla la papelera del sistema. <a class="workflow-map-full" href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Antes de empezar**

- Identifica todos los dispositivos o editores que cambian la ruta y guarda el trabajo pendiente.
- Resolver puede sobrescribir la versión remota al subir, eliminar un archivo local o crear otra copia. **Conservar la copia remota** prueba primero la papelera del sistema y, si falla, elimina el archivo local permanentemente.

## Pasos

1. Abre **Sincronización → Resumen**, busca el emparejamiento afectado y elige **Pausar**. Deja de editar esa ruta en otros dispositivos antes de resolver nada.
2. Abre **Problemas**. Con la estrategia predeterminada **Conservar ambas copias**, dosya suele resolver automáticamente y mostrar un aviso de copia en conflicto con **Mostrar ambas versiones**.
3. Selecciona **Mostrar ambas versiones** y compara la ruta original con `name (conflict copy YYYY-MM-DD HH-MM-SS from Device).ext`. Los sufijos numéricos evitan que las copias del mismo segundo se sobrescriban.
4. En una tarjeta pendiente, usa **Conservar la copia local** solo si los bytes locales deben reemplazar la versión remota. Esta decisión explícita sube sin la comprobación de versión desactualizada que provocó el conflicto.
5. Elige **Conservar la copia remota** solo si la copia en la nube debe prevalecer. dosya intenta enviar el archivo local registrado a la papelera del sistema; si falla, lo elimina permanentemente, borra su fila del índice local y consulta de inmediato. Elige **Conservar ambas** para renombrar y subir la variante local.
6. Elimina la copia que no quieras solo cuando el contenido deseado esté a salvo. Reanuda con un único dispositivo o editor escribiendo y comprueba que no reaparezcan avisos ni tarjetas pendientes en el siguiente ciclo.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-issues-verified-2026-10-11.webp" alt="Vista Problemas de Sincronización, con las acciones de los avisos de copias en conflicto y las tarjetas de conflictos pendientes." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Usa Problemas para distinguir dos archivos conservados automáticamente de un conflicto que aún requiere una decisión. <a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La ruta queda con el contenido elegido o ambas versiones quedan juntas a propósito. Si **Conservar la copia remota** tiene éxito, la versión local descartada puede quedar en la papelera del sistema o eliminarse permanentemente si esta no está disponible. Si la resolución falla, reaparece la tarjeta de conflicto.

Si siguen apareciendo copias, vuelve a pausar y busca quién sigue escribiendo. Las copias recurrentes indican que las versiones siguen divergiendo; no son una señal para seguir borrando el archivo que parezca más reciente.

## Guías relacionadas

- [Diagnostica problemas de sincronización](/desktop/sync-issues)
- [Resuelve conflictos](/desktop/sync-conflicts)
