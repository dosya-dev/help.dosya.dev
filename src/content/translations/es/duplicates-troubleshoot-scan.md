---
{
  "articleId": "hc-duplicates-troubleshoot-scan",
  "locale": "es",
  "revision": 1,
  "title": "Soluciona problemas del análisis de duplicados",
  "summary": "Diagnostica resultados ausentes o atascados: estado del análisis, coincidencia exacta, límites de tamaño de archivo, reintentos y visibilidad del espacio de trabajo.",
  "category": "files",
  "articleSlug": "duplicates-troubleshoot-scan",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/api/src/pages/api/duplicates.ts, apps/api/src/pages/api/internal/duplicate-hash-scan.ts, apps/api/src/lib/duplicates/plan.ts, apps/web/src/pages/duplicates.tsx, apps/cron/src/index.ts y apps/cron/wrangler.jsonc el 14/10/2026. No se inspeccionaron colas de producción.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "solucionar análisis de duplicados",
    "Limpieza de archivos duplicados",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "2c871c0a5dfeda73a717e19614bfc9fae9f513dc1480d4e752b07bed9cd9c911"
}
---
Los resultados solo aparecen cuando los archivos aptos tienen huellas de contenido. La página puede estar vacía mientras sigue el análisis o porque los posibles duplicados no son idénticos byte por byte.

<figure class="help-screenshot"><a href="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp" alt="Cuatro pasos: abre Duplicados, espera al análisis, comprueba si los posibles duplicados son idénticos y actualiza resultados." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El diagrama distingue el retraso del análisis de un resultado válido donde archivos parecidos no son duplicados exactos. <a href="/screenshots/duplicates-troubleshoot-scan-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Reconoce el estado.** Mientras quedan candidatos, dosya muestra **Buscando duplicados en tus archivos** e indica que los resultados aparecen al avanzar el análisis. La web consulta cada 15 segundos. Un fallo muestra **No se pudieron cargar los duplicados.** con **Reintentar**. **No se encontraron duplicados** no es prueba suficiente: el análisis se activa por espacio de trabajo y la página muestra el mismo vacío si la API devuelve `scan_enabled: false`.

## Pasos

1. Verifica espacio de trabajo activo y alcance. Necesitas pertenencia y `access_files`; el confinamiento limita resultados a tu rama y los ocultos se filtran.
2. Confirma que esté activado el análisis del espacio de trabajo. Empieza desactivado hasta que alguien con permiso `change_duplicate_scan` lo active. Si no ves el ajuste, pide a un propietario o a soporte que examine la respuesta `/api/duplicates?workspace_id=...`: `scan_enabled: false` indica que aún no hay veredicto de duplicados.
3. Si aparece **Buscando duplicados en tus archivos**, espera al menos una consulta de 15 segundos y recarga. La tarea programada se ejecuta cada dos minutos; los archivos nuevos pueden no empezar al instante.
4. Compara los archivos fuera de la vista previa. Un grupo requiere el mismo tamaño y huella de contenido; imágenes, exportaciones o documentos con distintos metadatos no son coincidencias exactas.
5. Comprueba el tamaño. Cada ejecución acepta hasta 100 candidatos y 384 MiB en total. Un archivo de más de 256 MiB es demasiado grande para este analizador. Los fallidos dejan de reintentarse tras tres intentos.
6. Si hay más de 100 grupos, solo se muestran los 100 mayores; los totales incluyen todos. Al limpiar los visibles aparecen otros inferiores.
7. Usa **Reintentar** solo si falla la carga. Reintentar desde el navegador no supera los límites ni restablece los intentos agotados para calcular huellas.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Duplicados con dos grupos de coincidencias exactas y resumen de 55 MB recuperables." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La captura muestra los grupos formados tras calcular huellas; es un estado distinto del análisis y el vacío. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Limitación de almacenamiento actual.** El analizador programado lee filas compatibles de D1. No procesa archivos ni colas que solo estén en el almacenamiento de Durable Object; un resultado vacío allí puede reflejar la implementación actual, no contenido único.

**Datos para soporte.** Anota ID del espacio de trabajo y archivos, tamaños en bytes, fechas de subida, si persiste **Buscando duplicados en tus archivos** y el error exacto de carga. No resubas archivos grandes solo para activar las huellas; consume más almacenamiento sin cambiar el límite por archivo.

## Resultado esperado

Los archivos aptos idénticos acaban agrupados o se identifica la causa: análisis desactivado, alcance, visibilidad, tamaño, reintentos agotados, enrutamiento de almacenamiento no compatible o bytes distintos.

## Guías relacionadas

- [Interpreta resultados de duplicados exactos](/files/review-duplicates)
- [Recupera archivos tras solucionar duplicados](/files/restore-deleted)
