---
{
  "articleId": "hc-audio-queue-wrong-track",
  "locale": "es",
  "revision": 1,
  "title": "Corrige una cola de reproducción en la pista equivocada",
  "summary": "Corrige una cola de reproducción web desajustada: revisa los audios cargados, las barras de la fila activa, la selección directa y las reglas distintas del botón y atajo de Pista anterior.",
  "category": "files",
  "articleSlug": "audio-queue-wrong-track",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/audio/audio-player.tsx, apps/web/src/components/audio/queue-panel.tsx, apps/web/src/components/audio/use-audio-keys.ts y sus pruebas específicas. No se repitieron pruebas de reproducción de la cola en producción.",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "cola de reproducción en la pista equivocada",
    "Solucionar problemas de reproducción de audio",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "193b4c3656751a5e21c7e03a48ab0d2333878f05c5b35e5cd79ac49f49421181"
}
---
El visor web crea **A continuación** con los audios ya cargados en su lista de archivos. No obtiene páginas no vistas ni busca otras carpetas para completar la cola.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" alt="Recupera la cola de reproducción: revisa la fila activa de tres barras, elige el audio previsto, prueba saltos en orden y confirma la identidad del reproductor." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Recupera la cola de reproducción: revisa la fila activa de tres barras, elige el audio previsto, prueba saltos en orden y confirma la identidad del reproductor. <a class="workflow-map-full" href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-queue-wrong-track-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Antes de empezar

- Vuelve a la carpeta, comprueba el listado activo y abre de nuevo el archivo previsto.
- La cola web solo contiene audios facilitados al visor. No añade automáticamente un archivo de otra parte del espacio de trabajo.
- La cola controla la reproducción, sin mover ni duplicar archivos en la nube.

## Pasos

1. Abre **A continuación**. La fila actual cambia su número por tres barras: se animan al reproducir y quedan quietas en pausa.
2. Compara el nombre sin extensión y el tamaño de esa fila con el título grande. Las etiquetas integradas pueden hacer que el título difiera del nombre del archivo en la nube.
3. Elige la fila exacta. Irás a ese archivo y se restablecerá el bucle A-B de la pista anterior.
4. Prueba **Siguiente pista**. Al acabar la reproducción también avanza en orden; la última fila no tiene destino siguiente.
5. Prueba el botón **Pista anterior**: tras más de 3 segundos reinicia la pista en cero; con 3 segundos o menos va a la fila anterior.
6. Si usas Mayús+Flecha izquierda, recuerda que el atajo siempre pide la fila anterior y no aplica el reinicio tras 3 segundos del botón.


### Si falta la fila esperada

Cierra el visor, carga la carpeta o página correcta y reabre la pista para cargar los audios previstos. La cola web no puede añadir ni quitar filas individuales ni reordenarlas arrastrando. Sus botones **Mezclar la cola** y **Repetir la cola** no responden a los clics actualmente: no reparan el orden.

Si rechaza la decodificación, dosya indica **Este navegador no puede decodificar este formato de audio. Descarga el archivo para reproducirlo en otra aplicación.** La pista puede seguir seleccionada sin sonar. Identifícala por nombre y estado de error, no solo por el sonido.

## Resultado esperado

La fila con barras, la identidad del reproductor y el audio corresponden al mismo archivo. Los siguientes saltos siguen el orden visible y no se edita ningún objeto en la nube.

## Guías relacionadas

- [Gestiona la cola de reproducción de audio](/files/audio-queue)
- [Usa atajos de audio](/files/audio-keyboard-controls)
