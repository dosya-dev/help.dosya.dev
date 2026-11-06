---
{
  "articleId": "hc-mobile-file-open-in-app",
  "locale": "es",
  "revision": 1,
  "title": "Abre un archivo de dosya en otra aplicación móvil",
  "summary": "Envía un archivo descargable de dosya a otra aplicación con Compartir por…, conoce cómo usa la caché local y resuelve problemas de bloqueo, red y compatibilidad.",
  "category": "files",
  "articleSlug": "mobile-file-open-in-app",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/app/(tabs)/(files)/file/[id].tsx, apps/mobile/src/files/download.ts, apps/mobile/src/files/byteStore.ts, apps/mobile/src/files/lock.ts y apps/mobile/src/viewer/ViewerMoreSheet.tsx. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "abrir archivo móvil en otra aplicación",
    "Detalles del manejo de archivos en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "f62bbb16aba40b9f4599ecb710b218e346463746370bacda22806e8d3933eb75"
}
---
dosya usa el panel para compartir del sistema para abrir un archivo de la nube en otra aplicación. En el visor, el menú se llama **Más** → **Compartir por…**; no hay un botón **Open in** aparte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" alt="Abrir en otra aplicación: archivo en el visor, Más y Compartir por…, descarga a la caché de dosya, selector del sistema y verificación en la aplicación elegida." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abrir en otra aplicación: confirma el archivo, elige **More** y **Share via…**, espera la copia local, elige una aplicación compatible en el selector del sistema y verifica la entrega. <a class="workflow-map-full" href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-open-in-app-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Primero se descargan los bytes del archivo a la caché de dosya. Si ya hay una copia sin restricciones de la versión actual, dosya la reutiliza sin descargar de nuevo.

## Pasos

1. Abre el archivo y confirma nombre, tipo, tamaño, vista previa y espacio de trabajo.
2. Si tiene bloqueo completo, introduce su contraseña antes de intentar entregar los bytes.
3. Toca **Más** y elige **Compartir por…**; la acción no aparece si no se permiten descargas.
4. Mantén dosya abierto mientras obtiene el archivo; uno grande puede tardar incluso antes de aparecer el selector del sistema.
5. Elige una aplicación de confianza compatible con el tipo de archivo en el panel para compartir de iOS o Android.
6. En la aplicación receptora, verifica nombre y contenido antes de editar, enviar o eliminar cualquier copia de origen.

### Comportamiento del acceso

Un archivo `view_only` permite vista previa en dosya, pero no usar **Compartir por…**, pues crearía una copia descargable. Un archivo `full_lock` oculta acciones que usan bytes hasta tener un token de desbloqueo válido. Si el servidor rechaza la descarga o falla la red, dosya muestra el error devuelto o **No se compartió el archivo.**

La aplicación receptora obtiene una copia local, sin acceso continuo al espacio de trabajo de dosya. Los cambios allí no actualizan el archivo en la nube salvo que esa aplicación exporte o suba después una copia que lo sustituya.

### Caché y privacidad

Los archivos sin restricciones pueden conservarse en la caché limitada de bytes para reutilizarlos. Los de solo lectura o bloqueados usan almacenamiento temporal, que se limpia entre sesiones. Puedes vaciar la caché recuperable desde **Ajustes** → **Almacenamiento** sin eliminar el archivo en la nube.

El selector del sistema controla qué destinos aparecen. Si falta una aplicación, comprueba que esté instalada y admita la extensión o tipo MIME del archivo; dosya no puede forzar que se registre un destino incompatible.

## Resultado esperado

La aplicación compatible elegida recibe el archivo completo deseado a través del sistema. El original sigue en dosya, la copia entregada es independiente y los archivos restringidos no muestran **Compartir por…**.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Descarga un archivo en el móvil](/files/mobile-download-file)
