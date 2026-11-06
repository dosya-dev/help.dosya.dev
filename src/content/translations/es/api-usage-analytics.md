---
{
  "articleId": "hc-api-usage-analytics",
  "locale": "es",
  "revision": 1,
  "title": "Consulta las estadísticas de uso de la API de dosya",
  "summary": "Filtra las estadísticas de la API de la cuenta por clave y periodo. Revisa solicitudes y errores y recorre los registros REST y S3 en páginas de 50 filas.",
  "category": "developers",
  "articleSlug": "api-usage-analytics",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente el 15/10/2026 con apps/web/src/pages/api-analytics.tsx, apps/api/src/pages/api/me/api-analytics/series.ts, apps/api/src/pages/api/me/api-analytics/logs.ts y apps/api/src/lib/api-analytics.ts. No se abrieron estadísticas de producción.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "estadísticas de uso de la API",
    "operaciones para desarrolladores",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "339b2dfc32758b730c5c8875a7410c25cfb5a295e33b5d8beeb4e2081eca1898"
}
---
Las estadísticas de la API abarcan toda la cuenta, no solo el espacio de trabajo activo. Abre la acción **Estadísticas** de una tarjeta de clave de API en **Perfil**. Elige todas tus claves o una concreta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" alt="Cuatro paneles: abrir Estadísticas de la API, elegir una clave de la cuenta, seleccionar un periodo y consultar los totales, y recorrer las solicitudes recientes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El diagrama muestra cómo abrir Estadísticas de la API, elegir una clave de la cuenta, seleccionar un periodo y consultar los totales, y recorrer las solicitudes recientes. <a class="workflow-map-full" href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-usage-analytics-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Inicia sesión en el navegador. Esta página usa la sesión web, no una clave de API en la solicitud.
- Deja pasar uno o dos minutos para que aparezca la actividad reciente.
- Elige el periodo de investigación: 24 horas usa intervalos de una hora; 7 días, de seis horas; y 30 días, de un día.

## Pasos

1. Abre **Perfil**, busca la tarjeta de la clave de API y selecciona **Estadísticas**. La ruta incluye `?key=` si se abre para una clave.
2. Elige **Todas las claves** para ver toda la cuenta o una clave tuya. Este filtro sigue limitado a tus claves aunque cambies de espacio de trabajo.
3. Selecciona **24 h**, **7 días** o **30 días** y consulta **Solicitudes** y **Errores**. Los errores cuentan respuestas con estado 400 o superior.
4. Revisa **Solicitudes a lo largo del tiempo** con el tamaño de intervalo de ese periodo. Compara un pico con la hora de despliegue antes de atribuirlo a una ruta.
5. Revisa **Solicitudes recientes**. Las filas muestran **Hora**, **Clave** opcional, **Acción**, **Origen**, **Estado**, **Dirección IP**, **País** y **Cliente**. Evita copiar datos de IP en solicitudes de soporte públicas.
6. Usa **Cargar más** para obtener otras 50 filas. Guarda la clave, periodo, fechas y horas, estados y acciones elegidos como comprobante de la investigación.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Página para desarrolladores de dosya con accesos a API y SDK para consultar estadísticas de uso de la API." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La página para desarrolladores ofrece los accesos a API y SDK citados en «Consulta las estadísticas de uso de la API de dosya». <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Los totales, la serie temporal y las filas paginadas reflejan la clave de la cuenta y el periodo elegidos. Una llamada reciente puede aparecer tras el retraso normal de uno o dos minutos.

## Resolución de problemas

**La página indica `Analytics temporarily unavailable`.** La solicitud que obtiene los datos devolvió 502. Reintenta más tarde sin renovar una clave que funciona.

**Falta una solicitud.** Espera dos minutos, confirma que la cuenta es propietaria de la clave elegida, amplía el periodo y carga más filas.

**Las cifras difieren de las de un espacio de trabajo.** El panel sigue las claves de la cuenta en todos los espacios de trabajo. Filtra por la clave concreta que usa ese espacio.

## Guías relacionadas

- [Primeros pasos con la API REST](/developers/rest-api-quickstart)
- [Inspecciona los envíos de webhooks](/developers/webhook-deliveries)
