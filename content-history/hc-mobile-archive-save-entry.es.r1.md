---
{
  "articleId": "hc-mobile-archive-save-entry",
  "locale": "es",
  "revision": 1,
  "title": "Guarda una entrada de archivo comprimido en el móvil",
  "summary": "Guarda una entrada compatible del archivo comprimido en dosya móvil. Elige un destino permitido y conoce el límite de 4 GiB, los conflictos de nombre, los permisos y la cuota.",
  "category": "files",
  "articleSlug": "mobile-archive-save-entry",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/app/file/[id]/archive.tsx, apps/mobile/app/pick-archive-destination.tsx, apps/mobile/src/archive/archiveSave.ts y apps/api/src/pages/api/files/[id]/archive/save.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "guardar entrada de archivo comprimido en el móvil",
    "Herramientas de archivos en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "8fc48fc96e9663d44e2eda6ef4880ee257f007520a5c62a603fe8a0481488523"
}
---
dosya móvil guarda una entrada de un ZIP, ISO o IMG almacenado como archivo nuevo en la nube. El archivo comprimido no cambia y el extraído consume almacenamiento en el espacio de trabajo de destino.

<figure class="help-screenshot"><a href="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp" alt="Flujo oscuro de cuatro pasos: entrada del archivo comprimido, selección de Guardar, elección del destino, comprobación del resultado y actualización." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El flujo abre un archivo comprimido en el móvil, selecciona una entrada, elige un destino, la guarda y vuelve a abrir el resultado. <a href="/screenshots/mobile-archive-save-entry-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Requisitos y acceso**

La entrada debe usar STORE o DEFLATE y no estar cifrada. Su tamaño sin comprimir no puede superar 4 GiB. Necesitas permiso de subida en el destino y acceso a los bytes del archivo comprimido de origen según las reglas de vista previa. Un origen bloqueado o de solo lectura puede impedir la extracción aunque el punto de conexión no exija aparte permiso de descarga.

## Pasos

1. Abre el archivo comprimido en dosya móvil y ve a la entrada. Las filas con contraseña indican **Esta entrada está protegida con contraseña y no se puede abrir.** La compresión no compatible indica **Esta entrada usa un método de compresión que la aplicación no admite.**
2. Abre la acción **Guardar _filename_ en dosya**. El destino se titula **Guardar en…** e indica **Guardando _filename_ de archive**.
3. Elige una carpeta donde puedas subir. El guardado puede rechazarse por bloqueo completo, límite de la carpeta de referencia asignada, falta de permiso de subida, política de tamaño o almacenamiento insuficiente.
4. Elige **Guardar aquí** y espera a ver **Se ha guardado _name_ en dosya**. Los conflictos de nombre reciben un sufijo numérico seguro en vez de sobrescribir el archivo existente.
5. Abre el archivo nuevo en el destino y compara el nombre y los bytes con la entrada del archivo comprimido.


**Fallos y recuperación**

La API puede devolver **This entry is larger than 4 GiB. Download the archive to extract it.**, **No such entry in this archive.**, **This entry's data does not match its declared size; the archive is malformed.** o **Could not write the extracted file to storage**. Corrige el problema indicado de destino, acceso, cuota o archivo comprimido y reintenta.

Guardar una carpeta es otra operación con varias entradas y un límite de 500 archivos aptos. Cancelar o un fallo posterior puede dejar archivos anteriores guardados. Un fallo de una entrada no debería crear un registro de destino utilizable. Borrar el archivo extraído después no quita su entrada del archivo comprimido de origen.

## Resultado esperado

Una entrada apta se transmite a la carpeta elegida como archivo aparte en dosya, recibe un nombre sin conflictos si hace falta y deja el archivo comprimido de origen intacto.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Revisa duplicados](/files/review-duplicates)
