---
{
  "articleId": "hc-desktop-sync-workspace-quota",
  "locale": "es",
  "revision": 1,
  "title": "Recupera la sincronización si se llena el almacenamiento del espacio de trabajo",
  "summary": "Identifica el límite de almacenamiento exacto de la cuenta, del espacio de trabajo o del miembro, libera o amplía capacidad y comprueba que la subida bloqueada se complete.",
  "category": "desktop",
  "articleSlug": "desktop-sync-workspace-quota",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 15/10/2026 en apps/desktop/src/main/sync/remote-client.ts, apps/api/src/lib/quota.ts, apps/api/src/lib/upload/measured-quota.ts, apps/desktop/src/renderer/pages/DashboardPage.tsx, apps/desktop/src/renderer/pages/WorkspaceDashboardPage.tsx, apps/desktop/src/renderer/pages/SettingsPage.tsx y apps/desktop/src/renderer/pages/FileBrowserPage.tsx; no se alteraron límites de almacenamiento de producción.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "cuota del espacio de trabajo en sincronización de escritorio",
    "detalles de fallos de sincronización de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "2fee4bad464ae7e9c258c92cafe72fd0ec2301178699a3ef96472b5271139da3"
}
---
Una subida puede quedar bloqueada por el plan del propietario de la cuenta, el límite de almacenamiento del espacio de trabajo o el de un miembro. El mensaje exacto del servidor indica qué capacidad debe cambiar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" alt="Cuatro pasos para una subida bloqueada por cuota: copia el límite exacto, localiza qué almacenamiento está lleno, elimina definitivamente lo prescindible de la papelera y comprueba el archivo en la nube." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Resuelve el límite indicado de cuenta, espacio de trabajo o miembro antes de usar Reintentar del emparejamiento. Después comprueba la ruta y el tamaño de la subida afectada. <a class="workflow-map-full" href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-workspace-quota-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Abre el elemento fallido en **Sincronización** y guarda el mensaje completo. Algunos mensajes habituales:

- **You've used {used} of {limit} across all your workspaces. Empty the trash to free up space, or upgrade...**
- **This workspace has a {capGb} GB storage limit and this doesn't fit. Empty the trash here or raise the limit in workspace settings.**
- **You've reached your {N} GB per-member storage limit**
- **Another upload just filled the remaining space - try again.**

Las vistas de almacenamiento de cuenta y espacio de trabajo indican uso, espacio libre y límite. La papelera sigue ocupando espacio hasta eliminar sus elementos permanentemente.

## Pasos

1. Copia la ruta del archivo fallido, su tamaño en bytes y el mensaje completo de cuota de la fila de problemas de escritorio.
2. Abre el uso de almacenamiento de la cuenta o espacio de trabajo indicado e identifica si se ha agotado el plan del propietario, el límite del espacio de trabajo o la cuota del miembro.
3. Elimina definitivamente solo elementos de la papelera que hayas confirmado que no necesitas. **Eliminar permanentemente** no se puede deshacer.
4. Si necesitas más capacidad, pide a un propietario o administrador que aumente el ajuste del espacio de trabajo o miembro correspondiente, o al propietario de la cuenta que amplíe su plan.
5. Vuelve a Sincronización y usa el único control **Reintentar** del emparejamiento cuando todos los errores listados estén listos para reintentar. Usa **Sincronizar** solo si ya no queda lista de archivos fallidos.
6. Confirma que la subida aparezca en la ruta en la nube con el tamaño previsto y que el error de cuota desaparezca de Problemas.

Otra subida puede consumir los últimos bytes disponibles entre la medición y la confirmación. Comprueba el uso actual antes de reintentar ese archivo.

## Resultado esperado

Cuando hay capacidad suficiente dentro del límite aplicable, la subida en cola se completa y desaparece el problema de escritorio. El objeto en la nube confirma la ruta y el tamaño finales.

Si solo un propietario o administrador puede cambiar el ajuste, el miembro debe enviarle el mensaje exacto y el tamaño solicitado del archivo. Pulsar Reintentar repetidamente no aumenta el almacenamiento.

## Guías relacionadas

- [Diagnostica problemas de sincronización](/desktop/sync-issues)
- [Resuelve conflictos](/desktop/sync-conflicts)
