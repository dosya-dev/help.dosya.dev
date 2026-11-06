---
{
  "articleId": "hc-workspace-storage-member-quota",
  "locale": "es",
  "revision": 1,
  "title": "Actúa si un miembro alcanza su cuota de subida",
  "summary": "Diagnostica el rechazo de almacenamiento por miembro, compáralo con la capacidad del espacio de trabajo y la cuenta y libera capacidad o amplía el límite adecuado antes de reintentar.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-member-quota",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado en local el 14/10/2026 con apps/web/src/pages/settings.tsx, apps/api/src/lib/quota.ts, apps/api/src/lib/upload/measured-quota.ts, apps/api/src/lib/upload/init-gates.ts, apps/api/src/lib/repo/repo-d1/gates.ts, apps/api/src/lib/workspace-do/repo/gates.ts y apps/api/src/lib/files/purge.ts. No se reintentó ninguna subida en producción.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "cuota de almacenamiento de miembros del espacio de trabajo",
    "controles de almacenamiento del espacio de trabajo",
    "ayuda de dosya",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "3ba92472ac6c45b6fc2408a92be80048a9dc6b0edc0ed7a3ae07e2a579a317de"
}
---
**Almacenamiento por miembro** mide los bytes atribuidos a quien sube y puede rechazar sus subidas aunque quede capacidad libre en el espacio de trabajo. Es independiente del límite total del espacio de trabajo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" alt="Cuota de miembros en cuatro pasos: regla exacta de todo el espacio de trabajo, uso activo reducido al instante en la papelera, cómputo más amplio del almacenamiento al purgar y reintento." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Enviar archivos a la papelera reduce de inmediato el total activo de quien los subió. El espacio ocupado sigue contando en el almacenamiento del espacio de trabajo y de la cuenta hasta la eliminación definitiva, que es irreversible. <a class="workflow-map-full" href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-member-quota-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Anota el tamaño del archivo, el espacio de trabajo activo, la cuenta que sube y el mensaje de error completo.
- Para editar el ajuste necesitas **Acceder a Ajustes** y **Cambiar almacenamiento por miembro**.
- Mover un archivo a la papelera lo quita de la suma activa del miembro. El almacenamiento del espacio de trabajo y la cuenta lo sigue contando hasta eliminarlo definitivamente. Es irreversible.

## Pasos

1. Confirma el mensaje **You’ve reached your _N_ GB per-member storage limit**, distinto de un límite del espacio de trabajo o la cuenta.
2. Abre **Ajustes del espacio de trabajo → Límites máximos** y lee **Almacenamiento por miembro** y **Límite total de almacenamiento del espacio de trabajo**.
3. Compara los bytes del miembro más el archivo entrante con su límite usando 1 GB = 1.073.741.824 bytes.
4. Mueve a la papelera archivos prescindibles atribuidos a quien sube para reducir su total, o guarda un límite permitido más alto.
5. Reintenta tras actualizarse las filas activas o el límite. Vacía definitivamente la papelera solo si el espacio de trabajo o la cuenta también necesitan capacidad.
6. Reintenta la única subida fallida y verifica que termina sin superar el almacenamiento restante de la cuenta del propietario.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Referencia de «Actúa si un miembro alcanza su cuota de subida»: desglose de almacenamiento de dosya con capacidad usada y disponible del espacio de trabajo." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Actúa si un miembro alcanza su cuota de subida»: desglose de almacenamiento de dosya con capacidad usada y disponible del espacio de trabajo. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Cómo se combinan los límites

El límite por miembro no puede superar el almacenamiento del plan del propietario ni permite eludir el límite total del espacio de trabajo. La subida debe cumplir los controles de credencial, rol, archivo, miembro, espacio de trabajo y cuenta.

La reserva final de bytes medidos es atómica. Dos escrituras simultáneas no pueden reclamar la misma capacidad restante del espacio de trabajo. Un reintento correcto aumenta el uso en la cantidad de bytes guardados.

## Resultado esperado

El reintento controlado del miembro funciona cuando su uso activo atribuido más el nuevo archivo caben en su límite y en los dos límites generales de almacenamiento. La papelera puede resolver el límite del miembro, aunque los otros dos no cambien hasta eliminar definitivamente.

## Solución de problemas

**Sigue apareciendo el mensaje del límite por miembro.** Confirma que ese miembro subió los archivos de la papelera y que ya no están activos. Los de otra persona no reducen el total que se le atribuye.

**El error cambia a un límite del espacio de trabajo o de la cuenta.** Se ha resuelto el límite del miembro, pero la papelera aún cuenta en los totales generales. Elimina definitivamente contenido prescindible o amplía el límite que impide subir.

**Solo falla un cliente.** Revisa el tamaño máximo de archivo de la credencial y los límites de uso del rol en esa interfaz.

## Guías relacionadas

- [Revisa la asignación de almacenamiento](/workspaces/storage-allocation)
- [Entiende el uso de almacenamiento](/uploading/storage-usage)
