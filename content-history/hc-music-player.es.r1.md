---
{
  "articleId": "hc-music-player",
  "locale": "es",
  "revision": 1,
  "title": "Usa el reproductor de Música y la pantalla En reproducción",
  "summary": "Controla la reproducción desde la barra del reproductor de Música, abre En reproducción para ver la cola y las letras, usa los atajos de teclado y descubre en qué se diferencian el escritorio y el móvil.",
  "category": "files",
  "articleSlug": "music-player",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a apps/web/src/pages/music/*, apps/web/src/components/music/*, apps/web/src/components/audio/{lyrics-panel,use-audio-keys}.tsx, apps/web/src/stores/music-player.ts, apps/web/src/lib/music-upload.ts, apps/web/src/i18n/messages/en.json, apps/desktop/src/renderer/pages/music/*, apps/desktop/src/renderer/components/music/*, apps/mobile/app/music/*, apps/mobile/app/player.tsx, apps/api/src/lib/music/{gate,extract,library}.ts, apps/api/src/pages/api/music/*, apps/api/src/pages/api/internal/music-scan.ts y apps/api/src/pages/api/upload/[sessionId]/complete.ts. Los controles de la pantalla de bloqueo y los controles multimedia del sistema solo se revisaron en el código. No se comprobaron las letras en el reproductor del móvil.",
  "related": [
    "hc-music-get-started",
    "hc-music-playlists",
    "hc-audio-lyrics",
    "hc-audio-keyboard-controls"
  ],
  "keywords": [
    "En reproducción",
    "reproductor de música",
    "A continuación",
    "cola de reproducción",
    "letras de canciones",
    "repetir una",
    "aleatorio",
    "atajos de teclado de Música",
    "minirreproductor"
  ],
  "sourceRevision": 1,
  "sourceHash": "1d445b4fe74e384c06acf7838b94915ba6a3a0c0023d77545be7ecb859337dce"
}
---
Cuando suena una canción en Música, aparece una barra del reproductor en la parte inferior de todas las páginas de Música. El sonido sigue mientras te mueves a otras partes de dosya, y la fila de Música de la barra lateral muestra un ecualizador para que encuentres el camino de vuelta.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-player-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/music-player-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/music-player-help-workflow-2026-12-18.webp" alt="Cuatro paneles: la barra del reproductor, abrir En reproducción, cambiar a A continuación y Letras, y usar la repetición." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>La barra del reproductor se queda en la parte inferior de todas las páginas de Música. En reproducción añade la cola y las letras. <a class="workflow-map-full" href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-light-href="/screenshots/music-player-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/music-player-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## La barra del reproductor

La barra tiene **Aleatorio**, **Anterior**, **Reproducir** o **Pausar**, **Siguiente** y **Repetir**, una barra de progreso, un corazón para Favoritos, **Letras**, **Cola** y el volumen. Repetir pasa de repetir todo a repetir una y a desactivado. Anterior vuelve a empezar la canción si ya han pasado más de tres segundos.

Selecciona la portada para abrir **En reproducción**.

## Pasos

1. Empieza una canción, un álbum o una lista en Música.
2. Selecciona la portada en la barra del reproductor para abrir **En reproducción**.
3. Abre la pestaña **A continuación** para ver la cola.
4. Abre la pestaña **Letras** para seguir la letra.
5. Usa los botones de retroceder y avanzar 15 segundos o la forma de onda para saltar.
6. Selecciona **Volver** y confirma que la canción sigue sonando en la barra del reproductor.

## Letras

Las letras vienen de las etiquetas del propio archivo de la canción. Las letras sincronizadas se desplazan con la canción. Las letras sin sincronizar se muestran como texto. No se usa un archivo .lrc aparte junto a la canción. Si ves **No hay letras en este archivo**, el archivo no las incluye. Consulta [Muestra letras sincronizadas o integradas](/files/audio-lyrics).

## Atajos de teclado

Funcionan en las páginas de Música mientras no haya ningún cuadro de diálogo abierto.

| Tecla | Acción |
|---|---|
| Espacio o K | Reproducir o pausar |
| Flecha izquierda o derecha | Retroceder o avanzar 5 segundos |
| J o L | Retroceder o avanzar 15 segundos |
| Mayús + flecha izquierda o derecha | Canción anterior o siguiente |
| M | Silenciar |

## En las aplicaciones

- **Aplicación de escritorio:** la barra del reproductor está en todas las páginas, no solo en Música, y **Abrir minirreproductor** abre una pequeña ventana aparte. No hay página En reproducción ni vista de letras. El modo aleatorio está en las páginas de listas.
- **Aplicación del móvil:** un reproductor a pantalla completa tiene modo aleatorio y repetición. La música también suena en el coche con CarPlay.

Una canción que el navegador no puede reproducir se salta. Cambiar de espacio de trabajo detiene la reproducción y vacía la cola, porque Música pertenece a un solo espacio de trabajo.

## Resultado esperado

La reproducción continúa mientras navegas, la cola de **A continuación** coincide con lo que empezaste y los atajos responden en las páginas de Música.

## Guías relacionadas

- [Escucha tu música en dosya](/files/music-listen)
- [Usa atajos de teclado para reproducir audio](/files/audio-keyboard-controls)
