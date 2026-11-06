---
{
  "articleId": "hc-mobile-file-remove-local-copy",
  "locale": "es",
  "revision": 1,
  "title": "Elimina una descarga móvil no deseada con seguridad",
  "summary": "Borra con seguridad los bytes de archivos en la caché móvil, ten en cuenta que el control afecta a toda la caché y distingue este borrado de las copias de Gallery o Files.",
  "category": "files",
  "articleSlug": "mobile-file-remove-local-copy",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente en el código el 14/10/2026 con apps/mobile/app/(tabs)/settings.tsx, apps/mobile/src/files/cacheControl.ts, apps/mobile/src/files/fileCache.ts, apps/mobile/src/files/cachePolicy.ts y apps/mobile/src/upload/store.ts. No se probó en producción; esta revisión está pendiente de publicación.",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "eliminar copia local de archivo móvil",
    "Detalles del manejo de archivos en el móvil",
    "Ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "794c5e7d25f8bb5081604cc28821239a6ec8349698650a75380b509e79e2af25"
}
---
El móvil no ofrece **Remove local copy** por archivo. El control disponible es **Ajustes** → **Almacenamiento** → **Almacenamiento en caché** → **Borrar**, que borra juntas las cachés recuperables de la aplicación.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" alt="Borrado de caché: Almacenamiento en caché, comprobación previa sin filas en cola, en curso, preparadas o con errores que permitan reintentar, Borrar, Caché borrada y verificación en la nube." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Borrado de caché: consulta **Storage used by cache**, completa o resuelve cada fila de subida reintentable, toca **Clear**, confirma **Cache cleared** y vuelve a abrir el archivo en la nube. <a class="workflow-map-full" href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-remove-local-copy-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

No elimina las copias guardadas expresamente en Downloads de Android, tarjeta SD, Files de iOS, Photos o Gallery. Están fuera de la caché privada de dosya y debes eliminarlas en la aplicación del sistema correspondiente.

## Pasos

1. Abre **Ajustes** y busca **Almacenamiento en caché** en **Almacenamiento**.
2. Lee el tamaño medido: incluye miniaturas, archivos abiertos, copias temporales, datos de extracción de Fotos en directo y caché descifrada de Vault.
3. Completa o resuelve cada fila de subida `queued`, `uploading`, preparada o con `error` reintentable antes de borrar. dosya rechaza transferencias activas, pero una fila con error por sí sola no impide la acción.
4. Toca **Borrar** y espera **Caché borrada**; no salgas mientras diga **Borrando…**.
5. Confirma que baje el valor medido; se intenta borrar todo lo posible, pero si el sistema impide eliminar un componente, pueden quedar bytes.
6. Abre de nuevo un archivo sin restricciones de la nube y confirma que se descarga otra vez y que la copia del servidor sigue igual.

### Qué se protege al borrar

Una fila de subida pendiente puede apuntar a la única copia preparada de un archivo enviado desde otra aplicación. Si algún elemento está `queued` o `uploading`, el borrado se detiene con **Hay una subida en curso. Espera a que termine y luego borra la caché.**

La limpieza general recibe las URI de las filas no completadas, pero las limpiezas previas de Fotos en directo, bytes temporales y Vault no usan ese conjunto de conservación. Un archivo de origen preparado o con error reintentable allí puede borrarse aunque su fila siga presente. Completa la subida, quita la fila fallida tras conservar el original en otro sitio o asegúrate de que ninguna fila preparada o con error reintentable dependa de la caché antes de tocar **Borrar**. Cada limpieza intenta borrar lo posible; un fallo no impide los pasos posteriores.

### Qué es irreversible

Las descargas en caché pueden recuperarse del servidor. No cambian el archivo en la nube, comentarios, versiones, enlaces para compartir ni pertenencia al espacio de trabajo. Borrar una copia externa de Files, Downloads o Gallery es independiente y puede ser irreversible según la política de papelera de esa aplicación.

## Resultado esperado

Se borran los bytes temporales y reutilizables de dosya cuando es posible; los archivos en la nube siguen disponibles. Como la comprobación previa no dejó filas preparadas ni con error reintentable dependientes del almacenamiento en caché, no se pierde ningún origen pendiente. Las copias exportadas siguen en sus destinos hasta borrarlas allí.

## Guías relacionadas

- [Explora archivos en el móvil](/files/mobile-browse-files)
- [Descarga un archivo en el móvil](/files/mobile-download-file)
