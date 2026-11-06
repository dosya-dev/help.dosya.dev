---
{
  "articleId": "hc-activity-filter-category",
  "locale": "es",
  "revision": 1,
  "title": "Filtra la actividad por categoría",
  "summary": "Elige una o varias categorías, consulta qué eventos incluye cada grupo y comprueba el total de resultados y que se vuelva a la primera página tras los cambios.",
  "category": "workspaces",
  "articleSlug": "activity-filter-category",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisados el 14/10/2026 la interfaz web local de actividad, el catálogo compartido, los filtros y la paginación de la API, los permisos y las pruebas en apps/web/src/pages/activity.tsx, packages/shared/src/activity/catalog.ts, apps/api/src/pages/api/activity.ts, apps/api/src/lib/paging.ts y apps/api/src/pages/api/activity.*.unit.test.ts. No se verificó en producción.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-filter-action",
    "hc-activity-filter-member"
  ],
  "keywords": [
    "filtrar registro de auditoría por categoría",
    "categorías de auditoría del espacio de trabajo",
    "eventos de actividad de archivos",
    "categoría de actividad de dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "e629197f0c8c67d3282318e85aa4cb05eb6fbc636d5d1aab93bede62c3232a13"
}
---
Usa **Categoría** si conoces la parte del espacio de trabajo afectada, pero no el nombre exacto del evento. La aplicación web permite mostrar varias categorías a la vez y combinarlas con **Miembro** o **Acción**.

<figure class="help-screenshot"><a href="/screenshots/activity-filter-category-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-filter-category-help-workflow-2026-10-14.webp" alt="Mapa en cuatro fases para filtrar el registro de actividad de dosya por categoría, comprobar el total filtrado y volver a la primera página." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Proceso por categoría: abre Todas las categorías y comprueba la lista de eventos actualizada y el número de página. <a href="/screenshots/activity-filter-category-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué incluye cada categoría

El menú **Categoría** contiene seis grupos:

- **Archivos** incluye subidas, descargas, versiones, eliminación y recuperación de archivos, cambios de nombre, traslados, copias, bloqueos y cambios de visibilidad.
- **Carpetas** agrupa la creación, cambio de nombre, traslado y eliminación de carpetas.
- **Compartir** incluye compartir archivos o carpetas, revocar enlaces y crear o revocar solicitudes de archivos y subir archivos a ellas.
- **Miembros** incluye invitaciones, altas, bajas, salidas, revocación de invitaciones, transferencias de propiedad y cambios de rol y de acceso a carpetas.
- **Espacio de trabajo** incluye crear o actualizar el espacio de trabajo, cambiar ajustes y actualizar o eliminar roles.
- **Comentarios** muestra solo comentarios añadidos y eliminados.

Estos grupos abarcan los ID de acción del catálogo de actividad de dosya. Un evento con un ID nuevo aún sin grupo puede aparecer en la lista sin filtros, pero no al seleccionar una categoría.

Necesitas **Ver registro de actividad** para abrir la página. Un miembro limitado a una carpeta no puede abrir este registro de todo el espacio de trabajo aunque su rol tenga ese permiso. La ruta no comprueba el nivel de suscripción. El acceso depende del alcance de pertenencia y los permisos del rol. Filtrar por categoría solo lee registros de auditoría. No cambia, deshace ni elimina ningún elemento del espacio de trabajo.

## Pasos

1. En la aplicación web, selecciona el espacio de trabajo activo que quieras investigar.
2. En **Panel**, busca la tarjeta **Actividad** y pulsa **Todos**. También puedes escribir `Activity` en el buscador superior y abrir el resultado **Actividad**.
3. Comprueba que el título sea **Registro de actividad** y anota el total que aparece debajo.
4. Abre **Categoría**. Sin filtros, muestra **Todas las categorías**.
5. Marca una o varias categorías. Cada cambio solicita resultados de inmediato. No hay un botón Apply aparte.
6. Lee de nuevo el recuento. dosya añade **(con filtros)** y vuelve a **Página 1** al cambiar las categorías.
7. Si hace falta, añade condiciones en **Miembro** o **Acción**. Basta con que un evento pertenezca a una categoría seleccionada, pero debe cumplir también los otros filtros. Por ejemplo, al elegir **Archivos** y al miembro Ada, se muestran los eventos de archivos atribuidos a Ada.

Al cambiar las categorías se borran todas las selecciones de **Acción**, ya que la lista de acciones se reconstruye con los grupos elegidos. Si vas a usar ambos menús, elige primero las categorías.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Registro de actividad web de dosya con menús Categoría, Miembro y Acción, eventos del espacio de trabajo del más reciente al más antiguo y paginación." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El registro web sitúa Todas las categorías junto a los demás filtros y muestra el total de resultados sobre páginas de 30 filas. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El encabezado muestra el número de eventos que cumplen todos los filtros, seguido de **(con filtros)**. Las filas siguen ordenadas de más reciente a más antigua. Si hay más de 30, aparece **Página 1 de N** con botones para avanzar y retroceder.

## Si el resultado no parece correcto

**Una categoría no devuelve filas.** Aparecen **No se ha encontrado actividad** y **Prueba a cambiar los filtros**. Quita una condición de Miembro o Acción o pulsa **Borrar filtros** para devolver los tres menús al estado `All`.

**La acción que buscas no aparece tras elegir una categoría.** Abre Categoría y añade el grupo al que pertenece o desmarca todas las categorías para que **Acción** ofrezca todos los tipos del catálogo.

**Actividad no está disponible.** Tras comprobar los permisos, aparece **No tienes acceso a esta página.** Pide a un propietario o administrador que te conceda **Ver registro de actividad**. No puedes ampliar el acceso limitado a una carpeta desde esta pantalla.

**La solicitud falla en vez de devolver cero eventos.** La tarjeta de error muestra **No se pudo cargar el registro de actividad** y **Reintentar**. Comprueba la conexión y reinténtalo. Una consulta correcta sin resultados muestra el estado distinto **No se ha encontrado actividad**.

## Guías relacionadas

- [Consulta los campos de evento y los límites de privacidad](/workspaces/activity)
- [Entiende los permisos de los roles](/workspaces/roles)
- [Filtra por acciones exactas](/workspaces/activity-filter-action)
- [Revisa eventos de miembros concretos](/workspaces/activity-filter-member)
