---
{
  "articleId": "hc-workspace-storage-change-allocation",
  "locale": "es",
  "revision": 1,
  "title": "Cambia con seguridad la asignación de almacenamiento del espacio de trabajo",
  "summary": "Cambia el límite del espacio de trabajo en GB enteros dentro de la capacidad del propietario. Comprueba su efecto al superarlo y el valor guardado sin eliminar archivos.",
  "category": "workspaces",
  "articleSlug": "workspace-storage-change-allocation",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 14/10/2026 de apps/web/src/pages/settings.tsx, apps/api/src/pages/api/workspaces/[id]/settings.ts, apps/api/src/lib/workspace.ts, apps/api/src/lib/storage-allowance/revoke.ts y packages/test-harness/tests/workspaces.int.test.ts. No se cambió ningún límite en producción.",
  "related": [
    "hc-workspace-storage-allocation",
    "hc-storage-usage"
  ],
  "keywords": [
    "cambiar asignación de almacenamiento del espacio de trabajo",
    "controles de almacenamiento del espacio de trabajo",
    "ayuda de dosya",
    "almacenamiento en la nube para equipos"
  ],
  "sourceRevision": 5,
  "sourceHash": "968d2c945914f1899ba8d84dc83f7105be36e51aebdd5920efb36242c4d9570e"
}
---
El **Límite total de almacenamiento del espacio de trabajo** fija un límite para las operaciones que añaden bytes. Si lo bajas por debajo del uso actual, se bloquean las subidas nuevas, pero no se borra el contenido.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" alt="Mapa en cuatro pasos: Límites máximos, GB sin asignar, aviso de límite actualizado y una subida de prueba en el nuevo límite del espacio de trabajo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Guarda un límite en GB enteros o deja el campo vacío dentro de la capacidad compartida del propietario. Comprueba el ajuste guardado y su efecto en las subidas. <a class="workflow-map-full" href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-storage-change-allocation-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Necesitas **Acceder a Ajustes** y **Cambiar límite total de almacenamiento**.
- Revisa el uso del espacio de trabajo, la capacidad del propietario y todos los límites explícitos de sus espacios de trabajo.
- Vaciar el campo solo quita el límite de este espacio de trabajo. Siguen vigentes los de la cuenta y por miembro.

## Pasos

1. Abre **Ajustes → Límites máximos** y busca **Límite total de almacenamiento del espacio de trabajo**.
2. Anota el uso actual, el límite guardado y la insignia **GB sin asignar**.
3. Elige un número entero de al menos 1 GB o deja el campo vacío para quitar este límite.
4. Guarda la fila y espera **Límite actualizado. — Se ha guardado tu límite máximo.**
5. Recarga Ajustes y comprueba el valor guardado y si aparece un aviso de que el uso ya lo supera.
6. Haz una subida pequeña de prueba para verificar el nuevo límite sin intentar llenar todo el espacio restante.

<figure class="help-screenshot"><a href="/screenshots/storage-breakdown-2026-10-12.webp"><img src="/screenshots/storage-breakdown-2026-10-12.webp" alt="Referencia del cambio de asignación de almacenamiento: desglose de dosya con la capacidad usada y disponible del espacio de trabajo." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Referencia del cambio de asignación de almacenamiento: desglose de dosya con la capacidad usada y disponible del espacio de trabajo. <a href="/screenshots/storage-breakdown-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Reglas y efectos de la asignación

La suma de los límites explícitos de los espacios de trabajo del propietario no puede superar la capacidad efectiva de la cuenta. Al editar un límite se recupera la asignación anterior antes de comprobar la nueva. Los valores se redondean a GB enteros y no pueden superar el almacenamiento del plan.

Un límite menor puede revocar una asignación temporal de almacenamiento pendiente que ya no quepa. Un administrador autorizado puede revertir el cambio, pero las subidas rechazadas al superar el límite no se reanudan automáticamente.

## Resultado esperado

El valor guardado en GB enteros reaparece al recargar y los archivos existentes se conservan. Las operaciones que añaden bytes se permiten o rechazan según la menor capacidad del espacio de trabajo o la cuenta.

## Resolución de problemas

**All … GB of your plan is already allocated to workspace limits.** Reduce otro límite explícito o amplía la capacidad.

**You can allocate at most … GB more.** No superes la cantidad restante indicada.

**Las subidas nuevas están bloqueadas hasta que el uso baje por debajo del límite.** Elimina definitivamente suficiente contenido de la papelera o sube el límite. Enviarlo a la papelera no basta.

## Guías relacionadas

- [Revisa la asignación de almacenamiento](/workspaces/storage-allocation)
- [Entiende el uso del almacenamiento](/uploading/storage-usage)
