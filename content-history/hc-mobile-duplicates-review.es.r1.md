---
{
  "articleId": "hc-mobile-duplicates-review",
  "locale": "es",
  "revision": 1,
  "title": "Revisa duplicados exactos en el móvil",
  "summary": "Revisa archivos idénticos en el móvil, conserva el más reciente, conoce el límite de 100 grupos y mueve con seguridad las copias seleccionadas a la papelera.",
  "category": "files",
  "articleSlug": "mobile-duplicates-review",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/app/duplicates.tsx, apps/mobile/src/duplicates/api.ts, apps/mobile/src/duplicates/select.ts y apps/api/src/pages/api/duplicates.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "revisar duplicados en el móvil",
    "Herramientas de archivos del móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "78c5c53291850bc667ebb501650193dfe524d3e53b542e54593bbeb6f2111771"
}
---
**Duplicados** agrupa por huella de contenido; los nombres coincidentes no bastan. Solo usa el espacio de trabajo activo y puede mostrar una lista parcial mientras se calculan huellas de archivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" alt="Revisión de duplicados: grupos por huella de contenido, marcas de más reciente y rutas de carpeta, Todas menos la más reciente, aviso de ninguna copia y Mover a la papelera." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Revisa duplicados: espera a las huellas, examina cada grupo idéntico, conserva el más reciente o selecciona manualmente, revisa bytes recuperables y mueve lo elegido a la papelera. <a class="workflow-map-full" href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-duplicates-review-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Cada grupo ordena sus archivos del más reciente al más antiguo. El primero lleva **Más reciente**; cada fila muestra su ruta de carpeta o **Raíz del espacio de trabajo**.

## Pasos

1. Confirma el espacio de trabajo en la cabecera y abre **Ajustes** → **Duplicados**.
2. Si aparece **Análisis en curso: _N_ archivos. La lista se irá completando.**, espera la consulta de 15 segundos y deja que siga el cálculo.
3. Abre cada grupo visible y compara: nombre, número de copias, bytes recuperables, rutas de carpeta y marca **Más reciente**.
4. Selecciona copias individuales o usa **Todas menos la más reciente** para elegir las antiguas de todos los grupos visibles.
5. Comprueba recuento y bytes seleccionados; si elegiste todas las copias de algún grupo, lee el aviso de que no quedará ninguna.
6. Elige **Papelera**, confirma **Mover a la papelera** y verifica el aviso y el listado actualizado.

### Límites de visualización y eliminación

El servidor devuelve los 100 grupos más grandes e indica el total real. Si hay más, muestra **Se muestran los 100 grupos más grandes de un total de _N_. Elimina estos grupos y aparecerán los siguientes.**

Se envían lotes de 500 ID de archivo. Van a la papelera, sin eliminarse definitivamente. **Se han movido _N_ a la papelera.** solo aparece si se completan todos los lotes; la implementación actual no puede producir un recuento de éxito parcial.

Si falla un lote posterior, dosya muestra el error o **No se pudieron mover los archivos a la papelera.** si no hay mensaje específico y actualiza la consulta de duplicados: los primeros lotes pueden haber movido archivos. Comprueba qué queda antes de repetir toda la selección. **No se han podido comprobar los duplicados.** ofrece **Reintentar**; es distinto de **No hay duplicados / En este espacio de trabajo no hay archivos duplicados.** La API devuelve `scan_enabled: false` si el análisis está desactivado, pero el adaptador móvil omite ese campo. Por eso muestra **No hay duplicados** tanto en un análisis activo sin duplicados como en un espacio de trabajo nunca analizado. Confirma el ajuste fuera de esta pantalla antes de dar el vacío por prueba de que no existen duplicados.

## Resultado esperado

Solo los ID de archivo confirmados van a la papelera, sus bytes quedan recuperables y se actualiza la lista. Con **Todas menos la más reciente** queda al menos una copia; seleccionar todas manualmente requiere un aviso explícito.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Revisa duplicados](/files/review-duplicates)
