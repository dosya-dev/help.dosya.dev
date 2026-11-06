---
{
  "articleId": "hc-desktop-sync-reconnect",
  "locale": "es",
  "revision": 1,
  "title": "Reconecta la sincronización tras suspender o cambiar de red",
  "summary": "Recupera la sincronización tras interrupciones de Wi-Fi, suspensión, proxy o sesión. Conoce los plazos de reintento y verifica los archivos en ambos extremos.",
  "category": "desktop",
  "articleSlug": "desktop-sync-reconnect",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "El 14/10/2026 se revisó la reconexión en `apps/desktop/src/main/sync/network-errors.ts`, `remote-client.ts`, `index.ts`, `remote-poller.ts` y los controles de Sincronización → Resumen. No se probó la recuperación en producción.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "reconectar sincronización de escritorio",
    "sincronización avanzada de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "894c2dfbab5522d377e3c6bf959ad40f3e3c53995f28204ad5620076e070f380"
}
---
dosya deja el emparejamiento afectado en **Desconectado** si no alcanza el servicio y lo reanuda al volver la conexión. El mensaje exacto es **No se puede conectar con dosya.dev ahora mismo. La sincronización se reanudará automáticamente cuando vuelva la conexión.** Mantén la aplicación activa mientras recuperas la red.

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" alt="Flujo para restaurar la conexión, esperar la comprobación automática y revisar la actividad de sincronización reanudada." width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>Restaura primero la conexión y deja que el emparejamiento detenido la compruebe y se reanude antes de forzar otro ciclo. <a class="workflow-map-full" href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Antes de empezar

- Confirma que la carpeta local siga accesible o que el disco externo siga montado. Recuperar la red no repara una ruta local ausente.
- Anota el estado y el error completo del aviso emergente antes de reiniciar. **Desconectado**, **En espera**, **Requiere permiso**, **Requiere atención** y **Error** requieren soluciones distintas.
- Conserva archivos locales parciales y datos temporales de dosya durante la recuperación. Quitarlos puede descartar el estado para reanudar descargas.
- Los permisos de espacio de trabajo y archivos siguen vigentes al reconectar. Recuperar Wi-Fi no resuelve el acceso insuficiente de un miembro autenticado.

## Pasos

1. Abre **Sincronización → Resumen** e identifica el emparejamiento por carpeta en la nube y ruta local. Si falla cargar el estado, muestra **No se pudo leer el estado.** y **La app no pudo conectarse al motor de sincronización. Prueba a reiniciar dosya.** Pulsa **Reintentar** antes de reiniciar.
2. Restaura Wi-Fi, Ethernet, VPN o proxy. Abre una vista normal del espacio de trabajo para confirmar que el servicio de dosya responde, sin crear un emparejamiento de sustitución.
3. Mantén abierto el proceso. Ante fallos reintentables, las solicitudes esperan aproximadamente **1, 3 y 8 segundos**. El ciclo de recuperación del motor comprueba el emparejamiento Desconectado cada **30 segundos**.
4. Cuando el navegador emite el evento `online` o reactivas el ordenador, se solicita una comprobación inmediata y se borra la decisión de proxy en caché. Sin ello, una ruta de proxy cambiada puede seguir en caché hasta **60 segundos** antes de recalcularse.
5. Busca **Connection restored - resuming sync** en Actividad. Según el modo, reinicia observador y sondeo y puede volver a analizar. Un ciclo activo sin progreso solo puede generar **Still working:** tras más de 30 segundos de inactividad; como se comprueba en el próximo ciclo de 30 segundos, suele aparecer entre 30 y 60 segundos desde el último progreso.
6. Pulsa **Sincronizar** de la fila solo con la conexión recuperada si quieres otro ciclo. Si un emparejamiento configurado perdió su instancia en ejecución, también intenta iniciarlo.
7. Verifica un archivo afectado en destino. Las descargas reanudables usan `.dosya-sync-tmp` y validadores; las subidas multiparte pueden continuar las partes pendientes. El nombre final solo debería aparecer tras completar y colocar la descarga.

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Actividad de sincronización de escritorio con operaciones recientes de carpetas para confirmar la recuperación tras perder conexión." width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>Identifica la carpeta afectada en las entradas de reconexión y transferencias posteriores y revisa su copia de destino. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

El aviso Desconectado desaparece tras comprobar con éxito el servidor. El emparejamiento reanuda el trabajo y continúa los cambios pendientes permitidos por su modo. Los archivos completados antes siguen completos; reanudar no debería exigir reconstruir el emparejamiento.

Al suspender y reactivar el ordenador se usa una pausa transitoria. Al reactivarlo, se reanuda sin guardar una pausa global manual. **Pausar** o **Pausar todo** a propósito exige reanudar a mano. Las pausas temporizadas conservan su plazo de 30 minutos, 1, 4 u 8 horas tras reiniciar la aplicación.

## Resolución de problemas

**El mensaje es La sesión ha caducado. Inicia sesión de nuevo.** Inicia sesión. Renovarla solicita una comprobación inmediata; el ciclo en segundo plano también comprueba estos emparejamientos cada 30 segundos. Reconectar la red no renueva la autenticación.

**La fila indica En espera.** Respeta el plazo del límite de solicitudes. El motor programa la recuperación con el intervalo del servidor más un segundo de margen; pulsar Sincronizar repetidamente no lo acorta.

**macOS vuelve a pedir permiso.** Pulsa **Elegir otra carpeta** y elige la misma carpeta local. Es un problema del marcador de acceso de la aplicación aislada, no de red.

**La conexión cambió sin perderse.** Cambiar de VPN o proxy de empresa quizá no emita el evento online. Espera los 60 segundos de caché de proxy o reinicia dosya si la ruta sigue obsoleta.

**Quedan errores tras recuperar la conexión.** Despliega **N archivos sin sincronizar**, corrige cada causa y pulsa **Reintentar** de la lista. El transporte puede reanudarse mientras bloqueos, límites de almacenamiento o permisos locales impiden transferir un archivo.

## Guías relacionadas

- [Diagnostica la sincronización](/desktop/sync-issues)
- [Elige un modo](/desktop/sync-modes)
