---
{
  "articleId": "hc-desktop-transfer-concurrency",
  "locale": "es",
  "revision": 1,
  "title": "Ajusta las transferencias simultáneas de escritorio",
  "summary": "Ajusta las transferencias simultáneas y el ancho de banda de sincronización. Comprueba cuántas tareas se ejecutan y su velocidad sin sobrecargar el ordenador.",
  "category": "desktop",
  "articleSlug": "desktop-transfer-concurrency",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión de `apps/desktop/src/renderer/pages/SyncPage.tsx`, `apps/desktop/src/main/sync/types.ts`, `transfer-concurrency.ts` y ajustes en directo del semáforo en `index.ts` el 14/10/2026. No se probó el comportamiento de producción para esta revisión.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "transferencias simultáneas de escritorio",
    "sincronización avanzada de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "2a6c815b677b42356ee77691e248b76af8ec12307d4de5ae98d875724d65648d"
}
---
Usa **Sincronización → Ajustes** para equilibrar velocidad y uso de CPU, memoria, disco y red. **Máx. transferencias simultáneas** indica un intervalo de 1–10 y empieza en 3. Tómalo como intervalo recomendado: el guardado actual acepta cualquier número positivo, también fracciones y valores superiores a 10. El motor aplica el ajuste en cuanto lo guardas; no hace falta reiniciar el trabajo activo.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" alt="Ajuste de Máx. transferencias simultáneas en escritorio, guardado y comprobación del progreso en directo." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>Ajusta las transferencias simultáneas de base en Ajustes de Sincronización, guarda y evalúa con una subida o descarga real, no solo con el número. <a class="workflow-map-full" href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-transfer-concurrency-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Antes de empezar

- No cambies una carpeta importante durante la prueba. Usa un emparejamiento con varios archivos desechables para poder transferir varios a la vez.
- Anota los valores actuales de **Máx. transferencias simultáneas**, **Límite de subida (KB/s)** y **Límite de descarga (KB/s)** antes de editarlos.
- Confirma que el emparejamiento no esté **En pausa**, **Desconectado**, **En espera**, **Requiere atención** o **Requiere permiso**. El ajuste no permite saltarse esos estados.
- Es un ajuste de sincronización para todo el dispositivo, no un control de plan ni rol de espacio de trabajo. El miembro con sesión iniciada sigue necesitando permiso para leer y escribir los archivos en la nube implicados.

## Pasos

1. Abre **Sincronización**, pulsa **Ajustes** y busca **Máx. transferencias simultáneas**.
2. Introduce un entero de **1** a **10**, el intervalo que anuncia el control. Empieza por **3**, su valor inicial. Usa 1–2 si el ordenador o la conexión tienen pocos recursos; aumenta de uno en uno mientras ambos respondan bien. Aunque el guardado y el motor aceptan fracciones positivas y valores mayores de 10, no están validados como ajustes admitidos y pueden generar cantidades de tareas inesperadas.
3. Si el problema es el ancho de banda, ajusta **Límite de subida (KB/s)** o **Límite de descarga (KB/s)**. **0** significa sin límite; cada límite se comparte entre todas las transferencias, no se concede por archivo.
4. Pulsa **Guardar ajustes**. Aparece **Ajustes guardados**. La aplicación guarda las velocidades en bytes por segundo y actualiza el control de transferencias activo.
5. Vuelve a **Resumen**, pulsa **Sincronizar** en el emparejamiento de prueba y observa el progreso. La fila puede mostrar porcentaje, archivos o bytes, velocidad y tiempo estimado. Abre **Actividad** para distinguir análisis y comparación de la transferencia de bytes.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Actividad de Sincronización de escritorio con operaciones fechadas para evaluar el cambio de transferencias simultáneas." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Actividad indica si el emparejamiento compara, analiza, sube o descarga mientras evalúas el nuevo número de transferencias simultáneas. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

El número es un valor base. No garantiza esa cantidad exacta de solicitudes de red en todo momento. La sincronización general usa el valor positivo guardado en su semáforo de transferencias entre emparejamientos. Los lotes directos con URL firmada redondean primero hacia abajo y calculan grupos mayores: para archivos normales o mixtos usan `min(12, max(2, floor(setting) × 2))`; para archivos de **256 KiB o menos**, hasta el doble, con un máximo de 16. Con el valor inicial 3, los máximos son 6 tareas normales y 12 para archivos pequeños. Un solo archivo, el análisis, los límites de solicitudes de la API o de ancho de banda pueden dejar capacidad sin usar.

## Resultado esperado

Tras **Guardar ajustes**, un ciclo de prueba con trabajo pendiente continúa con el nuevo límite del dispositivo. Los archivos llegan al destino que exige el modo y la aplicación sigue respondiendo. No hay contador separado de tareas de subida directa calculadas: verifica archivos completados, velocidad y errores, sin deducir la simultaneidad de una sola barra.

## Solución de problemas

**El valor funciona de forma inesperada.** Vuelve a un entero de 1 a 10. El control anuncia ese intervalo, pero el guardado no exige un entero ni aplica el máximo. No uses cero para indicar sin límite: solo significa eso en los dos campos de ancho de banda.

**Un valor mayor va más lento.** Vuelve al anterior. Muchos archivos pequeños, la carga del disco, los límites de solicitudes del servidor o un límite compartido de ancho de banda pueden hacer inútiles las tareas extra. Una fila **En espera** se reanuda según el plazo de reintento del servidor.

**Las transferencias siguen una a una.** Confirma que haya varios archivos aptos listos a la vez. Un archivo grande, una fase de análisis, un conflicto o una cola de un archivo no demuestran trabajo en paralelo.

**Los ajustes se guardan, pero hay archivos con errores.** Despliega **N archivos sin sincronizar** en Resumen y lee cada motivo. El ajuste no corrige permisos, límites de almacenamiento, bloqueos ni una ruta local no disponible.

## Guías relacionadas

- [Diagnostica la sincronización](/desktop/sync-issues)
- [Elige el modo](/desktop/sync-modes)
