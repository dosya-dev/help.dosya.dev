---
{
  "articleId": "hc-rclone-check-transfer",
  "locale": "es",
  "revision": 1,
  "title": "Verifica una transferencia de rclone con sumas de comprobación",
  "summary": "Compara los bytes descargados tras una transferencia WebDAV de rclone y anota rutas ausentes o distintas. Que el comando acabe bien es solo una comprobación.",
  "category": "integrations",
  "articleSlug": "rclone-check-transfer",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/help/src/content/articles/rclone-download.md, apps/api/src/lib/webdav/methods/get.ts, apps/api/src/lib/webdav/xml.ts y apps/api/src/lib/webdav/methods/get.content-headers.unit.test.ts. No se ejecutaron comandos contra almacenamiento en producción.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "verificar transferencia rclone",
    "procesos avanzados de rclone",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "b72881067502cf714f3c1a07cbb2bf1ef5bc1b06b1b9930ee8b2a61a5e4e6f69"
}
---
El resumen de una copia correcta no compara bytes. En el proceso publicado de WebDAV de dosya, usa un destino local separado y `rclone check --download` para que el backend genérico `other` lea el contenido sin presuponer un hash remoto compatible.


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" alt="Proceso en cuatro fases: conservar ambas rutas, comparar bytes descargados, registrar discrepancias y verificar un archivo descargado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Proceso en cuatro fases: conservar ambas rutas, comparar bytes descargados, registrar discrepancias y verificar un archivo descargado. <a class="workflow-map-full" href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-check-transfer-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Guarda el origen y el destino exactos de la transferencia completada. Comprueba también si una conexión remota normal necesita el prefijo `All/` o si una con carpeta de referencia expone esa carpeta directamente.
2. Lista ambos árboles de forma recursiva y conserva el resultado antes de comprobarlos: `rclone lsf ./sample-source --recursive` y `rclone lsf dosya-webdav:All/rclone-checks --recursive`.
3. Ejecuta una comparación de solo lectura: `rclone check ./sample-source dosya-webdav:All/rclone-checks --download`.
4. Añade `--one-way` solo si esperas archivos exclusivos del destino que no deban contar como errores. No lo uses para ocultar archivos del origen ausentes en el destino.
5. Lee todas las rutas ausentes, distintas o ilegibles y captura el estado inmediato del proceso con `echo $?` o `$LASTEXITCODE` en PowerShell.
6. Verifica un archivo descargado antes de borrar su origen local. La comprobación `--download` vuelve a leer bytes remotos y consume cuota.

WebDAV de dosya puede exponer fechas, ETags y una propiedad SHA-256 guardada, pero el backend genérico `other` no garantiza comparar hashes totalmente compatibles. La comparación explícita mediante descarga no modifica ningún árbol.


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="Referencia de «Verifica transferencias con sumas de comprobación»: página general de rclone en dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Verifica una transferencia de rclone con sumas de comprobación»: página general de rclone en dosya. <a href="/screenshots/developer-rclone-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La comprobación solo termina sin errores si cada ruta de origen requerida tiene bytes idénticos en el destino. Solo se ignoran elementos esperados exclusivos del destino si elegiste `--one-way`. Todas las discrepancias quedan registradas para corregirlas.

Los errores HTTP `401`, `403`, `404`, `423` y `429` son fallos de verificación, no coincidencias de contenido. Resuelve credenciales, permisos, rutas, bloqueos o Retry-After antes de repetir la comprobación.

## Guías relacionadas

- [Copia con rclone](/integrations/rclone)
- [Descarga con rclone](/integrations/rclone-download)
