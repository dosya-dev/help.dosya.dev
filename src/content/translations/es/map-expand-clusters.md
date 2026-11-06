---
{
  "articleId": "hc-map-expand-clusters",
  "locale": "es",
  "revision": 1,
  "title": "Amplía y despliega agrupaciones del mapa de fotos",
  "summary": "Despliega agrupaciones del mapa, conoce el zoom y los casos de coordenadas idénticas en cada cliente de dosya y abre con seguridad el archivo o carpeta correctos.",
  "category": "files",
  "articleSlug": "map-expand-clusters",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente el 14/10/2026 con apps/web/src/lib/map-cluster.ts, apps/web/src/pages/map.tsx, apps/desktop/src/renderer/pages/MapPage.tsx y apps/mobile/src/map/mapHtml.generated.ts; no se repitió la interacción con agrupaciones en producción.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "desplegar agrupaciones del mapa",
    "Flujos del mapa de fotos",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "52e1d69d7daaa4cb9a4e17650d479a4af23f8625992b3f2503b44dff105a44d9"
}
---
Mapa agrupa coordenadas cercanas para evitar cientos de controles superpuestos. La insignia indica cuántos elementos hay; los valores superiores a 999 se abrevian a miles enteros, como `1k`.

<figure class="help-screenshot"><a href="/screenshots/map-expand-clusters-help-workflow-2026-10-14.webp"><img src="/screenshots/map-expand-clusters-help-workflow-2026-10-14.webp" alt="Despliegue de agrupaciones: marcador numerado, zoom automático, marcadores separados y alternativa si comparten coordenadas." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Elige una agrupación numerada para ampliar sus elementos y usa la alternativa si varios comparten coordenadas y no pueden separarse. <a href="/screenshots/map-expand-clusters-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Mapa** y busca un marcador con un número mayor que uno.
2. Elige la agrupación. dosya calcula el nivel de ampliación y mueve el mapa; en el móvil la animación dura 350 milisegundos.
3. Repite si aún se puede desplegar. Se usa un radio de 60 píxeles y no se calculan nuevos niveles de expansión por encima del zoom 16.
4. Cuando aparezcan marcadores individuales, elige la miniatura o el icono de archivo o carpeta deseado.
5. Si la agrupación ya no se amplía, sus elementos comparten coordenadas o siguen dentro del radio de 60 píxeles en zoom 16. En web y escritorio se abre el primer archivo entre los elementos de muestra; si solo hay carpetas en la muestra, no hace nada. El móvil abre el primer elemento individual, archivo o carpeta.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Referencia móvil de dosya: elige una agrupación, que se amplía con animación antes de abrir un marcador individual." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El móvil despliega una agrupación separable con un movimiento de 350 ms y abre el elemento elegido en su pantalla de archivo o carpeta. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Las posiciones cercanas se separan en agrupaciones menores y después en marcadores individuales al ampliar. Web y escritorio crean la portada con hasta seis elementos de muestra y prefieren una miniatura ráster si la hay. Una agrupación solo de orígenes aproximados de subida puede seguir unida porque sus elementos comparten coordenadas de red.

Elegir una agrupación no edita coordenadas ni contenido de archivos. Solo mueve el mapa o abre un elemento según el comportamiento de cada plataforma descrito arriba.

## Solución de problemas

- **El número no se divide tras ampliar varias veces.** Sus elementos comparten coordenadas o siguen demasiado cerca para el radio de 60 píxeles en zoom 16. Usa la alternativa de la plataforma o abre Archivos e identifícalos por carpeta y nombre.
- **Una agrupación web o de escritorio solo de carpetas no se abre.** La alternativa busca un archivo en la muestra. Amplía, ajusta filtros de carpeta o fecha o abre la carpeta desde Archivos.
- **El marcador esperado queda fuera.** Quita fechas restrictivas o amplía la carpeta; los archivos ocultos, eliminados y bloqueados no están en el mapa.
- **Las subidas aproximadas dominan un punto.** Desactiva **Mostrar ubicaciones aproximadas** en web o escritorio para dejar visibles los marcadores GPS EXIF.

## Guías relacionadas

- [Explora archivos en el mapa](/files/file-map)
- [Previsualiza archivos](/files/preview-files)
