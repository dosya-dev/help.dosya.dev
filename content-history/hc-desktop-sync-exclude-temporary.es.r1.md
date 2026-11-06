---
{
  "articleId": "hc-desktop-sync-exclude-temporary",
  "locale": "es",
  "revision": 1,
  "title": "Excluye archivos temporales de la sincronización de escritorio",
  "summary": "Excluye rutas de caché, compilación, registros y temporales al crear un emparejamiento de sincronización. Conoce las omisiones fijas y los límites para recrear emparejamientos.",
  "category": "desktop",
  "articleSlug": "desktop-sync-exclude-temporary",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificación local con apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/ignore-rules.ts, apps/desktop/src/main/sync/ignore-rules.test.ts, apps/desktop/src/main/sync/ipc-handlers.ts y apps/desktop/src/main/sync/index.ts. No se cambió la configuración de ningún emparejamiento de producción.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "excluir temporales de sincronización de escritorio",
    "planificar la sincronización de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "93595c164dadf0641f9e93d7e7ee119f528ebf07b60ffeab22924c66f346393d"
}
---
La interfaz publicada solo configura exclusiones al crear un emparejamiento de sincronización. Los emparejamientos existentes no tienen editor de exclusiones: para cambiar patrones debes quitar y recrear el emparejamiento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" alt="Cuatro paneles: abre Avanzado, revisa las exclusiones por defecto, añade un patrón compatible concreto y quita y recrea un emparejamiento existente." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Define las reglas exactas de archivos temporales antes de Sincronizar; cambiar un emparejamiento existente borra su configuración guardada y estado del índice. <a class="workflow-map-full" href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-exclude-temporary-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Antes de empezar**

- Identifica la entrada exacta de caché, compilación, registro o temporal que excluirás y confirma que no contiene material original que deba estar en la nube.
- Quitar un emparejamiento borra su índice local de sincronización y estado de conflictos, sin borrar la carpeta local ni los archivos en la nube.

## Pasos

1. Pulsa **Sincronización → Añadir carpeta para sincronizar**, elige la carpeta en la nube y la local, selecciona el modo y avanza a **Avanzado**.
2. Revisa **Archivos y carpetas excluidos** antes de añadir nada. Por defecto ya se omiten `node_modules`, `.git`, `.env`, `*.log`, `*.part` y rutas de sistema absolutas.
3. Introduce el patrón compatible más concreto y pulsa **Añadir**. Usa nombre exacto, sufijo como `*.log`, prefijo acabado en `*` o ruta absoluta como `/bin`; no supongas que admite cualquier comodín.
4. Quita los valores por defecto que deban sincronizarse o pulsa **Restablecer ajustes** para restaurar la lista inicial. `/proc`, `/sys`, `/dev` y `/run` se omiten con cualquier opción visible.
5. Pulsa **Sincronizar**. Los archivos internos `.dosya-sync-`, bloqueos de Office/LibreOffice, copias del editor acabadas en `~` y metadatos AppleDouble se omiten por razones técnicas fuera de la lista editable.
6. Para un emparejamiento existente, usa **Quitar** de su menú y recréalo con la lista de Avanzado corregida. Quitar borra configuración e índice de inmediato; al recrearlo se analiza de nuevo.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Página de modo de sincronización antes de que las exclusiones de Avanzado decidan qué temporales entran en el emparejamiento nuevo." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Elige primero cómo se transfieren los archivos y completa el emparejamiento nuevo con su lista exacta de exclusiones. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El emparejamiento nuevo guarda los patrones elegidos y omite las entradas que encajan durante el análisis y la observación. La interfaz muestra **Carpeta añadida** tras crearlo correctamente.

No hay acción para guardar ni editor de patrones publicado para un emparejamiento existente. Quitar conserva los archivos locales y en la nube, pero no permite recuperar del registro del emparejamiento su índice local anterior, estado en cola ni conflictos.

## Guías relacionadas

- [Elige un modo](/desktop/sync-modes)
- [Configura una carpeta de sincronización](/desktop/sync-folder)
