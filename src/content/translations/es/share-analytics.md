---
{
  "articleId": "hc-share-analytics",
  "locale": "es",
  "revision": 1,
  "title": "Lee las estadísticas de un enlace para compartir",
  "summary": "Interpreta las primeras aperturas, descargas, alcance, destinatarios verificados y los 25 eventos más recientes de un enlace de dosya.",
  "category": "sharing",
  "articleSlug": "analytics",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con listado local, página de estadísticas, punto de conexión, consulta de repositorio, análisis de agente de usuario, contador de descargas y pruebas: apps/web/src/pages/shared.tsx; apps/web/src/pages/share-analytics.tsx; apps/api/src/pages/api/shares/[id]/analytics.ts; apps/api/src/lib/repo/repo-d1/shares.ts; apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. No se consultaron estadísticas de producción.",
  "related": [
    "hc-link-activity",
    "hc-share-delivery-audit",
    "hc-revoke-link"
  ],
  "keywords": [
    "estadísticas de elementos compartidos",
    "vistas de enlace",
    "estadísticas de descarga",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "d75f0245f3b5f66d939555d840c5d2548a1956feadfeac3a3409e469695e1e21"
}
---
Las estadísticas registran actividad de un enlace para navegador. Muestran alcance y tiempos, pero no identifican a la persona tras una visita pública ni prueban qué destinatario verificado generó un evento concreto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/analytics-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/analytics-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/analytics-workflow-map-2026-10-14.webp" alt="Proceso de estadísticas desde By me: exposición, intervalo, registro, controles, verificación de destinatarios y alcance." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lee configuración y pruebas históricas del enlace antes de interpretar la cronología elegida o actuar sobre una fila sospechosa. <a class="workflow-map-full" href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/analytics-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En la web de dosya, abre **Compartido** y elige **Míos**. Busca con **Filtrar por nombre o persona…** o filtra con **Todos**, **Activo**, **A punto de caducar**, **Caducado** o **Revocado**. **Vistas** muestra vistas históricas y, debajo, descargas históricas. Anótalas antes de abrir la fila si hace falta: `/shared/{link_id}` no repite esos contadores.
2. Confirma nombre del archivo, tamaño, región, remitente y antigüedad. El estado pasa a **Expiring** con menos de tres días, **Caducado** tras caducar y **Revocado** al revocar definitivamente. La barra URL dice **Accesible para cualquiera que tenga la URL**, **Limitado a las direcciones invitadas (N)** o **Este enlace ya no funciona**.
3. Lee la exposición. Una URL pública cuenta visitantes distintos por hash de IP no reversible y advierte que no sabes quiénes son. Las visitas repetidas del mismo hash se deduplican siempre. En una URL restringida, la cabecera cuenta correos invitados que probaron controlar su buzón con un código antes de entregar bytes.
4. En **Accesos a lo largo del tiempo**, elige **7 d**, **30 d** o **90 d**; 30 días es el valor inicial. **Primeras aperturas** cuenta la primera apertura por hash; **Descargas**, cada descarga sin deduplicar. Solo cambia el gráfico: exposición, alcance y total del registro no varían. Los contadores históricos siguen en **Compartido**.
5. Sin tráfico, indica **Aún no hay nada registrado** y **Aún no hay datos para el gráfico. La primera apertura aparecerá aquí en un minuto como máximo.** Si hay actividad fuera del intervalo, dice **No ha habido aperturas en los últimos N días. Amplía el intervalo.**
6. Revisa **Registro de accesos — Cada apertura y descarga, de más reciente a más antigua**. El punto de conexión carga hasta 25 filas y no ofrece cargar más. **Todos**, **Aperturas** y **Descargas** filtran las cargadas. **Mostrando X de Y eventos** compara filas mostradas y total histórico.
7. Usa **Cuándo**, **Evento**, **Visitante**, **País** y **Dispositivo**. **Visitante** son ocho caracteres de hash de IP o `unknown`; no llegan al navegador ni hash completo ni IP original. País es el código perimetral de dos letras; si falta, muestra **No se conoce para este evento**. Dispositivo y navegador proceden del agente de usuario guardado.
8. Revisa a la derecha la finalización o caducidad, modo de acceso, contraseña y **Descargas**. La política indica **Permitido** o **Solo lectura**. No muestra máximo de descargas, restantes ni total histórico.
9. En restringidos, **Invitado** lista cada correo en **Verificado** o **Sin abrir**. Verificado registra la primera aceptación de código, no cada apertura. No se puede asociar una fila de acceso a ese correo aunque solo se permita a invitados.
10. **Quién ha accedido** desglosa dispositivos y navegadores de visitantes distintos, hasta 5.000. Los países proceden de las filas de acceso cargadas más recientes; eventos antiguos o sin ubicación se agrupan como desconocidos. No es un informe geográfico histórico.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Estadísticas por enlace con estado, cronología, registro anónimo, controles, destinatarios invitados y alcance." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La página combina pruebas históricas del enlace con una cronología de intervalo limitado. Etiquetas y límites delimitan qué conclusión respalda cada panel. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Acceso y errores

No hay requisito de plan aparte para estadísticas. Debes ser miembro del espacio de trabajo y tener el destino dentro de tu ámbito de carpeta. Un rol con **view_own_shares** permite enlaces propios; **view_all_shares**, los ajenos. Los destinos ocultos aparecen como ausentes, sin revelar su existencia.

Si no se puede cargar la página, muestra **Este enlace para compartir no está disponible** y el detalle de la API o **Puede que se haya eliminado o que no tengas permiso para verlo.** Usa **Volver a Compartido** y reabre la fila. Puede indicar **Share link not found**, **Associated resource not found**, **Not a member**, **You don't have permission to view share links** o **You don't have permission to view this share link**. Solo valen intervalos 7, 30 y 90; otro se rechaza con **range must be one of 7, 30, 90**.

## Responde a actividad inesperada

Compara las horas con los destinatarios y la política previstos. Para detener el acceso, pulsa **Revocar**, lee **¿Revocar este enlace?** y confirma solo si aceptas que se pierde al instante, el registro permanece y no se puede deshacer. Revocar no borra copias descargadas.

## Resultado esperado

Puedes explicar cifras históricas y del intervalo, diferencias entre eventos y destinatarios y dónde hay muestreo. Revisar estadísticas no cambia enlaces ni envía avisos.

## Guías relacionadas

- [Revisa un evento de acceso](/sharing/share-access-event)
- [Lee el número de visitantes](/sharing/share-read-visitors)
- [Comprende límites de exportación](/sharing/export-analytics)
- [Audita una entrega confidencial](/sharing/audit-delivery)
- [Revoca un enlace para compartir](/sharing/revoke-link)
