---
{
  "articleId": "hc-activity-filter-member",
  "locale": "es",
  "revision": 1,
  "title": "Filtra la actividad por miembro del espacio de trabajo",
  "summary": "Elige miembros actuales del espacio de trabajo, combina la selección con otros filtros y comprueba que el registro solo muestre eventos atribuidos a esas personas.",
  "category": "workspaces",
  "articleSlug": "activity-filter-member",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisados el 14/10/2026 los controles web locales, los filtros por miembro y permisos de la lista en la API, la privacidad de las respuestas, la paginación y sus pruebas en apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts, apps/api/src/pages/api/activity.roster-gate.unit.test.ts, apps/api/src/pages/api/activity.gate.unit.test.ts y apps/api/src/pages/api/activity.confined.unit.test.ts. No se verificó en producción.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-open-log",
    "hc-activity-filter-action"
  ],
  "keywords": [
    "filtrar registro de auditoría por miembro",
    "actividad de miembro del espacio de trabajo",
    "filtro de autor en auditoría",
    "quién cambió un archivo del espacio de trabajo"
  ],
  "sourceRevision": 5,
  "sourceHash": "3bdec43e24838c2aa6dc9c60756be41cac1b4776f13f9b46aee1970028a6ffbb"
}
---
El filtro **Miembro** limita la auditoría al autor registrado. Úsalo para revisar las operaciones de una persona en el espacio de trabajo o comparar un grupo de miembros actuales sin cambiar sus roles, archivos ni sesiones.

<figure class="help-screenshot"><a href="/screenshots/activity-filter-member-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-filter-member-help-workflow-2026-10-14.webp" alt="Mapa en cuatro fases: elige miembros del espacio de trabajo en Actividad de dosya, comprueba el total filtrado y a quién se atribuye cada fila." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Proceso del filtro por miembro: elige personas de la lista actual y obtén una primera página solo con los registros pertinentes de esos autores. <a href="/screenshots/activity-filter-member-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Permisos y miembros disponibles

Abrir la página de auditoría requiere **Ver registro de actividad**. Para rellenar el menú Miembro también hace falta **Ver miembros del equipo**, ya que contiene la lista de personas del espacio de trabajo, con nombres y correos. Con un rol con el primer permiso, pero sin el segundo, puedes leer la actividad permitida, aunque el menú Miembro muestre **No hay opciones**.

Ni el selector de miembros ni el registro comprueban el nivel de suscripción. Los dos permisos y la ausencia de restricción a una carpeta determinan si puedes seguir este proceso.

Las opciones son los miembros actuales ordenados por nombre. dosya muestra el nombre o el correo si el nombre está vacío. Quienes hayan salido o hayan sido dados de baja pueden tener eventos históricos, pero ya no aparecen como opciones. Investígalos por fecha, categoría y acción.

Cada solicitud admite hasta 50 ID de miembro. Si necesitas revisar más de 50 personas en un espacio de trabajo grande, divídelas en grupos menores para que el servidor reciba los ID de todas las personas previstas.

## Pasos

1. Elige el espacio de trabajo pertinente en la aplicación web.
2. Abre **Registro de actividad** pulsando **Todos** en la tarjeta Actividad del Panel o busca `Activity` en la barra superior y abre el resultado de página.
3. Abre **Miembro**. Sin filtros, muestra **Todos los miembros**.
4. Marca a las personas cuyas acciones quieras seguir. El menú permite elegir varias y muestra un nombre o `N selected` en el botón.
5. Espera a que se actualice la página. Elegir o quitar un miembro vuelve a **Página 1** sin un paso Apply.
6. Bajo **Registro de actividad**, comprueba que cada fila nombre a uno de los autores elegidos. Si hay filtros de Categoría o Acción, comprueba que también los cumpla.
7. Lee el total actualizado bajo **Registro de actividad**. **(con filtros)** indica que al menos uno de los tres menús limita los resultados.

En Miembro basta con que el autor sea una de las personas marcadas. Los distintos menús se acumulan: si eliges dos miembros y **Compartir**, verás eventos de esa categoría de cualquiera de ambos. Cada página web contiene hasta 30 filas que cumplen los filtros.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Registro de actividad del espacio de trabajo en la web de dosya, con Miembro entre Categoría y Acción y nombres de autores en los eventos." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El menú Miembro usa las identidades de la lista actual. Los resultados siguen ordenados de más reciente a más antiguo y sus detalles respetan los permisos de acceso. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El recuento incluye todos los eventos de auditoría atribuidos a algún miembro actual elegido que cumplan también los filtros de Categoría y Acción. La vista empieza en la página 1 y las filas siguen ordenadas de más reciente a más antiguo.

Filtrar por una persona no amplía lo que puedes saber de ella. Propietarios y administradores ven los campos forenses disponibles. Los demás roles con acceso al registro reciben los eventos de otros miembros sin IP de origen, dispositivo, ubicación, sesión ni ID de solicitud. Tampoco se muestran nombres de archivos o carpetas inaccesibles.

## Si faltan miembros o eventos

**Miembro muestra No hay opciones.** Comprueba que el rol tenga **Ver miembros del equipo** y **Ver registro de actividad**. Este estado puede ser correcto aunque las filas de actividad carguen con normalidad.

**Falta un antiguo miembro.** El selector usa las pertenencias actuales al espacio de trabajo. Borra Miembro, filtra por Acción o Categoría e identifica al autor histórico en las filas devueltas.

**La lista muestra No se ha encontrado actividad.** Pulsa **Borrar filtros**, elige menos autores y añade otras condiciones de una en una. El mensaje de lista vacía indica una consulta correcta, no un fallo.

**Aparece No se pudo cargar el registro de actividad.** Comprueba la conexión y pulsa **Reintentar**. Una cuenta limitada a una carpeta recibe **Not a member** en este punto de conexión de todo el espacio de trabajo. Necesita una pertenencia sin restricción para usar la página.

## Guías relacionadas

- [Entiende los metadatos visibles de auditoría](/workspaces/activity)
- [Configura el acceso de roles del espacio de trabajo](/workspaces/roles)
- [Accede al registro completo del espacio de trabajo](/workspaces/activity-open-log)
- [Filtra por operaciones exactas](/workspaces/activity-filter-action)
