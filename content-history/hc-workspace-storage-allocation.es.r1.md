---
{
  "articleId": "hc-workspace-storage-allocation",
  "locale": "es",
  "revision": 1,
  "title": "Revisa la asignación de almacenamiento del espacio de trabajo",
  "summary": "Compara el almacenamiento de la cuenta, el uso de sus espacios de trabajo y sus límites explícitos para identificar qué impedirá la próxima subida.",
  "category": "workspaces",
  "articleSlug": "storage-allocation",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado en local el 14/10/2026 con apps/api/src/lib/quota.ts, plans.ts, pages/api/workspaces/[id]/index.ts y settings.ts, además de apps/web/src/pages/settings.tsx y create-workspace.tsx. No se actuó en producción.",
  "related": [
    "hc-workspace-policies",
    "hc-storage-usage",
    "hc-plan-upgrade-storage"
  ],
  "keywords": [
    "almacenamiento del espacio de trabajo",
    "asignación de almacenamiento",
    "límite del espacio de trabajo",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "347bbc368829ced0c1d53638a0a227ebbb8692964b6285d2a3bf39171ac1af17"
}
---
dosya aplica dos límites a las operaciones que añaden bytes: el almacenamiento de la cuenta del propietario y el **Límite total de almacenamiento del espacio de trabajo** opcional del espacio de trabajo activo. Una subida debe caber en ambos.

Un límite explícito del espacio de trabajo restringe las subidas, sin reservar capacidad. Otro espacio de trabajo sin límite puede consumir el almacenamiento compartido de la cuenta. La suma de límites explícitos no puede superar el almacenamiento efectivo del propietario.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" data-light-href="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/storage-allocation-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/storage-allocation-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" alt="Comprobación de asignación: compara almacenamiento y uso de toda la cuenta con el límite total opcional de un espacio de trabajo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Identifica si tiene menos margen disponible la cuenta o el espacio de trabajo antes de cambiar un límite o programar una transferencia grande. <a class="workflow-map-full" href="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" data-light-href="/screenshots/storage-allocation-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/storage-allocation-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Valores que debes comparar

| Valor mostrado | Significado |
| --- | --- |
| **Tu almacenamiento** en **Panel de espacios de trabajo** | Límite de la cuenta, bytes usados en todos los espacios de trabajo que posees y almacenamiento restante. Los compartidos no consumen tu almacenamiento. |
| **De dónde viene tu espacio** | Plan base actual más paquetes aptos, almacenamiento personalizado, licencias activas y almacenamiento por recomendaciones. Su suma es el límite aplicado a la cuenta. |
| **usado** del espacio de trabajo | Bytes que se le imputan, incluido el contenido de la papelera. |
| **Límite total de almacenamiento del espacio de trabajo** | Límite máximo opcional de ese espacio de trabajo. Vacío significa sin límite propio; sigue aplicándose el de la cuenta. |
| **GB sin asignar** | Capacidad en GB enteros aún asignable a límites explícitos. Es distinta del espacio libre para subir. |
| **Almacenamiento por miembro** | Límite adicional de bytes atribuidos a quien sube, independiente del total del espacio de trabajo. |

Los ajustes indican **GB**, pero se aplica 1 GB = 1.073.741.824 bytes. Los límites de almacenamiento se guardan en GB enteros. Se rechazan las subidas que los superen; igualarlos está permitido.

## Pasos

1. Abre el selector de espacios de trabajo y elige **Panel de espacios de trabajo**.
2. Anota **usado**, **libres de** y las filas de origen de **De dónde viene tu espacio**. Solo se miden los espacios de trabajo que posees. **Compartidos contigo** usa el almacenamiento de cada propietario.
3. Elige el espacio de trabajo propio previsto y abre **Ajustes → Límites máximos**.
4. Lee **Límite total de almacenamiento del espacio de trabajo**, **Almacenamiento por miembro** y **GB sin asignar**. Distingue los campos vacíos de los valores cero.
5. Calcula el margen disponible del espacio de trabajo como `cap bytes − workspace used bytes` y el de la cuenta como `account limit − usage across owned workspaces`.
6. El menor resultado no negativo es la capacidad disponible. Otra subida simultánea puede reducir el margen disponible de la cuenta antes de la próxima transferencia.
7. Para cambiar un límite, introduce GB enteros y pulsa **Guardar**. Los roles integrados Propietario y Administrador tienen permiso. Un rol personalizado necesita **Acceder a Ajustes** y **Cambiar límite total de almacenamiento**.

<figure class="help-screenshot"><a href="/screenshots/workspace-policy-security-2026-10-12.webp"><img src="/screenshots/workspace-policy-security-2026-10-12.webp" alt="Referencia de límites máximos del espacio de trabajo: almacenamiento total, por miembro y GB restantes sin asignar." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Las filas de límites máximos del espacio de trabajo activo se muestran aparte de la capacidad del propietario en **Panel de espacios de trabajo**. <a href="/screenshots/workspace-policy-security-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué ocurre al cambiar un límite

- Un límite más estricto se aplica a las operaciones nuevas que añaden bytes tras invalidar la caché de ajustes. No elimina los archivos existentes.
- Si el uso supera el nuevo límite, **Ajustes** avisa: **Este espacio de trabajo usa …, por encima de su límite de … GB. Las subidas nuevas están bloqueadas hasta que el uso baje por debajo del límite. Vaciar la papelera libera espacio para reducir el uso.**
- Reducirlo puede revocar una asignación temporal de almacenamiento pendiente que ya no quepa. La revocación se guarda junto con el cambio.
- Vaciar **Límite total de almacenamiento del espacio de trabajo** solo quita el límite propio. No amplía el plan del propietario ni elude el límite por miembro.
- Los demás administradores reciben un aviso de cambio sin duplicados. La acción también queda en la actividad del espacio de trabajo.

## Resuelve errores de asignación

**All … GB of your plan is already allocated to workspace limits. Lower another workspace's limit or upgrade your plan.** Los límites explícitos agotan toda la capacidad asignable. Reduce el de otro espacio de trabajo propio o añade capacidad.

**You can allocate at most … GB more (… of … GB already allocated to workspace limits).** Introduce esa cantidad restante o menos. Al editar un límite, su asignación actual se suma de nuevo a la cantidad disponible antes de comprobar el nuevo valor.

**This workspace has a … GB storage limit and this doesn't fit. Empty the trash here or raise the limit in workspace settings.** Vacía definitivamente suficiente contenido de la papelera, reduce la transferencia entrante o amplía el límite.

**You've used … of … across all your workspaces.** El límite de la cuenta se alcanza primero. Quitar contenido del espacio de trabajo activo solo ayuda tras eliminarlo definitivamente. Moverlo a otro espacio de trabajo propio no reduce el uso de la cuenta.

## Resultado esperado

Antes de subir, puedes identificar el límite exacto que impide hacerlo: almacenamiento del propietario, total del espacio de trabajo o por miembro. El límite guardado vuelve a aparecer al actualizar. Una subida pequeña y controlada aumenta el uso del espacio de trabajo previsto sin superar ninguno de los dos límites generales.

## Guías relacionadas

- [Fija las políticas del espacio de trabajo](/workspaces/policies)
- [Entiende el uso de almacenamiento](/uploading/storage-usage)
- [Añade almacenamiento](/account/upgrade-storage)
