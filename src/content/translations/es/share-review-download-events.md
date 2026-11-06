---
{
  "articleId": "hc-share-review-download-events",
  "locale": "es",
  "revision": 1,
  "title": "Revisa eventos de descarga de archivos compartidos",
  "summary": "Filtra descargas entre los 25 accesos más recientes, compara el gráfico del intervalo con recuentos de Compartido e interpreta bien los datos anónimos.",
  "category": "sharing",
  "articleSlug": "share-review-download-events",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con filtros locales, límites del punto de conexión, recuento de descargas, nombres de conjuntos y pruebas del repositorio: apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/lib/share/downloads.ts, apps/api/src/lib/repo/repo-d1/shares.ts y apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. No se revisaron descargas en producción.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "revisar eventos de descarga de enlace",
    "registro de descargas compartidas",
    "actividad de descargas",
    "compartir archivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "56a393f95bd154b3a02c941e26d566d7f5f27a37e5028b4fd6ded193287da5ae"
}
---
El filtro de eventos **Descargas** muestra descargas entre los 25 accesos más recientes de un enlace. No filtra por archivo ni destinatario; ninguna fila nombra a quien descargó.

<figure class="help-screenshot"><a href="/screenshots/share-review-download-events-help-workflow-2026-10-14.webp"><img src="/screenshots/share-review-download-events-help-workflow-2026-10-14.webp" alt="Revisión que conecta el total histórico de descargas de Compartido, gráfico del intervalo, filtro de 25 eventos recientes y campos anónimos." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Anota el recuento de la fila antes de abrir estadísticas. Interpreta el gráfico y las filas de descarga cargadas según sus ámbitos distintos. <a href="/screenshots/share-review-download-events-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En la web, elige **Compartido → Míos** y localiza el enlace exacto. Su celda **Vistas** muestra vistas históricas y, debajo, descargas. Anota estas antes de abrir estadísticas. En un conjunto, la fila usa el primer archivo como nombre: conserva URL o ID en tus notas.
2. Revisa **Controles del enlace → Descargas**. **Permitido** permite descargar según la política actual; **Solo lectura** no ofrece esa acción al destinatario. Una URL caducada o revocada no sirve nuevas descargas aunque la política histórica diga Permitido.
3. El detalle de estadísticas no muestra el total histórico de descargas, máximo configurado ni `downloads_left`. Vuelve a la fila elegida en **Compartido** para revisar su total.
4. En **Accesos a lo largo del tiempo**, elige **7 d**, **30 d** o **90 d**. Las barras **Descargas** cuentan eventos de ese intervalo. A diferencia de primeras aperturas, las descargas no se deduplican por visitante. Pueden diferir del total de la fila si hay eventos anteriores.
5. Ve a **Registro de accesos** y selecciona **Descargas**. El navegador filtra solo las 25 filas más recientes cargadas. No pide «todas las descargas» al servidor ni permite pasar a la página siguiente: **Mostrando X de Y eventos** puede revelar descargas anteriores fuera de pantalla.
6. Lee cada fila por **Cuándo**, **Evento**, **Visitante**, **País** y **Dispositivo**. El evento debe ser **Descargado**. Visitante es un prefijo de ocho caracteres de un hash irreversible de IP o `unknown`; país es el código del nodo si existe; dispositivo se deduce del agente de usuario.
7. No atribuyas el evento a un correo invitado. En enlaces restringidos, **Invitado → Verificado** confirma quién completó un código, pero el almacenamiento del registro no conecta eventos con ese correo. No hay filtro por destinatario ni informe de descargas por persona.
8. Si **Descargas** deja la lista vacía, distingue «ninguna de las 25 filas cargadas» de «ninguna nunca». Compara el gráfico y el recuento de descargas en **Compartido**. Las más antiguas pueden quedar fuera de la página actual.
9. Ante una descarga inesperada, compara hora y contexto aproximado de dispositivo/país con caducidad, contraseña, destinatarios y política **Permitido** o **Solo lectura**. Revoca si debe cesar el acceso futuro; no borra una copia ya descargada.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Actividad del enlace: barras de descarga del intervalo, política Permitido o Solo lectura y filas anónimas filtradas." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El gráfico sitúa descargas recientes, la columna indica política y la tabla detalla solo eventos cargados. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Acceso y errores

Tu rol del espacio de trabajo necesita **view_own_shares** para enlaces tuyos o **view_all_shares** para los ajenos. Un miembro limitado a una rama de carpetas solo inspecciona destinos dentro de ella. Los destinos ocultos aparecen como ausentes, igual que los enlaces desconocidos.

Si no se cargan las estadísticas, la página dice **Este enlace para compartir no está disponible** y puede mostrar **Share link not found**, **Associated resource not found**, **You don't have permission to view share links** o **You don't have permission to view this share link**. Usa **Volver a Compartido** para volver a elegir una fila visible.

## Resultado esperado

Identificas las filas visibles de descarga del enlace y explicas su diferencia con las barras del intervalo y el total histórico de **Compartido**. La revisión es anónima y puede ser incompleta al superar 25 eventos.

## Guías relacionadas

- [Lee estadísticas del enlace](/sharing/analytics)
- [Inspecciona un evento de acceso](/sharing/share-access-event)
- [Lee recuentos de visitantes](/sharing/share-read-visitors)
- [Audita una entrega confidencial](/sharing/audit-delivery)
