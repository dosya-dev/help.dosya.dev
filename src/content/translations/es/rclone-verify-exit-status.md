---
{
  "articleId": "hc-rclone-verify-exit-status",
  "locale": "es",
  "revision": 1,
  "title": "Verifica el código de salida de una automatización con rclone",
  "summary": "Guarda de inmediato el código de salida de rclone, conserva los errores finales y compara los bytes del destino antes de registrar una transferencia como correcta.",
  "category": "integrations",
  "articleSlug": "rclone-verify-exit-status",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Fuente revisada localmente el 14/10/2026 frente a apps/help/src/content/articles/rclone-copy.md, apps/help/src/content/articles/rclone-download.md, apps/api/src/lib/webdav/methods/get.ts y apps/api/src/lib/webdav/methods/put.ts. Se documentó la gestión del código de salida sin una transferencia en producción.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "verificar código de salida de rclone",
    "detalles de automatización con rclone",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "5e762cef8cc557fe63084afede6f878882108761d5fe2c829e4b9833f052818a"
}
---
Guarda el código de salida de rclone justo después del comando, antes de que otro comando lo sobrescriba. `0` indica que esa ejecución no informa de errores pendientes. También puede indicar que no hacía falta transferir nada. No prueba el contenido.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" alt="Cuatro pasos: ejecuta la copia con registro, guarda de inmediato el código de salida, compara los bytes por separado y exige que ambos códigos indiquen éxito." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: ejecuta la copia con registro, guarda de inmediato el código de salida, compara los bytes por separado y exige que ambos códigos indiquen éxito. <a class="workflow-map-full" href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Ejecuta la copia programada o manual con un registro persistente y estadísticas. Indica claramente origen y destino.
2. En un intérprete POSIX, asigna `status=$?` en la línea siguiente. En PowerShell, asigna `$status = $LASTEXITCODE` antes de listar o comprobar nada más.
3. Conserva el resumen final y todos los errores previos. Un fallo en varios archivos puede dejar otros ya guardados correctamente.
4. Si `status` no es cero, marca el trabajo como fallido y revisa el destino antes de reintentar. No borres el registro ni repitas automáticamente todo el lote.
5. Si el código de salida de la copia es cero, ejecuta una comparación aparte de solo lectura, como `rclone check SOURCE DESTINATION --download`. Guarda su código de salida por separado.
6. Informa de éxito solo si ambos códigos son cero y coinciden los bytes de muestras representativas del destino. Guarda hora, rutas, versión de rclone y recuentos junto al comprobante.

En WebDAV de dosya, un PUT correcto al mismo nombre crea una versión nueva del archivo. Un error posterior no la revierte. Asimismo, `copy` conserva los archivos exclusivos del destino. Su presencia no demuestra que esta ejecución procesara el origen.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Referencia de «Verifica el código de salida de una automatización con rclone»: página de rclone de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Verifica el código de salida de una automatización con rclone»: página de rclone de dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La automatización registra éxito solo tras finalizar sin errores tanto la transferencia como la comparación independiente, con registros de esa ejecución. Si un código de salida no es cero, se conservan sus pruebas y se bloquean las acciones posteriores que dependen del éxito.

Una cadena de procesos del intérprete puede ocultar el código de rclone tras otro proceso si no se guarda bien. Prueba el programa que lo ejecuta con un origen inexistente a propósito antes de fiarte de los avisos. Después, quita esa ruta de prueba.

## Guías relacionadas

- [Usa rclone con dosya](/integrations/rclone)
- [Haz una simulación de sync con rclone](/integrations/rclone-sync-dry-run)
