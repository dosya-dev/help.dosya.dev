---
{
  "articleId": "hc-notifications-always-on",
  "locale": "es",
  "revision": 1,
  "title": "Comprende las notificaciones obligatorias de dosya",
  "summary": "Identifica los tipos de notificación obligatorios, qué interruptores de grupo y canal ignoran y por qué puedes seguir recibiendo correos necesarios.",
  "category": "account",
  "articleSlug": "notifications-always-on",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado en local el 2026-10-14 con apps/api/src/lib/notifications/logic.ts, apps/api/src/lib/notifications/group-info.ts, apps/api/src/lib/notifications/catalog.ts, apps/api/src/lib/notifications/prefs.ts, apps/mobile/app/notification-settings.tsx y pruebas de lógica de notificaciones. No se cambió ninguna preferencia de producción.",
  "related": [
    "hc-notification-preferences",
    "hc-security-notifications"
  ],
  "keywords": [
    "notificaciones siempre activas",
    "ajustes de entrega de notificaciones",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "96f5f29d01ed8af2699ecef4816e287318df2b3f818d6d8981b193f29acf340c"
}
---
Algunas entradas del catálogo de notificaciones son obligatorias. dosya debe conservar pruebas de que se envió información crítica de cuenta, seguridad, facturación o moderación. La API de ajustes identifica los grupos que las contienen.

<figure class="help-screenshot"><a href="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp" alt="Ajustes de notificaciones para reconocer grupos total o parcialmente obligatorios y cómo actúan sus canales." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Las notas de envío obligatorio identifican mensajes que pueden omitir un grupo silenciado, incluido el correo obligatorio. <a href="/screenshots/notifications-always-on-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Ajustes → Notificaciones** en el móvil o **Perfil → Notificaciones** en la web.
2. Lee las notas de cada grupo. Si todas sus entradas son obligatorias, muestra **Siempre activo** en vez de un interruptor. Un grupo mixto indica **Some messages in this group are always sent and cannot be switched off.**
3. Ajusta por separado los grupos o canales opcionales. Una entrada obligatoria ignora el interruptor de su grupo.
4. Mantén un correo válido en la cuenta para los avisos necesarios. El correo obligatorio ignora el interruptor Correo. Incluye cambios de contraseña, fallos de pago, eliminación de cuenta programada o retirada de contenido.
5. Para avisos push y en la aplicación, los interruptores de canal siguen aplicándose a las entradas obligatorias. Desactivarlos puede impedir su copia en esos canales. El correo obligatorio puede seguir llegando.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Perfil de cuenta de dosya como referencia para ajustes de notificaciones y controles de mensajes obligatorios." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El estado de envío obligatorio procede del catálogo del servidor para la cuenta conectada. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La regla de envío obligatorio se aplica a tipos de notificación, no a todos los mensajes de un grupo. Los grupos de equipo, uso compartido e integraciones pueden combinar entradas obligatorias y opcionales. Un grupo desactivado puede generar solo las obligatorias. El servidor calcula este perfil y los clientes no mantienen una lista fija propia.

## Resultado esperado

Los ajustes distinguen grupos totalmente obligatorios, parcialmente obligatorios y opcionales. Los avisos opcionales siguen tus elecciones de grupo y canal. El correo obligatorio puede llegar aunque desactives el interruptor general Correo.

## Resolución de problemas

**Llega un mensaje de un grupo silenciado.** Revisa el asunto y la nota del grupo. Puede ser un tipo obligatorio que omite expresamente el control del grupo.

**No llega un aviso push obligatorio.** La obligatoriedad no anula el canal push desactivado, un permiso denegado por el sistema ni la falta de registro del dispositivo. Lee la bandeja o el correo y repara aparte el registro.

**No hay interruptor junto a un grupo.** **Siempre activo** indica un grupo con todas sus entradas obligatorias. No es un fallo de carga.

## Guías relacionadas

- [Configura temas opcionales junto a avisos obligatorios](/account/notification-preferences)
- [Revisa las notificaciones de seguridad](/account/security-notifications)
