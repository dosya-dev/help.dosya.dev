---
{
  "articleId": "hc-share-access-event",
  "locale": "es",
  "revision": 1,
  "title": "Revisa los datos de un evento de acceso compartido",
  "summary": "Interpreta la hora, el evento, el identificador opaco del visitante, el país y el dispositivo de una fila sin confundir datos anónimos con la identidad del destinatario.",
  "category": "sharing",
  "articleSlug": "share-access-event",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con renderizado local de tabla, anotaciones de respuesta, orden del repositorio y pruebas de página: apps/web/src/pages/share-analytics.tsx; apps/web/src/pages/share-analytics.test.tsx; apps/api/src/pages/api/shares/[id]/analytics.ts; apps/api/src/lib/repo/repo-d1/shares.ts. No se abrió ni generó ningún evento en producción.",
  "related": [
    "hc-create-link",
    "hc-link-activity"
  ],
  "keywords": [
    "evento de acceso compartido",
    "registro de acceso compartido",
    "datos de dispositivo de visitante",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "6d45f49fcc9e396812fff557dbd1fca3e5c229bbcca2393ccff1f143a02d526b"
}
---
Un evento es una fila del **Registro de accesos** del enlace. Las filas no se pueden pulsar y dosya no tiene panel de detalle de eventos. La tabla ya contiene todos los datos disponibles.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-access-event-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-access-event-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-access-event-workflow-map-2026-10-14.webp" alt="Lectura de eventos con columnas When, Event, Visitor, Country y Device y sus límites de privacidad." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Lee la fila en contexto: no hay panel oculto con dirección original, correo de destinatario ni más datos de solicitud. <a class="workflow-map-full" href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-light-href="/screenshots/share-access-event-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/share-access-event-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En la web, abre **Compartido → Míos** y elige el enlace. Debes ser miembro y poder ver el destino. **view_own_shares** permite ver tus enlaces; los de otra persona del equipo exigen **view_all_shares**.
2. Ve a **Registro de accesos — Cada apertura y descarga, de más reciente a más antigua**. dosya devuelve los últimos 25 eventos. Si **Mostrando X de Y eventos** tiene `Y` mayor, existen filas antiguas, pero no hay paginación ni botón para cargar más.
3. Elige **Todos**, **Aperturas** o **Descargas**. Filtra en el navegador solo filas cargadas: no busca coincidencias antiguas ni cambia contadores históricos.
4. Lee **Cuándo** como hora registrada. El orden es del más reciente al más antiguo: usa la hora, no solo la posición, al comparar con pruebas o incidentes.
5. Lee **Evento** como **Abierto** o **Descargado**. Las aperturas registran la primera visita para las estadísticas: se deduplican visitas con el mismo hash guardado. Las descargas se registran sin esa deduplicación.
6. Trata **Visitante** como etiqueta opaca para correlacionar: ocho caracteres iniciales de un hash de IP no reversible o `unknown` si falta. No se envía la IP original ni el hash completo. El valor corto no identifica a una persona.
7. **País** es el código de ubicación de dos letras aportado por la red perimetral al registrar el evento. Pasa el puntero por un valor ausente para ver **No se conoce para este evento**. Es normal en tráfico antiguo o no ubicable: no adivines el país.
8. **Dispositivo** es una etiqueta legible extraída del agente de usuario guardado. Describe el navegador y el dispositivo; puede ser inexacta o compartida y no autentica al operador.
9. En enlaces de destinatarios concretos, compara con el panel **Invitado** solo como contexto. **Verificado** indica que se verificó un correo con un código de un solo uso, pero la cookie de acceso y la fila no contienen ese correo. No puedes atribuir una apertura o descarga individual.
10. Ante un evento inesperado, revisa URL, modo de acceso, contraseña, caducidad y política de descargas antes de revocar. Leer o filtrar no cambia datos ni envía avisos.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Tabla de actividad compartida con cinco campos por cada apertura o descarga anónima." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>La tabla da contexto operativo del enlace, limitado a las 25 filas más recientes y visitantes anónimos. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Filas ausentes o errores de página

Una primera apertura controlada debería aparecer en el gráfico en un minuto. Actualiza después y confirma el mismo enlace. Al llegar a 25 filas, un evento nuevo puede desplazar otro antiguo, aunque el total histórico siga incluyéndolo.

Si aparece **Este enlace para compartir no está disponible**, vuelve con **Volver a Compartido** y comprueba ámbito y propietario. Los errores API exactos pueden ser **Share link not found**, **Associated resource not found**, **You don't have permission to view share links** o **You don't have permission to view this share link**.

## Resultado esperado

Puedes describir la hora registrada del evento, la acción, el identificador corto del visitante, si hay datos del país y el dispositivo detectado, con sus límites de integridad y atribución. Seleccionar la fila no aporta más datos.

## Guías relacionadas

- [Lee las estadísticas de enlaces](/sharing/analytics)
- [Lee el número de visitantes](/sharing/share-read-visitors)
- [Revisa eventos de descarga de archivos](/sharing/share-review-download-events)
- [Audita una entrega confidencial](/sharing/audit-delivery)
