---
{
  "articleId": "hc-mobile-audio-playback",
  "locale": "es",
  "revision": 1,
  "title": "Reproduce audio en el visor móvil",
  "summary": "Reproduce audio desbloqueado en dosya móvil: conoce la cola de 500 pistas, anterior y siguiente, controles en segundo plano, reintento de enlaces firmados y saltos.",
  "category": "files",
  "articleSlug": "mobile-audio-playback",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/app/player.tsx, apps/mobile/src/player/controller.ts, apps/mobile/src/player/queue.ts y apps/mobile/src/player/service.ts. No se probó en producción; revisión pendiente de publicación. Comprobación de etiquetas el 23/10/2026: apps/mobile/app/player.tsx:144,156 usa audio.action.previousNextTrack y audio.action.nextTrack (Pista anterior / Siguiente pista); no se cambió ninguna afirmación de comportamiento.",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "reproducción de audio móvil",
    "Multimedia en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "b7539377f9a89f9d45f16e7a7481d8844fcae79a53907081e668925748fb6216"
}
---
dosya móvil crea una cola de reproducción con la carpeta, el filtro y el orden actuales. Reproduce la pista actual desde una URL resuelta y prepara la siguiente justo cuando hace falta.

<figure class="help-screenshot"><a href="/screenshots/mobile-audio-playback-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-audio-playback-help-workflow-2026-10-14.webp" alt="Flujo en modo oscuro de cuatro pasos: archivo de audio móvil, controles, comprobación del progreso y recarga." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El flujo abre un archivo multimedia en el visor móvil, inicia la reproducción, prueba el desplazamiento y la pausa, confirma el progreso y vuelve a abrir la vista. <a href="/screenshots/mobile-audio-playback-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Reglas de la cola de reproducción**

El miembro necesita acceso al archivo. Solo entran audios con modo de bloqueo **none**; se omiten los de solo lectura y bloqueados con contraseña. dosya obtiene más páginas hasta reunir como máximo 500 pistas reproducibles. Si hay más, indica **La cola está limitada a 500 pistas.** Si no hay audio, muestra **No hay archivos de audio**.

## Pasos

1. En **Archivos** del móvil, entra en la carpeta deseada, aplica filtros u orden y abre un archivo de audio desbloqueado.
2. Usa **Reproducir**, **Pausar**, **Pista anterior**, **Siguiente pista**, **Aleatorio** y **Repetir**. La posición se actualiza mientras la pantalla del reproductor está abierta.
3. Pulsa **Pista anterior** pasados tres segundos para reiniciar la pista. A los tres segundos o antes abre la anterior; en la primera vuelve al inicio.
4. Pulsar **Siguiente pista** en la última pista vuelve a la primera. La reproducción automática sin repetición se detiene al final; los modos de repetición son desactivada, cola y pista.
5. Bloquea el teléfono o deja la aplicación en segundo plano y prueba los controles del sistema: reproducir, pausar, anterior, siguiente y desplazamiento. Android quita la notificación al finalizar la aplicación.


**Recuperación de la reproducción**

Si falla una pista, dosya vuelve a resolver su URL firmada una vez, la recarga, restaura la posición guardada y reanuda. Si falla el reintento, el aviso dice **No se pudo reproducir «_title_». Se omitirá.** El error avanza sin volver al inicio al llegar al final, para no repetir indefinidamente una última pista no reproducible.

Pedir la reproducción individual de un archivo bloqueado o que no es audio devuelve **No se puede reproducir el archivo.** La reproducción y la caché local de metadatos no crean copias en la nube ni versiones nuevas.

## Resultado esperado

La pista desbloqueada se reproduce en la cola de su carpeta, los controles siguen los límites descritos y un único reintento de URL recupera la posición o permite pasar a la siguiente pista con seguridad.

## Guías relacionadas

- [Usa vistas previas multimedia](/files/media-preview-controls)
- [Descarga en el móvil](/files/mobile-download-file)
