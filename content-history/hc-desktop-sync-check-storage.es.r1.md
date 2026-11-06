---
{
  "articleId": "hc-desktop-sync-check-storage",
  "locale": "es",
  "revision": 1,
  "title": "Comprueba el almacenamiento antes de sincronizar en escritorio",
  "summary": "Comprueba la capacidad en la nube, los avisos de recuento de carpetas grandes y la protección de descarga antes de crear un emparejamiento que necesite mucho almacenamiento.",
  "category": "desktop",
  "articleSlug": "desktop-sync-check-storage",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local con apps/desktop/src/renderer/pages/DashboardPage.tsx, apps/desktop/src/renderer/components/layout/Sidebar.tsx, apps/desktop/src/main/sync/folder-estimate.ts, apps/desktop/src/renderer/pages/SyncPage.tsx y apps/desktop/src/main/sync/index.ts. No se probaron cuotas ni límites de disco en producción.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "comprobar almacenamiento para sincronizar",
    "planificar la sincronización de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "6302dacabf2f6e8889eee72f7bb4e0b464bbcd1b3e33327c11c8b67f3bc10671"
}
---
dosya muestra el uso en la nube y el recuento de entradas de carpetas grandes, pero no estima conjuntamente el tamaño local, el disco libre y el margen disponible del espacio de trabajo. Revisa cada señal antes de iniciar un emparejamiento grande.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" alt="Cuatro paneles de sincronización: uso de almacenamiento en la nube en Panel, estimación solo de recuento en Añadir carpeta, aviso de 50.000 archivos y protección para toda la descarga más 256 MiB." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Comprueba la capacidad en la nube y los límites de la estimación. Reserva la suma de bytes de descarga previstos más 256 MiB antes de escribir. <a class="workflow-map-full" href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Antes de empezar**

- Elige el espacio de trabajo de destino y decide si el emparejamiento sube, descarga o actúa en ambos sentidos.
- Usa la vista de almacenamiento del sistema para conocer los bytes libres del volumen; el asistente de sincronización no los muestra.

## Pasos

1. Abre **Panel** y lee **Almacenamiento usado**, su porcentaje y `_used_ utilizados de _total_ en total`. Incluye los bytes de la papelera: los elementos eliminados aún consumen capacidad en la nube.
2. Abre el selector de espacios de trabajo para comprobarla otra vez. Una fila con datos de almacenamiento indica `_free_ libres de _total_`; que no aparezca no prueba que sea ilimitado.
3. En **Sincronización**, pulsa **Añadir carpeta para sincronizar**, elige la carpeta en la nube y la local y avanza a **Avanzado**. dosya estima cuántos archivos y carpetas hay sin calcular bytes.
4. Interpreta los límites: la lectura por niveles se detiene tras cinco segundos o 200.000 entradas, omite directorios ilegibles y enlaces simbólicos y marca la estimación como truncada al alcanzar uno de esos límites.
5. Con al menos 50.000 archivos o una estimación truncada, lee el aviso: la sincronización puede tardar muchas horas y consumir mucha memoria y ancho de banda. Activa **Sincronizar aun así** solo tras comprobar el origen por tu cuenta.
6. Para una descarga planificada, dosya suma los bytes de cada archivo nuevo o actualizado en la nube antes de escribirlos; la comprobación previa de descarga también suma los bytes de cada archivo nuevo o cambiado de la instantánea remota. Mantén libre ese total más 256 MiB o el emparejamiento registra `Queda poco espacio en disco: _free_ MB libres; se necesitan unos _required_ MB. Libera espacio para continuar la sincronización.`

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Selección del modo de sincronización para decidir si el emparejamiento previsto consumirá almacenamiento en la nube, disco local o ambos." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>La dirección de sincronización elegida determina qué capacidad importa y si se aplica la protección local de descarga. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El emparejamiento solo arranca tras aceptar cualquier aviso de carpeta grande, y el espacio de trabajo de destino tiene margen disponible visible en la nube para las subidas previstas. Las tareas solo de subida no comprueban espacio local libre a propósito.

La protección se ejecuta una vez para todo el conjunto de descargas o instantánea de descarga, antes de escribir esos bytes. Si no hay `statfs`, como en algunos discos de red, permite el intento: sigue siendo necesario vigilar el disco por tu cuenta.

## Guías relacionadas

- [Elige un modo](/desktop/sync-modes)
- [Configura una carpeta de sincronización](/desktop/sync-folder)
