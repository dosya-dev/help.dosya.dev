---
{
  "articleId": "hc-desktop-sync-invalid-name",
  "locale": "es",
  "revision": 1,
  "title": "Corrige un error de nombre no válido al sincronizar",
  "summary": "Usa el error exacto de sincronización para decidir si debes cambiar un nombre, reintenta el elemento y confirma que la ruta corregida llega a la nube.",
  "category": "desktop",
  "articleSlug": "desktop-sync-invalid-name",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 15/10/2026 con apps/desktop/src/main/sync/index.ts, apps/desktop/src/renderer/pages/SyncPage.tsx, apps/api/src/pages/api/upload/init.ts, apps/api/src/pages/api/sync/commit.ts, apps/api/src/lib/entity-name.ts y apps/api/src/lib/validation-policy.generated.ts; no se volvió a probar el tratamiento de nombres no válidos en producción.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "nombre no válido en sincronización de escritorio",
    "errores de sincronización de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 6,
  "sourceHash": "1593ca1d3e90265e18e0c668f2da80557da33bda9f6b934a147ec7747f23be81"
}
---
Un nombre poco habitual no es necesariamente inválido. Lee el mensaje exacto en **Problemas** antes de cambiarlo: el servicio de subida normaliza algunos caracteres y cada sistema impone reglas locales distintas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" alt="Problema de nombre no válido en cuatro pasos: localiza el archivo fallido, acorta nombres de más de 255 caracteres, pulsa Reintentar en el emparejamiento y verifica la nube." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Corrige el error de nombre, prepara todos los elementos fallidos de la lista y usa Reintentar del emparejamiento para verificar esta ruta. <a class="workflow-map-full" href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-invalid-name-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Abre **Sincronización** y despliega **N archivos sin sincronizar**. La lista se titula **No se pudieron sincronizar N archivos.** y muestra ruta, error del servidor o sistema, y **Se reintentará** o **Sin reintento**. Guarda una copia antes de renombrar una ruta usada por otra aplicación.

La subida directa de dosya recorta espacios exteriores, sustituye `/` y `\` por `_`, elimina caracteres de control y cambia los nombres completos `.` o `..` por `_`. Si queda vacío, devuelve **file_name is required**. Más de 255 caracteres produce **Nombre demasiado largo (máx. 255 caracteres).**. `<`, `>`, comillas dobles y apóstrofos no se rechazan siempre por esa política.

## Pasos

1. Despliega los archivos fallidos del emparejamiento y localiza el que no se sincronizó; **Reintentar** actúa sobre todos sus errores listados.
2. Copia la ruta completa y el error exacto antes de decidir si debes renombrarlo.
3. Si dice **Nombre demasiado largo (máx. 255 caracteres).**, acorta el nombre final a 255 caracteres o menos y conserva la extensión útil.
4. Ante un rechazo del sistema de archivos local, quita solo el carácter o forma de ruta que indique el error y mantén un nombre único en su carpeta.
5. Vuelve al emparejamiento y pulsa su único **Reintentar** solo cuando todos los errores listados estén listos para otro intento; evita **Borrar**, que solo descarta los errores registrados.
6. Confirma que desaparece la fila tras transferir y comprueba la ruta corregida en la nube, el tamaño y que el contenido sea legible.

Normalmente se reintenta un elemento fallido hasta cinco veces antes de marcarlo **Sin reintento**. Renombrar muchos archivos por una lista genérica de compatibilidad puede causar cambios o colisiones innecesarios. Corrige antes una ruta representativa.

## Resultado esperado

El elemento corregido se sube con el nombre único previsto y desaparece de la lista de errores. El original local sigue disponible con su nombre nuevo y los demás archivos no cambian.

Si sigue fallando tras renombrarlo, anota el error nuevo exacto. Un separador quizá ya se normalizó; un fallo de permisos, colisión, longitud de ruta o archivo bloqueado requiere otra solución.

## Guías relacionadas

- [Diagnostica problemas de sincronización](/desktop/sync-issues)
- [Resuelve conflictos](/desktop/sync-conflicts)
