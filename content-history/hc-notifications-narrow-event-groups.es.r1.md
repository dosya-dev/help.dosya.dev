---
{
  "articleId": "hc-notifications-narrow-event-groups",
  "locale": "es",
  "revision": 1,
  "title": "Limita los grupos de eventos de notificaciones opcionales",
  "summary": "Limita los 14 grupos y las dos alertas de archivos opcionales. Conserva los avisos obligatorios y conoce los valores iniciales de envío por canal.",
  "category": "account",
  "articleSlug": "notifications-narrow-event-groups",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/api/src/lib/notifications/groups.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/prefs.ts, apps/mobile/app/notification-settings.tsx y pruebas de preferencias de grupos. No se cambiaron preferencias en producción.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "limitar grupos de eventos de notificaciones",
    "diagnóstico de envío de notificaciones",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "94634b7e5f161ee4a9608607819a090fa57ef1d6ab8c18984c29b7a5cf2f90dc"
}
---
El servidor de dosya define **14** grupos de eventos comunes a móvil, web y escritorio: Security and sign-in, Account, Team and permissions, Billing and storage, File activity, Share links, File requests, Comments, Sync and backup, Imports and transfers, Integrations and API, Support and legal, Product updates y System.

<figure class="help-screenshot"><a href="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp" alt="Grupos de notificaciones: 14 temas del servidor, excepciones obligatorias y dos opciones de File activity." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Los grupos silencian sus opciones secundarias, mientras los tipos obligatorios del catálogo siguen identificados. <a href="/screenshots/notifications-narrow-event-groups-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre los ajustes de notificaciones y baja a **Temas de notificación**.
2. Desactiva el grupo que genere avisos opcionales no deseados. Silencia todas sus opciones secundarias.
3. En **File activity**, configura **Uploads to your workspace** y **Daily activity summary** si aparecen. Ambas están desactivadas por defecto y se activan por separado.
4. Lee el aviso de envío obligatorio antes de dar el grupo por silenciado: esos tipos ignoran su interruptor.
5. Reabre los ajustes, confirma el valor efectivo del servidor y prueba un evento del grupo modificado.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Área de notificaciones del perfil de dosya con grupos de eventos del servidor y alertas opcionales de archivos." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Lee descripciones y avisos obligatorios antes de silenciar temas opcionales. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Uploads to your workspace** agrupa un resumen por carpeta y hora si otras personas añaden archivos. **Daily activity summary** cuenta cada mañana los cambios de nombre y movimientos de ayer. Desactivar File activity los silencia aunque su opción esté activa. Reactivarlo no activa esas opciones automáticamente.

En tipos normales, las elecciones guardadas del grupo prevalecen sobre los valores por canal. Los interruptores de canal deciden si un evento permitido se envía en la app, por correo o push. El correo obligatorio es la excepción indicada.

## Resultado esperado

Solo se detienen los eventos opcionales del grupo silenciado. Los demás conservan sus valores. Las opciones de archivos muestran sus estados reales y los avisos obligatorios siguen identificados por la nota del servidor.

## Solución de problemas

**Una opción secundaria está desactivada.** El grupo principal está apagado. Actívalo antes de cambiar esa opción.

**Activar File activity no avisa de subidas.** Activa también **Uploads to your workspace**: el grupo no anula que ese tipo esté desactivado por defecto.

**Llegó un aviso obligatorio.** Es lo previsto para un tipo obligatorio del catálogo. Consulta la nota del grupo y la guía de canales para saber qué vía puedes desactivar.

## Guías relacionadas

- [Ajusta los temas individuales de notificaciones](/account/notification-preferences)
- [Comprueba el envío de grupos silenciados](/troubleshooting/notifications)
