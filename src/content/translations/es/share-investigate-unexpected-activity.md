---
{
  "articleId": "hc-share-investigate-unexpected-activity",
  "locale": "es",
  "revision": 1,
  "title": "Investiga actividad inesperada de un enlace para compartir",
  "summary": "Conserva eventos recientes, interpreta correctamente los datos del visitante anónimo y del país, revoca el enlace y comprueba que el acceso se haya bloqueado.",
  "category": "sharing",
  "articleSlug": "share-investigate-unexpected-activity",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código actual revisado localmente el 2026-10-14; no se verificó el despliegue en producción. Referencias: apps/web/src/pages/share-analytics.tsx, apps/api/src/pages/api/shares/[id]/analytics.ts, apps/api/src/pages/api/shares/[id]/revoke.ts, src/components/share/ShareShell.astro, src/pages/report-abuse.astro.",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "investigar actividad inesperada de enlace",
    "detalles de estadísticas de elementos compartidos",
    "ayuda de dosya",
    "compartir archivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "6352ed92c09cfd4da5a2beeff25bdaefefb66ed78bb83667fb02845a2ace05ee"
}
---
Las estadísticas inesperadas prueban que se abrió o descargó un enlace, no quién lo hizo. Conserva las pruebas visibles y revoca antes de investigar quién accedió por otras vías.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" alt="Cuatro pasos: guardar controles y eventos, revocar definitivamente la URL y comprobar Link revoked en privado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Captura primero las pruebas con sus límites de privacidad. Después bloquea el token exacto y verifica su respuesta de revocación definitiva. <a class="workflow-map-full" href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-investigate-unexpected-activity-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre el enlace desde **Compartido** → **Míos**. Confirma URL, acceso, contraseña, caducidad y **Descargas** en **Controles del enlace**.
2. Elige un intervalo de 7, 30 o 90 días y filtra filas recientes por **Aperturas** o **Descargas**. Anota hora, identificador opaco de visitante, dispositivo y país o **Desconocido**.
3. En enlaces restringidos, compara aparte los destinatarios en **Verificado**. La verificación demuestra el control del buzón, pero no atribuye ninguna fila individual a esa persona.
4. Anota los límites: 25 eventos más recientes, visitas repetidas sin nuevas primeras aperturas, público anónimo y alcance que puede truncarse tras 5.000 visitantes distintos.
5. Pulsa **Revocar**, confirma **Revocar enlace** y conserva la hora **Revocado**. Revocar es definitivo, cierra la URL al instante y conserva las estadísticas.
6. Prueba en privado que indique **Link revoked**. Contacta con destinatarios aparte. Si contenido o URL son abusivos, **Report abuse** público abre el formulario con esa URL rellenada.

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="Actividad de elementos compartidos con eventos de acceso y descarga de destinatarios." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Conserva en cada evento hora, identificador de visitante, disponibilidad de ubicación y dispositivo antes de revocar definitivamente la URL afectada. <a href="/screenshots/share-activity-overview-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La URL sospechosa queda cerrada definitivamente. Las pruebas de eventos siguen en estadísticas y las conclusiones de atribución se limitan a los datos registrados.

**Puedes cambiar la contraseña en el editor móvil, pero revocar es la respuesta decisiva si no se acepta que continúe el acceso.**
**Los demás enlaces activos al mismo contenido requieren revisión aparte.**

## Guías relacionadas

- [Lee estadísticas de enlaces](/sharing/analytics)
- [Lee actividad del enlace](/sharing/link-activity)
