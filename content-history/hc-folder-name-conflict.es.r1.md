---
{
  "articleId": "hc-folder-name-conflict",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve un conflicto de nombre de carpeta",
  "summary": "Resuelve conflictos al crear, renombrar, mover o restaurar con nombres únicos y entiende los sufijos automáticos al recuperar carpetas.",
  "category": "files",
  "articleSlug": "folder-name-conflict",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente con apps/api/src/pages/api/folders/index.ts, apps/api/src/pages/api/folders/[id]/rename.ts, apps/api/src/pages/api/folders/[id]/move.ts, apps/api/src/pages/api/folders/[id]/index.ts, apps/api/migrations/0068_folders_unique_root.sql, apps/api/src/lib/repo/repo-d1/folders.ts, apps/api/src/lib/workspace-do/schema/002_tree.ts, apps/api/src/lib/workspace-do/repo/folders.ts, apps/api/src/lib/folder-trash.ts y pruebas de conflictos. No se probó comportamiento de producción al actualizar documentación.",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "conflicto de nombre de carpeta",
    "gestión de carpetas",
    "ayuda de dosya",
    "almacenamiento en nube",
    "gestión de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "c45809f9d106ba61be942a9ad5bace1ae20c453e3c3f4e1a59c44ecd682cdfbb"
}
---
Solo se permite una carpeta activa con un nombre bajo el mismo padre. Crear, renombrar, mover y restaurar resuelven colisiones de distinta forma: depende de qué acción dio el mensaje.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" alt="Decisiones de conflictos de carpeta al crear, renombrar, mover y restaurar desde Eliminado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Crear reutiliza ruta; renombrar y mover rechazan colisión; restaurar elige nombre numerado libre. <a class="workflow-map-full" href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-light-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/folder-name-conflict-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Compara la ruta completa: nombres iguales se permiten bajo distintos padres.
- Se recortan espacios; máximo 100 caracteres. No admite `.`, `..`, `/`, `\` ni controles.
- Crear admite ruta de hasta 500 caracteres; barras normales e inversas separan carpetas, no forman parte del nombre.
- La comparación de carpetas hermanas en el servidor usa `BINARY` de SQLite, sensible a mayúsculas. `Foo` y `foo` son distintos: comprueba también mayúsculas al buscar conflicto.

## Pasos

1. Identifica la acción y la regla:
   - **Crear carpeta:** una ruta existente funciona y devuelve la carpeta final existente. `created_count` puede ser cero; no duplica.
   - **Renombrar:** rechaza con **A folder with this name already exists in this folder**.
   - **Mover a carpeta:** deja el origen intacto y da **A folder with this name already exists in the target folder**.
   - **Restaurar:** usa el nombre original, luego `name (2)`, `name (3)` hasta `name (99)`; una colisión excepcional mayor usa sufijo de fecha/hora.
2. Ante rechazo al mover o renombrar, abre la carpeta superior de destino y decide cuál conserva el nombre.
3. Renombra una carpeta con valor único significativo. No uses barras provisionales: renombrar solo admite un tramo.
4. Repite mover o renombrar y actualiza padre.
5. Tras restaurar, lee el nombre real en aviso **Restaurado** y búscalo con ese nombre.

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Selector de destino con nombres de carpeta visibles antes de resolver colisión bajo el mismo padre." width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>Inspecciona el destino antes de renombrar: otra carpeta homónima en otro lugar no causa conflicto. <a href="/screenshots/move-file-picker-2026-10-12.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Cada nombre tiene una fila activa bajo el padre. Rechazar mover o renombrar no cambia nada. Crear una ruta existente conserva la carpeta y el contenido. Restaurar conserva la rama recuperada; solo la raíz recibe un nombre libre entre hermanos.

## Solución de problemas

- **Crear dice que existe tras solicitud simultánea.** Una carrera rara da **A folder named “…” already exists here**. Actualiza y, si existe la ruta, ábrela sin volver a crear.
- **Rechaza nombre antes de comparar.** Sigue **El nombre es obligatorio**, **El nombre supera 100 caracteres.**, **El nombre contiene caracteres no válidos.** o equivalentes de creación con tramo concreto.
- **Mover falla tras renombrar destino.** Comprueba que el origen no entre en sí mismo o descendiente y actualiza el árbol del selector.
- **Restauró en raíz del espacio de trabajo.** El padre aún está eliminado o ya no existe. Restáuralo o créalo y mueve la carpeta recuperada allí.

## Guías relacionadas

- [Organiza archivos](/files/organize-files)
- [Mueve y renombra archivos](/files/move-and-rename)
