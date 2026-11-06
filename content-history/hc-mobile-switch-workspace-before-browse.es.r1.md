---
{
  "articleId": "hc-mobile-switch-workspace-before-browse",
  "locale": "es",
  "revision": 1,
  "title": "Cambia de espacio de trabajo en el móvil antes de explorar",
  "summary": "Cambia el contexto de Archivos antes de explorar, identifica destinos de copia de seguridad y roles confinados y conoce cómo se carga el espacio de trabajo elegido.",
  "category": "files",
  "articleSlug": "mobile-switch-workspace-before-browse",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/files/WorkspaceSwitchSplash.tsx, apps/mobile/src/files/WorkspaceHeader.tsx, apps/mobile/src/files/workspaceStore.ts y apps/mobile/src/files/hooks.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "cambiar espacio de trabajo móvil antes de explorar",
    "Navegación y búsqueda en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "f25a7d0de798cc454d8877a5868bdc3459cb0758c1535e825b806c61dfb334fa"
}
---
El nombre sobre dosya controla el contexto de Archivos, Buscar, Copia de seguridad y Ajustes. Cámbialo antes de explorar para que acciones y búsquedas posteriores usen el espacio de trabajo deseado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" alt="Cambia de espacio de trabajo: abre Tus espacios de trabajo, elige destino, verifica nombre y lista raíz de Archivos y revisa la cabecera antes de actuar sobre un archivo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cambia de espacio de trabajo: abre Tus espacios de trabajo, elige destino, verifica nombre y lista raíz de Archivos y revisa la cabecera antes de actuar sobre un archivo. <a class="workflow-map-full" href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-switch-workspace-before-browse-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

El panel se llama **Tus espacios de trabajo**. Una marca indica el espacio de trabajo activo y un escudo, un destino de copia de seguridad; el destino en uso puede mostrar **Creando copia de seguridad**. Los que tienen almacenamiento muestran espacio libre. La cabecera de un miembro confinado también indica rol y carpeta raíz.

## Pasos

1. Toca el nombre del espacio de trabajo actual en la cabecera para abrir **Tus espacios de trabajo**.
2. Compara nombres, marca activa, texto de rol o carpeta raíz, escudo de copia de seguridad y almacenamiento disponible.
3. Toca aquel cuyos archivos quieras explorar; tocar el activo no hace nada.
4. Espera a **Cambiando de espacio de trabajo…**, que dura dos segundos fijos mientras las pantallas cargan consultas asociadas al nuevo ID.
5. Confirma el nombre elegido en la cabecera y examina el listado raíz de Archivos.
6. Antes de subir, eliminar, compartir o buscar, comprueba la cabecera: esas acciones usan el espacio de trabajo activo.

El cambio actualiza `activeId` de inmediato y lo guarda en almacenamiento seguro. Las pantallas eligen consultas con el nuevo ID de espacio de trabajo y obtienen sus datos cuando hace falta; la caché anterior puede conservarse, pero ya no es el listado activo. Un rol confinado a una carpeta puede entrar en su raíz asignada, no la global. Cambiar no mueve archivos, modifica pertenencias ni cambia los destinos de copia de seguridad móvil.

## Resultado esperado

Tras la transición de dos segundos, cabecera y listado pertenecen al espacio de trabajo elegido. Los archivos siguen donde estaban y las nuevas exploraciones o búsquedas usan el activo, según los límites de rol y carpeta raíz.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Cambia de cuenta móvil](/account/mobile-switch-account)
