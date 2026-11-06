---
{
  "articleId": "hc-upload-estimate-storage",
  "locale": "es",
  "revision": 1,
  "title": "Estima el almacenamiento antes de una subida grande",
  "summary": "Suma los bytes de origen y compáralos con el espacio libre del espacio de trabajo. Cuenta versiones, papelera, subidas simultáneas y límites de almacenamiento.",
  "category": "uploading",
  "articleSlug": "upload-estimate-storage",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 15/10/2026; no se probó en producción esta revisión. Verificado con: apps/web/src/components/layout/dashboard-sidebar.tsx; apps/web/src/lib/upload-limits.ts; apps/api/src/pages/api/workspaces/[id]/upload-limits.ts; apps/api/src/lib/quota.ts; apps/api/src/lib/upload/measured-quota.ts.",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "estimar almacenamiento para subida",
    "preparación y comprobación previa de subida",
    "ayuda de dosya",
    "subida de archivos"
  ],
  "sourceRevision": 5,
  "sourceHash": "2f70b8a3502aed4652dc16cc742c8cc497f5a1af08eee15f77ad93c82705986b"
}
---
El selector de espacios de trabajo muestra el espacio libre del total mediante **libres de**. La barra lateral muestra uso y total de almacenamiento en **Almacenamiento**. La comprobación previa de subida lee `storage_remaining_bytes`, un dato de cuota en caché durante 60 segundos: avisa, pero no garantiza que quepa un lote simultáneo.

El control definitivo del servidor aplica la capacidad total del propietario entre sus espacios de trabajo y cualquier límite inferior del espacio de trabajo. La papelera ocupa almacenamiento hasta su eliminación definitiva. Subir el mismo nombre puede añadir una versión conservada, sin sustituir los bytes anteriores.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" alt="Estimación de almacenamiento en cuatro pasos: bytes de origen, espacio libre, margen para datos activos y regla de miembro Storage per member común al espacio de trabajo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Suma los tamaños de origen, verifica el espacio de trabajo, reserva margen e interpreta el rechazo por miembro como un único ajuste del espacio de trabajo aplicado a sus miembros. <a class="workflow-map-full" href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-estimate-storage-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. En el sistema operativo, selecciona los archivos de origen y anota su tamaño total en bytes. Cuenta cada archivo de las carpetas, no solo la entrada de carpeta.
2. Abre el selector de espacios de trabajo de dosya y lee **libres de** en el destino. Confirma su nombre antes de restar.
3. Revisa uso y total en **Almacenamiento** de la barra lateral. Investiga diferencias por otras transferencias, otros espacios de trabajo que usen la capacidad del propietario o un límite del espacio de trabajo.
4. Reserva margen para subidas de otras pestañas o dispositivos y nombres que crearán versiones nuevas. La papelera sigue contando hasta la eliminación definitiva.
5. Abre **Subidas**, fija la **Carpeta** definitiva y añade un elemento pequeño representativo. Si otro lote supera la estimación actual, dosya avisa **Puede que no quepa todo** e indica aproximadamente cuánto la supera.
6. Espera a que la muestra llegue a **Hecho**, actualiza el indicador de almacenamiento, añade los demás archivos de origen y vigila cada fila mientras el servidor comprueba los bytes medidos.

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Vista Files de dosya con el indicador de almacenamiento Storage usado/total y el botón de subida Upload destacado." width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>La barra lateral de Archivos muestra el uso de almacenamiento del espacio de trabajo antes de iniciar una transferencia con la acción destacada <strong>Subir</strong>. <a href="/screenshots/files-upload-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El total de origen previsto queda por debajo del espacio libre actual del espacio de trabajo, con margen para cambios simultáneos. La prueba se completa en la carpeta prevista antes de seguir con el lote grande.

Un rechazo que empieza por **You've used ... across all your workspaces** indica que el límite es la capacidad total de la cuenta del propietario: vacía la papelera o mejora el plan. **This workspace has a N GB storage limit and this doesn't fit** indica un límite inferior del espacio de trabajo: vacía su papelera o pide a un propietario o administrador que lo aumente. **You've reached your N GB per-member storage limit** es un rechazo por miembro. Es un único ajuste **Almacenamiento por miembro** del espacio de trabajo aplicado por igual a los miembros. Pide al propietario o administrador que aumente ese ajuste.

## Guías relacionadas

- [Sube archivos y carpetas a dosya](/uploading/files-and-folders)
- [Vigila cada estado de las transferencias sensibles al almacenamiento](/uploading/progress-and-states)
