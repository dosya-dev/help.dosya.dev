---
{
  "articleId": "hc-archive-preview-troubleshoot",
  "locale": "es",
  "revision": 1,
  "title": "Soluciona un archivo comprimido que no se previsualiza",
  "summary": "Diagnostica archivos comprimidos inválidos, demasiado grandes, no compatibles o modificados. Relaciona el error exacto con límites de formato, listado y entrada.",
  "category": "files",
  "articleSlug": "archive-preview-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/api/src/lib/container/refusals.ts, apps/api/src/pages/api/files/[id]/archive/index.ts y apps/api/src/pages/api/files/[id]/archive/entry.ts. No se reprodujeron errores en producción.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "solucionar vista previa de archivo comprimido",
    "herramientas de archivos comprimidos",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "911f956164cdc5337ea7e98934073061cfd139b623449437c63178878127a00f"
}
---
La vista previa de un archivo comprimido puede fallar al leer su directorio, obtener una entrada indexada o decodificarla en el navegador. El mensaje visible indica qué parte debes probar.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" alt="Diagnóstico de archivos comprimidos: anota el error exacto, distingue fallos de listado y entrada, compara un ZIP pequeño válido y elige la recuperación adecuada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Diagnóstico de archivos comprimidos: anota el error exacto, distingue fallos de listado y entrada, compara un ZIP pequeño válido y elige la recuperación adecuada. <a class="workflow-map-full" href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-troubleshoot-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

### Antes de empezar

- Conserva el archivo comprimido original. Volver a empaquetarlo o subir un sustituto cambia sus bytes y puede crear una versión nueva en dosya.
- Prueba con la misma cuenta, espacio de trabajo y ruta de carpetas para comparar bloqueos superiores y reglas de visibilidad.
- Usa como control un ZIP pequeño válido con una imagen Deflate.

## Pasos

1. Vuelve a abrir el contenedor y anota el título exacto. **Este archivo no es un zip válido** o **Este archivo no es un imagen de disco válido** indica que el análisis devolvió 422.
2. Si indica **El archivo comprimido es demasiado grande para listar**, descarga todo el archivo. Un 413 significa que el directorio superó 16 MiB u otro límite del listado; reintentar los mismos bytes no lo reduce.
3. Si ves **No se pudo abrir este archivo comprimido.**, verifica el acceso al archivo comprimido y a sus carpetas superiores, renueva la sesión de red y reintenta una vez. El detalle alternativo puede indicar **Error de red. Inténtalo de nuevo.**
4. Si carga el árbol pero no una fila, revisa su indicador. Las entradas cifradas se rechazan con **Esta entrada está protegida por contraseña**; la vista previa ZIP no admite métodos distintos de Store y Deflate.
5. Abre el mismo archivo comprimido de imagen que sabes que es válido. Si se muestra, la causa es el contenedor o la entrada original. Si también falla, prueba otro navegador compatible y comprueba el acceso al espacio de trabajo.


### Elige la recuperación que corresponde al fallo

Si el directorio es válido pero demasiado grande, usa **Descargar el archivo** y examínalo localmente. Para cifrado o compresión no compatible, extrae con una aplicación local de confianza y sube solo el resultado revisado si necesitas una copia en la nube. Si la entrada supera el límite de su visor integrado, usa **Descargar este archivo** sin modificar el archivo comprimido.

Los índices de archivos comprimidos admiten caché privada hasta 3.600 segundos, pero las solicitudes incluyen la versión elegida. Tras sustituir el archivo, cierra el visor y abre la versión prevista. No asumas que un árbol de una versión describe otra.

## Resultado esperado

El fallo del archivo comprimido queda clasificado: acceso o red, formato mal formado, límite de directorio, cifrado o compresión de entrada, o límite del visor. El diagnóstico no reescribe, borra ni extrae el objeto almacenado.

## Guías relacionadas

- [Examina un archivo comprimido antes de extraer](/files/archive-preview)
- [Previsualiza archivos en dosya](/files/preview-files)
