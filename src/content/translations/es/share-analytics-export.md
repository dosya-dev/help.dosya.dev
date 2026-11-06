---
{
  "articleId": "hc-share-analytics-export",
  "locale": "es",
  "revision": 1,
  "title": "Registra estadísticas de elementos compartidos con seguridad",
  "summary": "Comprende por qué no puedes exportar las estadísticas de un enlace, qué contienen las 25 filas visibles y qué pruebas puedes registrar con seguridad.",
  "category": "sharing",
  "articleSlug": "export-analytics",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con interfaz local, API, contrato de repositorio y generador de exportación de cuenta: apps/web/src/pages/share-analytics.tsx; apps/api/src/pages/api/shares/[id]/analytics.ts; apps/api/src/lib/repo/repo-d1/shares.ts; apps/api/src/lib/repo/contract/shares.contract.unit.test.ts; apps/api/src/lib/account/export/report.ts. Sin intentos de exportación en producción. Comprobación puntual el 2026-10-23 con apps/web/src/pages/share-analytics.tsx y apps/api/src/pages/api/shares/[id]/analytics.ts: no existe exportación por enlace. El título describe registro manual o captura de pruebas visibles limitadas. Se conservan instrucciones y fecha de revisión completa; sin exportación en producción.",
  "related": [
    "hc-share-analytics",
    "hc-workspace-activity"
  ],
  "keywords": [
    "exportar estadísticas",
    "informe CSV de elementos compartidos",
    "informe de actividad de descargas",
    "compartir archivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "735ea521b635dacef221f675e0146dac2fd65e07720dfe027c7bf51be68b876e"
}
---
dosya no ofrece CSV, hoja de cálculo ni descarga de estadísticas de un enlace. La página permite revisar la actividad y carga solo los 25 eventos más recientes. No presentes una captura o tabla copiada como exportación completa.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/export-analytics-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/export-analytics-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/export-analytics-workflow-map-2026-10-14.webp" alt="Pruebas de estadísticas: Shared, enlace elegido, intervalo y filtros de eventos, límite de 25 filas y notas controladas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Revisa el enlace en el navegador y anota solo las pruebas limitadas visibles. No existe exportación por enlace. <a class="workflow-map-full" href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/export-analytics-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En la web abre **Compartido → Míos**. Identifica la fila por nombre, región, caducidad y estado. **Vistas** también muestra descargas históricas. Anota ambas cifras si hacen falta: los detalles no las repiten.
2. Comprueba la barra de la URL y la cabecera. Identifica archivo o carpeta, remitente, hora de creación y estado **Activa**, **Expiring**, **Caducado** o **Revocado**. Un conjunto usa el nombre del primer archivo: conserva el identificador si hay otros parecidos.
3. Elige **7 d**, **30 d** o **90 d** en **Accesos a lo largo del tiempo**. Solo cambia el gráfico diario **Primeras aperturas**/**Descargas**. Exposición, alcance, destinatarios y total del registro no se limitan al intervalo; los contadores históricos siguen en **Compartido**.
4. En **Registro de accesos**, usa **Todos**, **Aperturas** o **Descargas**. Filtran las 25 filas cargadas, recientes primero, sin pedir todas las coincidencias. **Mostrando X de Y eventos** distingue filas visibles del total histórico.
5. Anota identificador, estado, intervalo, cifras históricas recogidas antes, la línea **Mostrando X de Y eventos** y solo los campos necesarios. Una fila contiene **Cuándo**, **Evento**, **Visitante** opaco de ocho caracteres o `unknown`, código de país de dos letras o marca de ausencia y **Dispositivo** analizado.
6. Si `Y` supera 25, indica observación parcial del navegador. Los países también salen de filas cargadas. Dispositivos/navegadores pueden abarcar hasta los primeros 5.000 visitantes distintos y muestran **Recuento de los primeros 5.000 visitantes.** al llegar al límite.
7. **Nota de pruebas:** Guarda lo capturado en el sistema privado aprobado de la organización y borra copias temporales tras la revisión. Identificadores de visitante, correos y horas son datos operativos aunque aquí no se revele la IP original.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Estadísticas anotadas como pruebas solo del navegador, sin ser un informe completo descargable." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La vista respalda una revisión puntual, pero sus 25 accesos recientes no establecen un historial de eventos completo. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## La exportación de cuenta es distinta

El archivo comprimido de datos de cuenta contiene `sharing.csv` para enlaces y solicitudes de archivos, y `activity.csv` para auditoría del espacio de trabajo. No incluye filas de acceso `share_views` por enlace. Generarlo no suple la exportación de estadísticas ausente.

Los enlaces de destinatarios concretos tampoco identifican a cada persona que abre o descarga. La lista prueba qué correos aceptaron el código. La tabla de eventos sigue anónima: su fila guardada no tiene columna de destinatario.

## Si la página no está disponible

**Este enlace para compartir no está disponible** puede indicar registro o recurso quitado, destino oculto para ti, fuera de tu ámbito de carpeta o rol sin acceso. El propietario creador puede usar **view_own_shares**; revisar enlaces ajenos exige **view_all_shares**. Los rechazos de la API incluyen **You don't have permission to view share links** y **You don't have permission to view this share link**.

## Resultado esperado

El revisor tiene una observación limitada y bien identificada, sin llamarla «exportación». La página no genera ningún archivo, no contacta con destinatarios ni cambia ajustes.

## Guías relacionadas

- [Lee estadísticas del enlace](/sharing/analytics)
- [Revisa un evento de acceso](/sharing/share-access-event)
- [Revisa eventos de descarga](/sharing/share-review-download-events)
- [Lee actividad del espacio de trabajo](/workspaces/activity)
