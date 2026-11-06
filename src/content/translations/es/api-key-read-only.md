---
{
  "articleId": "hc-api-key-read-only",
  "locale": "es",
  "revision": 1,
  "title": "Crea una clave de API de dosya de solo lectura",
  "summary": "Crea una clave de API de solo lectura para listar y descargar, aplica restricciones de alcance compatibles y verifica que el ámbito rechace un intento de crear una carpeta.",
  "category": "developers",
  "articleSlug": "api-key-read-only",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 2026-10-15 frente a apps/web/src/lib/api-keys.ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/access/rest-scope.unit.test.ts, apps/api/src/middleware.ts, apps/api/src/pages/api/folders/index.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/kv-cache.ts y apps/api/src/lib/kv-defer.ts. Estado en producción: aún no se han repetido en una sesión real las comprobaciones del ámbito de solo lectura para este texto.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "clave de API de solo lectura",
    "operaciones con claves de API",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "328b8e18f42dcf48c5fc238c0f68263bf231a265789ae2b637de36483639e4ec"
}
---
Una credencial **Solo lectura** permite listar y descargar, pero no abrir transacciones de subida ni cambiar datos guardados. Úsala para informes, lecturas de copias de seguridad o inventarios.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-read-only-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-read-only-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" alt="Cuatro paneles: Solo lectura, clave REST limitada a un espacio de trabajo, GET de archivos correcto y 403 por ámbito al hacer POST de carpetas." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: Solo lectura, clave REST limitada a un espacio de trabajo, GET de archivos correcto y 403 por ámbito al hacer POST de carpetas. <a class="workflow-map-full" href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-read-only-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-read-only-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Configura un alcance compatible

La tarjeta de permisos dice **Listar y descargar. No permite subir, mover ni eliminar nada.** Para un cliente REST, elige **API REST** y, si quieres, fija un espacio de trabajo. No configures una carpeta de referencia para REST: las credenciales ancladas solo funcionan por WebDAV o S3.

El rol actual sigue necesitando `access_files`. Los recursos ocultos o bloqueados conservan sus controles habituales.

## Pasos

1. Abre **Perfil → Claves API**, elige **Crear clave API** y pon un nombre distintivo al cliente de informes o descargas.
2. Elige **Solo lectura** en **¿Qué puede hacer?** y abre **Restricciones y caducidad**.
3. Permite **API REST**, fija el espacio de trabajo previsto si puedes y configura restricciones de origen, uso o caducidad adecuadas para la tarea.
4. Pulsa **Generar clave**, copia el secreto una vez y guárdalo en el sistema de credenciales del cliente.
5. Prueba lo permitido con `GET /api/files?workspace_id=wks_…` y confirma que la respuesta contiene el listado esperado.
6. Prueba lo prohibido con un `POST /api/folders` de prueba desechable. Comprueba que devuelva un 403 por ámbito y confirma que no se haya creado ninguna carpeta.

## Límite del ámbito

REST considera GET, HEAD y OPTIONS operaciones de lectura. Las rutas POST documentadas de descarga masiva también son lecturas: devuelven bytes existentes. Los puntos de conexión de subida y `POST /api/folders` exigen escritura. Renombrar, mover, compartir y eliminar suelen exigir **Acceso completo**.

La solicitud de carpeta rechazada devuelve `This credential's scope is 'read' and cannot perform POST /api/folders`. Otro 403 puede deberse a reglas de protocolo, espacio fijado, rol o bloqueo. Diagnostícalo por separado.

Revocar elimina definitivamente la fila y programa la invalidación de cachés REST/S3. La autenticación en caché puede seguir siendo válida hasta cinco minutos. Detén el cliente y verifica el rechazo del secreto retirado antes de dar por cerrado el acceso. Conserva una credencial de lectura en producción solo cuando funcione la acción prevista de listado o descarga y se rechacen los cambios.

## Resultado esperado

La credencial devuelve metadatos o descargas permitidos. La prueba inocua de creación se rechaza antes de cambiar datos y se mantiene el límite del espacio de trabajo.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referencia para crear una clave de solo lectura: página general de la API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia para crear una clave de solo lectura: página general de la API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guías relacionadas

- [Crea una clave de API](/developers/api-key)
- [Elige ámbitos de la clave](/developers/api-key-scopes)
