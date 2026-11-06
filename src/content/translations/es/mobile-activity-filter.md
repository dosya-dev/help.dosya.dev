---
{
  "articleId": "hc-mobile-activity-filter",
  "locale": "es",
  "revision": 1,
  "title": "Filtra la actividad del espacio de trabajo en el móvil",
  "summary": "Filtra la actividad del espacio de trabajo en el móvil por categoría, miembro y acción. Conoce el límite de 50 miembros y recupera la lista si los filtros no devuelven eventos.",
  "category": "account",
  "articleSlug": "mobile-activity-filter",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/mobile/app/activity.tsx, apps/mobile/src/activity/ActivityFilterSheet.tsx, apps/mobile/src/activity/api.ts, apps/api/src/pages/api/activity.ts y pruebas de permisos de actividad. No se consultaron datos de actividad ni se realizaron acciones en producción.",
  "related": [
    "hc-mobile-permissions",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "filtrar actividad en el móvil",
    "actividad y notificaciones móviles",
    "ayuda de dosya",
    "almacenamiento seguro en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "4345e9c84163bc1afb5a524b63630355218100cd9ed2d82a9fe6ff6b352342b2"
}
---
**Actividad** en el móvil filtra el registro de actividad del espacio de trabajo activo. Los filtros son de solo lectura: cambian las filas solicitadas y nunca modifican archivos, miembros ni eventos registrados.

<figure class="help-screenshot"><a href="/screenshots/mobile-activity-filter-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-activity-filter-help-workflow-2026-10-14.webp" alt="Filtro de actividad móvil con selección de categoría, miembro y acción antes de aplicar la consulta." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El panel conserva los cambios como borrador hasta que los aplicas con **Mostrar actividad**. <a href="/screenshots/mobile-activity-filter-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El miembro necesita el permiso `view_activity` del espacio de trabajo. Se rechaza a quienes tienen acceso limitado a una carpeta porque el registro abarca todo el espacio. La lista **Miembro** exige además `view_team_members`. Sin él, puede cargarse la actividad aunque esa sección indique **No hay miembros para filtrar.**

## Pasos

1. En el móvil, pulsa el nombre superior y elige el espacio de trabajo que quieres revisar. Al cambiar, aparece **Cambiando de espacio de trabajo…** durante dos segundos mientras se actualizan sus consultas.
2. Abre **Ajustes** y elige **Actividad** en **Espacio de trabajo**.
3. Pulsa **Filtrar**. El panel se titula **Filtrar actividad** y contiene **Categoría**, **Miembro** y **Acción**.
4. Elige uno o varios valores. Las acciones de la última sección dependen de las categorías elegidas. Quitar una categoría también quita las acciones que dejan de estar visibles.
5. Pulsa **Mostrar actividad**. Solo entonces se envían los cambios del borrador. Pulsar fuera del panel lo cierra y descarta el borrador.
6. Lee el recuento sobre la lista. Un resultado filtrado indica, por ejemplo, **12 actividades (con filtros)**. El botón de filtro también muestra cuántas selecciones hay activas.

El cliente envía listas de categorías y acciones a la API y limita la selección de miembros a **50 ID de usuario**. Al cambiar un filtro, los resultados vuelven a la página 1. La API devuelve **30 filas por página** de forma predeterminada.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Referencia de disponibilidad de dosya móvil para identificar la aplicación compatible antes de abrir los filtros de Actividad." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa la versión móvil actual para que su filtro de Actividad coincida con el catálogo del servidor. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Solo aparecen eventos que cumplen todos los filtros aplicados. Si no hay ninguno, aparece **Ninguna actividad coincide con estos filtros.** Pulsa ahí **Borrar filtros** o vuelve al panel y elige **Borrar todo** para recuperar la lista sin filtros.

## Resolución de problemas

**Actividad devuelve un error de permisos.** El mensaje del servidor es **You don't have permission to view the activity log**. Pide al propietario del espacio de trabajo que te conceda `view_activity`. Cambiar un filtro local no permite eludirlo.

**La sección Miembro está vacía.** Acceder a la actividad y a la lista de miembros exige permisos distintos. Un rol con `view_activity` pero sin `view_team_members` no recibe opciones de miembros. Aun así, funcionan los filtros de categoría y acción.

**No se cargan las filas anteriores.** Las ya cargadas permanecen en pantalla con **No se pudo cargar más. Inténtalo de nuevo.** Pulsa **Reintentar** al recuperar la conexión. **Ver anteriores** aparece si queda otra página.

## Guías relacionadas

- [Revisa los permisos del móvil para acceder a la actividad](/account/mobile-permissions)
- [Diagnostica avisos tras filtrar la actividad](/troubleshooting/notifications)
