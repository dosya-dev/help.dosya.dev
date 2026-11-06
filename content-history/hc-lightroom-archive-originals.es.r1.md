---
{
  "articleId": "hc-lightroom-archive-originals",
  "locale": "es",
  "revision": 1,
  "title": "Archiva los originales de Lightroom en dosya",
  "summary": "Archiva los originales de Lightroom y sus archivos XMP asociados sin cambiar ningún byte, en carpetas con la misma estructura. Valida duplicados y reanuda subidas grandes.",
  "category": "integrations",
  "articleSlug": "lightroom-archive-originals",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión del código el 14/10/2026; no se subieron originales de producción. Comprobado en apps/lightroom/README.md; apps/lightroom/dosya.lrdevplugin/Info.lua; apps/lightroom/dosya.lrdevplugin/DosyaArchiveServiceProvider.lua; apps/lightroom/dosya.lrdevplugin/DosyaArchive.lua; apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua; apps/lightroom/dosya.lrdevplugin/DosyaErrors.lua; apps/lightroom/tests/archive_test.lua; apps/lightroom/tests/upload_test.lua y apps/lightroom/tests/final_fix_test.lua. Las figuras explican el flujo verificado sin mostrar archivos de clientes.",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "archivar originales de Lightroom",
    "Exportación y archivo de originales de Lightroom",
    "archivo de originales",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "409022d93aafc411fea773447bd02830fb570048c899663cc819fc1095c4e10a"
}
---
El servicio de exportación **dosya Archive (originals)** lee cada archivo de origen del disco y guarda los mismos bytes en dosya. El renderizado, los cambios de catálogo, las plantillas de nombres, el enfoque, las marcas de agua y los ajustes de exportación de metadatos de Lightroom no reescriben esa copia.

<figure class="help-screenshot"><a href="/screenshots/lightroom-archive-originals-help-workflow-2026-10-14.webp"><img src="/screenshots/lightroom-archive-originals-help-workflow-2026-10-14.webp" alt="Flujo para archivar originales: ajustes de Export de Lightroom, carpetas con la misma estructura en dosya, duplicados y recuentos finales." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Elige el servicio de originales, confirma el destino y las reglas de omisión. Usa los recuentos finales para verificar cada archivo de origen seleccionado. <a href="/screenshots/lightroom-archive-originals-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Se necesita Lightroom Classic 10 o posterior. El complemento es gratuito y usa el almacenamiento del plan de dosya conectado.
- Conecta desde **File → Plug-in Manager → dosya.dev**. Debe autorizarlo un miembro sin límite de carpeta, con `upload_files`, `create_folders` y `create_share_links`. Lightroom recibe una clave de acceso completo fijada a ese espacio de trabajo.
- Conserva una copia de seguridad independiente hasta revisar los archivos archivados. Esta operación nunca mueve ni borra originales locales, pero es una subida, no una prueba de restauración.

Las pruebas automatizadas de Lua y las pruebas de extremo a extremo con la API real verifican el motor de archivo. El proyecto indica que el complemento aún no se ha probado dentro de Lightroom. Empieza con una selección pequeña y desechable y revisa los bytes guardados.

## Pasos

1. Selecciona las fotos que vas a archivar y abre **Export** en Lightroom.
2. En **Export To**, elige **dosya Archive (originals)**. Este servicio admite el formato original y vídeo; oculta las secciones de renderizado y transformación de archivos.
3. En **dosya archive**, configura **Folder in dosya**. En blanco, usa `Lightroom Originals`.
4. Deja activo **Include XMP sidecar files** si los cambios del catálogo se escriben en archivos asociados. El original conserva cada byte; no incluye cambios que solo estén en el catálogo.
5. Deja activo **Skip files already in dosya (same name and size)** para exportaciones repetidas. Los originales se omiten si coinciden el nombre y el tamaño en bytes; los archivos XMP asociados, solo si coinciden el tamaño y el hash SHA-256 del contenido.
6. Inicia **Export** y deja Lightroom abierto. El destino reproduce la estructura del origen bajo la raíz elegida, empezando por la carpeta superior del catálogo; por ejemplo, `Lightroom Originals/Photos/2026/Wedding`.
7. Lee el diálogo final **dosya archive**: `Archived X files, skipped Y already in dosya, failed Z.` Desglosa las copias virtuales omitidas, fotos que no se han intentado subir y errores agrupados. También indica **Your local files were not changed.**
8. Abre el destino en dosya y compara nombres y tamaños en bytes con los originales locales. Las copias virtuales se omiten porque comparten el archivo de origen de su copia maestra.

El límite normal por petición única es de 50 MiB. Por encima de 1 MiB, la petición transmite desde disco en bloques de 1 MiB; hasta 1 MiB inclusive, usa un cuerpo en memoria. Si el servidor rechaza el cuerpo transmitido con HTTP `411`, Lightroom pasa esa sesión a peticiones únicas en memoria hasta 8 MiB; los archivos mayores usan subida multiparte reanudable. Por encima del límite activo, las sesiones multiparte duran hasta 23 horas de inactividad. Al reintentar, consulta las partes recibidas, envía solo las que faltan y comprueba el total de bytes completado.

<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="Vista de la integración de Lightroom que distingue el servicio de archivo de originales de la publicación de galerías." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa el exportador específico de originales para guardar sus bytes. El servicio de publicación `dosya.dev` genera copias para galerías con ajustes de salida propios. <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Cada archivo de origen completado aparece en la ruta de dosya que reproduce su estructura, con el nombre original y el tamaño exacto en bytes. Los archivos asociados opcionales quedan a su lado. Las exportaciones repetidas omiten duplicados confirmados; Lightroom deja los archivos locales donde estaban.

## Recupera subidas interrumpidas o con errores

- **Connect your dosya account in File > Plug-in Manager.** Vuelve a conectar, elige el mismo espacio de trabajo y repite la exportación.
- **Could not read the local file (_name_). Check that it exists and that its drive is connected.** Vuelve a montar la unidad de origen o recupera el acceso al archivo. El complemento no envía un sustituto vacío ni parcial.
- Si el espacio de trabajo está lleno, se detiene el lote. Libera espacio o aumenta la asignación de almacenamiento y exporta de nuevo la selección. Los archivos completados pueden omitirse por nombre y tamaño.
- Tras cinco reintentos por subida con fallo de red, tres fotos afectadas consecutivas producen **dosya could not be reached for 3 photos in a row, so the rest were not attempted. Check your connection, then export again.** La siguiente exportación puede reanudar una sesión válida de archivo grande.
- Una colisión de nombre con un archivo oculto muestra `_name_ was not archived: a file with this name that your account cannot see already exists in _folder_. Original filenames are kept, so no renamed copy was made.` Pide a un administrador del espacio de trabajo que resuelva ese archivo; el servicio para archivar originales no añade un sufijo.
- Cerrar Lightroom detiene las subidas en curso. Reabre el catálogo y repite **Export**. Los originales locales no cambian; los duplicados completados pueden omitirse y las partes multiparte pendientes pueden reanudarse.

## Guías relacionadas

- [Configura la publicación de Lightroom](/integrations/lightroom-configure-publish-service)
- [Reanuda una subida interrumpida](/uploading/progress-and-states)
