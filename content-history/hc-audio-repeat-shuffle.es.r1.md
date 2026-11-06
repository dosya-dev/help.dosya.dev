---
{
  "articleId": "hc-audio-repeat-shuffle",
  "locale": "es",
  "revision": 1,
  "title": "Elige modos de repetición y reproducción aleatoria",
  "summary": "Mezclar la cola y Repetir la cola están inactivos en la web. Usa la reproducción en orden y el bucle A-B, sin dar por hecho cambios de modo.",
  "category": "files",
  "articleSlug": "audio-repeat-shuffle",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/audio/audio-player.tsx, apps/web/src/components/audio/audio-modes.ts, apps/web/src/components/audio/queue-panel.tsx y sus pruebas unitarias. No se repitieron pruebas de controles de reproducción en producción.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "repetición y reproducción aleatoria de audio",
    "Reproducción avanzada de audio",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "10b3d621e45010ddb0c7450d3916ae526374440a5161e73ada5755a8a16e1394"
}
---
El reproductor web muestra **Mezclar la cola** y **Repetir la cola**, pero no responden a los clics ni cambian la reproducción. La cola web mantiene su orden secuencial.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" alt="Modos de audio: comprueba que Mezclar la cola y Repetir la cola están inactivos en la web, usa la selección en orden o el bucle A-B y verifica que no cambie el orden visible." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Modos de audio: comprueba que Mezclar la cola y Repetir la cola están inactivos en la web, usa la selección en orden o el bucle A-B y verifica que no cambie el orden visible. <a class="workflow-map-full" href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-repeat-shuffle-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Qué funciona actualmente

**A continuación** permite elegir una fila; **Pista anterior** y **Siguiente pista** recorren la lista. Al acabar una pista, pasa a la siguiente. La última no vuelve a la primera. El bucle A-B dentro de un archivo funciona aparte de la repetición de cola.

## Pasos

1. Abre un archivo de audio con al menos dos audios vecinos cargados y despliega **A continuación**.
2. Anota el orden. Elige una fila intermedia y confirma sus tres barras activas.
3. Pulsa **Mezclar la cola**. No cambian las filas, el estado activo ni el modo: el icono no confirma reproducción aleatoria.
4. Pulsa **Repetir la cola**. Tampoco activa repetición de pista o cola en la web.
5. Para repetir un tramo, usa **A-B**: pulsa una vez en el inicio, otra en el final y una tercera para borrarlo. dosya exige un mínimo de 2 segundos y, si hace falta, coloca el final al menos dos segundos después de A.
6. Para escuchar normalmente, elige filas o usa los saltos y espera un avance en orden.


### Detalles de los modos

Abrir otra pista borra los límites A-B anteriores: las posiciones no se trasladan con seguridad entre archivos. El temporizador de reposo es independiente y puede mantenerse al cambiar de pista. La velocidad pasa por 0,5×, 0,75×, 1×, 1,25×, 1,5×, 1,75× y 2× sin cambiar el orden de la cola.

Los controles de cola no modifican objetos subidos. No necesitas recuperar datos de la nube tras probarlos. Si parece que la sesión del navegador mezcla o repite, compara la fila activa con la lista y recarga antes de avisar: el código actual no cambia el estado web mediante esos iconos.

## Resultado esperado

La web reproduce en el orden listado, los iconos inactivos de mezcla y repetición no lo cambian y A-B solo repite el tramo elegido de la pista actual.

## Guías relacionadas

- [Gestiona la cola de reproducción de audio](/files/audio-queue)
- [Corrige la pista equivocada de la cola](/files/audio-queue-wrong-track)
