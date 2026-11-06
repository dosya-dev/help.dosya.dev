---
{
  "articleId": "hc-mobile-file-confirm-workspace",
  "locale": "es",
  "revision": 1,
  "title": "Confirma el espacio de trabajo activo en el móvil",
  "summary": "Confirma espacio de trabajo, rol, carpetas permitidas, almacenamiento y destino de copia de seguridad antes de abrir, compartir, mover o subir archivos.",
  "category": "files",
  "articleSlug": "mobile-file-confirm-workspace",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/src/files/WorkspaceHeader.tsx, apps/mobile/src/files/WorkspaceSwitcher.tsx, apps/mobile/src/files/WorkspaceGate.tsx y apps/mobile/src/files/workspaceStore.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "confirmar espacio de trabajo de archivos móvil",
    "Gestión de archivos en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "6b4463e36d1d219fd8c301b314f7c989d3561441d2505d4b424227d88ffd8f40"
}
---
El selector es el control de nombre y rol sobre **Archivos**, **Copia de seguridad** y **Ajustes**. Determina el espacio de trabajo de la mayoría de listados y acciones móviles.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" alt="Confirma el espacio de trabajo: control de cabecera, datos del selector, marca de selección, pantalla de cambio de dos segundos y verificación en Archivos." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Confirma el espacio de trabajo: abre el selector, compara rol, carpetas permitidas, almacenamiento e insignias de copia de seguridad, elige, espera al cambio y verifica Archivos. <a class="workflow-map-full" href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-confirm-workspace-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La selección se guarda en el dispositivo y se restaura al abrir de nuevo. Si ya no existe el espacio de trabajo guardado, dosya elige el primero disponible cuando acaba de cargar el estado.

## Pasos

1. Lee el nombre del espacio de trabajo de la cabecera antes de abrir un archivo o hacer una acción destructiva.
2. Lee tu rol en la segunda línea; si eres miembro confinado a una carpeta, también muestra su nombre.
3. Toca el nombre para abrir **Tus espacios de trabajo**.
4. Compara nombres, almacenamiento libre, escudo de copia de seguridad y **Creando copia de seguridad** si aparece.
5. Elige el deseado y espera la pantalla de cambio de dos segundos mientras se actualizan consultas.
6. Vuelve a **Archivos** y verifica carpetas raíz o estado vacío antes de subir, mover, compartir o eliminar.

### Qué significan los indicadores

La marca señala el espacio de trabajo mostrado. El escudo señala uno configurado como destino de copia de seguridad; no significa que toda operación actual de archivo vaya a él. **Creando copia de seguridad** marca el usado por la copia de seguridad en curso.

La línea de rol puede indicar Propietario, Administrador u otro rol configurado. Si el acceso está confinado a una carpeta raíz, añade su nombre. Es normal que falten archivos fuera de ese alcance; no puedes llegar a ellos cambiando de carpeta en la aplicación.

### Acciones con contexto propio

Un archivo abierto desde búsqueda o enlace directo puede pertenecer a otro espacio de trabajo. El gestor de descargas guarda su ID de espacio de trabajo si está disponible, para mantener la etiqueta correcta al cambiar durante una transferencia. Para nuevas exploraciones, búsquedas, subidas, copia de seguridad de contactos, marcadores y duplicados, se usa el espacio de trabajo de la cabecera.

Crear un espacio de trabajo desde el selector cambia a él de inmediato. Esta creación rápida no ofrece selector de región de almacenamiento; el servidor elige la más cercana.

## Resultado esperado

La cabecera muestra espacio de trabajo y rol deseados y la lista refleja ese contexto al desaparecer la pantalla de cambio. Las acciones posteriores usan esa selección salvo que una ruta de archivo ya lleve su propio ID de espacio de trabajo.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Descarga un archivo en el móvil](/files/mobile-download-file)
