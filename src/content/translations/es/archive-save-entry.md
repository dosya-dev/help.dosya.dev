---
{
  "articleId": "hc-archive-save-entry",
  "locale": "es",
  "revision": 1,
  "title": "Guarda una entrada de archivo comprimido en dosya",
  "summary": "Guarda una entrada apta de un archivo comprimido como archivo nuevo en dosya. Elige un destino permitido y conoce las reglas de tamaño, permisos, cuota y fallos.",
  "category": "files",
  "articleSlug": "archive-save-entry",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Verificado localmente con apps/web/src/components/archive-viewer/archive-viewer.tsx, apps/web/src/lib/archive-save.ts, apps/api/src/pages/api/files/[id]/archive/save.ts, apps/api/src/lib/files/download-gate.ts y apps/api/src/lib/ingest/register.ts. No se repitieron pruebas en producción.",
  "related": [
    "hc-archive-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "guardar entrada de archivo comprimido",
    "herramientas de archivos comprimidos",
    "Ayuda de dosya",
    "almacenamiento en la nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "d5675d72e65a714ba8a87a4f0ccde5d32ef8f7228c0fba3c6297706594d26c93"
}
---
**Guardar en dosya** extrae una entrada apta del archivo comprimido en el mismo espacio de trabajo como archivo normal en la nube. No quita la entrada del contenedor de origen; si ya existe un archivo con ese nombre, el nuevo recibe un sufijo para evitar el conflicto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" alt="Extrae a la nube desde un archivo comprimido: entrada elegida, selector de destino y archivo guardado en dosya." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elige una entrada verificada, selecciona una carpeta permitida en la nube y confirma el nombre devuelto al guardar. <a class="workflow-map-full" href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-light-href="/screenshots/archive-save-entry-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/archive-save-entry-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Requisitos

El archivo comprimido de origen debe ser visible y superar el mismo control de copia de bytes de las descargas: el bloqueo propio de solo lectura o una carpeta superior bloqueada rechaza la extracción. Esta ruta no exige aparte el permiso `download_files` del rol. Guardar exige **Subir archivos** en el espacio de trabajo. Los miembros confinados a carpetas solo pueden elegir dentro de su carpeta de referencia, nunca la raíz. El destino debe existir, seguir visible y admitir contenido. Los bloqueos completos y las carpetas de copias de seguridad de WordPress bloqueadas rechazan escrituras.

La entrada debe usar STORE o DEFLATE, no tener contraseña y no superar 4 GiB. El plan, la política de tamaño de archivo por credencial, la cuota de almacenamiento restante, la cuota de transferencia de salida y el máximo de transferencias simultáneas pueden imponer límites menores.

## Pasos

1. Abre el archivo comprimido, busca la fila y compara el nombre mostrado y el tamaño sin comprimir con el contenido previsto.
2. Elige el archivo y **Guardar en dosya** en la barra de acciones.
3. En **Guardar en carpeta**, ve a un destino permitido y elige **Guardar aquí**. La raíz solo es válida si tu pertenencia no está confinada a carpetas.
4. Espera a **Guardado en dosya**. Su detalle indica el nombre registrado, incluido cualquier sufijo por conflicto.
5. Abre la carpeta de destino y previsualiza el nuevo elemento. Compara el tamaño devuelto y el contenido con la entrada del archivo comprimido antes de usarlo.

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="Imagen guardada para comparar el archivo extraído en dosya con la vista previa de la entrada elegida." width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Previsualiza el elemento recién guardado para verificar también su contenido tras el registro correcto. <a href="/screenshots/preview-supported-image-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Fallos y recuperación

**You don't have upload permission in this workspace** requiere cambiar el rol. **Destination folder not found** indica que se eliminó, ocultó o dejó de estar disponible la carpeta: vuelve a abrir el selector y elige una ubicación activa. Un destino bloqueado devuelve `folder_locked`. **This entry is larger than 4 GiB. Download the archive to extract it.** no se resuelve eligiendo otra carpeta en la nube.

El servidor verifica la longitud declarada mientras transmite. **This entry's data does not match its declared size; the archive is malformed.** requiere corregir el contenedor de origen. **Could not write the extracted file to storage** indica que no se completó el registro. El servicio intenta borrar el objeto parcial: comprueba el destino antes de reintentar.

Desde la interfaz, guardar una entrada es atómico: una respuesta correcta crea el archivo nuevo y registra una actividad `file_uploaded` con metadatos de extracción. El archivo comprimido de origen sigue intacto. Si borras la copia más tarde, se aplican las reglas normales de papelera y conservación de ese archivo independiente.

Para una carpeta o **Guardar todo en dosya**, tu rol necesita además **Crear carpetas**. El cliente procesa hasta 500 archivos aptos: crea una carpeta contenedora y directorios anidados y guarda entradas en secuencia. Cancelar se detiene antes del archivo siguiente; lo ya creado permanece. Se omiten entradas con contraseña o no compatibles. Los éxitos anteriores no se revierten si falla una entrada posterior.

## Resultado esperado

La entrada aparece como archivo independiente en dosya en la carpeta permitida elegida, con nombre seguro y los bytes declarados. El archivo comprimido y sus versiones no cambian.

## Guías relacionadas

- [Examina archivos comprimidos](/files/archive-preview)
- [Previsualiza archivos](/files/preview-files)
