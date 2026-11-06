---
{
  "articleId": "hc-api-file-not-found-vs-forbidden",
  "locale": "es",
  "revision": 1,
  "title": "Distingue archivos no disponibles y accesos denegados en la API",
  "summary": "Interpreta respuestas 404 y 403 de archivos sin probar IDs ajenos, revelar un recurso oculto ni confundir un fallo de permisos con una eliminación.",
  "category": "developers",
  "articleSlug": "api-file-not-found-vs-forbidden",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 15/10/2026 frente a apps/api/src/pages/api/files/[id]/index.ts, apps/api/src/lib/access/files-page.ts, apps/api/src/pages/api/files/[id]/member-anchor.homes.unit.test.ts y apps/api/src/pages/api/files/[id]/index.folder-lock.unit.test.ts. Estado en producción: aún no se han muestreado respuestas reales 403 y 404 tras esta reescritura.",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "archivo no encontrado y acceso denegado por API",
    "flujos de lectura de API REST",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "eab50dc87cb42cb262889c26d57944a7226a13e5a4076d380c027114499e1c3b"
}
---
Una solicitud de archivo puede devolver 404 para evitar revelar un recurso. El estado por sí solo no prueba que se haya eliminado. Diagnostica solo IDs que tu integración ya haya recibido legítimamente.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14.webp" alt="Cuatro paneles: parte de un ID de archivo fiable, revisa clave y espacio de trabajo, conserva el cuerpo exacto 403 o 404 y resuelve sin probar otros IDs." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: parte de un ID de archivo fiable, revisa clave y espacio de trabajo, conserva el cuerpo exacto 403 o 404 y resuelve sin probar otros IDs. <a class="workflow-map-full" href="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-file-not-found-vs-forbidden-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Qué puede significar cada respuesta

En `GET /api/files/:id`, 404 `File not found` cubre un ID desconocido o irresoluble, un archivo oculto a quien solicita y una clave de sitio WordPress dirigida fuera de su carpeta. Esa respuesta común evita revelar que existe.

Un archivo localizado puede devolver 403 `Access denied` si falta pertenencia a su espacio de trabajo. Otros cuerpos 403 precisan la causa: `You don't have access to the files page`, `This file is outside the folder you're confined to`, un resultado estructurado `folder_locked`, un espacio de trabajo fijado distinto o rechazo por ámbito o protocolo de la clave de API.

## Pasos

1. Parte de un ID de archivo ya devuelto a la misma integración y anota el espacio de trabajo, carpeta e identidad de clave esperados.
2. Confirma que la credencial está completa, sin caducar, permitida en API REST y sin carpeta de referencia.
3. Compara su espacio de trabajo fijado con el del archivo conocido y comprueba que el miembro actual siga perteneciendo a él.
4. Solicita `GET /api/files/:id`. Conserva estado exacto y cuerpo de error sin datos sensibles, en vez de reducir ambos a «no encontrado».
5. Ante 403, resuelve la regla indicada de ámbito, protocolo, espacio fijado, rol, restricción o bloqueo. Ante 404, consulta el estado fiable de la aplicación y la interfaz de dosya en vez de probar IDs contiguos.
6. Reintenta el ID conocido solo tras corregir la condición. Si persiste un 404 que protege la privacidad, trata el recurso como no disponible para quien solicita.

## Comportamiento seguro del cliente

No enumeres valores `file_…` adivinados para distinguir casos. Un archivo oculto se comporta deliberadamente como ausente. Una clave de API normal anclada a una carpeta se rechaza antes de este gestor en todas las solicitudes REST de archivos, aunque la carpeta contenga el archivo. Usa WebDAV o S3 para ese diseño de credencial.

La respuesta estructurada de bloqueo es HTTP 403 con `error:"folder_locked"`, su `folder_id` y `lock_mode:"full_lock"`. Da a quien tiene acceso legítimo información para seguir el flujo de desbloqueo. Un archivo oculto sigue devolviendo 404.

## Resultado esperado

El cliente protege la privacidad al tratar 404 como no disponible, muestra causas precisas de 403 a un operador autorizado y nunca usa IDs ajenos para deducir si existen datos privados.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referencia sobre archivos no disponibles y accesos denegados: página general de API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia sobre archivos no disponibles y accesos denegados: página general de API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guías relacionadas

- [Lista archivos con la API](/developers/api-list-files)
- [Gestiona errores de API](/developers/api-errors-pagination)
