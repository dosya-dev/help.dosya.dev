---
{
  "articleId": "hc-webdav-lock-permission-errors",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve errores de bloqueo y permisos de WebDAV",
  "summary": "Distingue rechazos de permisos 403, conflictos de condición previa 412 y bloqueos de contenido 423 en WebDAV. Reintenta solo tras corregir la causa indicada.",
  "category": "integrations",
  "articleSlug": "webdav-lock-permission-errors",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/api/src/pages/webdav/[...path].ts, apps/api/src/lib/webdav/methods/lock.ts, apps/api/src/lib/webdav/methods/put.ts, apps/api/src/lib/webdav/methods/move.ts, apps/api/src/lib/webdav/methods/delete.ts, apps/api/src/lib/webdav/views.ts y apps/api/src/lib/backup-lock.ts. No se reprodujeron errores de producción.",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "errores de bloqueo y permisos de WebDAV",
    "operaciones de unidad montada WebDAV",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "cc1446f51263da4e44e70b09e7d258148574cd48a5e7964e5aa68f8ef95dcff7"
}
---
Los clientes WebDAV suelen agrupar respuestas distintas en «permiso denegado» o «archivo bloqueado». Conserva estado y cuerpo HTTP antes de cambiar credenciales. dosya usa 403 para autorización o políticas, 412 para una condición previa de estado incumplida, 423 para contenido protegido y 429 para límite de solicitudes o uso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" alt="Cuatro pasos: registra el estado WebDAV, corrige el permiso indicado por 403, resuelve el conflicto de condición previa 412 y elimina el bloqueo del producto señalado por 423." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: registra el estado WebDAV, corrige el permiso indicado por 403, resuelve el conflicto de condición previa 412 y elimina el bloqueo del producto señalado por 423. <a class="workflow-map-full" href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-lock-permission-errors-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

dosya anuncia bloqueos WebDAV de clase 2 por compatibilidad. Un LOCK normal recibe un token opaco que caduca en una hora. No es un bloqueo persistente del contenido de dosya. Los 423 reales vienen de protección de archivos o carpetas, bloqueo de un antecesor, destino de Vault sellado o copia de seguridad de WordPress bloqueada.

## Pasos

1. Detén reintentos automáticos y anota verbo, ruta de origen y destino, estado HTTP, respuesta, hora y versión del cliente. Quita cabeceras de autorización y secretos `dos_…` antes de guardar registros.
2. Para 403, lee el cuerpo. Ámbito de clave, protocolo WebDAV, condiciones de IP u horario de clave/rol, espacio de trabajo fijado, pertenencia, permiso WebDAV del rol, permiso de acción, vista inteligente de destino, política de extensiones y carpeta de referencia requieren soluciones distintas.
3. Para 412 **Precondition Failed**, actualiza el destino y compáralo con el elemento local. `If-Match` impide sobrescribir si cambió el ETag. `If-None-Match: *` o `Overwrite: F` impiden reemplazar un nombre ya existente.
4. Para 423 **Locked**, revisa el destino y todos sus antecesores en dosya. Desbloquea desde el control de archivo, carpeta, Vault o copia de seguridad correspondiente. Repetir WebDAV UNLOCK no evita un bloqueo del producto.
5. Para 429, pausa trabajos simultáneos y respeta `Retry-After`. dosya limita a 1.200 solicitudes/minuto por IP y 600 por usuario, además de los límites explícitos de uso de clave o rol.
6. Tras corregir la causa, reintenta una operación no destructiva y actualiza la carpeta contenedora. Si persiste el estado, guarda las pruebas y pide ayuda sin ampliar permisos ajenos al problema.

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Página general WebDAV de dosya con las fases Get API Key, Connect y Browse del proceso de montaje." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Página general WebDAV de dosya con las fases Get API Key, Connect y Browse del proceso de montaje. <a href="/screenshots/developer-webdav-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Una clave de solo lectura devuelve 403 antes de escribir. MOVE exige ámbito completo y permiso para renombrar si cambia el nombre, subir si cambia el padre y borrar si sobrescribe un destino existente. Un origen o destino bloqueado devuelve 423. Un destino cambiado a la vez puede devolver 409 con un mensaje de reintento en vez de 412.

No empieces borrando y recreando el montaje. Puedes perder detalles de estado útiles y no cambiarás el rol, bloqueo, ámbito de clave ni condición previa del contenido en el servidor.

## Resultado esperado

Solo reintentas tras corregir la causa específica: 403 después de reparar permisos o política, 412 tras comprobar el estado actualizado, 423 tras un desbloqueo autorizado o 429 tras la espera. No amplías límites de acceso solo para silenciar el mensaje.

## Guías relacionadas

- [Conecta por WebDAV](/integrations/webdav)
- [Conecta dosya a Cyberduck](/integrations/webdav-cyberduck)
