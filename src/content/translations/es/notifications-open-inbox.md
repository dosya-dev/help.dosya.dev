---
{
  "articleId": "hc-notifications-open-inbox",
  "locale": "es",
  "revision": 1,
  "title": "Abre la bandeja de notificaciones de dosya",
  "summary": "Usa la campana y la bandeja completa, interpreta los estados vacíos y sin leer y evita descartar actividad que aún necesites antes de que desaparezca.",
  "category": "account",
  "articleSlug": "notifications-open-inbox",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado y validado el 14/10/2026 en apps/web/src/components/notifications/notification-bell.tsx, apps/web/src/components/notifications/notification-card.tsx, apps/web/src/stores/notifications.ts, apps/web/src/pages/notifications.tsx y apps/api/src/lib/notifications/query.ts. La inspección fue de solo lectura. No se abrió, leyó ni descartó nada en una bandeja de producción.",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "abrir bandeja de notificaciones",
    "Bandeja de notificaciones",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "be9cab11ecae0c927f61f951e2d68b6fe9c445d91470a5bedf2c34e53db4cdb4"
}
---
El panel de la campana muestra actividad reciente de la cuenta. **Ver todo** abre la bandeja completa paginada. Ambas reúnen la actividad visible de toda la cuenta en la que has iniciado sesión, sin filtrarla por el espacio de trabajo seleccionado.

<figure class="help-screenshot"><a href="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp" alt="De la campana Notificaciones al panel reciente y la bandeja completa, del aviso más reciente al más antiguo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Empieza por la campana para ver actividad reciente y usa Ver todo para abrir el historial paginado de la cuenta. <a href="/screenshots/notifications-open-inbox-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué muestra la campana

El botón se llama **Notificaciones**. Su distintivo muestra el total sin leer, hasta **99+**. Al abrirlo, carga entradas recientes agrupadas en **Hoy** y **Antes** según el cambio de fecha local del dispositivo.

El panel contiene **Dar todas por leídas**, **Ver todo** y **Ajustes**. **Dar todas por leídas** borra el distintivo local al instante y marca como leídas todas las notificaciones actuales de la cuenta, incluidas las páginas antiguas no cargadas. No hay un control para marcarlas de nuevo como no leídas. **Ajustes** abre `/profile/notifications`.

Elegir una tarjeta con destino la marca como leída y abre su ruta guardada. Su botón **Cerrar**, o una acción de descarte de la tarjeta, quita la entrada de la bandeja sin opción de deshacer. Revisa el título, el texto, el autor y el destino antes de descartar actividad importante de seguridad, facturación o uso compartido.

## Pasos

1. Confirma la cuenta en el menú del avatar y elige la campana cuya etiqueta accesible es **Notificaciones**.
2. Espera mientras indique **Cargando…**. Si no hay entradas que mostrar, pasa a **Estás al día.**
3. Revisa los puntos que indican avisos sin leer, los tiempos como **Ahora mismo**, **5m**, **2h** o **3d** y la agrupación por días.
4. Elige **Ver todo** para abrir `/notifications`.
5. Espera a que cargue la página más reciente. Si está vacía, dice **Aún no hay nada aquí.**
6. Elige una notificación solo si quieres abrir su destino y marcarla como leída.
7. Usa **Cargar más** bajo una página con entradas si quedan otras más antiguas que puedan mostrarse.

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Perfil para comprobar que la bandeja pertenece al usuario de dosya con el que querías iniciar sesión." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La bandeja pertenece al usuario. Si está vacía de forma inesperada, puede que esté activa otra cuenta. <a href="/screenshots/account-profile-identity-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Si falta actividad

Revisa **Perfil → Notificaciones** y activa **En la app**. La consulta oculta registros descartados, entradas personales caducadas y avisos generales silenciados por su grupo. Un fallo temporal del resumen o la lista conserva el estado anterior del cliente. Vuelve a conectarte y abre la campana antes de cambiar los ajustes.

Abrir la campana o la bandeja no marca todas las entradas como leídas. Solo cambia el estado al seguir una tarjeta, usar **Dar todas por leídas** o usar una acción explícita.

## Resultado esperado

La campana muestra el recuento actual sin leer y la actividad reciente que puede mostrarse. **Ver todo** abre el historial de la cuenta de más nuevo a más antiguo, por días y con paginación. Nada se marca como leído ni se descarta sin usar el control correspondiente.

## Guías relacionadas

- [Carga notificaciones antiguas de dosya](/account/notifications-load-older)
- [Elige qué grupos de eventos te notifican](/account/notifications-event-groups)
- [Resuelve problemas de notificaciones](/troubleshooting/notifications)
