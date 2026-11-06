---
{
  "articleId": "hc-desktop-read-activity-row",
  "locale": "es",
  "revision": 1,
  "title": "Interpreta una fila de actividad de sincronización de escritorio",
  "summary": "Interpreta las horas, los nombres de emparejamientos, los mensajes y el tiempo transcurrido en Actividad, y consulta el progreso de las transferencias en Resumen.",
  "category": "desktop",
  "articleSlug": "desktop-read-activity-row",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificación local con apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/index.ts y apps/desktop/src/main/sync/types.ts. No se leyeron registros de sincronización de producción ni datos de espacios de trabajo de clientes.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "interpretar filas de actividad de escritorio",
    "diagnóstico y recuperación de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "4a0dd593a887fb07377f05d01e21ca11e99237924715bd18b0980ca7fccb5587"
}
---
Una fila de **Sincronización → Actividad** es un mensaje del motor con hora, no un comprobante estructurado de transferencia. La dirección del archivo, los bytes, el porcentaje y el tiempo restante aparecen aparte en **Resumen** durante la transferencia.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" alt="Cuatro paneles: Actividad vacía, hora local del registro, columna de carpeta en la nube o ID del emparejamiento y detalles de transferencia en directo de Resumen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lee la hora y la identidad del emparejamiento en Actividad; usa Resumen para dirección, bytes, velocidad o tiempo restante. <a class="workflow-map-full" href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Antes de empezar**

- Abre **Sincronización** e identifica el emparejamiento o la carpeta en la nube que corresponda.
- Actividad recibe el registro reciente global. Cambiar de espacio de trabajo no prueba que todas las líneas visibles sean del elegido.

## Pasos

1. Elige **Actividad**. Si no hay entradas, muestra **Aún sin actividad** y **La actividad aparecerá aquí cuando empiece la sincronización.**.
2. La primera columna es la hora local con horas, minutos y segundos: cuándo el motor añadió el mensaje, no un comprobante de finalización del servidor.
3. La segunda es el nombre de carpeta en la nube. Si la lista actual de emparejamientos no resuelve el ID del registro, muestra sus primeros ocho caracteres.
4. El resto es el mensaje del motor. Interpreta exactamente lo que dice; no hay campos separados de dirección, progreso o estado final.
5. La cabecera en directo muestra los emparejamientos que se sincronizan: carpeta en la nube, `statusText` o **Sincronizando…** y un reloj de tiempo transcurrido que cambia cada segundo.
6. Ve a **Resumen** para iconos de subida/descarga activos, nombres de archivo, bytes transferidos, recuentos, porcentaje, contexto de velocidad y tiempo restante. Se muestran hasta cinco filas activas antes de `+N más en transferencia…`.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Actividad de sincronización de escritorio verificada con columnas de hora, identificador de carpeta y mensaje." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Cada línea visible consta de hora, etiqueta del emparejamiento y mensaje del motor. Las métricas de transferencia están aparte. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La lectura correcta vincula la hora y el mensaje del motor a un emparejamiento sin inventar campos estructurados. El motor conserva hasta 200 entradas; cada respuesta de estado muestra las últimas 50.

Si parece no avanzar, compara la cabecera en directo y el estado de Resumen antes de informar. Actividad puede no mostrar mensajes durante una fase larga aunque el reloj que cambia cada segundo confirme que el emparejamiento sigue activo.

## Guías relacionadas

- [Resuelve problemas de sincronización](/desktop/sync-issues)
- [Crea un informe de problemas de escritorio](/desktop/desktop-problem-report)
