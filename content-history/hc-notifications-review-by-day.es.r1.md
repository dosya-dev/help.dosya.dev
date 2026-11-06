---
{
  "articleId": "hc-notifications-review-by-day",
  "locale": "es",
  "revision": 1,
  "title": "Revisa las notificaciones agrupadas por día",
  "summary": "Usa Hoy, Antes, los tiempos relativos, los puntos de no leído y Cargar más para revisar las notificaciones de dosya en el orden recibido, página a página.",
  "category": "account",
  "articleSlug": "notifications-review-by-day",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con código local: apps/web/src/pages/notifications.tsx, apps/web/src/lib/notifications.ts y apps/api/src/pages/api/notifications/index.ts. No se consultaron datos de bandejas en producción.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "revisar notificaciones por día",
    "bandeja de notificaciones",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "0e6d1bd98f6b6df0e0b31e501a99f11aba2b49c1f8a828b91bba58666a42982b"
}
---
La bandeja combina avisos personales y comunicaciones generales activas y los ordena del más nuevo al más antiguo. La primera petición devuelve 30 elementos. El servicio admite como máximo 50 por página y la web usa **Cargar más** para pedir los siguientes 30.

<figure class="help-screenshot"><a href="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp" alt="Bandeja de notificaciones: menú de campana, grupos Hoy y Antes, punto de no leído, acción Cerrar y paginación Cargar más." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Los grupos se basan en la fecha de creación, no de entrega. Cargar más sigue un cursor de paginación de 30 elementos hacia avisos más antiguos. <a href="/screenshots/notifications-review-by-day-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre la campana y elige la vista completa de **Notificaciones**.
2. Lee primero **Hoy**. Empieza a medianoche en la zona horaria local del navegador. Una notificación puede cambiar de grupo al cambiar el reloj o la zona horaria del dispositivo.
3. Usa **Antes** para todos los elementos anteriores ya cargados. No hay grupos separados para ayer ni por fecha del calendario.
4. La indicación de tiempo en letra pequeña muestra cuánto ha pasado: **Ahora mismo**, minutos como 8m, horas como 3h o días completos como 2d.
5. Un punto verde indica que está sin leer. Abrir un elemento con destino lo marca como leído y abre esa ruta. **Cerrar** lo quita de la bandeja visible. Descartar es distinto de leer.
6. Para ver más historial, pulsa **Cargar más** hasta que desaparezca el botón. No se devuelven elementos caducados, descartados ni ocultos por tener **En la app** desactivado.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Pantalla de identidad de la cuenta de dosya para confirmar a qué cuenta pertenece el historial de notificaciones revisado." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Confirma la cuenta activa en Perfil antes de comparar sus grupos de notificaciones Hoy y Antes. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Los dos encabezados indican cuándo se creó la fila de notificación, no cuándo llegó un correo o apareció un aviso push. Los canales de envío son independientes y pueden completarse en momentos distintos.

## Resultado esperado

Los avisos cargados aparecen del más nuevo al más antiguo en **Hoy** o **Antes**. La siguiente página se añade al final sin cambiar la regla de días. **Cargar más** desaparece cuando el servidor no devuelve un cursor de paginación. Si no hay avisos aptos, aparece **Aún no hay nada aquí.**

## Guías relacionadas

- [Configura las preferencias de notificación](/account/notification-preferences)
- [Resuelve problemas de notificaciones](/troubleshooting/notifications)
