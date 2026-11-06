---
{
  "articleId": "hc-carplay-search",
  "locale": "es",
  "revision": 1,
  "title": "Busca audio de dosya desde la pantalla del coche",
  "summary": "Usa la búsqueda de audio del coche mediante Siri, conoce las reglas de coincidencia exacta y diagnostica resultados ambiguos, vacíos o sin sesión que no emiten respuesta.",
  "category": "files",
  "articleSlug": "carplay-search",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/mobile/src/incar/search.ts, voice.ts, apps/mobile/src/player/queue.ts, controller.ts, apps/mobile/src/files/api.ts, apps/mobile/app.config.ts y apps/api/src/pages/api/search.ts el 14/10/2026; no se invocaron Siri ni CarPlay en producción.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "búsqueda de CarPlay",
    "audio en el coche",
    "Ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "815520cdad8eac9be26ce8a1b338d633451b9108825df1d60d777bea969a2117"
}
---
dosya no tiene control **Search** para escribir ni plantilla de búsqueda CarPlay. Siri solo se incluye en compilaciones iOS autorizadas creadas con `DOSYA_CARPLAY=1`; las normales omiten los puentes Siri y CarPlay mientras no esté disponible la autorización restringida CarPlay Audio de Apple. Si está habilitado, el comando Siri busca en el espacio de trabajo activo y solo reproduce un resultado de audio sin ambigüedad.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-search-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-search-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-search-workflow-map-2026-10-14.webp" alt="Búsqueda con Siri: espacio de trabajo activo, filtro de audio, reproducción de un único resultado y silencio si hay ambigüedad." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Usa una consulta distintiva para que la búsqueda del espacio de trabajo devuelva exactamente un archivo de audio y ninguna carpeta coincidente antes de reproducir. <a class="workflow-map-full" href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-search-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-search-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Reglas de búsqueda

El puente nativo Siri acepta consultas con la aplicación abierta o al iniciarla en frío. dosya restaura la sesión guardada antes de leer el espacio de trabajo activo.

La búsqueda del espacio de trabajo requiere el permiso `access_files` del rol y devuelve hasta 50 archivos y 50 carpetas en la primera página predeterminada. dosya conserva las carpetas coincidentes, pero filtra los archivos a audio reconocido. Solo intenta reproducir si hay exactamente un audio y ninguna carpeta coincidente, en una cola de una pista llamada **Resultados de búsqueda**.

Varios audios, un audio más una carpeta o carpetas sin audio son ambiguos. Sin carpetas ni audio no hay coincidencia. El receptor no ofrece lista alternativa ni anuncio; ambos casos dejan la reproducción igual. Siri no pide una segunda página: las coincidencias posteriores a los primeros 50 archivos o 50 carpetas no afectan a la decisión.

El único audio también debe estar desbloqueado. La búsqueda puede devolver un archivo con `lock_mode` configurado; el resolutor de voz aún indica internamente `played`, pero el reproductor descarta la pista bloqueada, deja la reproducción igual y muestra **No se puede reproducir el archivo.** en el teléfono.

## Pasos

1. Inicia sesión en el iPhone, elige el espacio de trabajo y usa un rol con permiso `access_files`.
2. Elige un fragmento distintivo del nombre de un audio desbloqueado que no sea también nombre de carpeta.
3. Con el coche aparcado, invoca el comando de audio de dosya en Siri y dilo.
4. Espera a que empiece a reproducirse el único audio coincidente.
5. Compara Now Playing con el nombre esperado.
6. Si no hay sonido, precisa la frase después o explora carpetas; no interactúes mientras conduces.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Vista previa del archivo en el teléfono para confirmar el nombre exacto antes de una consulta Siri única." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Verifica nombre y carpeta en el teléfono para que la consulta hablada no coincida con otro resultado de la nube. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Un único audio desbloqueado sin carpeta coincidente inicia una cola individual. La búsqueda no modifica ningún elemento.

Si falta la sesión o el espacio de trabajo, la consulta está vacía, falla la API, hay ambigüedad o no hay coincidencias, la reproducción sigue igual. Los errores se registran en el teléfono, sin alertas en CarPlay.

## Solución de problemas

- **No existe botón Search.** Usa Siri; no hay búsqueda escrita en el coche.
- **Un título preciso no hace nada.** Busca una carpeta coincidente, otro nombre de audio o un resultado fuera de los primeros 50.
- **El teléfono dice No se puede reproducir el archivo.** El único audio coincidente está bloqueado; desbloquéalo en Archivos antes de repetir la consulta Siri.
- **El rol no obtiene resultados.** Pide a un administrador del espacio de trabajo `access_files` o cambia a un rol que lo tenga.
- **Se busca en otro espacio de trabajo.** Cambia primero el activo en el teléfono.
- **El inicio en frío no responde.** Recupera la sesión y reintenta con el coche aparcado.
- **Un PDF coincide con las palabras.** Se filtran los archivos que no son audio.

## Guías relacionadas

- [Controles de vista previa multimedia](/files/media-preview-controls)
- [Explora archivos en el móvil](/files/mobile-browse-files)
