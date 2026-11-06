---
{
  "articleId": "hc-duplicates-run-scan",
  "locale": "es",
  "revision": 1,
  "title": "Ejecuta un análisis de duplicados exactos",
  "summary": "Conoce cuándo funciona el análisis de archivos duplicados exactos: análisis limitado a D1, máximo de 256 MiB, progreso, visibilidad y significado de resultados vacíos.",
  "category": "files",
  "articleSlug": "duplicates-run-scan",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado en el código el 14/10/2026 con apps/web/src/pages/duplicates.tsx, apps/web/src/lib/duplicates.ts, apps/api/src/pages/api/duplicates.ts, apps/api/src/pages/api/internal/duplicate-hash-scan.ts, apps/api/src/lib/duplicates/plan.ts, apps/api/src/lib/duplicates/group.ts, apps/api/src/pages/api/workspaces/[id]/settings.ts, apps/cron/src/index.ts y apps/cron/wrangler.jsonc. Se verificaron activación, limitación del analizador a D1 para data_home=do, programación cada dos minutos, consultas de página cada 15 segundos, límites de 100 candidatos y 384 MiB por ejecución, 256 MiB por archivo, tres intentos, acceso, visibilidad, máximo de grupos y etiquetas de vacío/error. Solo código y pruebas locales; no se probaron programación ni lecturas de objetos en producción.",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "ejecutar análisis de duplicados",
    "Limpieza de archivos duplicados",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "4171217d0406f061c47534097cd47b6035fb19f1f42443ddac730e1c5ce46eea"
}
---
dosya busca duplicados exactos en segundo plano. Abrir **Duplicados** no inicia un análisis a petición y la web no tiene botón **Run scan**. Un operador o una sesión cuyo rol tenga permisos **Acceder a Ajustes** y **Cambiar búsqueda de duplicados** debe activarlo mediante la API de ajustes del espacio de trabajo. Los clientes actuales no muestran ese interruptor.

<figure class="help-screenshot"><a href="/screenshots/duplicates-run-scan-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-run-scan-help-workflow-2026-10-14.webp" alt="Análisis de duplicados en cuatro fases: activación por espacio de trabajo, huellas programadas, contador pendiente y grupos de contenido exacto." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Al activar la búsqueda, dosya pone en cola los archivos aptos, calcula huellas por lotes programados y actualiza Duplicados mientras queda trabajo. <a href="/screenshots/duplicates-run-scan-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Confirma con el administrador que el análisis está activado y abre **Duplicados** en el espacio de trabajo deseado. Necesitas **Acceder a Archivos**; si no, la API devuelve `You don't have access to the files page`. La página no muestra `scan_enabled: false` y puede indicar **No se encontraron duplicados** con el análisis desactivado: una pantalla vacía no confirma la activación.
2. Pide a un operador o a soporte que confirme dónde se almacena el contenido. El analizador programado sigue leyendo filas directamente de D1. Si `data_home` es `do`, activar el ajuste reactiva la cola del objeto, pero el analizador limitado a D1 no la procesa: las huellas automáticas no están disponibles para esos archivos.
3. Busca el indicador, como **La búsqueda de duplicados sigue en curso para 24 archivos.** Si hay pendientes, la web consulta cada 15 segundos. Puedes salir: el análisis se ejecuta según su programación si el espacio de trabajo usa almacenamiento D1.
4. Deja que se vacíe una cola programada operativa. El cron de producción se ejecuta cada dos minutos y pide hasta 100 candidatos. Cada ejecución lee hasta 384 MiB de contenido apto; una cola grande puede necesitar varios ciclos.
5. Revisa los grupos al aparecer. Primero se comparan tamaños y solo se leen bytes completos si hay otro archivo del mismo tamaño. Las huellas coincidentes forman un grupo exacto; pueden diferir nombres, extensiones y carpetas.
6. Usa el control de carpeta de cada fila para examinar su ubicación. Se ordenan por creación, más reciente primero; la primera copia lleva **Más reciente**.
7. Lee el total antes de limpiar. La respuesta incluye hasta los 100 grupos con más bytes recuperables. Si hay más, indica **Se muestran los 100 grupos más grandes de _N_. Al limpiarlos, aparecerán los siguientes.** Los totales de cabecera abarcan todos los grupos.

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="Duplicados de dosya con grupos de copias exactas, marcas de más reciente, carpetas, tamaños por grupo y bytes recuperables." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Cada resultado agrupa coincidencias byte por byte y muestra ubicación de carpeta y orden de creación para decidir qué copia conservar. <a href="/screenshots/duplicate-groups-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Los archivos de más de 268.435.456 bytes (256 MiB) se marcan como demasiado grandes y esta versión no calcula su huella. Si falla el cálculo, se hacen como máximo tres intentos. **No se encontraron duplicados** solo indica que no se conocen grupos exactos entre los archivos aptos y visibles; no prueba que los demasiado grandes o fallidos sean distintos.

En un espacio de trabajo `data_home = do`, un contador que no baja concuerda con la limitación conocida. Las huellas existentes pueden formar grupos, pero esperar más ciclos no procesa las filas del objeto; contacta con soporte mientras no haya un analizador que use el repositorio.

El resultado respeta los límites del lector. Un miembro confinado solo ve su rama. Los archivos ocultos para él se quitan antes de agrupar, sin aparecer ni dejar grupos engañosos de un archivo. Con **Ocultar archivos y carpetas** se puede ver contenido oculto según la regla de visibilidad privilegiada.

Si falla la carga, muestra **No se pudieron cargar los duplicados.** con **Reintentar**. **Buscando duplicados en tus archivos** indica trabajo apto pendiente. Al llegar a cero, el estado vacío muestra **No se encontraron duplicados** y **Todos los archivos de este espacio de trabajo son únicos. Las nuevas subidas se comprueban automáticamente.**

## Resultado esperado

En un espacio de trabajo D1 con análisis activado, los archivos aptos se procesan automáticamente, baja el contador entre ejecuciones y aparecen grupos exactos sin cambiar el contenido. Un espacio de trabajo con `data_home = do` no llegará a ese resultado con el analizador actual. Calcular huellas no modifica archivos; solo se eliminan si eliges copias y confirmas moverlas a la papelera.

## Guías relacionadas

- [Revisa duplicados exactos](/files/review-duplicates)
- [Restaura archivos eliminados](/files/restore-deleted)
