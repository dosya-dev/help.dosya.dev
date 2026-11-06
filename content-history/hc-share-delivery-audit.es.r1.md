---
{
  "articleId": "hc-share-delivery-audit",
  "locale": "es",
  "revision": 1,
  "title": "Audita una entrega de archivos confidenciales",
  "summary": "Revisa los destinatarios previstos, la contraseña, la caducidad, las descargas, los destinatarios verificados, los eventos y la revocación final de una entrega confidencial.",
  "category": "sharing",
  "articleSlug": "audit-delivery",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con listado local, estadísticas, ruta de revocación, resolución pública y pruebas de autorización: apps/web/src/pages/shared.tsx; apps/web/src/pages/share-analytics.tsx; apps/api/src/pages/api/shares/[id]/analytics.ts; apps/api/src/pages/api/shares/[id]/revoke.ts; apps/api/src/lib/repo/contract/shares.contract.unit.test.ts. No se alteró ninguna entrega real en producción.",
  "related": [
    "hc-link-activity",
    "hc-named-recipients",
    "hc-revoke-link"
  ],
  "keywords": [
    "auditoría de entrega",
    "elemento compartido confidencial",
    "revisar acceso de enlace",
    "compartir archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "52e2003fe93a1694655f05e863ad6fe436bb1ddda30fdcfe0ddf07f923870e5b"
}
---
Una auditoría relaciona los controles actuales de un enlace con las pruebas guardadas. Muestra que un correo verificó acceso restringido y hubo aperturas o descargas, pero no quién tenía el dispositivo ni recupera copias descargadas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" alt="Auditoría confidencial: identidad del enlace, destinatarios, seguridad, límites de eventos y revocación final." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Revisa un enlace concreto, separa configuración de eventos y cierra el acceso solo si lo respaldan las pruebas y la decisión de la organización. <a class="workflow-map-full" href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-light-href="/screenshots/audit-delivery-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/audit-delivery-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Compartido → Míos** y busca la entrega exacta. Contrasta nombre, región, caducidad y estado. Anota vistas y descargas históricas de **Vistas**. Si hay nombres similares, conserva `/shared/{link_id}` o la URL como clave de auditoría.
2. Abre la fila y verifica elemento, creador y antigüedad. Confirma **Accesible para cualquiera que tenga la URL** o **Limitado a las direcciones invitadas (N)**. Un enlace público no identifica su audiencia aunque se enviara contraseña aparte.
3. Lee **Controles del enlace**. Anota fin o caducidad, **Contraseña**, modo **Acceso** y **Descargas**. **Solo lectura** significa que la interfaz no permite descargar; **Permitido**, que sí. Las estadísticas no muestran máximo, restantes ni el total histórico de **Compartido**.
4. En enlaces restringidos, compara **Invitado** con los correos aprobados. **Verificado** prueba que se aceptó un código al menos una vez antes de entregar bytes; **Sin abrir**, que no hay verificación guardada. No garantiza que la invitación se haya entregado ni leído.
5. En **Accesos a lo largo del tiempo**, elige **7 d**, **30 d** o **90 d**. El gráfico muestra primeras aperturas y descargas diarias del periodo, no los contadores históricos de **Compartido**. Se deduplican primeras aperturas; el intervalo no filtra otros paneles.
6. Revisa **Registro de accesos**: hasta 25 filas, recientes primero. **Mostrando X de Y eventos** revela si se omiten antiguas. Anota hora, evento **Abierto** o **Descargado**, identificador opaco de ocho caracteres, país disponible y dispositivo detectado que debas incluir en la nota privada.
7. Separa verificación y eventos. La base de datos no liga correo invitado con fila de vista/descarga. Ningún evento individual prueba qué destinatario actuó. Los públicos identifican menos: el alcance de visitantes distintos se deriva de un hash de IP no reversible.
8. Contrasta anomalías con caducidad, descarga y tiempos previstos. Puede faltar país en tráfico antiguo o no ubicable. Un hash que vuelve no suma primera apertura y el resumen de países solo usa filas cargadas. Documenta estos límites junto a conclusiones.
9. Si debe seguir disponible, no cambies el enlace y anota su estado. Si debe cesar, pulsa **Revocar**, abre **¿Revocar este enlace?** y lee: se pierde acceso al confirmar, se conserva el registro y **No se puede deshacer.**
10. Confirma con **Revocar enlace**. El éxito indica **Enlace revocado — El enlace para compartir ya no funciona.**. La URL devuelve `410 Gone`; el registro queda para revisores autorizados. Revocar no recupera archivos guardados.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Pruebas de entrega para comparar verificación, eventos anónimos, controles actuales e historial conservado tras revocar." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Anota límites de prueba y resultado: la verificación identifica un correo, pero las filas de apertura y descarga siguen anónimas. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Roles y fallos

El revisor debe ser miembro y mantenerse en su rama de carpeta asignada. **view_own_shares** cubre enlaces propios; **view_all_shares**, entregas ajenas. Un destino oculto o quitado devuelve **Share link not found** o **Associated resource not found**, sin exponer contenido inaccesible.

Revocar aplica las mismas reglas de ámbito y propiedad, además de exigir permiso para compartir. Un rechazo puede indicar **You don't have permission to revoke this share link**. Si falla la interfaz, muestra **No se pudo revocar.** y el motivo devuelto por la API o **No se ha podido revocar el enlace para compartir.** Vuelve a abrir las estadísticas antes de reintentar para no confundir un botón desactualizado con una acción completada.

## Resultado esperado

La auditoría identifica entrega, controles y pruebas con sus límites y deja un estado claro: activo, caducado o revocado. Revocar cierra el acceso definitivamente y conserva filas previas para revisión autorizada.

## Guías relacionadas

- [Lee estadísticas del enlace](/sharing/analytics)
- [Usa destinatarios concretos](/sharing/named-recipients)
- [Revisa eventos de descarga](/sharing/share-review-download-events)
- [Revoca un enlace para compartir](/sharing/revoke-link)
