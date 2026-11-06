---
{
  "articleId": "hc-workspace-storage-calculate-headroom",
  "locale": "es",
  "revision": 1,
  "title": "Compara el almacenamiento usado y disponible del espacio de trabajo",
  "summary": "Calcula el margen disponible del espacio de trabajo con su límite opcional y la capacidad de la cuenta del propietario. Compara el menor resultado con la transferencia prevista.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-calculate-headroom",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 14/10/2026 de apps/web/src/pages/dashboard.tsx, apps/web/src/components/layout/profile-menu.tsx, apps/api/src/lib/quota.ts, apps/api/src/lib/kv-cache.ts y apps/api/src/lib/upload/measured-quota.ts. No se cambió el almacenamiento en producción.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "calcular margen disponible de almacenamiento del espacio de trabajo",
    "controles de almacenamiento del espacio de trabajo",
    "ayuda de dosya",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "5c380671702a05da4d17c806171adede8dbc62e33d3c92862fefd7c27de9c7e1"
}
---
El margen disponible útil depende del espacio de trabajo activo y de la cuenta de su propietario. Un límite explícito es un tope, no capacidad reservada. Otros espacios del propietario pueden consumir la capacidad compartida de la cuenta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" alt="Margen disponible en cuatro pasos: totales del menú de cuenta, uso y límite del espacio de trabajo, resta global del propietario y menor resultado con margen para asignaciones." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El almacenamiento del panel corresponde al espacio de trabajo. Los totales de cuenta están en su menú. Las asignaciones temporales pueden hacer que el margen disponible visible supere el permitido para subir. <a class="workflow-map-full" href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-calculate-headroom-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Comprueba que el espacio de trabajo sea de la cuenta cuya capacidad consultas. Los compartidos consumen la de su propietario.
- Anota los bytes exactos de la transferencia prevista, incluidos todos los archivos que se añadirán.
- El contenido de la papelera cuenta hasta completar su eliminación definitiva.

## Pasos

1. Abre el menú de cuenta y anota el almacenamiento usado y total de toda la cuenta del propietario. El Panel solo describe el espacio de trabajo activo.
2. Cambia al espacio de trabajo de destino y abre **Ajustes del espacio de trabajo → Límites máximos**.
3. Anota su uso actual y **Límite total de almacenamiento del espacio de trabajo**. Un límite vacío significa que no hay un tope específico del espacio.
4. Calcula el margen disponible mostrado de la cuenta como `owner entitlement − usage across owned workspaces`.
5. Si hay un límite del espacio, calcula su margen disponible mostrado como `cap bytes − workspace used bytes`. Convierte cada GB a 1.073.741.824 bytes.
6. Usa el menor resultado no negativo y compáralo con la transferencia prevista, dejando espacio para subidas simultáneas.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Referencia de comparación de almacenamiento usado y disponible: desglose de dosya con la capacidad usada y disponible del espacio de trabajo." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Referencia de comparación de almacenamiento usado y disponible: desglose de dosya con la capacidad usada y disponible del espacio de trabajo. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Otros límites que debes revisar

Se permite igualar el límite, pero otra escritura simultánea puede consumir espacio antes de que acabe la tuya. **Almacenamiento por miembro** puede limitar aunque quede margen disponible en el espacio de trabajo. El tamaño máximo de archivo, extensiones, límites del rol y de credenciales se aplican aparte.

Los valores visibles están redondeados y omiten las asignaciones temporales de almacenamiento reservadas por escrituras en curso. El control de subida resta tanto la asignación del espacio de trabajo como la suma de las de su propietario. El margen disponible mostrado puede superar la capacidad al confirmar. El servidor decide atómicamente con los bytes medidos al confirmar. Este cálculo sirve para planificar, no reserva capacidad.

## Resultado esperado

Puedes identificar el límite probable de cuenta o espacio de trabajo y estimar si caben los bytes previstos, dejando margen para asignaciones ocultas, escrituras simultáneas y otras políticas.

## Resolución de problemas

**El espacio libre es menor que el calculado con el límite.** Otro espacio de trabajo propio consume la capacidad compartida de la cuenta.

**Se rechaza la subida pese al margen disponible total.** Mira **Almacenamiento por miembro**, el límite de tamaño de archivo, los límites del rol y el error exacto de cuota.

**Los valores cambian durante el cálculo.** Actualiza ambas vistas y calcula de nuevo. Consultar la capacidad no la reserva.

**Se rechazan menos bytes de los que la interfaz mostraba libres.** Una operación en curso puede tener una asignación del espacio de trabajo o del propietario que no esté en los totales usados visibles. Espera a que finalice y vuelve a calcular.

## Guías relacionadas

- [Revisa la asignación de almacenamiento](/workspaces/storage-allocation)
- [Entiende el uso del almacenamiento](/uploading/storage-usage)
