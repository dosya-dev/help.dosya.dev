---
{
  "articleId": "hc-download-files",
  "locale": "es",
  "revision": 1,
  "title": "Descarga uno o varios archivos",
  "summary": "Descarga un archivo directamente o elige archivos y carpetas para recibir uno o varios ZIP por transmisión, con límites claros de tamaño y entradas.",
  "category": "uploading",
  "articleSlug": "download-files",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts, apps/web/src/pages/files.download.test.tsx, apps/api/src/pages/api/files/[id]/download.ts, apps/api/src/pages/api/files/download-archive.ts, apps/api/src/lib/archive-stream.ts y apps/api/src/lib/download-guard.ts. Se verificaron las etiquetas Descargar y Descargar ZIP, la visibilidad de download_files, el archivo directo frente al archivo comprimido transmitido, bloques de 300 ID, máximo de 20 descargas por acción y límites de 10.000 entradas y 5 GiB del servidor. Se inspeccionaron las capturas con los controles actuales; no se cambió ningún recurso visual.",
  "related": [
    "hc-navigate-web-app",
    "hc-slow-transfer",
    "hc-storage-usage",
    "hc-large-upload"
  ],
  "keywords": [
    "descargar archivo",
    "descargar varios archivos",
    "descargar ZIP",
    "descarga de carpeta",
    "descarga del navegador",
    "descarga en lote",
    "permiso de descarga"
  ],
  "sourceRevision": 3,
  "sourceHash": "6cd3ea0d3affb5f1c89ffdc4c9cbb26941357bc6a0eded31c0829c73627046cc"
}
---
Abre **Archivos** en el espacio de trabajo previsto. Un archivo se descarga directamente con su nombre actual. Al descargar una carpeta o una selección múltiple, recibes uno o varios archivos comprimidos ZIP. Una selección muy grande puede dividirse en varios ZIP.

## Antes de empezar

- Elige el espacio de trabajo de los archivos. La búsqueda, las carpetas y la selección corresponden al espacio activo.
- Confirma que tu rol tiene `download_files`. dosya oculta los controles de descarga si falta ese permiso.
- Comprueba que haya espacio en el disco local. El almacenamiento de dosya limita las subidas; el navegador y el dispositivo deciden dónde guardar una descarga.
- Revisa los archivos y versiones que quieres conservar. Descargar una versión anterior desde el historial es una acción distinta a descargar el archivo actual de Archivos.
- Usa muestras sin datos sensibles al probar los avisos del navegador, sobre todo en un dispositivo compartido.

## Pasos: descargar un archivo

1. Abre **Archivos** y busca el archivo o navega hasta él.
2. Revisa el espacio de trabajo y la carpeta en la barra lateral y la ruta.
3. Abre el menú de tres puntos o haz clic derecho en la fila para encontrar **Descargar**.
4. Elige **Descargar**. El navegador abre la respuesta directa en otra pestaña y se encarga del archivo al recibir el adjunto.
5. Sigue el aviso del navegador. Según los ajustes, puede pedir destino o guardar en la carpeta de descargas configurada.
6. Abre el resultado local y compara nombre y tamaño con el elemento de la nube. Si usas **Descargar** para una operación importante, verifica la integridad con una suma de comprobación publicada o una prueba propia.

<figure class="help-screenshot">
  <a href="/screenshots/download-single-action-2026-10-12.webp"><img src="/screenshots/download-single-action-2026-10-12.webp" alt="Página Archivos con el menú de annual-report PDF abierto y la acción Download visible bajo View." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>Haz clic derecho en un archivo o usa el menú de tres puntos y elige <strong>Descargar</strong>. El espacio de trabajo, nombres y contenido son datos locales de prueba desechables. <a href="/screenshots/download-single-action-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: descargar varios archivos o carpetas

1. En Archivos, marca cada archivo o carpeta necesarios. La barra muestra el número seleccionado.
2. Revisa los nombres. Al preparar el archivo comprimido, una carpeta se expande a sus descendientes descargables.
3. Elige **Descargar ZIP**.
4. Lee la confirmación. Para un archivo comprimido aparece **El navegador está preparando tu ZIP.** Si se divide, indica **Hay demasiados elementos para un solo archivo. Se descargarán en _N_ archivos ZIP.**
5. Permite varias descargas si se solicita y has elegido esa selección grande. No desactives protecciones para una página desconocida.
6. Espera a todos los archivos comprimidos anunciados, abre cada resultado de **Descargar ZIP** y compara su contenido con lo elegido.

<figure class="help-screenshot">
  <a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="Página Archivos con dos archivos seleccionados y Download ZIP en la barra de selección múltiple." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>La barra indica <strong>2 seleccionados</strong>. Elige <strong>Descargar ZIP</strong> para transmitir los archivos seleccionados como archivo comprimido. <a href="/screenshots/download-multi-select-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

Un archivo se descarga con su nombre actual o los archivos y carpetas elegidos llegan en uno o varios archivos comprimidos ZIP. Las copias locales se abren correctamente y coinciden con los nombres y tamaños previstos.

La ubicación de guardado del navegador no es una carpeta de dosya. Mover o borrar la copia local no cambia el archivo en la nube. Descargar tampoco elimina el original de dosya.

Si el dispositivo es compartido, sigue [la lista de limpieza de copias locales](/uploading/download-clean-up-local-copy) tras verificar la descarga.

## Límites y permisos

- Cada archivo comprimido preparado por el servidor tiene un máximo de 10.000 entradas y 5 GiB de datos de origen. Una carpeta puede superar cualquiera de ellos aunque sea una sola fila.
- La web pone como máximo 300 ID por solicitud e inicia hasta 20 descargas por clic. Las carpetas se expanden después, por lo que cada parte debe seguir cumpliendo los límites del servidor.
- dosya transmite los bytes del archivo comprimido sin guardar el ZIP completo en memoria de la página. El navegador elige el nombre y destino locales.
- El navegador puede pedir permiso para varias descargas. Bloquearlo puede dejarte solo parte de una selección de varios ZIP.
- Un rol sin permiso de descarga no recibe la acción Descargar. Un archivo en **Solo lectura** puede permitir vista previa y rechazar la descarga.
- Los elementos ocultos, inaccesibles o bloqueados siguen sus propias reglas. Verifica el contenido del archivo comprimido, sin dar por incluido todo lo que vea otro usuario.
- Los archivos de **Eliminado** usan las acciones de restauración o eliminación definitiva, no el menú Descargar de archivos activos.

## Solución de problemas

**Falta Descargar.** Confirma que el archivo esté en la vista activa de Archivos y que tu rol permita descargar. Pide a un propietario o administrador que revise el rol y las restricciones de carpeta. Solo lectura elimina expresamente la descarga, conservando la vista previa cuando se admite.

**No aparece nada tras Descargar.** Revisa el indicador, los permisos de ventanas o descargas automáticas, la ubicación y el espacio libre. Busca el nombre exacto en la carpeta de descargas antes de crear otra copia.

**Llegan menos ZIP de los anunciados.** Una parte puede haber superado un límite del archivo comprimido o no haber empezado. dosya informa de las partes iniciadas cuando detecta el fallo. Elige menos elementos y reintenta solo el grupo que falta.

**El archivo comprimido es demasiado grande o tiene demasiadas entradas.** Mantén cada uno por debajo de 5 GiB y 10.000 entradas. Abre la carpeta grande y descarga subcarpetas o selecciones menores.

**El archivo local no abre.** Compara su tamaño con el indicado en dosya y descárgalo otra vez con conexión estable. Conserva ambas copias hasta saber si la descarga está incompleta o el problema es el formato de origen.

**El navegador guarda sin preguntar.** Cambia sus ajustes de ubicación de descarga si quieres un aviso. dosya envía el archivo; el navegador decide cómo guardarlo localmente.

## Preguntas frecuentes

### ¿Puedes descargar varios archivos juntos?

Sí. Márcalos y elige **Descargar ZIP**. Una selección muy grande puede generar varios ZIP o pedir que elijas menos elementos.

### ¿Puedes descargar una carpeta entera?

Sí. Abre su menú y elige Descargar o inclúyela en una selección múltiple. Obtendrás un ZIP con el contenido descargable de la carpeta.

### ¿Por qué el navegador no guarda la descarga?

Revisa el indicador, los permisos de ventanas y descargas múltiples, la ubicación y el almacenamiento disponible del dispositivo. Si falta Descargar, revisa los accesos en dosya. Si pulsaste la acción sin recibir un archivo, suele hacer falta comprobar el navegador.

## Guías relacionadas

- [Navega por la aplicación web](/account/navigate-web-app)
- [Soluciona una subida o descarga lenta](/troubleshooting/slow-transfer)
- [Comprende el uso del almacenamiento y los rechazos de cuota](/uploading/storage-usage)
- [Sube archivos grandes con almacenamiento disponible](/uploading/large-files)
