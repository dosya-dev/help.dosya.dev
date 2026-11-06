---
{
  "articleId": "hc-desktop-audio-queue",
  "locale": "es",
  "revision": 1,
  "title": "Usa la cola de reproducción en la aplicación de escritorio",
  "summary": "Reproduce pistas de la misma carpeta en su orden actual, elige otra y consulta cómo funcionan los controles anterior y siguiente y el avance automático en los extremos de la cola.",
  "category": "desktop",
  "articleSlug": "desktop-audio-queue",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/desktop/src/renderer/components/files/audio/AudioPlayer.tsx, apps/desktop/src/renderer/components/files/audio/QueuePanel.tsx, apps/desktop/src/renderer/components/files/audio/useAudioKeys.ts, apps/desktop/src/renderer/lib/file-type.ts y apps/desktop/tests/e2e/audio-viewer.spec.ts. Se verificaron el filtro de archivos de la misma carpeta, orden fijo de cola, límites de navegación, reinicio a los tres segundos y avance automático de pista. No se repitieron pruebas de comportamiento en producción.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "cola de reproducción de escritorio",
    "reproducción multimedia en escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "6088a10e7fe95e4be7e1c44f024c70784c059b6b51718eca43a4daec4031fc15"
}
---
La cola de escritorio se crea con los audios de la misma carpeta ya cargados en el visor de archivos. Mantiene su orden actual. El panel no permite reordenar ni añadir pistas.

<figure class="help-screenshot"><a href="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp" alt="Panel A continuación con pistas de la misma carpeta en el orden fijo del visor y la fila activa resaltada." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>A continuación se forma con los audios de la misma carpeta que ya tiene el visor. No se puede reordenar a mano. <a href="/screenshots/desktop-audio-queue-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Abre un audio de una carpeta con al menos otro audio reconocido. **A continuación** solo aparece con más de una pista. El acceso es el del archivo. No hay plan ni ajuste de rol separado para la cola.

## Pasos

1. Abre la primera pista y selecciona **A continuación**. Su indicador cuenta los audios en la lista de archivos de la misma carpeta del visor.
2. Revisa la fila resaltada. Cada fila muestra número de orden, nombre de pista y tamaño. La activa muestra un indicador de reproducción.
3. Elige otra fila para abrir ese archivo. El visor pasa al archivo de la nube elegido sin copiarlo ni moverlo.
4. Usa **Siguiente pista** para avanzar salvo en la última pista. Pulsa **Pista anterior** en los primeros tres segundos para abrir la anterior. Pasados tres segundos, reinicia la actual en 00:00.
5. Deja acabar una pista para probar el avance automático. Se abre la siguiente si existe. Se detiene al acabar la última.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Biblioteca de dosya en escritorio: los audios cargados de la misma carpeta determinan la cola A continuación." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La cola hereda este contexto del visor. Confirma la carpeta y sus archivos visibles antes de probar el orden. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Los atajos de teclado funcionan de otra forma: **Mayús+Flecha derecha** abre la pista siguiente. **Mayús+Flecha izquierda** abre siempre la anterior, sin importar el tiempo reproducido. Se ignoran al escribir en campos, selectores o controles editables.

## Resultado esperado

Cada fila abre su archivo de audio exacto. Al acabar, se avanza una vez por el orden actual. La cola no renombra, reordena ni modifica ningún elemento guardado.

## Resolución de problemas

Si falta **A continuación**, vuelve a la carpeta y abre una pista con varios audios compatibles presentes. Una lista de archivos filtrada o incompleta puede crear una cola de una sola pista.

Si anterior o siguiente no hacen nada, comprueba si estás en el extremo correspondiente. Si falla la reproducción, aparece **«Esta aplicación no puede reproducir este formato de audio. Descarga el archivo para escucharlo en otra aplicación.»**

## Guías relacionadas

- [Usa las vistas previas multimedia](/files/media-preview-controls)
- [Gestiona la cola de reproducción](/files/audio-queue)
