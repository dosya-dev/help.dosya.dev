---
{
  "articleId": "hc-file-move-back",
  "locale": "es",
  "revision": 1,
  "title": "Recupera un archivo movido a la carpeta equivocada",
  "summary": "Devuelve un archivo a su carpeta original si aún existe, es accesible y no hay conflictos de nombre. Confirma que haya un solo elemento.",
  "category": "files",
  "articleSlug": "file-move-back",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado con apps/web/src/pages/files.tsx, apps/web/src/components/folder-picker-dialog.tsx y apps/api/src/pages/api/files/[id]/move.ts el 2026-10-14. No se movió en producción.",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "devolver archivo a carpeta",
    "precauciones para mover y copiar archivos",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "c70099ddaf7687a826631d6e416f8fa4be03e6d8829a9430f3449e801693ddf9"
}
---
No hay opción de deshacer automáticamente ni historial de movimientos. Solo puedes devolver el archivo si conoces la carpeta anterior y sigue siendo un destino válido.

<figure class="help-screenshot"><a href="/screenshots/file-move-back-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-back-help-workflow-2026-10-14.webp" alt="Cuatro pasos: comprobar la ubicación actual del archivo, Mover, elegir la carpeta original y confirmar el regreso sin duplicarlo." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>El mapa muestra cómo devolver manualmente un archivo a su ubicación anterior. <a href="/screenshots/file-move-back-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Qué se conserva al volver.** Se mantienen el ID, los bytes, las versiones y el almacenamiento; cambia de nuevo la referencia de carpeta. Los comentarios y los enlaces basados en el ID siguen asociados al mismo archivo.

## Pasos

1. Identifica la carpeta original mediante un registro fiable o con ayuda de un compañero. **Información**, la ruta de navegación y los detalles muestran la ubicación actual, no un historial.
2. En **Archivos**, abre el menú y elige **Mover a…**.
3. En **Mover a carpeta**, usa **Buscar carpetas…**, el árbol o **Raíz** para elegir la carpeta antigua. La búsqueda se inicia unos 250 ms después de escribir.
4. Verifica el nombre y la ruta superior y pulsa **Mover**. El aviso de éxito es **Movido — Se ha movido el archivo.**
5. En la carpeta original, confirma que haya un único archivo con el nombre y el ID previstos. Vuelve a la carpeta intermedia y comprueba que ya no esté allí.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Mover a carpeta con Raíz, árbol, Buscar carpetas, Nueva carpeta en Projects, Cancelar y Mover." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>La captura muestra los controles para seleccionar la carpeta anterior y devolver el archivo manualmente. <a href="/screenshots/move-file-picker-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

**Cuándo se rechaza el regreso.** El destino debe existir en el mismo espacio de trabajo, ser visible y estar desbloqueado. Necesitas `upload_files`; si hay restricciones, el origen y el destino deben estar dentro de la carpeta de referencia permitida al miembro. Un nombre repetido devuelve `A file with this name already exists in the target folder`; la carpeta actual, `File is already in this folder`. La web lo resume con **No se pudo mover — No se pudo mover el archivo.**

**Contenido protegido.** Un bloqueo del archivo de origen o de una carpeta superior impide la acción. No puedes mover archivos hacia una copia de seguridad activa de WordPress ni desde ella mientras siga protegida. Usa Copiar solo si aceptas crear un segundo archivo y ocupar más almacenamiento.

## Resultado esperado

El ID del archivo aparece una sola vez en la carpeta original y no aparece en la intermedia. Se conservan los bytes, las versiones, los comentarios y el almacenamiento.

## Guías relacionadas

- [Usa los controles generales para mover y renombrar](/files/move-and-rename)
- [Copia para dos elementos independientes](/files/copy-file)
