---
{
  "articleId": "hc-rclone-limit-transfer-concurrency",
  "locale": "es",
  "revision": 1,
  "title": "Limita las transferencias simultáneas de rclone",
  "summary": "Reduce archivos y flujos de descarga paralelos de rclone, prueba una copia WebDAV controlada y usa los datos de Retry-After para elegir una concurrencia estable.",
  "category": "integrations",
  "articleSlug": "rclone-limit-transfer-concurrency",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/help/src/content/articles/rclone-copy.md, apps/help/src/content/articles/rclone-download.md, apps/api/src/pages/webdav/[...path].usage-placement.unit.test.ts y apps/api/src/lib/webdav/methods/get.ts. No se hicieron pruebas de carga en producción.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "limitar transferencias simultáneas de rclone",
    "automatización con rclone",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "ba34c926bdcf33183eb78cce71acb8ee83328a6ada195b44e7efb8131ca8a6d4"
}
---
rclone suele transferir cuatro archivos en paralelo. Al descargar archivos grandes de la nube al ordenador, puede abrir además cuatro flujos por intervalos al superar 256 MiB. `--transfers 1` por sí solo no garantiza una sola descarga activa de dosya.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" alt="Cuatro pasos: comprueba la dirección con una simulación, limita transferencias y comprobaciones, desactiva flujos multihilo y conserva Retry-After." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: comprueba la dirección con una simulación, limita transferencias y comprobaciones, desactiva flujos multihilo y conserva Retry-After. <a class="workflow-map-full" href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Empieza con una carpeta sin información confidencial. Anota comando, versión de rclone, dirección y límites de transferencia de clave de API o rol.
2. Simula las mismas rutas con `--dry-run`. Cambiar la concurrencia no corrige un origen y un destino invertidos.
3. Para subidas o copias normales, empieza con `--transfers 1 --checkers 2`. Aumenta un valor cada vez, solo tras una ejecución medida sin errores.
4. Al descargar de dosya a local, añade `--multi-thread-streams 0` si cada archivo debe usar un solo flujo por intervalos: `rclone copy dosya-webdav:All/sample ./sample-download --transfers 1 --multi-thread-streams 0 --progress`.
5. Busca HTTP `429` y conserva `Retry-After`. Reducir la concurrencia no evita límites diarios de transferencia de salida, almacenamiento, solicitudes ni tamaño por archivo.
6. Registra tiempo transcurrido, errores finales y código de salida. Conserva los ajustes mínimos que cumplen el plazo de la tarea sin alcanzar repetidamente el límite de solicitudes.

Cada GET WebDAV en flujo continuo, incluidos los intervalos, ocupa su propia plaza de uso. El tráfico de protocolo evita los máximos de llamadas y concurrencia impuestos por el plan, pero respeta los límites explícitos de clave y rol. Las subidas siguen sujetas a almacenamiento y políticas de archivos.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Referencia de «Limita las transferencias simultáneas de rclone»: página de rclone en dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Limita las transferencias simultáneas de rclone»: página de rclone en dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La transferencia termina sin `429`, tiempos de espera agotados o rechazos de plaza sin explicar. Las opciones registradas limitan archivos paralelos y, al descargar, los flujos internos de un archivo grande.

Si el servidor indica una espera, respétala sin iniciar ejecuciones solapadas. Una muestra correcta con baja concurrencia seguida de fallos al aumentarla indica que debes volver al último valor estable, no añadir reintentos ilimitados.

## Guías relacionadas

- [Usa rclone con dosya](/integrations/rclone)
- [Simula una sincronización con rclone](/integrations/rclone-sync-dry-run)
