---
{
  "articleId": "hc-share-read-visitors",
  "locale": "es",
  "revision": 1,
  "title": "Lee el número de visitantes de un enlace para compartir",
  "summary": "Al medir el público de un archivo, distingue alcance histórico por hash, destinatarios verificados y primeras aperturas en el gráfico de 7, 30 o 90 días.",
  "category": "sharing",
  "articleSlug": "share-read-visitors",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con implementaciones locales de exposición, cronología, alcance y destinatarios y contratos de estadísticas: apps/web/src/pages/share-analytics.tsx; apps/api/src/pages/api/shares/[id]/analytics.ts; apps/api/src/lib/repo/repo-d1/shares.ts; apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. No se revisaron visitantes de producción.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "leer visitantes de enlace",
    "visitantes únicos de enlace",
    "destinatarios verificados",
    "compartir archivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "ca7e12017977c324bfdde539aa7b754214b6371e35f9da7a3bc8b00355c783fa"
}
---
dosya muestra tres medidas distintas: visitantes públicos únicos acumulados, direcciones invitadas verificadas y primeras aperturas en un intervalo. Responden a preguntas distintas y no deben sumarse.

<figure class="help-screenshot"><a href="/screenshots/share-read-visitors-help-workflow-2026-10-14.webp"><img src="/screenshots/share-read-visitors-help-workflow-2026-10-14.webp" alt="Interpretación de visitantes: alcance público por hash, verificación de destinatarios restringidos y primeras aperturas por intervalo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Identifica el modo de acceso antes de elegir alcance histórico, destinatarios verificados o primeras aperturas por intervalo. <a href="/screenshots/share-read-visitors-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Compartido → Míos** en el navegador y elige el enlace. Confirma el nombre y la URL para no confundirlo con otro enlace del mismo archivo.
2. Lee la barra de la URL. **Accesible para cualquiera que tenga la URL** es público; **Limitado a las direcciones invitadas (N)** es restringido. Un enlace inactivo dice **Este enlace ya no funciona**, aunque conserve pruebas anteriores.
3. En un enlace público, usa la cabecera de exposición para consultar el alcance histórico de visitantes distintos. dosya deduplica siempre por hash de IP no reversible: volver con el mismo no añade otra persona. Una red compartida puede agrupar personas; cambiar de red puede separar a una. Es alcance, no identidad.
4. En un enlace restringido, usa la información de verificación y **Invitado**. **Verificado** indica que se aceptó un código antes de entregar bytes; **Sin abrir**, que no hay hora de verificación guardada. Es un estado histórico, sin identificar quién generó un evento posterior.
5. En **Accesos a lo largo del tiempo**, elige **7 d**, **30 d** o **90 d**; el valor inicial es 30 días. **Primeras aperturas** cuenta la primera apertura de cada hash si ocurrió dentro del intervalo. Cambiarlo no recalcula exposición, destinatarios verificados, registro ni alcance.
6. Lee **Descargas** aparte. Cada descarga se suma al gráfico del intervalo sin deduplicar primeras aperturas. Para el total histórico, vuelve a su fila de **Compartido → Míos**: el detalle no lo muestra.
7. **Quién ha accedido** desglosa dispositivos y navegadores de visitantes distintos. El servidor lee hasta 5.000 filas. Si se trunca, la página indica **Recuento de los primeros 5.000 visitantes.**
8. Los países describen los eventos de acceso cargados, no todos los visitantes. Se usan hasta los 25 más recientes y los países ausentes se agrupan como desconocidos.
9. Anota medida y alcance: «12 visitantes históricos por hash», «4 de 7 correos invitados verificados» u «8 primeras aperturas en 30 días». Incluye identificador de enlace y hora de observación.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Estadísticas con exposición, controles de intervalo, verificación de destinatarios y alcance, cada uno con su regla de recuento." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Una descripción precisa de los visitantes incluye el modo de enlace, el periodo y la regla de deduplicación del panel correspondiente. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Estados vacíos y no disponibles

Sin tráfico, el gráfico muestra **Aún no hay nada registrado** y dice que la primera apertura aparecerá en un minuto. Si todas son anteriores al intervalo, indica **No ha habido aperturas en los últimos N días. Amplía el intervalo.** Elige uno mayor antes de concluir que nadie visitó el enlace.

El acceso sigue el ámbito del espacio de trabajo, sin plan de estadísticas aparte. Necesitas **view_own_shares** para enlaces propios o **view_all_shares** para ajenos. Destinos ocultos, quitados o fuera del ámbito pueden mostrar **Este enlace para compartir no está disponible**.

## Resultado esperado

La medición de visitantes indica si es histórica o del intervalo, sin deducir la identidad a partir del hash, el dispositivo o el evento. Consultarla no contacta con destinatarios ni modifica el enlace.

## Guías relacionadas

- [Lee estadísticas del enlace](/sharing/analytics)
- [Revisa un evento de acceso](/sharing/share-access-event)
- [Revisa eventos de descarga de archivos](/sharing/share-review-download-events)
