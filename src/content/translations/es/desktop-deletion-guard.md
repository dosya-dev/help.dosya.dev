---
{
  "articleId": "hc-desktop-deletion-guard",
  "locale": "es",
  "revision": 1,
  "title": "Protégete de una eliminación masiva inesperada",
  "summary": "Revisa una eliminación masiva pausada, decide si conservar copias en la nube o moverlas a la papelera y resuelve errores de permisos o red en la sincronización.",
  "category": "desktop",
  "articleSlug": "desktop-deletion-guard",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificación local con apps/desktop/src/main/sync/deletion-guard.ts, apps/desktop/src/main/sync/index.ts, apps/desktop/src/renderer/pages/SyncPage.tsx y apps/desktop/src/main/sync/sync-engine-refusals.test.ts. No se probó el comportamiento en producción ni se realizó ninguna acción en producción.",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "protección ante eliminaciones de escritorio",
    "sincronización avanzada de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "5fe7a7f47de6cf6a317c7a7d011705131ce5896bd56e44abc101e49ce06f211b"
}
---
dosya pausa un emparejamiento de sincronización si una desaparición local parece deberse a una carpeta ilegible o desconectada, no a un borrado intencionado. Solo actúa si el emparejamiento registra más de 10 archivos y un lote del observador borraría más de 5 y más de la mitad de todos los registrados.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" alt="Protección de sincronización ante eliminaciones: árbol local ausente y decisiones Conservar las copias en la nube y Eliminar también de la nube." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Revisa el emparejamiento de sincronización indicado y las rutas de muestra antes de decidir qué ocurre con las copias en la nube. <a class="workflow-map-full" href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Reconecta el disco externo, vuelve a montar el volumen de red o restaura la carpeta local movida antes de decidir.
- Abre **Sincronización** e identifica el emparejamiento por nombre de carpeta en la nube y ruta local. El aviso incluye hasta cinco rutas de muestra ausentes y el número restante.
- Impide que otras herramientas cambien el mismo árbol local hasta que el emparejamiento funcione bien.
- Borrar lo que subiste exige **delete_own_files**; borrar lo de otro miembro exige **delete_any_file**. Un lote mixto puede completarse solo en parte. Esta protección forma parte de la sincronización en Windows, macOS y Linux compatibles, sin necesidad de un plan aparte.

## Pasos

1. Busca el aviso que empieza por **dosya ha pausado esta carpeta: _N_ archivos han desaparecido del dispositivo.**
2. Compara la carpeta en la nube, la ruta local, los nombres de muestra y el total con el dispositivo. Si se desconectó un disco o se movió una carpeta por accidente, restaura antes esa ruta.
3. Pulsa **Conservar las copias en la nube** si la desaparición fue accidental o incierta. dosya descarta el lote retenido sin cambiar el servidor, reinicia el observador y vuelve a analizar todo.
4. Pulsa **Eliminar también de la nube** solo si todas las desapariciones listadas fueron intencionadas. Cambia a **Eliminando…** mientras envía los ID retenidos en un lote en la nube.
5. Revisa el aviso de resultado y Actividad de sincronización. Un borrado completo indica **Se han eliminado _N_ archivos de la nube**. Conservar indica **Guardadas en la nube**.
6. Si el servidor borró menos objetos de los pedidos, consulta Actividad para identificar cuáles faltan; dosya los mantiene registrados sin indicar éxito falsamente.

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Actividad de sincronización de escritorio para confirmar la reanudación del emparejamiento tras decidir sobre la eliminación." width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>Tras decidir, confirma que el emparejamiento afectado se reanuda y registra el resultado real del servidor. <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué cambia cada opción

**Conservar las copias en la nube** no borra datos del servidor. El análisis posterior reconcilia las copias que siguen en la nube según el modo de sincronización; pueden volver al dispositivo si el modo permite descargar.

**Eliminar también de la nube** mueve los archivos aceptados de la nube a la papelera en la nube. Cambia el almacenamiento compartido y puede afectar a todos los dispositivos que sincronicen la carpeta. Solo se recuperan mientras la política de retención los conserve; una depuración definitiva o caducidad no se revierte desde esta protección.

Mientras la decisión está pendiente, el observador se detiene y el emparejamiento indica **needs-confirmation**. Solo hay un lote de eliminación retenido por emparejamiento; los cambios ajenos esperan al análisis completo tras decidir.

## Resolución de problemas

- **No delete permission** u otro 403 vuelve a dejar pendiente la misma decisión. Pide el permiso de eliminación adecuado al propietario o administrador del espacio de trabajo y reintenta.
- **session expired** exige iniciar sesión antes de confirmar. Los archivos pendientes siguen retenidos.
- El rechazo por límite de solicitudes pide esperar un minuto; la aplicación mantiene la pregunta y no afirma que haya borrado.
- **No se pudo aplicar. Inténtalo de nuevo.** mantiene el emparejamiento pausado. Corrige la conexión y usa el aviso existente en vez de recrear el emparejamiento de sincronización.
- Un análisis que no pueda leer una carpeta puede indicar que **no se han eliminado archivos esta vez** y que dosya reintentará tras el próximo análisis correcto. Repara antes el acceso a la ruta.

## Resultado esperado

El emparejamiento solo se reanuda tras conservar o procesar correctamente el lote retenido. Conservar deja los archivos en el servidor; confirmar mueve a la papelera solo los ID aceptados. Los rechazos mantienen el lote y los registros para poder recuperarte sin perder datos en silencio.

## Guías relacionadas

- [Diagnostica la sincronización](/desktop/sync-issues)
- [Elige un modo](/desktop/sync-modes)
