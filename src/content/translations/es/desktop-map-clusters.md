---
{
  "articleId": "hc-desktop-map-clusters",
  "locale": "es",
  "revision": 1,
  "title": "Expande una agrupación de fotos en el escritorio",
  "summary": "Abre agrupaciones densas del mapa, entiende el límite de agrupación en zoom 16 y los contadores y gestiona archivos con coordenadas idénticas.",
  "category": "desktop",
  "articleSlug": "desktop-map-clusters",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código local revisado el 14/10/2026 con apps/desktop/src/renderer/pages/MapPage.tsx, apps/desktop/src/renderer/lib/map/map-cluster.ts, apps/desktop/src/renderer/lib/map/map-pins.ts y apps/desktop/tests/e2e/map.spec.ts. Se verificaron el radio de 60 píxeles, el zoom máximo de agrupación 16, la expansión, la alternativa para puntos coincidentes, seis muestras representativas, los recuentos abreviados y los marcadores solo de el área visible. No se volvió a probar en producción.",
  "related": [
    "hc-file-map",
    "hc-review-duplicates"
  ],
  "keywords": [
    "agrupaciones del mapa de escritorio",
    "mapa, duplicados y multimedia de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "0c2661b46c2555955bba403bacd92d5ba237361fe1d69994e05b6f431aedbf1c"
}
---
El mapa agrupa marcadores cercanos para que las zonas densas sigan siendo utilizables. Usa un **radio de 60 píxeles** hasta el nivel de zoom **16** y recalcula el área visible al desplazar o ampliar el mapa.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" alt="Agrupación del Mapa de escritorio que se expande a marcadores, con alternativa para coordenadas idénticas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elegir una agrupación aumenta el zoom hasta separar marcadores o abrir un archivo si las coordenadas son idénticas. <a class="workflow-map-full" href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-map-clusters-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Abre **Mapa** con al menos dos elementos cercanos con ubicación visibles. Las agrupaciones pueden incluir posiciones EXIF exactas y ubicaciones aproximadas por IP de subida si activas **Mostrar ubicaciones aproximadas**.

## Pasos

1. Busca una agrupación numerada. Los recuentos hasta 999 se muestran completos. Los mayores se abrevian en miles: 1.000 aparece como **1k**.
2. Elígela. El mapa pasa suavemente al zoom de expansión de Supercluster si se pueden separar sus miembros.
3. Repite hasta ver marcadores individuales. Elige uno de archivo para abrir el visor o uno de carpeta para entrar en ella.
4. Desplaza el mapa: solo se dibujan marcadores de los límites actuales. Una agrupación puede cambiar al variar el área visible o el zoom.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Vista de dosya de escritorio con el Mapa del espacio de trabajo y sus marcadores agrupados." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Elegir un marcador individual abre el visor del archivo o la lista de la carpeta correspondientes desde el Mapa. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Una agrupación puede usar internamente hasta seis elementos representativos y prefiere una foto en formato ráster como portada si la hay. Esas muestras no limitan el número de su contador.

## Resultado esperado

Una agrupación normal se expande hacia marcadores separados sin cambiar coordenadas ni metadatos de archivos. Navegar por el mapa es de solo lectura.

## Solución de problemas

Los elementos con coordenadas idénticas no se separan en el espacio ni al alcanzar el límite de agrupación. Si la agrupación contiene un archivo, elegirla en la expansión máxima abre la primera muestra de archivo como alternativa.

Si desaparece al ampliar o desplazar, vuelve a los límites anteriores o quita los filtros de carpeta o fecha. Desactivar las ubicaciones aproximadas también puede quitar todos los miembros de una agrupación por IP de subida.

## Guías relacionadas

- [Explora el mapa](/files/file-map)
- [Revisa duplicados](/files/review-duplicates)
