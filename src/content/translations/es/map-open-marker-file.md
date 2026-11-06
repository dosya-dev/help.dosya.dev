---
{
  "articleId": "hc-map-open-marker-file",
  "locale": "es",
  "revision": 1,
  "title": "Abre un archivo desde su marcador del mapa",
  "summary": "Identifica marcadores de fotos, archivos y carpetas en Mapa, abre el elemento deseado en cada cliente y gestiona agrupaciones o ubicaciones aproximadas.",
  "category": "files",
  "articleSlug": "map-open-marker-file",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente el 14/10/2026 con apps/web/src/pages/map.tsx, apps/desktop/src/renderer/pages/MapPage.tsx, apps/mobile/app/map.tsx y apps/api/src/pages/api/map/pins.ts; no se ha probado el enrutamiento de marcadores en producción en esta revisión.",
  "related": [
    "hc-file-map",
    "hc-preview-files"
  ],
  "keywords": [
    "abrir archivo desde marcador del mapa",
    "Flujos del mapa de fotos",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "f4d19c633fd9321ee6ec1d31376d94855b26f9dddc5e6dfd423afc99685a40a7"
}
---
Un marcador puede representar una imagen ráster, otro archivo o una carpeta. Confirma su forma y el origen de ubicación antes de abrirlo, sobre todo si varias subidas comparten coordenadas aproximadas.

<figure class="help-screenshot"><a href="/screenshots/map-open-marker-file-help-workflow-2026-10-14.webp"><img src="/screenshots/map-open-marker-file-help-workflow-2026-10-14.webp" alt="Abrir marcadores: miniaturas de fotos, iconos de archivo y carpeta, ubicaciones aproximadas y agrupaciones numeradas." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Comprueba que miniatura o icono correspondan al tipo de elemento y verifica el visor o carpeta abiertos, sin confiar solo en las coordenadas. <a href="/screenshots/map-open-marker-file-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Mapa** en el espacio de trabajo correcto y aplica los filtros de carpeta o fecha necesarios.
2. En web o escritorio, identifica el marcador: las imágenes ráster compatibles pueden mostrar miniatura; los otros archivos, icono de archivo; las carpetas, icono de carpeta. Los aproximados tienen además un aspecto visual distintivo.
3. Si tiene número, elígelo para desplegar la agrupación antes de elegir un elemento. Si no se puede desplegar, web y escritorio abren el primer archivo de muestra, que puede no ser el de portada.
4. Elige un marcador individual. Web y escritorio abren el archivo en el visor o van a **Archivos** con esa carpeta seleccionada.
5. En el móvil, elige el marcador simple. La aplicación abre la pantalla de archivo o de carpeta según corresponda.
6. Verifica nombre, carpeta y vista previa. Cierra el visor o vuelve a Mapa si no es el elemento deseado.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Referencia móvil de dosya: sigue un marcador simple a la ruta correspondiente de archivo o carpeta en iPhone o Android." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>El mapa móvil envía ID y tipo del marcador elegido a la aplicación, que decide entre ruta de archivo o carpeta. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Un marcador individual de archivo abre el archivo exacto que representa; uno de carpeta abre la carpeta correspondiente. Abrir un marcador no mueve, edita, descarga ni comparte el elemento guardado.

Solo los elementos devueltos para la pertenencia actual pueden ser marcadores. Se omiten archivos eliminados, ocultos y con bloqueo completo; un miembro confinado a una carpeta solo ve coordenadas de su rama asignada.

## Solución de problemas

- **La miniatura y el archivo abierto no coinciden.** Probablemente elegiste una agrupación que no se puede desplegar. Web y escritorio usan uno de hasta seis elementos de muestra para la portada y abren el primer archivo de muestra.
- **Una agrupación solo de carpetas no hace nada en web o escritorio.** Amplía o cambia filtros hasta separar sus marcadores y elige el icono individual de carpeta.
- **Un archivo no tiene marcador.** Comprueba GPS EXIF u origen de subida, espera al análisis pendiente y confirma que no esté oculto, eliminado ni bloqueado.
- **La ubicación parece incorrecta.** Un marcador aproximado describe la red de subida. Es un contexto orientativo; verifica los detalles tras abrir.

## Guías relacionadas

- [Explora archivos en el mapa](/files/file-map)
- [Previsualiza archivos](/files/preview-files)
