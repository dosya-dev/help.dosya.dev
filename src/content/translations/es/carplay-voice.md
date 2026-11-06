---
{
  "articleId": "hc-carplay-voice",
  "locale": "es",
  "revision": 1,
  "title": "Usa el control por voz con audio de dosya",
  "summary": "Usa Siri para buscar un único archivo de audio de dosya. Conoce los límites de espacio de trabajo activo, ambigüedad, falta de resultados, inicio en frío y seguridad.",
  "category": "files",
  "articleSlug": "carplay-voice",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/mobile/src/incar/voice.ts, apps/mobile/src/incar/search.ts, apps/mobile/modules/dosya-siri-search/ios/SiriSearchModule.swift, apps/mobile/modules/dosya-siri-search/ios/DosyaPlayMediaIntentHandler.swift, apps/mobile/src/incar/carplayNative.ts y apps/mobile/app.config.ts. No se probó el reconocimiento Siri en carretera en producción.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "control por voz de CarPlay",
    "audio en el coche",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "749977d1a0fa58d40d90cfc573259daf0165fffe1ade9eae1a7b118d2b2bc301"
}
---
Los comandos multimedia de Siri solo se incluyen en compilaciones iOS de dosya creadas con `DOSYA_CARPLAY=1`. Las normales de producción los omiten mientras no esté disponible la autorización restringida CarPlay Audio de Apple. En una compilación autorizada, el puente transmite el texto hablado de contenido, artista o álbum a la búsqueda del espacio de trabajo activo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" alt="Siri con autorización: confirma que estén disponibles los comandos multimedia de dosya, solicita un único archivo de audio desbloqueado y verifica el título en Now Playing nativo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Siri con autorización: confirma que estén disponibles los comandos multimedia de dosya, solicita un único archivo de audio desbloqueado y verifica el título en Now Playing nativo. <a class="workflow-map-full" href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-voice-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-voice-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Antes de empezar

- Confirma que la compilación instalada integre Siri; inicia sesión en el iPhone y elige el espacio de trabajo correcto antes de conectar al vehículo.
- Elige un nombre de audio o frase de ruta que dé un resultado único. La búsqueda usa resultados de dosya; no compara semánticamente las etiquetas de artista o álbum analizadas por el navegador.
- Practica con el coche aparcado. El gestor JavaScript no ofrece selector de ambigüedades en pantalla ni recuperación hablada.

## Pasos

1. Verifica el audio deseado en **Archivos** del teléfono y anota una parte distintiva de su nombre almacenado.
2. En una compilación autorizada, invoca la reproducción multimedia de Siri para dosya con esa frase única. La formulación exacta puede variar según el idioma de Siri y el vocabulario disponible de la aplicación.
3. dosya restaura la sesión móvil y lee el último espacio de trabajo activo. Una consulta de inicio en frío se conserva hasta que esté listo el gestor JavaScript; con la aplicación abierta llega como evento.
4. La búsqueda filtra los archivos por tipo de audio, pero no quita los bloqueados. Si hay exactamente un audio y ninguna carpeta, pide una cola de una pista **Resultados de búsqueda**. Un archivo desbloqueado reproducible empieza; uno bloqueado o no válido se descarta al crear la cola, no empieza y puede mostrar **No se puede reproducir el archivo.**
5. Comprueba el título en Now Playing nativo. Si no empieza nada, examina primero el archivo en el teléfono por si tiene bloqueo o rechazo de reproducción; confirma después el espacio de trabajo activo y precisa la consulta si el resultado era ambiguo.


### Sin resultados, ambigüedad y errores

Si no coinciden archivos ni carpetas, no se reproduce nada ni se explica el motivo. Un único audio bloqueado o no reproducible puede mostrar **No se puede reproducir el archivo.**, aunque el resolutor devuelva internamente `played` tras pedir que se inicie. Los errores de búsqueda solo se registran. Más de un archivo, o una carpeta junto a un archivo, se considera ambiguo y no se reproduce. Si la consulta está vacía, falta el espacio de trabajo activo o no has iniciado sesión, no se hace nada.

La acción de voz no renombra, mueve, elimina ni edita el audio. Renombrar un archivo de la nube para distinguirlo es un cambio persistente aparte y puede afectar a enlaces o colaboradores; prefiere una prueba distintiva antes de cambiar nombres en producción.

## Resultado esperado

En una compilación autorizada, un único audio reproducible y desbloqueado inicia una cola de un elemento. Los resultados ambiguos, vacíos, sin sesión, fallidos, bloqueados o no reproducibles requieren comprobación en el teléfono.

## Guías relacionadas

- [Explora la biblioteca de audio CarPlay](/files/carplay-browse-library)
- [Explora copias de seguridad en el móvil](/files/mobile-browse-files)
