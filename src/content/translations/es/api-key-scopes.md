---
{
  "articleId": "hc-api-key-scopes",
  "locale": "es",
  "revision": 2,
  "title": "Elige el permiso de lectura, subidas, copia de seguridad o acceso completo para una clave de API",
  "summary": "Elige para tu clave de API Solo lectura, Solo subidas, Copia de seguridad o Acceso completo según las operaciones que necesite el cliente. Después prueba una solicitud permitida y otra fuera de ese ámbito.",
  "category": "developers",
  "articleSlug": "api-key-scopes",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Revisión local del 2026-12-11 frente a apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.backup.unit.test.ts, apps/api/src/lib/access/create-only.ts y apps/api/src/middleware.ts. Estado en producción: el permiso Copia de seguridad y el rechazo de Solo subidas ante subidas con el mismo nombre ya están activos; los ejemplos de esta revisión no se ejecutaron en el servicio real.",
  "related": [
    "hc-api-key",
    "hc-api-key-backup",
    "hc-api-key-folder",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "ámbito de clave de API",
    "clave de lectura",
    "clave de subida",
    "clave de copia de seguridad",
    "acceso completo",
    "privilegios mínimos",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "c3d7b0d96358c5234f7033561264ef4cd66d724726768f3804c8af56b6cda33d"
}
---
Los permisos de dosya son clases de operaciones independientes, no una escala acumulativa. **Solo subidas** no incluye lecturas. **Copia de seguridad** añade lecturas y versiones nuevas, pero nunca permite quitar nada. Activar protocolos nunca añade capacidades que falten.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" alt="Cuatro paneles comparan los cuatro permisos, reservan Acceso completo para eliminar y compartir, prueban una solicitud permitida y comprueban que se rechaza una operación fuera del ámbito." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: Solo lectura, Solo subidas, Copia de seguridad y Acceso completo, Acceso completo reservado para eliminar y compartir, prueba permitida y rechazo fuera del ámbito. <a class="workflow-map-full" href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-12-11.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-12-11-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Modelo de permisos

**Solo lectura** permite listar y descargar. **Solo subidas** gestiona transacciones de subida y crea carpetas de destino, pero no lista los datos existentes ni cambia un archivo que ya esté guardado. **Copia de seguridad** reúne ambas capacidades y además puede añadir una versión nueva a un archivo existente. No puede eliminar, mover a la papelera, cambiar el nombre, mover, copiar ni compartir, ni gestionar miembros, claves o ajustes. **Acceso completo** cubre todas las operaciones que permite el rol del miembro, siempre dentro de las restricciones de la clave.

En REST, GET, HEAD y OPTIONS suelen exigir lectura. Toda ruta `/api/upload/*` y `POST /api/folders` exigen escritura. Las rutas de sincronización que usan `dosya sync` y `dosya upload --skip-existing` (`/api/sync/manifest`, `/api/sync/commit`, `/api/folders/batch` y `/api/sync/chunks/*`) necesitan lectura y escritura a la vez, y solo Copia de seguridad y Acceso completo tienen ambas. Los cambios sin clasificar se rechazan salvo con Acceso completo.

## Pasos

1. Anota los puntos de conexión y métodos exactos del cliente, incluidas solicitudes de verificación o limpieza.
2. Elige **Solo lectura** si solo debe listar o descargar, **Solo subidas** si la tarea solo añade archivos nuevos y se comprueba por otra vía, o **Copia de seguridad** si una tarea desatendida sube archivos, reenvía como versiones los que cambian y revisa ella misma el resultado.
3. Elige **Acceso completo** solo si debe renombrar, mover, compartir, eliminar o administrar el espacio de trabajo.
4. Añade restricciones de protocolo, espacio de trabajo, origen, uso y caducidad. No sustituyen al permiso de la operación.
5. Genera la clave y ejecuta una solicitud prevista cuyo estado y salida prueben la capacidad elegida.
6. Ejecuta una solicitud inocua fuera de esa clase y exige `This credential's scope is '<scope>' and cannot perform METHOD /path`.

## Detalle importante sobre subidas

La tarjeta Solo subidas dice **Añadir archivos nuevos. No permite leer ni eliminar lo que ya hay.** Si una subida apunta a un archivo activo, por su ID o por un nombre que ya existe en la carpeta, se rechaza con `This API key can only upload new files; it cannot replace an existing file.` Un archivo en la papelera no cuenta, así que en ese caso la subida crea un archivo nuevo a su lado.

La tarjeta Copia de seguridad dice **Leer, subir y añadir versiones nuevas. No permite eliminar, cambiar el nombre, mover ni compartir.** Con una clave Copia de seguridad, esa misma subida se convierte en una versión nueva y los bytes anteriores quedan en el historial de versiones del archivo. Cada espacio de trabajo conserva un número limitado de versiones por archivo: si vuelves a subir muchas veces el mismo archivo, su versión más antigua acaba saliendo del historial.

El acceso efectivo combina el permiso, el protocolo elegido, el alcance del espacio de trabajo o carpeta, el rol actual, las condiciones IP y horarias, los límites de uso, las reglas del plan y los bloqueos. Deben cumplirse todos. Acceso completo no omite ninguno.

No puedes editar claves creadas. Para reducir o ampliar el acceso de una credencial de producción, duplica los ajustes disponibles, genera otro secreto, migra el cliente y revoca la clave anterior tras validarlo.

## Resultado esperado

La clave ejecuta la clase de operaciones necesaria, la solicitud fuera de ese ámbito recibe el rechazo exacto y ninguna restricción se confunde con un permiso adicional.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-12-11.webp"><img src="/screenshots/api-key-permission-2026-12-11.webp" alt="Paso de permisos de una clave de API de dosya con Solo lectura, Solo subidas, Copia de seguridad y Acceso completo para una credencial con los mínimos privilegios." width="580" height="737" loading="lazy" decoding="async" /></a><figcaption>Elige el permiso más limitado y prueba ambos lados de su límite. <a href="/screenshots/api-key-permission-2026-12-11.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guías relacionadas

- [Crea y gestiona una clave de API](/developers/api-key)
- [Crea una clave de API para copias de seguridad](/developers/api-key-backup)
- [Restringe una clave a una carpeta](/developers/api-key-folder-access)
- [Limita los protocolos](/developers/api-key-protocols)
