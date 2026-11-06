---
{
  "articleId": "hc-carplay-recents",
  "locale": "es",
  "revision": 1,
  "title": "Abre audio de dosya reproducido recientemente",
  "summary": "Usa el historial inicial de CarPlay en iPhone, distingue audio reanudado de reiniciado y resuelve los casos en que una pista guardada de la nube ya no es accesible.",
  "category": "files",
  "articleSlug": "carplay-recents",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/mobile/src/incar/browseScreen.ts, apps/mobile/src/incar/recents.ts, apps/mobile/src/incar/historyHooks.ts y apps/mobile/src/incar/browseScreen.test.ts el 14/10/2026; no se conectó hardware CarPlay en producción.",
  "related": [
    "hc-media-preview",
    "hc-mobile-browse"
  ],
  "keywords": [
    "historial de CarPlay",
    "audio en el coche",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "0bfb68d082dacc89681340c55c2e42ab9cfbf88ecbc6dfd41ce4db08af505448"
}
---
dosya sitúa el historial al principio de la lista raíz de CarPlay. No hay una pantalla ni botón **Recents** aparte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" alt="Historial de CarPlay: Seguir escuchando desde una posición guardada y pistas recientes que empiezan desde cero." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elige entre una fila para reanudar y pistas recientes filtradas por espacio de trabajo; una pista reciente normal empieza desde el principio. <a class="workflow-map-full" href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-light-href="/screenshots/carplay-recents-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/carplay-recents-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Cómo funciona el historial

CarPlay solo funciona en iPhone; necesita autorización de audio de Apple, una sesión iniciada recuperable y un espacio de trabajo activo.

Al activarse el audio, dosya guarda localmente su identidad y origen. La posición se guarda cada 2 segundos. El dispositivo conserva hasta 20 ID de archivos recientes entre todos los espacios de trabajo y muestra solo los del activo.

**Seguir escuchando** reanuda el único elemento actual en su posición guardada si es mayor que cero. Las demás filas empiezan en 0:00. Ambas obtienen el archivo seleccionado y lo reproducen solo; no reconstruyen la cola anterior de la carpeta.

## Pasos

1. Con el coche aparcado, conecta el iPhone y abre **dosya** en CarPlay.
2. Confirma el espacio de trabajo activo del teléfono. Si falta la sesión, aparece **Abre dosya en tu iPhone para iniciar sesión**.
3. Elige **Seguir escuchando** para usar la posición guardada.
4. Elige una fila del historial que aparece debajo para reiniciar esa pista.
5. Confirma el título en Now Playing antes de conducir.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Vista previa móvil para verificar un archivo de audio en la nube si su fila guardada de CarPlay no se reproduce." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Si tocar una fila del historial de CarPlay no hace nada, verifica en el teléfono que el archivo guardado siga siendo accesible. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Seguir escuchando va a la posición guardada tras abrir el archivo; una fila reciente normal empieza en cero. Ninguna cambia datos en la nube. Cerrar sesión borra ambas tablas del historial para que otra cuenta no pueda verlas.

Una pista guardada eliminada, inaccesible o sin conexión no genera un diálogo en CarPlay; tocarla no hace nada. Puede seguir en la lista hasta que nuevas reproducciones superen las 20 entradas o se borren los datos de la cuenta.

## Solución de problemas

- **No aparece historial.** Reproduce audio desbloqueado en el teléfono, confirma el espacio de trabajo y reconecta.
- **La reanudación va algo por detrás.** Se guarda según el intervalo de progreso de 2 segundos.
- **Una fila no hace nada.** Comprueba la conexión del teléfono y el acceso al archivo.
- **Aparece la fila de inicio de sesión.** Recupera la sesión en el iPhone.

## Guías relacionadas

- [Controles de vista previa multimedia](/files/media-preview-controls)
- [Explora archivos en el móvil](/files/mobile-browse-files)
