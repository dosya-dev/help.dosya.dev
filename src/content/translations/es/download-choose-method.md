---
{
  "articleId": "hc-download-choose-method",
  "locale": "es",
  "revision": 1,
  "title": "Elige entre descarga directa y archivo comprimido ZIP",
  "summary": "Descarga un archivo de la nube directamente o agrupa carpetas y elementos en uno o varios archivos comprimidos ZIP por transmisión dentro de los límites de dosya.",
  "category": "uploading",
  "articleSlug": "download-choose-method",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado localmente el 14/10/2026 con apps/web/src/pages/files.tsx, apps/web/src/lib/archive-download.ts, apps/web/src/lib/archive-download.test.ts, apps/web/src/pages/files.download.test.tsx, apps/api/src/pages/api/files/[id]/download.ts, apps/api/src/pages/api/files/download-archive.ts, apps/api/src/pages/api/files/download-archive.access.unit.test.ts, apps/api/src/pages/api/files/download-archive.get.unit.test.ts, apps/api/src/pages/api/files/download-archive.repo.unit.test.ts, apps/api/src/lib/archive-stream.ts y apps/api/src/lib/archive-stream.unit.test.ts. Se verificaron controles directos y Descargar ZIP, transmisión, máximos de solicitudes divididas, límites del servidor, filtrado silencioso de entradas inaccesibles, respuesta 404 habitual si todas lo son y avisos solo por fallos de lectura del objeto. Se inspeccionó la captura actual del menú de archivo. Se quitó el mapa genérico para no presentarlo como interfaz real. Comprobación puntual el 23/10/2026: en apps/web/src/pages/files.tsx, ver Descargar depende de download_files, mientras apps/api/src/pages/api/files/[id]/download.ts rechaza aparte archivos de solo lectura y otros destinos inaccesibles. Se distingue acción ausente de acción visible rechazada. Se conserva la fecha de revisión completa; sin descarga en producción.",
  "related": [
    "hc-download-files",
    "hc-verify-downloaded-archive",
    "hc-folder-download-troubleshoot",
    "hc-download-clean-up-local-copy"
  ],
  "keywords": [
    "descarga directa de archivo",
    "descargar archivo comprimido ZIP",
    "descargar carpeta de la nube",
    "descarga masiva de la nube",
    "límite de archivo comprimido ZIP",
    "dosya Descargar ZIP"
  ],
  "sourceRevision": 6,
  "sourceHash": "b8c54a2263b0aecba2d37f5146670593141dab3091e6ea5cef09028f583ff954"
}
---
Usa **Descargar** en un archivo si quieres sus bytes y nombre actuales sin archivo comprimido. Para un paquete que conserve la estructura de carpetas, usa la descarga de una carpeta o selecciona varios elementos y pulsa **Descargar ZIP**. Una selección grande puede llegar en varios ZIP.

## Pasos

### Elige el método adecuado

| Qué necesitas | Acción | Qué llega |
| --- | --- | --- |
| Un archivo actual | Abre su menú y elige **Descargar** | El propio archivo con su nombre actual |
| Una carpeta | Abre su menú y elige descargar | Un ZIP con su contenido accesible |
| Varios archivos o carpetas | Marca sus casillas y elige **Descargar ZIP** | Uno o varios archivos comprimidos ZIP por transmisión |
| Una versión anterior | Abre el historial de versiones y descárgala | La versión histórica elegida, fuera de este proceso de Archivos |

Marcar un solo archivo y elegir **Descargar ZIP** también solicita un archivo comprimido. Abre su menú de tres puntos o de clic derecho si quieres el archivo original directamente.

### Antes de descargar

- Abre **Archivos** en el espacio de trabajo que contiene los archivos.
- Confirma que tu rol permita descargar. dosya oculta los controles normales sin `download_files`.
- Revisa el almacenamiento libre del dispositivo y la ubicación de descarga configurada en el navegador.
- Revisa la selección múltiple antes de empezar. El servidor expande una carpeta a sus descendientes descargables: una fila puede representar miles de archivos.
- Conserva los archivos de la nube hasta verificar el resultado local. Descargar crea una copia local sin quitar el elemento almacenado.

### Descarga un archivo directamente

1. Busca el archivo en **Archivos** y verifica espacio de trabajo activo y ruta de navegación.
2. Abre su menú de tres puntos o de clic derecho y busca **Descargar**.
3. Elige **Descargar** para ese archivo concreto.
4. Sigue el guardado del navegador. Puede pedir ubicación o usar su carpeta Downloads configurada.
5. Abre el resultado y compara nombre y tamaño en bytes con el elemento de la nube.

La descarga directa evita extraer un ZIP y es la opción más clara para un archivo. El navegador controla la ubicación local final. dosya no lo guarda en otra carpeta de la nube.

### Descarga una carpeta o selección como ZIP

1. En **Archivos**, marca las filas previstas y confirma el número de elementos del primer nivel de la barra antes de elegir **Descargar ZIP**.
2. Elige **Descargar ZIP**.
3. Para una solicitud de archivo comprimido, dosya indica **El navegador está preparando tu ZIP.**
4. Si debe dividirla, indica **Hay demasiados elementos para un solo archivo. Se descargarán en _N_ archivos ZIP.** Permite descargas múltiples solo si la cantidad coincide con tu acción.
5. Espera cada archivo comprimido anunciado, abre cada ZIP y compara su árbol con la selección.

<figure class="help-screenshot">
  <a href="/screenshots/download-single-action-2026-10-12.webp"><img src="/screenshots/download-single-action-2026-10-12.webp" alt="Menú de fila de Archivos de dosya para annual-report.pdf, con Download visible para descarga directa." width="1160" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>El menú de <strong>annual-report.pdf</strong> ofrece <strong>Descargar</strong>, que devuelve ese archivo. Cierra el menú y marca casillas solo si quieres un paquete ZIP. <a href="/screenshots/download-single-action-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Límites y división de archivos comprimidos

- La web incluye hasta 300 ID seleccionados por solicitud de archivo comprimido.
- Un clic inicia como máximo 20 descargas. Si hacen falta más, la página indica las partes necesarias y pide elegir menos elementos.
- Cada ZIP del servidor admite hasta 10.000 entradas y 5 GiB de datos de origen. Una carpeta puede superar cualquiera al contar sus descendientes.
- Los ZIP se transmiten al navegador. Prepararlos no crea otra copia guardada en tu espacio de trabajo de dosya.
- Las entradas usan modo de almacenamiento sin recomprimir medios. No supongas que el ZIP será mucho menor que sus archivos de origen.

Si falla una parte, reintenta un grupo menor en vez de toda la selección. Una sola carpeta puede superar el límite por archivo comprimido. Ábrela y descarga subcarpetas o grupos de archivos menores.

## Resultado esperado

Para una descarga directa, confirma nombre local, tamaño y aplicación que la abre. Para un archivo comprimido, revisa cada parte ZIP, extráela en una carpeta temporal y compara entradas y rutas con cada elemento previsto que tengas permiso para descargar.

Una entrada de texto **MISSING -** indica que el elemento pasó los filtros de acceso, pero no se pudo leer su objeto del almacenamiento al transmitir el ZIP. Los elementos ocultos, bloqueados o inaccesibles se filtran antes de crear las entradas: pueden faltar en un ZIP correcto sin aviso **MISSING -**. Conserva el archivo comprimido con ese aviso y prueba la descarga directa del archivo nombrado. Contacta con soporte si también falla.

## Solución de problemas

**Descargar no aparece en el menú.** Confirma el permiso de descarga del rol y que estés en la vista actual de Archivos. Ver Descargar no prueba que la solicitud pase los controles de bloqueo, ocultación, rol y antecesoras. Un archivo de solo lectura puede mostrar la acción y rechazar la descarga. Pide al propietario o administrador que revise rol y estado del elemento.

**La solicitud ZIP indica `Too many files to archive at once (max 10000)`.** Divide la carpeta o selección en grupos con menos entradas expandidas.

**El navegador muestra `Archive too large (max 5 GiB)`.** Reduce el total de datos de origen. El límite se aplica a cada solicitud ZIP, no al tamaño comprimido.

**La solicitud devuelve `No items found`.** No quedan elementos descargables tras comprobar el acceso actual o los ID están desactualizados. Verifica espacio de trabajo y selección. Pide al propietario que revise estados ocultos y bloqueos. Una selección totalmente inaccesible suele devolver este 404 sin revelar qué estado la bloqueó.

**Solo llegaron algunos ZIP anunciados.** Revisa el permiso de descargas automáticas y la lista del navegador. Reintenta solo el grupo ausente con menos elementos.

**El ZIP se abre, pero falta un elemento previsto.** Compara las entradas del archivo comprimido con la selección. Un elemento inaccesible puede filtrarse mientras los permitidos crean un ZIP correcto sin aviso **MISSING -**. Si aparece **MISSING -**, indica un fallo de lectura del objeto tras los controles de acceso.

## Guías relacionadas

- [Descarga uno o varios archivos de la nube](/uploading/download-files)
- [Verifica un archivo comprimido descargado](/uploading/verify-downloaded-archive)
- [Resuelve una descarga de carpeta](/uploading/folder-download-troubleshoot)
- [Quita una copia descargada de un ordenador compartido](/uploading/download-clean-up-local-copy)
- [Confirma espacio de trabajo y carpeta de subida](/uploading/upload-confirm-workspace)
