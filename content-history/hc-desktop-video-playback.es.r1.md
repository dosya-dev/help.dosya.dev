---
{
  "articleId": "hc-desktop-video-playback",
  "locale": "es",
  "revision": 1,
  "title": "Reproduce vídeo en la aplicación de escritorio",
  "summary": "Reproduce un archivo de vídeo de la nube en el visor de escritorio, usa los controles nativos y resuelve los casos en que Chromium no decodifica su códec de vídeo o audio.",
  "category": "desktop",
  "articleSlug": "desktop-video-playback",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/desktop/src/renderer/components/files/FileViewer.tsx y apps/desktop/src/renderer/lib/file-type.ts. Se verificaron las extensiones admitidas, transmisión por URL directa, controles nativos, solicitud de reproducción automática, mensaje de códec y descarga alternativa. No se encontró una prueba específica de reproducción de vídeo. No se repitieron pruebas de comportamiento en producción.",
  "related": [
    "hc-media-preview",
    "hc-audio-queue"
  ],
  "keywords": [
    "reproducción de vídeo en escritorio",
    "reproducción multimedia en escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 5,
  "sourceHash": "97052c2e92cc57ccbd322b5e50f98c19872296d28c0eff2abd2ecd3722c91b8b"
}
---
El visor transmite el archivo de la nube elegido al reproductor nativo de vídeo de Chromium. Abrirlo o desplazarte es de solo lectura y no crea versiones. Descargarlo escribe una copia local aparte.

<figure class="help-screenshot"><a href="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp" alt="Visor de archivos de escritorio con vídeo nativo, línea de tiempo, volumen, pantalla completa y descarga alternativa." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Los contenedores admitidos se transmiten mediante controles de Chromium. Un códec no admitido ofrece la descarga. <a href="/screenshots/desktop-video-playback-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

dosya abre MP4, MOV, AVI, MKV, WebM, WMV y FLV en el visor de vídeo. La extensión elige el visor. Reproducir depende de los códecs disponibles en la versión de escritorio instalada. Necesitas permiso para ver el archivo en el espacio de trabajo activo.

## Pasos

1. Abre el vídeo desde **Archivos**. El visor pide reproducción automática. La política del sistema o del entorno puede exigir pulsar **Play**.
2. Usa la línea de tiempo nativa para desplazarte y el altavoz para cambiar el volumen.
3. Activa el control nativo de pantalla completa. Sal con el mismo control o **Esc**.
4. Confirma que la posición sigue siendo correcta tras desplazarte y pausar.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Archivos de dosya en escritorio para elegir el vídeo original y volver tras reproducirlo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Vuelve a Archivos tras verlo para confirmar que los controles no sustituyeron ni cambiaron el vídeo guardado. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Se reproduce desde la URL directa autorizada del archivo. dosya no guarda antes todo el vídeo como archivo local visible. La posición, el volumen y la pantalla completa son estados temporales del visor.

## Resultado esperado

Una transmisión compatible responde a los controles de Chromium: reproducir, pausar, tiempo, volumen y pantalla completa. Cerrar el visor no cambia el original de la nube.

## Resolución de problemas

Si aparece **«Esta aplicación no puede decodificar este vídeo. Descárgalo y ábrelo en un reproductor como VLC, que puede decodificarlo todo.»**, elige **Download** y abre la copia guardada en un reproductor adecuado. AVI, WMV o MKV con audio DTS o vídeo de 10 bits pueden abrir este visor y fallar al decodificarse.

Si se atasca sin ese mensaje, comprueba la red y abre de nuevo el archivo. La extensión no garantiza que se admitan todas las pistas que contiene.

## Guías relacionadas

- [Usa las vistas previas multimedia](/files/media-preview-controls)
- [Gestiona la cola de reproducción](/files/audio-queue)
