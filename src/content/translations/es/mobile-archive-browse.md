---
{
  "articleId": "hc-mobile-archive-browse",
  "locale": "es",
  "revision": 1,
  "title": "Explora un archivo comprimido en el móvil",
  "summary": "Explora carpetas de ZIP, ISO e IMG con dosya móvil. Previsualiza imágenes, transfiere otras entradas y guarda archivos aptos en almacenamiento en la nube con seguridad.",
  "category": "files",
  "articleSlug": "mobile-archive-browse",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/mobile/app/file/[id]/archive.tsx, apps/mobile/src/archive/ArchiveList.tsx, apps/mobile/app/pick-archive-destination.tsx, apps/mobile/src/archive/archiveSave.ts y apps/api/src/pages/api/files/[id]/archive/entry.ts. No se repitieron pruebas en producción.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "explorar archivo comprimido en el móvil",
    "Herramientas de archivos en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "a1b023f8f4c196789f06a7658ffb665f039a8b82d7893d980b7bb95d8746123c"
}
---
La aplicación móvil de dosya explora contenedores `.zip`, `.iso` y `.img` ISO 9660 un nivel de carpeta cada vez. Abrir el directorio del archivo comprimido no extrae todas sus entradas ni descarga el original completo.

<figure class="help-screenshot"><a href="/screenshots/mobile-archive-browse-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-archive-browse-help-workflow-2026-10-14.webp" alt="Archivos comprimidos en el móvil: botones de raíz y carpetas, listado, vista previa de imagen, transferencia y guardado en la nube." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Avanza un nivel de archivo comprimido cada vez y elige entre vista previa de imagen, transferencia al sistema o copia nueva en dosya. <a href="/screenshots/mobile-archive-browse-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Navegación y disponibilidad

La cabecera muestra el directorio actual y **en archive-name**. La fila de botones empieza en **Raíz**, sigue con cada directorio de la ruta e indica cuántas filas hay en ese nivel. Tocar una carpeta entra en ella. Atrás en la cabecera y el botón físico de Android suben primero un nivel; solo en la raíz salen del comprimido. Dentro de carpetas anidadas se desactiva el gesto de deslizar para volver, para no perder todo el contexto.

Se abren entradas STORE y DEFLATE. Las cifradas indican **Protegido con contraseña**; otros métodos, **No se admite esta compresión.** Ambas se desactivan. Las carpetas muestran el total de elementos y los archivos aptos, su tamaño sin comprimir.

## Pasos

1. En iOS o Android, abre un ZIP, ISO o IMG del espacio de trabajo previsto.
2. Espera a que aparezca el listado raíz. La franja superior lo identifica como **Comprimido** o **Imagen de disco**.
3. Toca una carpeta para entrar. Usa un botón de la ruta para saltar a un nivel anterior sin pulsar Atrás repetidamente.
4. Toca una entrada de imagen para abrir la vista previa oscura. El pie muestra el nombre y el tamaño; usa **Cerrar vista previa** para volver.
5. Toca otro tipo de archivo apto para descargarlo a la caché y abrir el menú de compartir del sistema. El token de acceso va en la cabecera de la solicitud, no en la URL.
6. Para conservar una entrada en el almacenamiento en la nube, usa **Guardar name en dosya**, elige una carpeta en **Guardar en…** y pulsa **Guardar aquí**.

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="Plataformas móviles de dosya: clientes compatibles de iPhone y Android para explorar archivos comprimidos." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La ruta de archivos comprimidos forma parte de los clientes móviles de dosya. La web y el escritorio usan un árbol de dos paneles. <a href="/screenshots/mobile-app-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Reglas de vista previa, transferencia y guardado

Las imágenes usan permisos de vista previa y pueden seguir visibles con solo lectura. Tocar otro tipo invoca una solicitud de exportación con `dl=1`, porque el menú del sistema puede ofrecer Save to Files o AirDrop. Si se bloquea la descarga, indica **No tienes permiso para guardar ni compartir esta entrada.** Otros fallos de caché o red producen **No se pudo transferir esta entrada.**

Guardar en dosya también exige permiso de subida y un destino permitido. Los miembros confinados permanecen en el árbol de su carpeta asignada. Para un elemento, el éxito indica **Se ha guardado name en dosya**. El selector muestra rechazos del servidor por bloqueo, cuota, permiso o límite de archivo.

**Guardar todo en dosya** aparece en la raíz y exige además el permiso **Crear carpetas**: crea una carpeta contenedora con el nombre del comprimido. Un plan admite hasta 500 archivos aptos. Si los supera, indica **Esta carpeta contiene N archivos. Guarda carpetas más pequeñas (hasta 500 archivos) o transfiere el archivo comprimido.** El progreso indica **Guardando N de M** y ofrece **Cancelar**. Cancelar o un fallo posterior no borra directorios ni entradas ya guardados.

Sin filas seguras, la raíz indica **Este archivo comprimido está vacío.** Una carpeta vacía indica **No hay nada en esta carpeta.** Un índice incompleto indica **Se muestran las primeras X de Y entradas. Transfiere el archivo comprimido completo para ver el resto.** Un rechazo 413 del listado pasa a **El archivo comprimido es demasiado grande para mostrar su contenido. Descárgalo para abrirlo.**

## Resultado esperado

Los botones de ruta y la cabecera identifican el nivel actual. La imagen se abre en dosya, otro formato apto llega al menú de compartir si se permite exportar, o una entrada guardada aparece como archivo aparte en la carpeta elegida del espacio de trabajo. Explorar no modifica el contenedor.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Revisa duplicados](/files/review-duplicates)
