---
{
  "articleId": "hc-rotate-protocol-key",
  "locale": "es",
  "revision": 1,
  "title": "Renueva una credencial de protocolo de forma segura",
  "summary": "Duplica las restricciones de una clave de protocolo, prueba el nuevo secreto donde se usará, migra todos los clientes y revoca la clave antigua de forma segura.",
  "category": "integrations",
  "articleSlug": "rotate-protocol-key",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local de «Renueva una credencial de protocolo de forma segura» frente a la implementación publicada el 14/10/2026: `apps/web/src/components/api-keys/api-keys-section.tsx`, `apps/web/src/components/api-keys/create-key-dialog.tsx`, `apps/web/src/lib/api-keys.ts`, `apps/api/src/pages/api/me/api-keys/[id].ts`. La interfaz de producción sigue enrutada por `apps/web/src/router.tsx` y los manejadores API correspondientes; no se describe comportamiento sin publicar. Corrección puntual de caché de revocación contrastada el 22/10/2026 con apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts y pruebas de claves de API/caché específicas. No cambia lastReviewed de la revisión integral; no se usaron credenciales de producción.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "renovar clave de protocolo",
    "procesos de clientes de protocolo",
    "ayuda de dosya",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 7,
  "sourceHash": "4ad775b6aebc804d87d2796d7d8ade0afc2a386dfd52f26a2890d9063b0efad5"
}
---
Las claves de API de dosya no se editan. Para renovarlas, usa **Duplicar ajustes** para crear otra, haz una prueba controlada del protocolo, migra los clientes y usa la acción irreversible **Revocar** en la fila antigua.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" alt="Cuatro fases: duplica la clave antigua tras revisar las restricciones y conserva los límites de protocolo; copia el nuevo secreto antes de cerrar y guárdalo en el almacén del cliente; migra todos los clientes a la nueva credencial y prueba una lectura o escritura acorde al ámbito; revoca la antigua tras demostrar la migración y confirma su rechazo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El esquema renueva una credencial de protocolo: «Duplica la antigua tras revisar las restricciones y conserva los límites de protocolo», «Copia el nuevo secreto antes de cerrar y guárdalo en el almacén del cliente», «Migra todos los clientes a la nueva credencial y prueba una lectura o escritura acorde al ámbito» y «Revoca la antigua tras demostrar la migración y confirma su rechazo». <a class="workflow-map-full" href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rotate-protocol-key-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Identifica todos los clientes de la clave antigua: pueden usar el secreto `dos_…` por REST, WebDAV o SFTP, o un par de acceso S3 aparte. El diálogo nuevo puede conservar el ámbito, los protocolos, el alcance del espacio de trabajo/carpeta, la IP y el horario. Los límites de uso vuelven a quedar vacíos y la caducidad pasa a **No caduca nunca**: revísalos a mano.

Cada secreto de clave de API se muestra una vez. S3 crea además un ID de acceso `DOSYA…` de 21 caracteres y un secreto de 40, también mostrado una vez.

## Pasos

1. Abre **Perfil → Claves API**, despliega la fila antigua, anota las restricciones visibles y **Último uso** y elige **Duplicar ajustes**.
2. Pon un nombre distinto a la nueva, verifica **¿Qué puede hacer?** y toda la sección **Restricciones y caducidad** y elige **Generar clave**.
3. Copia el secreto mostrado una vez al almacén protegido de credenciales del cliente. Para S3, elige **Activar** en la nueva fila y guarda ambos valores de **Credenciales S3**.
4. Prueba una lectura o escritura permitida en el espacio de trabajo, carpeta, protocolo, dirección y horario exactos previstos.
5. Actualiza tareas programadas y clientes interactivos y repite la prueba solo con la nueva credencial configurada.
6. Abre la fila antigua, elige **Revocar** y lee **Todo lo que siga usando esta clave dejará de funcionar de inmediato. No se puede deshacer.** Confirma solo tras demostrar que se completó la migración.

<figure class="help-screenshot"><a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp"><img src="/screenshots/webdav-cyberduck-connection-2026-10-11.webp" alt="Referencia de «Renueva una credencial de protocolo de forma segura»: conexión de Cyberduck al punto de conexión WebDAV de dosya." width="1040" height="750" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Renueva una credencial de protocolo de forma segura»: conexión de Cyberduck al punto de conexión WebDAV de dosya. <a href="/screenshots/webdav-cyberduck-connection-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La nueva clave autentica dentro de los límites previstos, todos los clientes han migrado y la clave de API antigua se ha borrado. Borrarla inicia la invalidación de su caché y la de credenciales S3 vinculadas. Otro entorno aislado de ejecución o caché perimetral puede conservar brevemente la autorización tras la confirmación. El TTL de la caché de la clave de API es de cinco minutos. Envía solicitudes inocuas con la credencial retirada hasta que se rechace la autenticación; la confirmación de la interfaz no basta como prueba.

Si se rechaza **Generar clave**, puedes haber alcanzado el máximo: 20 claves en general y tres con el límite de uso razonable del plan gratuito. Revoca una antigua ajena a este proceso solo tras comprobar que no se usa.

## Guías relacionadas

- [Conecta por WebDAV](/integrations/webdav)
- [Restringe el acceso por protocolo](/developers/api-key-protocols)
