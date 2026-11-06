---
{
  "articleId": "hc-desktop-notifications-inbox",
  "locale": "es",
  "revision": 1,
  "title": "Consulta las notificaciones de escritorio",
  "summary": "Usa la campana y la bandeja de notificaciones de escritorio, marca o descarta avisos, carga páginas anteriores y comprueba qué acciones tienen una ruta de escritorio.",
  "category": "desktop",
  "articleSlug": "desktop-notifications-inbox",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente en apps/desktop/src/renderer/components/notifications/NotificationBell.tsx, apps/desktop/src/renderer/pages/NotificationsPage.tsx, apps/desktop/src/renderer/lib/notifications-api.ts y apps/api/src/pages/api/notifications/index.ts. No se probó el comportamiento en producción ni se cambió el estado de ninguna notificación.",
  "related": [
    "hc-desktop-system-tray",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "bandeja de notificaciones de escritorio",
    "navegación y notificaciones de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "9f0b8b29f5eebaa855167cbd0db742e65a7d62dc9fd4c2e55593d960e40b0547"
}
---
Las notificaciones pertenecen a la cuenta de dosya con la sesión iniciada. La campana muestra diez avisos; **Ver todo** abre la bandeja paginada con mensajes personales y generales anteriores.

<figure class="help-screenshot"><a href="/screenshots/desktop-notifications-inbox-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-notifications-inbox-help-workflow-2026-10-14.webp" alt="Flujo de notificaciones de escritorio: contador sin leer, vista previa de diez avisos, Ver todo y acciones de la bandeja." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Usa la campana para la actividad reciente y abre la bandeja completa si el aviso ya no aparece en la vista previa. <a href="/screenshots/desktop-notifications-inbox-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Inicia sesión en la cuenta que deba recibir la notificación. La bandeja depende de la cuenta, sin límites por plan ni rol del espacio de trabajo.
- Comprueba que la aplicación tenga conexión. El resumen sin leer se actualiza cada 60 segundos; al abrir la campana se obtiene una vista previa nueva.
- Una acción de un aviso es una acción real del producto. Lee el título, texto, autor, antigüedad y destino antes de elegirla.

## Pasos

1. Selecciona la campana **Notificaciones** en la barra de título. Su etiqueta accesible incluye el número exacto de avisos sin leer; el contador visible muestra **99+** al superar 99.
2. En **Notificaciones**, consulta los diez avisos más recientes, agrupados por día. Los no leídos tienen un punto y un título en negrita. Debajo pueden aparecer el tiempo transcurrido y el nombre del autor.
3. Pulsa una fila para marcarla como leída. Si la ruta web guardada tiene equivalente de escritorio, dosya abre ese destino; si no, puedes leer el aviso sin abrir una ruta rota.
4. Usa **Marcar todas como leídas** para marcar como leídos todos los avisos personales y generales activos de la cuenta.
5. Selecciona **Descartar «_título_»** para ocultar un aviso. Las acciones incluidas en él también pueden descartarlo o abrir una ruta de escritorio compatible.
6. Elige **Ver todo** para abrir la página **Notificaciones**. Solicita 30 avisos por página y muestra **Ver anteriores** mientras haya cursor de paginación; el servidor admite un máximo de 50 por solicitud.
7. Elige **Ajustes** en la vista previa para abrir los ajustes del perfil de escritorio y cambiar las preferencias de notificaciones.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vista de dosya de escritorio con la campana en la barra de título propia de cada plataforma." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La campana está en la barra de título y se abre hacia el lado visible de la ventana en cada plataforma de escritorio. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Lectura, descarte y navegación

Marcar como leído o descartar actualiza el servidor e invalida el resumen sin leer. La bandeja completa refleja el cambio de inmediato; si falla la solicitud, descarta el estado provisional y vuelve a obtener la lista del servidor.

Descartar y leer son acciones distintas. Un aviso leído sigue en el historial; uno descartado se excluye de consultas posteriores. No hay botón para deshacer el descarte en escritorio: comprueba el título antes de pulsar la X.

Las rutas de los avisos se crean como rutas web y se asignan a destinos de escritorio conocidos. Las acciones de navegación no compatibles se ocultan a propósito. Un aviso puede ser válido aunque al pulsar su fila sigas en la bandeja.

## Solución de problemas

- Si **Cargando…** no termina, suele deberse a una sesión caducada o un fallo de red. Recupera la conexión, inicia sesión de nuevo si hace falta y vuelve a abrir la campana.
- **Todo al día.** indica que la consulta actual no tiene avisos visibles; también puede aparecer al descartar el último.
- Si el contador no cambia tras marcar avisos como leídos, espera a que terminen la operación y la actualización del resumen, o cierra y abre la campana.
- Si falla **Ver anteriores**, conserva la página actual y reinténtalo más tarde. Los avisos cargados se deduplican por ID, así que reintentar no duplica filas.
- Un aviso de otra cuenta no aparece tras cambiar de cuenta; vuelve a la que lo recibió.

## Resultado esperado

La campana y la bandeja solo muestran los avisos visibles de la cuenta autenticada. El estado leído se conserva, descartar excluye el aviso de listas futuras, las páginas anteriores se agrupan cronológicamente y solo navegan las acciones con destino de escritorio válido.

## Guías relacionadas

- [Usa la bandeja del sistema de escritorio](/desktop/desktop-system-tray)
- [Busca actualizaciones de escritorio](/desktop/desktop-check-updates)
