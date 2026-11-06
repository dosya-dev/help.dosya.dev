---
{
  "articleId": "hc-activity-inspect-event-details",
  "locale": "es",
  "revision": 1,
  "title": "Examina los detalles de un evento de actividad",
  "summary": "Despliega un evento del espacio de trabajo y consulta su fecha y hora, origen, resultado, recurso, dispositivo e identificadores disponibles sin revelar nombres ocultos.",
  "category": "workspaces",
  "articleSlug": "activity-inspect-event-details",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 14/10/2026 de apps/web/src/pages/activity.tsx, apps/api/src/pages/api/activity.ts y packages/test-harness/tests/activity.int.test.ts. No se cambió el comportamiento en producción.",
  "related": [
    "hc-workspace-activity",
    "hc-workspace-roles"
  ],
  "keywords": [
    "examinar detalles de evento de actividad",
    "registro de actividad del espacio de trabajo",
    "ayuda de dosya",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "20f64e8ef9cbffc5afc868464a6ad5d312f0e346f8a16ef55885dd6ee1bd6d24"
}
---
Al desplegar una fila de actividad obtienes contexto para investigar. La API omite los campos y nombres de recursos que no tienes permiso para recibir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" alt="Mapa de inspección en cuatro pasos: permisos de filtros, fecha y hora desplegadas, campos forenses devueltos y comparación con el estado actual del recurso." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Filtra los eventos, despliega la fila elegida, anota solo los campos que devuelve dosya y compara el recurso actual sin cambiar el resultado histórico. <a class="workflow-map-full" href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/activity-inspect-event-details-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Selecciona el espacio de trabajo correcto y abre **Registro de actividad**.
- Tu rol necesita **Ver registro de actividad**. Un miembro limitado a una carpeta no puede abrir esta página de todo el espacio de trabajo.
- Ten a mano la hora aproximada, el autor, la acción o el nombre del recurso. Se cargan 30 filas por página.

## Pasos

1. Usa **Categoría**, **Miembro** y **Acción** para acotar los eventos. Cambiar un filtro vuelve a la página 1.
2. Elige la fila que corresponda al autor, la hora relativa, la acción y el nombre visible del recurso.
3. Despliégala y lee **Cuándo**, que muestra la fecha y hora absolutas locales y la antigüedad relativa.
4. Anota **Dónde**, **Dispositivo**, **Origen** y **Resultado** solo si aparecen. El cliente no reconstruye el contexto que falta.
5. Copia el valor de **Recurso** o **Sesión** que se muestre. Mantén privados los valores de IP y sesión.
6. Si hay un enlace al recurso, ábrelo y compara su estado actual con el resultado registrado antes de sacar conclusiones.

<figure class="help-screenshot"><a href="/screenshots/workspace-activity-log-2026-10-12.webp"><img src="/screenshots/workspace-activity-log-2026-10-12.webp" alt="Referencia de detalles de evento: registro de actividad del espacio de trabajo de dosya con filtros de categoría, miembro y acción." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Referencia de detalles de evento: registro de actividad del espacio de trabajo de dosya con filtros de categoría, miembro y acción. <a href="/screenshots/workspace-activity-log-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué puede mostrar la fila desplegada

**Dónde** combina la IP de origen registrada con datos aproximados de ciudad y país si los hay. **Dispositivo** se extrae del agente de usuario. **Resultado** puede incluir un motivo. Los fallos y denegaciones también llevan una insignia visible. No todos los eventos contienen todos los campos.

Para los eventos de otros miembros, el servidor elimina los campos forenses sensibles si no tienes el acceso a la actividad necesario. Los recursos ocultos o bloqueados pueden perder sus nombres, pero el evento se conserva. La auditoría registra el resultado de una solicitud. No es una instantánea del archivo, una captura de paquetes ni una herramienta de recuperación.

## Resultado esperado

El evento se identifica por autor, acción, hora absoluta y contexto permitido. Los nombres o valores forenses restringidos no aparecen y el recurso actual se comprueba por separado.

## Resolución de problemas

**No se pudo cargar el registro de actividad.** Comprueba **Ver registro de actividad**, pide a un administrador autorizado que quite la restricción a una carpeta y usa **Reintentar**.

**No se ha encontrado actividad.** Pulsa **Borrar filtros** y recorre las páginas hacia resultados anteriores.

**El nombre del recurso está vacío.** Puede estar oculto o en una carpeta bloqueada, tanto activo como en la papelera. Los eventos de archivos y carpetas purgados conservan sus nombres. Se omiten por precaución los de enlaces o grupos cuyo destino no se resuelva.

## Guías relacionadas

- [Lee la actividad del espacio de trabajo](/workspaces/activity)
- [Roles del espacio de trabajo](/workspaces/roles)
