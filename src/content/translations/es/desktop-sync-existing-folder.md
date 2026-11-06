---
{
  "articleId": "hc-desktop-sync-existing-folder",
  "locale": "es",
  "revision": 1,
  "title": "Sincroniza una carpeta local existente con seguridad",
  "summary": "Empareja una carpeta existente sin perder datos: elige el modo y la regla de conflictos, guarda una copia de seguridad y verifica cada resultado de la primera sincronización.",
  "category": "desktop",
  "articleSlug": "desktop-sync-existing-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 15/10/2026: apps/desktop/src/main/sync/index.ts, apps/desktop/src/main/sync/planner.ts, apps/desktop/src/main/sync/first-sync.test.ts, apps/desktop/src/main/sync/system-paths.ts y apps/desktop/src/renderer/pages/SyncPage.tsx. Este proceso de primera sincronización no se probó en producción.",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "sincronizar una carpeta existente en escritorio",
    "planificación de sincronización de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube desde escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "cd9823cfd447ca0867f8f2c017705bb60adbf6febe0aa3c3567fe7d8694c2e67"
}
---
Emparejar dos carpetas que ya tienen archivos combina su contenido. dosya no muestra una simulación antes de **Sincronizar**. Guarda una copia de seguridad de los datos locales irremplazables y elige reglas de eliminación y conflictos antes de crear el emparejamiento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" alt="Cuatro pasos: haz una copia de seguridad de la carpeta local, elige ambas rutas, selecciona Proteger y subir o Completa y comprueba un archivo conocido." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Guarda una copia de seguridad de la carpeta local, confirma ambas rutas y qué lado manda, y verifica un resultado conocido en la nube. <a class="workflow-map-full" href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-existing-folder-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Abre **Sincronización** en la aplicación actual con la sesión iniciada y el espacio de trabajo previsto seleccionado. La carpeta local no puede solaparse con otra raíz de sincronización configurada. dosya rechaza esa elección y pide quitar el emparejamiento existente o elegir otra carpeta.

Para que el contenido de una carpeta local llegue a la nube, el inicio más seguro es **Proteger y subir**: sube cambios locales y nunca borra archivos en la nube. Usa **Completa** solo si los cambios locales y en la nube, incluidas eliminaciones, deben circular en ambos sentidos.

## Pasos

1. Copia la carpeta local importante a una ubicación de copia de seguridad ajena a todas las raíces de sincronización de dosya.
2. En **Sincronización**, pulsa **Añadir carpeta para sincronizar**, elige el destino en **Carpeta en la nube** y la ruta existente en **Carpeta local**.
3. Elige **Proteger y subir** si manda la carpeta local; usa **Completa** solo si deben descargarse los elementos exclusivos de la nube y reflejarse las eliminaciones.
4. Para **Completa**, deja **Conservar ambas copias** si archivos independientes pueden compartir ruta, o elige **Prevalece el último cambio** solo tras comprobar las marcas de tiempo.
5. Revisa exclusiones y tamaño de carpeta y pulsa **Sincronizar**: se crea el emparejamiento y empieza el trabajo de inmediato.
6. Revisa **Actividad**, **Problemas**, la carpeta local y el destino en la nube hasta que un archivo pequeño conocido tenga la ruta y los bytes esperados.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="Referencia de «Sincroniza una carpeta local existente con seguridad»: selección del modo para una carpeta local y un destino de espacio de trabajo." width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Sincroniza una carpeta local existente con seguridad»: modo de sincronización para una carpeta local y un destino de espacio de trabajo. <a href="/screenshots/desktop-sync-modes-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

En la primera sincronización Completa se suben los archivos solo locales y se descargan los exclusivos de la nube. Si ambos lados contienen por separado la misma ruta, **Conservar ambas copias** renombra la versión local como copia en conflicto con fecha y nombre del dispositivo y la sube. El siguiente ciclo restaura la versión en la nube en la ruta original. dosya registra un aviso de que se guardaron ambas. **Prevalece el último cambio** compara la hora de actualización en la nube con la modificación local y transfiere el lado más reciente.

## Resultado esperado

El emparejamiento aparece en Sincronización y la muestra llega al destino previsto. El contenido exclusivo de la nube no se confunde con una eliminación al conciliar por primera vez, y **Conservar ambas copias** deja dos archivos con nombres distintos sin descartar ninguna versión.

Si dosya indica que la carpeta está dentro de otra sincronizada, la contiene o la duplica, quita el emparejamiento que se solapa o elige una ruta local que no se solape. Quitar un emparejamiento detiene la sincronización, sin borrar archivos de ningún lado.

## Guías relacionadas

- [Elige el modo de sincronización](/desktop/sync-modes)
- [Configura una carpeta](/desktop/sync-folder)
