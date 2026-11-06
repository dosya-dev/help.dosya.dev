---
{
  "articleId": "hc-activity-filter-action",
  "locale": "es",
  "revision": 1,
  "title": "Filtra la actividad por acción",
  "summary": "Elige tipos de evento concretos del espacio de trabajo, combínalos con otros filtros y comprueba que solo queden las acciones elegidas al reiniciarse la paginación.",
  "category": "workspaces",
  "articleSlug": "activity-filter-action",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisados el 14/10/2026 los filtros web locales, el vocabulario generado de acciones, las consultas de API, la paginación y las pruebas de permisos y respuestas en apps/web/src/pages/activity.tsx, apps/web/src/lib/activity-catalog.generated.ts, apps/api/src/pages/api/activity.ts, apps/api/src/lib/paging.ts y apps/web/src/pages/activity.test.tsx. No se verificó en producción.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles",
    "hc-activity-filter-category",
    "hc-activity-open-log"
  ],
  "keywords": [
    "filtrar registro de auditoría por acción",
    "tipo de evento del espacio de trabajo",
    "evento de auditoría de descarga de archivo",
    "historial de acciones de dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "9d1d9046b4c147289045597e2fb8fa7bbb60cde105dd993b2cc46e7b70e6cf68"
}
---
Usa **Acción** para ver operaciones exactas, como una descarga, eliminación definitiva, invitación revocada o cambio de ajustes del espacio de trabajo. El filtro es de solo lectura y no puede revertir la operación registrada.

<figure class="help-screenshot"><a href="/screenshots/activity-filter-action-help-workflow-2026-10-14.webp"><img src="/screenshots/activity-filter-action-help-workflow-2026-10-14.webp" alt="Proceso de dosya en cuatro fases: elige tipos de acción exactos, vuelve a la primera página y comprueba cada evento restante." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El filtro de acción reduce la lista de auditoría a un tipo de evento concreto sin modificar los registros. <a href="/screenshots/activity-filter-action-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Acciones disponibles

Si **Categoría** muestra **Todas las categorías**, la web ofrece estas acciones:

- Archivos: **Archivo subido**, **Versión subida**, **Archivo descargado**, **Archivo eliminado**, **Eliminado permanentemente**, **Archivo restaurado**, **Archivo renombrado**, **Archivo movido**, **Archivo copiado**, **Archivo bloqueado** y **Archivo oculto**.
- Carpetas: **Carpeta creada**, **Carpeta renombrada**, **Carpeta movida** y **Carpeta eliminada**.
- Compartir: **Archivo compartido (enlace)**, **Archivo compartido (correo)**, **Carpeta compartida**, **Enlace revocado**, **Solicitud de archivos creada**, **Subida a petición** y **Solicitud revocada**.
- Miembros: **Miembro invitado**, **Incorporación de miembro**, **Miembro eliminado**, **Salida de miembro**, **Invitación revocada**, **Propiedad transferida**, **Cambio de rol del miembro** y **Cambio del acceso a la carpeta**.
- Espacio de trabajo: **Espacio de trabajo creado**, **Espacio de trabajo actualizado**, **Cambio de ajustes**, **Rol actualizado** y **Rol eliminado**.
- Comentarios: **Comentario añadido** y **Comentario eliminado**.

La lista de actividad puede mostrar otros códigos de evento legibles que no figuran en este filtro. Por ejemplo, el catálogo compartido incluye eventos de sincronización, grupos, perfil, plan, cupones y favoritos. Se ven en **Todas las acciones**, pero este menú no permite filtrarlos hasta que sus códigos se añadan como opciones.

La ruta web requiere **Ver registro de actividad** y rechaza a miembros limitados a una carpeta. No hace falta un plan de pago aparte para filtrar por acción. La aplicación de escritorio muestra páginas de 50 filas sin menús Categoría, Miembro o Acción. Sigue estos pasos en la aplicación web.

## Pasos

1. Selecciona el espacio de trabajo previsto, abre el buscador superior y escribe `Activity`.
2. Elige el resultado de página **Actividad** y comprueba que aparezca **Registro de actividad**.
3. Si el menú de acciones tiene menos opciones de las previstas, revisa **Categoría**. Las categorías elegidas limitan las acciones disponibles.
4. Abre **Acción**. Su texto inicial es **Todas las acciones**.
5. En **Acción**, marca cada operación que quieras incluir. El menú sigue abierto para seleccionar varias de una vez.
6. Cierra el menú y revisa el total con **(con filtros)**. Cambiar Acción recarga la lista de inmediato y vuelve a **Página 1**.
7. Si quieres, añade **Categoría** o **Miembro**. Basta con cumplir una de las acciones elegidas, pero también hay que cumplir los filtros de los otros menús.

Si cambias **Categoría** después del paso 5, dosya borra las selecciones de Acción. Así, una acción oculta por las nuevas categorías no sigue limitando los resultados sin verse.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Registro de actividad web con Acción junto a Categoría y Miembro sobre la auditoría del espacio de trabajo, de lo más reciente a lo más antiguo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El filtro de acciones exactas usa casillas, muestra la opción o el número de opciones elegidas y actualiza automáticamente la página de 30 elementos. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Cada fila tiene una de las acciones elegidas y cumple las condiciones activas de Categoría o Miembro. Una opción sustituye **Todas las acciones** por su nombre. Varias muestran cuántas has elegido. Con más de 30 resultados aparecen páginas numeradas. El recuento abarca todas las páginas, no solo las filas visibles.

## Resuelve los problemas de selección

**Solo aparecen algunas acciones.** Desmarca las opciones de **Categoría** y vuelve a abrir Acción. Sin categorías elegidas, el menú recupera todos los tipos de acción del catálogo actual.

**No aparece un evento conocido.** Pulsa **Borrar filtros**, comprueba que esté en la lista completa ordenada de más reciente a más antiguo y elige su acción exacta. Operaciones parecidas tienen valores distintos, como **Archivo eliminado** y **Eliminado permanentemente**.

**La página muestra No se ha encontrado actividad.** Ningún evento cumple los filtros de todos los menús a la vez. Amplía Miembro o Categoría antes de concluir que falta el registro.

**La pantalla muestra No se pudo cargar el registro de actividad.** Usa **Reintentar**. Si el detalle dice **You don't have permission to view the activity log**, un propietario o administrador debe cambiar el rol. Reintentar no concede acceso.

## Guías relacionadas

- [Interpreta la auditoría del espacio de trabajo](/workspaces/activity)
- [Revisa los roles integrados y personalizados](/workspaces/roles)
- [Agrupa eventos por categoría](/workspaces/activity-filter-category)
- [Abre y recorre el registro de actividad](/workspaces/activity-open-log)
