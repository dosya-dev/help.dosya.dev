---
{
  "articleId": "hc-api-key-scopes",
  "locale": "es",
  "revision": 1,
  "title": "Elige el permiso de lectura, subidas o acceso completo para una clave de API",
  "summary": "Elige para tu clave de API Solo lectura, Solo subidas o Acceso completo según la operación necesaria. Después prueba una solicitud permitida y otra fuera de ese ámbito.",
  "category": "developers",
  "articleSlug": "api-key-scopes",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 2026-10-15 frente a apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.unit.test.ts y apps/api/src/middleware.ts. Estado en producción: los ejemplos revisados de permisos aún no se han verificado en el servicio real.",
  "related": [
    "hc-api-key",
    "hc-api-key-folder",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "ámbito de clave de API",
    "clave de lectura",
    "clave de subida",
    "acceso completo",
    "privilegios mínimos",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "acbb72215dd340b24f9550bce9dce558fc301893ceddf207175b545fbf7f1bd5"
}
---
Los permisos de dosya son clases de operaciones independientes, no una escala acumulativa. **Solo subidas** no incluye lecturas. Activar protocolos nunca añade capacidades que falten.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" alt="Cuatro paneles: Solo lectura, Solo subidas y Acceso completo, métodos del cliente por clase, prueba permitida y rechazo fuera del ámbito." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: Solo lectura, Solo subidas y Acceso completo, métodos del cliente por clase, prueba permitida y rechazo fuera del ámbito. <a class="workflow-map-full" href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-key-scopes-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-key-scopes-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Modelo de permisos

**Solo lectura** permite listar y descargar. **Solo subidas** gestiona transacciones de subida y crea carpetas de destino, pero no lista ni elimina datos existentes. **Acceso completo** permite leer, subir, mover, eliminar y realizar otros cambios administrativos, siempre dentro del rol y las restricciones del miembro.

En REST, GET, HEAD y OPTIONS suelen exigir lectura. Toda ruta `/api/upload/*` y `POST /api/folders` exigen escritura. Los cambios sin clasificar se rechazan salvo con Acceso completo.

## Pasos

1. Anota los puntos de conexión y métodos exactos del cliente, incluidas solicitudes de verificación o limpieza.
2. Elige **Solo lectura** si solo debe listar o descargar, o **Solo subidas** si solo recibe archivos y puede comprobarlos por otra vía.
3. Elige **Acceso completo** solo si debe renombrar, mover, compartir, eliminar o combinar lecturas con escrituras restringidas.
4. Añade restricciones de protocolo, espacio de trabajo, origen, uso y caducidad. No sustituyen al permiso de la operación.
5. Genera la clave y ejecuta una solicitud prevista cuyo estado y salida prueben la capacidad elegida.
6. Ejecuta una solicitud inocua fuera de esa clase y exige `This credential's scope is '<scope>' and cannot perform METHOD /path`.

## Detalle importante sobre subidas

La tarjeta Solo subidas dice **Añadir archivos nuevos. No permite leer ni eliminar lo que ya hay.** En el punto de conexión de subida, un destino activo del mismo nombre puede recibir una versión nueva. Usa un nombre único si la integración nunca debe alterar el historial de versiones de un archivo existente.

El acceso efectivo combina el permiso, el protocolo elegido, el alcance del espacio de trabajo o carpeta, el rol actual, las condiciones IP y horarias, los límites de uso, las reglas del plan y los bloqueos. Deben cumplirse todos. Acceso completo no omite ninguno.

No puedes editar claves creadas. Para reducir o ampliar el acceso de una credencial de producción, duplica los ajustes disponibles, genera otro secreto, migra el cliente y revoca la clave anterior tras validarlo.

## Resultado esperado

La clave ejecuta la clase de operaciones necesaria, la solicitud fuera de ese ámbito recibe el rechazo exacto y ninguna restricción se confunde con un permiso adicional.

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-10-10.webp"><img src="/screenshots/api-key-permission-2026-10-10.webp" alt="Permisos de claves de API de dosya: lectura, subidas y acceso completo para una credencial con los mínimos privilegios." width="582" height="666" loading="lazy" decoding="async" /></a><figcaption>Elige el permiso más limitado y prueba ambos lados de su límite. <a href="/screenshots/api-key-permission-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guías relacionadas

- [Crea y gestiona una clave de API](/developers/api-key)
- [Restringe una clave a una carpeta](/developers/api-key-folder-access)
- [Limita los protocolos](/developers/api-key-protocols)
