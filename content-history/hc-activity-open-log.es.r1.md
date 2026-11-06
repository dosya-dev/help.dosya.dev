---
{
  "articleId": "hc-activity-open-log",
  "locale": "es",
  "revision": 1,
  "title": "Abre el registro de actividad del espacio de trabajo",
  "summary": "Abre el registro de actividad en el navegador, confirma el acceso y el orden de eventos y consulta el recuento, las páginas, los detalles y los límites de privacidad.",
  "category": "workspaces",
  "articleSlug": "activity-open-log",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado el 14/10/2026 con la navegación local, la vista de actividad, el filtrado de respuestas de API, la paginación, los controles de permisos y las pruebas de visibilidad en apps/web/src/pages/dashboard.tsx, apps/web/src/components/layout/global-search.tsx, apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts, apps/api/src/lib/paging.ts y apps/api/src/pages/api/activity.*.unit.test.ts. No se verificó en producción.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-filter-category",
    "hc-activity-filter-member"
  ],
  "keywords": [
    "abrir registro de auditoría del espacio de trabajo",
    "historial de actividad de dosya",
    "cronología de eventos del espacio de trabajo",
    "permisos del registro de auditoría"
  ],
  "sourceRevision": 5,
  "sourceHash": "c8dc379e5f3039ceb79a56e809c043593bd24ed89b8e2a359a9e443df0d9b7bb"
}
---
El **Registro de actividad** del navegador es el registro de auditoría de todo el espacio de trabajo. Indica quién realizó una operación compatible, qué acción se registró, a qué recurso accesible afectó y cuándo ocurrió. Abrir o filtrar la página no cambia el evento ni el recurso.

<figure class="help-screenshot"><a href="/screenshots/activity-open-log-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-open-log-help-workflow-2026-10-14.webp" alt="Esquema en cuatro fases para abrir Activity log de dosya en el navegador, confirmar el total de eventos y leer los registros recientes permitidos." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Ruta desde el espacio de trabajo activo hasta un registro verificado, del más reciente al más antiguo, con su total y posición de página. <a href="/screenshots/activity-open-log-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Reglas de acceso y plataforma

- El rol del espacio de trabajo debe conceder **Ver registro de actividad**. Los propietarios y administradores integrados lo tienen. En un rol personalizado depende de sus permisos.
- Un miembro con acceso limitado a una carpeta no accede al registro completo: el punto de conexión no puede reducir con seguridad toda la auditoría a una rama.
- La actividad no depende del plan. La pertenencia, el alcance de carpetas y los permisos deciden el acceso.
- El navegador muestra 30 eventos por página. La aplicación de escritorio usa 50 y otra interfaz sin filtros. El móvil tiene su propia pantalla **Actividad** y panel de filtros.
- **Ver miembros del equipo** decide si el navegador recibe la lista actual para el filtro **Miembro**, sin controlar los eventos en sí.

## Pasos

1. Inicia sesión en la aplicación del navegador y elige el espacio de trabajo cuyo historial necesitas.
2. En **Panel**, busca la tarjeta **Actividad** y selecciona **Todos**. Si no la ves, sitúa el cursor en **Buscar archivos, ajustes, integraciones, ayuda**, escribe `Activity` y elige el resultado **Actividad**.
3. Confirma el título **Registro de actividad**. Debajo, dosya muestra `N activity` para un evento o `N activities` para cualquier otro total.
4. Espera a que **Cargando...** cambie a un total de actividad. La primera fila es la más reciente: el servicio ordena por fecha registrada, de la más reciente a la más antigua.
5. Usa las flechas si el recuento supera 30. La etiqueta central dice **Página X de Y**. La flecha anterior se desactiva en la página 1 y la siguiente en la última.
6. Selecciona una fila para desplegar **Cuándo** y los demás detalles disponibles. Con el foco de teclado en la fila, pulsa Intro o Espacio para abrir o cerrar los mismos detalles.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Registro de actividad de dosya en el navegador con recuento de eventos, tres filtros, filas de auditoría y controles de página anterior y siguiente." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La auditoría cargada del espacio de trabajo identifica a quien actúa, la acción, el recurso visible, el tiempo relativo, los distintivos de estado y las páginas. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué puede mostrar una fila

La fila sin desplegar contiene el nombre de quien actúa, una frase que describe la acción, un recurso accesible y el tiempo relativo. Según el evento, puede añadir **failure** o **denied**, la identidad en cuyo nombre se actúa, un origen ajeno a la web, nombres anteriores y nuevos, un correo, un recuento de archivos o un valor `via`.

Los detalles desplegados pueden mostrar:

- **Cuándo**, con fecha y hora locales y antigüedad relativa;
- **Dónde**, con IP de origen y ciudad o país aproximados, si se registraron;
- **Dispositivo**, que resume el navegador y el sistema operativo del agente de usuario;
- **Origen**, **Resultado** y el motivo disponible;
- **Recurso**, con un posible enlace a una página que puedas abrir; y
- **Sesión**, si el evento incluye un identificador de sesión.

La respuesta se filtra por privacidad antes de llegar a la página. Los propietarios y administradores pueden recibir campos forenses de cada fila visible. Los demás roles integrados o personalizados pueden recibirlos en sus propias acciones. Se ocultan la IP, el dispositivo, la ubicación, la sesión y el identificador de solicitud de otros miembros. También se quitan nombres de archivos y carpetas que no puedan abrir, conservando el evento.

El panel actual del navegador no muestra **Request ID**, aunque el identificador esté disponible para un cliente autorizado. Conserva los campos visibles si necesitas informar de un evento.

Los eventos nuevos no llegan en directo a una lista abierta. Recarga la página, cambia un filtro o pasa de página para solicitar el registro de nuevo antes de concluir que no se registró una operación reciente.

## Resultado esperado

Los eventos permitidos del espacio de trabajo actual aparecen del más reciente al más antiguo. El total corresponde a todas las filas coincidentes y la página indica el bloque de 30 mostrado. Desplegar un evento solo añade detalles autorizados para el miembro y el recurso.

## Recupera un registro no disponible

**La ruta muestra No tienes acceso a esta página.** El cliente ya resolvió los permisos y no encontró **Ver registro de actividad**. Pide al propietario del espacio de trabajo o a un administrador que actualice el rol.

**La tarjeta indica No se pudo cargar el registro de actividad.** Lee el detalle, corrige el problema de conexión o acceso y elige **Reintentar**. La API puede rechazar con **You don't have permission to view the activity log** o **Not a member**.

**La página cargada indica No se ha encontrado actividad.** El espacio de trabajo no tiene eventos coincidentes. Si hay filtros activos, también muestra **Prueba a cambiar los filtros**. Selecciona **Borrar filtros** antes de considerar vacío el registro.

**Falta un nombre de recurso o un campo forense.** Puede ser el límite de acceso previsto, sin que falten datos de auditoría. Usa la acción y fecha visibles y pide a un propietario o administrador autorizado que investigue el contexto restringido.

## Guías relacionadas

- [Lee las pruebas de actividad desplegadas](/workspaces/activity)
- [Comprueba el permiso Ver registro de actividad](/workspaces/roles)
- [Selecciona categorías de actividad](/workspaces/activity-filter-category)
- [Identifica acciones de miembros del espacio de trabajo](/workspaces/activity-filter-member)
