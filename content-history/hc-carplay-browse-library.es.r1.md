---
{
  "articleId": "hc-carplay-browse-library",
  "locale": "es",
  "revision": 1,
  "title": "Explora tu biblioteca de audio de dosya en el coche",
  "summary": "Explora audio con CarPlay: carpetas del espacio de trabajo activo, hasta 20 recientes, páginas de 100 elementos, límite de profundidad y recuperación en el teléfono.",
  "category": "files",
  "articleSlug": "carplay-browse-library",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/mobile/src/incar/browseScreen.ts, apps/mobile/src/incar/browse.ts, apps/mobile/src/incar/recents.ts, apps/mobile/src/incar/nowPlayingScreen.ts, apps/mobile/src/incar/carplayNative.ts y apps/mobile/app.config.ts. No se probó CarPlay en carretera en producción. Corrección del historial raíz comprobada el 23/10/2026 con apps/mobile/src/incar/browseScreen.ts, apps/mobile/src/incar/recents.ts y apps/mobile/src/incar/browseScreen.test.ts: los títulos actuales y recientes son filas de la lista raíz, no hay control Recent aparte, las filas recientes empiezan desde cero y Seguir escuchando transmite la posición guardada. Se conserva el alcance original de la revisión completa y las capturas. No se usó hardware CarPlay ni servicios de producción.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "explorar biblioteca en CarPlay",
    "audio en el coche",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "9c71d6a6f2a1e38f1748c9280bd402f667133169499f4d8d6434d46b9424020d"
}
---
CarPlay requiere iOS 15.1 o posterior y una compilación iOS de dosya creada con `DOSYA_CARPLAY=1`. Las compilaciones normales de producción omiten la integración mientras no esté disponible la autorización restringida CarPlay Audio de Apple; dosya no aparece en el vehículo salvo que tengas una compilación autorizada.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" alt="CarPlay con autorización: confirma que dosya aparece, abre la biblioteca del espacio de trabajo activo, elige audio desbloqueado y verifica Now Playing nativo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>CarPlay con autorización: confirma que dosya aparece, abre la biblioteca del espacio de trabajo activo, elige audio desbloqueado y verifica Now Playing nativo. <a class="workflow-map-full" href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-browse-library-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Antes de empezar

- Confirma primero que la compilación instalada muestre dosya en CarPlay. Si aparece, inicia sesión en el iPhone, elige el espacio de trabajo y conecta con el coche aparcado.
- La biblioteca del coche es de solo lectura. No sube, mueve, renombra, comparte ni elimina archivos.
- Solo los audios con `lock_mode` en `none` generan filas reproducibles; las carpetas pueden aparecer aunque no contengan audio compatible.

## Pasos

1. Si dosya aparece en la pantalla de CarPlay, ábrelo. Sin sesión iniciada, la raíz muestra **Abre dosya en tu iPhone para iniciar sesión**.
2. Elige **Seguir escuchando** si aparece para reanudar el archivo actual de ese espacio de trabajo en la posición guardada.
3. Explora las filas recientes al principio de la lista raíz. No hay pantalla ni botón Recent aparte. El dispositivo conserva hasta 20 entradas entre todos los espacios de trabajo y muestra solo las del activo. Una fila reciente empieza en `0:00`; usa **Seguir escuchando** para reanudar el elemento actual en la posición guardada.
4. Abre una carpeta para cargar sus elementos directos. La solicitud obtiene una página de hasta 100 elementos; elegir un audio crea una cola con los audios compatibles de ese nivel devuelto e inicia la pista elegida.
5. Usa **Now Playing** nativo para reproducir. dosya lo abre mientras la selección se reproduce o carga el búfer.
6. Respeta la profundidad admitida. Tras la raíz y tres niveles de carpetas añadidos, la siguiente vista indica **Hay demasiadas carpetas anidadas. Explóralas desde el iPhone.**.


### Recuperación

Una respuesta 401 indica **Vuelve a conectarte en tu iPhone para seguir navegando.** Otros fallos de listado indican **No se pudieron cargar los archivos. Comprueba la conexión.** Vuelve a autenticarte o recupera la conexión del teléfono con el coche aparcado y abre de nuevo la plantilla de CarPlay.

Un archivo reciente eliminado o inaccesible puede no abrirse sin mostrar aviso; la aplicación solo lo registra. Compruébalo en **Archivos** del teléfono y elige otro. Cerrar sesión borra el historial local.

## Resultado esperado

En una compilación autorizada, el archivo de audio desbloqueado elegido entra en Now Playing nativo con los audios compatibles de la carpeta que se ha cargado. Explorar y reproducir no cambian la biblioteca en la nube.

## Guías relacionadas

- [Explora copias de seguridad en el móvil](/files/mobile-browse-files)
- [Previsualiza archivos multimedia](/files/media-preview-controls)
