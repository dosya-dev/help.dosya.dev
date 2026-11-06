---
{
  "articleId": "hc-desktop-sync-plan-mode",
  "locale": "es",
  "revision": 1,
  "title": "Elige un modo de sincronización de escritorio para una carpeta",
  "summary": "Elige entre cinco modos de sincronización: decide qué lado puede cambiar, qué eliminaciones se propagan y cómo Completa resuelve conflictos.",
  "category": "desktop",
  "articleSlug": "desktop-sync-plan-mode",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 15/10/2026 con apps/desktop/src/renderer/pages/SyncPage.tsx, apps/desktop/src/main/sync/types.ts y apps/desktop/src/main/sync/planner.ts; no se probaron los efectos destructivos de los modos en producción.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "elegir modo de sincronización de escritorio",
    "planificar la sincronización de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "45105cb6d19a11eb1a43f2e52d0e60faab537887e67fa03c33180385235f2c63"
}
---
El modo de sincronización decide qué cambios pasan de un lado al otro y si borrar en uno puede eliminar un archivo en el otro. Elígelo según qué lado deba ser la referencia antes de pulsar **Sincronizar**.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" alt="Modos de sincronización en cuatro pasos: elige de dónde parten los cambios, compara las eliminaciones en subida y descarga y configura los conflictos de Completa." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ajusta la sincronización: el origen de los cambios, las reglas de eliminación y los conflictos de Completa, según quién deba controlar la carpeta. <a class="workflow-map-full" href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-plan-mode-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

En **Sincronización**, pulsa **Añadir carpeta para sincronizar** y elige la carpeta en la nube y la local. El asistente ofrece los cinco modos. No hay un selector adicional del plan de suscripción que controle esa lista.

- **Completa** replica cambios y eliminaciones en ambas direcciones.
- **Subir a la nube** envía cambios y eliminaciones locales; ignora localmente los cambios en la nube.
- **Proteger y subir** sube archivos locales sin borrar nunca contenido en la nube.
- **Descargar de la nube** descarga cambios en la nube y aplica sus eliminaciones localmente; ignora cambios locales.
- **Guardar en el equipo** descarga archivos en la nube sin borrar nunca contenido local.

## Pasos

1. Decide si pueden originar cambios la carpeta local, la de la nube o ambas.
2. Decide por separado si borrar localmente puede eliminar datos en la nube y si borrar en la nube puede eliminar datos locales.
3. Elige **Proteger y subir** para un origen local que no deba borrar en la nube, o **Subir a la nube** si deben propagarse las eliminaciones locales.
4. Elige **Guardar en el equipo** para una copia local protegida, o **Descargar de la nube** si borrar en la nube también debe borrar en el dispositivo.
5. Elige **Completa** para control en ambos sentidos y **Conservar ambas copias** o **Prevalece el último cambio** para conflictos de la misma ruta.
6. Prueba la sincronización con un archivo y una eliminación sin importancia; verifica la dirección de transferencia y las eliminaciones permitidas.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Referencia de «Elige un modo de sincronización de escritorio para una carpeta»: selección de modo para carpeta local y destino del espacio de trabajo." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Elige un modo de sincronización de escritorio para una carpeta»: selección de modo para carpeta local y destino del espacio de trabajo. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Los modos de un sentido filtran transferencias y eliminaciones, pero los conflictos de la misma ruta pueden necesitar atención. **Proteger y subir** es el valor por defecto del asistente y el menos destructivo para la nube al crear un emparejamiento.

## Resultado esperado

El cambio de muestra viaja solo en la dirección permitida por el modo elegido. Borrar solo afecta al otro lado si el modo incluye expresamente propagar eliminaciones.

Si la prueba se comporta de otro modo, pausa o quita el emparejamiento antes de añadir datos. Quitar el emparejamiento detiene la sincronización futura y conserva los archivos locales y los existentes en la nube.

## Guías relacionadas

- [Elige un modo](/desktop/sync-modes)
- [Configura una carpeta de sincronización](/desktop/sync-folder)
