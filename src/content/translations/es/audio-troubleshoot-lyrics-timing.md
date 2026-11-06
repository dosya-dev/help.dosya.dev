---
{
  "articleId": "hc-audio-troubleshoot-lyrics-timing",
  "locale": "es",
  "revision": 1,
  "title": "Corrige las letras que no coinciden con el audio",
  "summary": "Corrige el resaltado de letras: comprueba sintaxis de tiempos, marcas ordenadas, posición de reproducción y alternativa sin tiempos en el reproductor web.",
  "category": "files",
  "articleSlug": "audio-troubleshoot-lyrics-timing",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con packages/audio-player/src/lyrics/lrc.ts, apps/web/src/components/audio/use-lyrics.ts, apps/web/src/components/audio/lyrics-panel.tsx y sus pruebas unitarias. No se repitieron pruebas de sincronización de letras en producción.",
  "related": [
    "hc-audio-queue",
    "hc-audio-lyrics-troubleshoot"
  ],
  "keywords": [
    "solucionar tiempos de letras de audio",
    "Solucionar problemas de reproducción de audio",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "15c38616a6d99924550b3c85e62b6fa8d9855da65232150ad67ab32125a2ec6f"
}
---
El reproductor web resalta la última marca de letras analizada cuyo tiempo sea anterior o igual a la posición actual. La desplaza hacia el centro, o la mueve de inmediato si está activado el movimiento reducido.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" alt="Corrección de tiempos de letras: compara la reproducción con marcas válidas, examina la sintaxis admitida, sube una prueba corregida aparte y desplázate a ambos lados de las marcas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Corrección de tiempos de letras: compara la reproducción con marcas válidas, examina la sintaxis admitida, sube una prueba corregida aparte y desplázate a ambos lados de las marcas. <a class="workflow-map-full" href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/audio-troubleshoot-lyrics-timing-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Sintaxis de tiempos admitida

Una línea con tiempos debe empezar por `[mm:ss]`, `[mm:ss.xx]` o `[mm:ss:xx]`. Los minutos usan de uno a tres dígitos y los segundos, exactamente dos. Puede haber varios tiempos antes de una línea; dosya crea una marca para cada uno y las ordena por tiempo. En cuanto se interpreta alguna marca, se omiten del resultado las líneas sin tiempo inicial válido y las cabeceras de metadatos.

## Pasos

1. Abre el MP3 en el navegador y elige **Letras**. Inicia la reproducción en una línea fácil de identificar.
2. Compara el tiempo transcurrido con la letra activa. Ir justo antes y después de la marca ayuda a distinguir un tiempo incorrecto de un retraso en la codificación de audio.
3. Examina la trama de letras integrada en una copia local. Busca corchetes ausentes, segundos de un dígito, campos de horas no admitidos, comas decimales o tiempos después del texto.
4. Verifica que las letras estén en una trama ID3 `USLT`/`ULT` compatible o una descripción `TXXX`/`TXX` aprobada y sean accesibles en los primeros 256 KiB.
5. Corrige los tiempos localmente y sube un archivo de prueba aparte. Ábrelo y desplázate a ambos lados de varias marcas antes de sustituir la versión original.


### Resultados sin tiempos o desplazados

La alternativa sin tiempos se aplica a todo o nada. Si no se interpreta ninguna marca, cada línea original no vacía aparece en tiempo cero sin resaltado, incluidas las mal formadas o similares a cabeceras. Si se interpreta al menos una, solo se muestran marcas válidas; las líneas sin tiempos no las acompañan. El analizador ordena las marcas desordenadas; no deduce un desplazamiento global ni compensa el silencio codificado antes de la música.

Si todas las marcas se adelantan o retrasan por igual, ajusta sus tiempos en las letras originales. dosya no tiene editor de letras integrado. Subir el audio corregido cambia los bytes en la nube y puede afectar a enlaces que usen el archivo actual; conserva el original hasta verificar la prueba.

## Resultado esperado

Con tiempos, cada marca válida se activa al llegar a su posición y no aparecen líneas sin marcas. Sin ninguna marca válida, todas las líneas no vacías se pueden leer sin sincronización. Probar y desplazarse por la reproducción no cambia el audio almacenado.

## Guías relacionadas

- [Muestra letras sincronizadas](/files/audio-lyrics)
- [Soluciona la falta de letras](/files/audio-lyrics-troubleshoot)
