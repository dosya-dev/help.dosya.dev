---
{
  "articleId": "hc-api-key-last-used",
  "locale": "es",
  "revision": 1,
  "title": "Revisa cuándo se usó por última vez una clave de API de dosya",
  "summary": "Usa Último uso de la tabla de claves de API como indicio aproximado de actividad. Contrástalo con el cliente responsable y revoca solo tras confirmar que la clave ya no se usa.",
  "category": "developers",
  "articleSlug": "api-key-last-used",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 2026-10-15 frente a apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/api/src/middleware.ts, apps/api/src/pages/webdav/[...path].ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/usage-throttle.ts y apps/api/src/lib/usage-throttle.unit.test.ts. Estado en producción: aún no se ha medido en una sesión real el retraso de Último uso para esta revisión.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "último uso de clave de API",
    "operaciones con claves de API",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "7c97946f6aeb8e9c69e6097af6f57aaeffb802807d6c82ac915f5128ce3ba9a7"
}
---
La columna **Último uso** ayuda a revisar las credenciales. Es un indicio de actividad con retraso: no audita cada solicitud ni prueba que se haya retirado un cliente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" alt="Cuatro paneles: fila exacta de la clave, configuración expandida, Último uso aproximado contrastado con el cliente y revocación tras un periodo sin actividad." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: fila exacta de la clave, configuración expandida, Último uso aproximado contrastado con el cliente y revocación tras un periodo sin actividad. <a class="workflow-map-full" href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-last-used-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-last-used-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué muestra la tabla

Abre **Perfil → Claves API**. Cada fila muestra **Nombre**, **Permiso**, **Protocolos**, **Alcance** y **Último uso**. Al expandirla, verás **Creado**, **Caduca**, **Lista de IP permitidas**, **Horario activo** y una huella parcial de la clave.

`Nunca` indica que el servidor no tiene un valor `last_used_at`. El resumen marca la clave como **sin usar desde hace más de 90 días** si su último uso registrado supera los 90 días. Para credenciales nunca usadas, compara `created_at`.

## Pasos

1. Busca por nombre o prefijo parcialmente oculto y expande la fila correcta. No juzgues una credencial de nombre parecido.
2. Compara **Permiso**, **Protocolos**, **Alcance**, **Creado**, **Caduca** y las restricciones con el inventario de clientes de su responsable.
3. Toma **Último uso** como fecha aproximada y anota si aparece el indicador de más de 90 días sin uso.
4. Revisa los registros de la integración y **Estadísticas** de claves de API de dosya para localizar llamadas recientes esperadas. No copies el secreto en diagnósticos.
5. Desactiva o sustituye primero la credencial en el cliente y observa un periodo sin actividad adecuado para tareas programadas o poco frecuentes.
6. Elige **Revocar** solo tras identificar al responsable, acepta el aviso irreversible y vigila rechazos inesperados en el cliente.

## Por qué puede tardar en actualizarse

REST, SFTP, WebDAV y S3 actualizan `last_used_at` en segundo plano, sin garantía. SFTP llega al middleware REST como solicitud de pasarela clasificada: su tráfico aceptado actualiza el mismo campo. Se escribe como máximo una vez por clave cada 15 minutos en cada entorno aislado de ejecución activo. Una solicitud puede funcionar sin cambiar el valor mostrado de inmediato. Cada entorno tiene su propio intervalo.

Usa **Estadísticas** o pruebas de la aplicación si necesitas el historial exacto de solicitudes. **Último uso** ayuda a elegir claves que revisar, no a demostrar la ausencia de actividad.

## Resultado esperado

Cada clave sin uso reciente o inesperada tiene un responsable identificado y pruebas del cliente. Solo se revocan filas de integraciones confirmadas como inactivas o migradas a otra credencial.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referencia para revisar el último uso de claves: página general de la API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia para revisar el último uso de claves: página general de la API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guías relacionadas

- [Crea una clave de API](/developers/api-key)
- [Elige ámbitos de la clave](/developers/api-key-scopes)
