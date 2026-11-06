---
{
  "articleId": "hc-desktop-find-in-text",
  "locale": "es",
  "revision": 1,
  "title": "Busca texto en la vista previa de un archivo de escritorio",
  "summary": "Busca en texto de escritorio sin distinguir mayúsculas y recorre las coincidencias en bucle. Consulta el límite de 2 MiB y el umbral de 300 Ki caracteres para colorear la sintaxis.",
  "category": "desktop",
  "articleSlug": "desktop-find-in-text",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/desktop/src/renderer/components/files/FileViewer.tsx, apps/desktop/src/renderer/components/files/TextFindBar.tsx, apps/desktop/src/renderer/lib/use-in-file-find.ts y apps/desktop/src/renderer/lib/find-matches.ts. Se verificaron las coincidencias sin distinguir mayúsculas y sin solapamiento, navegación circular, etiquetas exactas, límite de vista previa de 2 MiB, umbral de color de 300 × 1024 unidades de código UTF-16 y muestra binaria de 8.192 caracteres. No se encontró una prueba específica de búsqueda en texto de escritorio. No se repitieron pruebas de comportamiento en producción.",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "buscar en texto de escritorio",
    "visor de archivos de escritorio",
    "ayuda de dosya",
    "almacenamiento en la nube de escritorio"
  ],
  "sourceRevision": 6,
  "sourceHash": "82e38fe9c16c0c509a2fb2ee9ac611b2292dc092f1155848175ee96368944e8a"
}
---
La búsqueda solo recorre el contenido mostrado por el visor de texto sin formato. Compara sin distinguir mayúsculas, resalta coincidencias sin solapamiento y nunca modifica el archivo de la nube.

<figure class="help-screenshot"><a href="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp" alt="Barra de búsqueda en texto: campo de consulta, contador de coincidencias y controles anterior y siguiente." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>La búsqueda resalta coincidencias sin distinguir mayúsculas y vuelve al extremo opuesto al avanzar o retroceder. <a href="/screenshots/desktop-find-in-text-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Abre un archivo de texto o código de hasta **2 MiB**: TXT, JSON, XML, registros, YAML, TOML, INI, extensiones habituales de código, HTML o CSS. El color de sintaxis solo se aplica hasta **300 × 1024 unidades de código UTF-16**. Un texto mayor que aún admita vista previa se puede buscar sin color. Markdown usa su propio visor renderizado/original y CSV, la vista previa de Office. Ninguno ofrece esta barra de búsqueda interna.

## Pasos

1. Con la vista previa abierta, elige **Editar → Buscar…** o pulsa **Ctrl+F** en Windows/Linux o **Command+F** en macOS.
2. Escribe en **Buscar en archivo**. El contador cambia a `current/total`. Si no hay coincidencias, muestra **Sin resultados**.
3. Pulsa **Intro** o **Siguiente** para avanzar. Usa **Mayús+Intro** o **Anterior** para retroceder. Tras el último o primer resultado, vuelve al extremo opuesto.
4. Pulsa **Esc** para cerrar la búsqueda y quitar los resaltados.

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="Lista de archivos de dosya en escritorio para abrir texto compatible de hasta 2 MiB." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La búsqueda solo se activa tras abrir correctamente el archivo en el visor de texto. <a href="/screenshots/desktop-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La búsqueda de coincidencias se hace en el documento mostrado. No envía la consulta como una edición del archivo. Al salir del visor también desaparecen los rangos temporales.

## Resultado esperado

Se resalta cada coincidencia visible con las letras introducidas. El resultado activo avanza en orden y vuelve al principio tras el último.

## Resolución de problemas

Si no está disponible **Buscar…**, quizá uses Markdown, Office u otro visor especializado. Por encima de 2 MiB, un archivo de texto ofrece descarga en vez de contenido para buscar.

**«Este archivo no se puede previsualizar como texto.»** indica datos binarios en los primeros 8.192 caracteres. **«No se pudo cargar el contenido del archivo.»** indica que falló la petición del texto original. Comprueba acceso y conexión y abre de nuevo el archivo.

## Guías relacionadas

- [Instala la aplicación de escritorio](/desktop/install-and-sign-in)
- [Previsualiza archivos](/files/preview-files)
