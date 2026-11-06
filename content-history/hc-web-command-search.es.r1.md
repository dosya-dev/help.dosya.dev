---
{
  "articleId": "hc-web-command-search",
  "locale": "es",
  "revision": 1,
  "title": "Busca en dosya con Command-K o Ctrl-K",
  "summary": "Abre la búsqueda global con el teclado, encuentra archivos, ajustes, integraciones y ayuda y elige el grupo de resultados adecuado sin perder de vista el espacio de trabajo.",
  "category": "files",
  "articleSlug": "search-with-command-k",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado con apps/web/src/components/layout/global-search.tsx y sus pruebas actuales el 15/10/2026: atajos, solicitudes de archivos con dos caracteres, límites, teclado, reinicio al cambiar de espacio de trabajo, recientes y enlaces al centro de ayuda. No se envió ninguna búsqueda a producción.",
  "related": [
    "hc-search-files",
    "hc-search-exact-file-name",
    "hc-navigate-web-app",
    "hc-image-editor"
  ],
  "keywords": [
    "búsqueda Command K",
    "búsqueda Ctrl K",
    "búsqueda global dosya",
    "buscar archivos en la nube",
    "encontrar ajustes",
    "buscar en el centro de ayuda"
  ],
  "sourceRevision": 1,
  "sourceHash": "8cb89d908cbeefd66c66894c07d8836be8d74c1e4b2ea5a1912e7511718ce973"
}
---
El campo grande de la cabecera, **Buscar archivos, ajustes, integraciones, ayuda**, es la búsqueda global de dosya. Pulsa **Command-K** en macOS o **Ctrl-K** en Windows y Linux para enfocarlo. Pulsa `/` fuera de otro campo para abrir el mismo buscador.

La búsqueda global combina destinos, integraciones, artículos de ayuda y archivos o carpetas del espacio de trabajo activo. Es distinta del control pequeño **Buscar archivos…** de Archivos, que filtra la vista actual.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-light-href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp" type="image/webp" /><img src="/screenshots/web-command-search-workflow-map-2026-10-15.webp" alt="Búsqueda global con teclado: atajo, consulta, resultados agrupados y verificación del destino final." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Abre la búsqueda de la cabecera con el teclado, distingue el grupo de resultados y verifica el espacio de trabajo activo antes de abrir un archivo. <a class="workflow-map-full" href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-light-href="/screenshots/web-command-search-workflow-map-2026-10-15.webp" data-dark-href="/screenshots/web-command-search-workflow-map-2026-10-15-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos: busca con el teclado

1. Comprueba el espacio de trabajo activo si buscas un archivo o carpeta. Los resultados de archivos pertenecen a ese espacio de trabajo.
2. Pulsa **Command-K** o **Ctrl-K**. Usa `/` solo si el foco está fuera de campos y editores de texto enriquecido.
3. Escribe al menos **dos caracteres** para iniciar la solicitud de archivos y carpetas. dosya espera 250 milisegundos tras dejar de escribir.
4. Lee los grupos: **Archivos y carpetas**, **Ir a**, **Integraciones** y **Ayuda**. Una coincidencia clara con un destino puede aparecer primero y seleccionada.
5. Muévete con las flechas abajo y arriba y pulsa Intro, o elige una fila con el puntero. Usa **Ver todo** junto a Archivos o Ayuda si la lista breve no basta.
6. Tras navegar, confirma el destino, espacio de trabajo, carpeta o dirección del centro de ayuda. Pulsa **Escape** para cerrar sin abrir resultados.

## Comportamiento de los resultados

La lista breve muestra hasta cinco archivos y tres carpetas. **Ver todo** junto a Archivos abre la búsqueda completa con la misma consulta. La ayuda se abre en help.dosya.dev en otra pestaña. **Ver todo** junto a Ayuda abre la lista completa de resultados del centro de ayuda.

Sin consulta, aparecen destinos recientes, salvo los de ayuda, del usuario conectado y el espacio de trabajo activo. Elegir un archivo, carpeta, ajuste o integración lo guarda como reciente. Los artículos de ayuda no se guardan en esa lista.

Sin fila seleccionada, Intro abre `/search` con la consulta. Si hay una coincidencia clara preseleccionada, Intro abre ese resultado. Las flechas pasan de la última fila a la primera y viceversa.

Cambiar de espacio de trabajo borra la consulta, cierra el menú, retira los resultados de archivos anteriores e invalida la solicitud en curso. Así, una respuesta tardía del espacio de trabajo anterior no aparece bajo el nuevo.

## Resultado esperado

El atajo enfoca la búsqueda global, la lista separa los resultados por función y el elegido se abre en el espacio de trabajo correcto o en otra pestaña del centro de ayuda.

## Solución de problemas

**No hay resultados de archivos con un carácter.** Escribe al menos dos caracteres. Los destinos estáticos pueden aparecer antes, pero la API de archivos no se consulta por debajo de ese umbral.

**El atajo no abre la búsqueda al editar texto.** Command-K y Ctrl-K quedan para el comando de enlaces del editor de texto enriquecido. Haz clic fuera del editor o elige el campo de la cabecera.

**El mensaje indica «No se pudieron buscar archivos».** Aún pueden aparecer ajustes, integraciones y ayuda cargada localmente. Comprueba la conexión y reintenta. Si sigue fallando la solicitud del espacio de trabajo, usa la búsqueda completa de Archivos.

**Falta un archivo conocido.** Confirma primero el espacio de trabajo. Los resultados globales respetan las reglas de pertenencia y visibilidad. No combinan contenido privado de todos los espacios de trabajo.

**Intro ha abierto una página en vez de la búsqueda completa.** Había un resultado destacado seleccionado. Pulsa la flecha abajo para elegir otra fila, haz clic en **Ver todo** o precisa la consulta.

## Guías relacionadas

- [Busca en el espacio de trabajo correcto](/files/search-files)
- [Busca un nombre exacto de archivo](/files/search-exact-file-name)
- [Muévete por la aplicación web](/account/navigate-web-app)
- [Edita una imagen en la web](/files/edit-image)
