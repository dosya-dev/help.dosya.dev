---
{
  "articleId": "hc-s3-rotate-access-key-safely",
  "locale": "es",
  "revision": 1,
  "title": "Renueva una clave de acceso S3 sin interrupciones",
  "summary": "Crea otra clave de API con S3, activa sus credenciales y guarda la clave secreta, visible una sola vez. Migra y prueba los clientes antes de revocar la antigua.",
  "category": "integrations",
  "articleSlug": "s3-rotate-access-key-safely",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local de «Renueva una clave de acceso S3 sin interrupciones» frente a la implementación publicada el 14/10/2026: `apps/web/src/components/api-keys/api-keys-section.tsx`, `apps/api/src/pages/api/me/api-keys/s3-credentials.ts`, `apps/api/src/pages/api/me/api-keys/[id].ts`, `apps/web/src/lib/api-keys.ts`. La interfaz de producción sigue enrutada por `apps/web/src/router.tsx` y los manejadores API correspondientes. No se describe comportamiento sin publicar. Corrección puntual de caché de revocación contrastada el 22/10/2026 con apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts y pruebas de claves de API/caché específicas. No cambia lastReviewed de la revisión integral. No se usaron credenciales de producción.",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "renovar clave de acceso S3 de forma segura",
    "fiabilidad de conexiones compatibles con S3",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "fe1360d800e7368e8ad7ca17083468f78fc2e3e40d9535bb27ba1ee5d52e808b"
}
---
Cada credencial S3 pertenece a una clave de API de dosya y no se regenera en ella. Para renovarla con seguridad, crea otra clave, activa un nuevo par S3, pruébalo, migra los clientes y revoca la fila antigua al final.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" alt="Cuatro pasos: duplica las restricciones de la clave de API antigua y conserva las restricciones de espacio de trabajo y carpeta y los límites. Activa S3 en la nueva y guarda el ID de acceso y la clave secreta, visible una sola vez. Migra todos los clientes S3 y prueba una solicitud dentro del ámbito. Revoca la antigua tras migrar y comprueba que se rechace su ID." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro pasos: duplica las restricciones de la clave de API antigua y conserva las restricciones de espacio de trabajo y carpeta y los límites. Activa S3 en la nueva y guarda el ID de acceso y la clave secreta, visible una sola vez. Migra todos los clientes S3 y prueba una solicitud dentro del ámbito. Revoca la antigua tras migrar y comprueba que se rechace su ID. <a class="workflow-map-full" href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-rotate-access-key-safely-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Identifica todos los usos del ID antiguo. Anota ámbito, protocolo S3, espacio de trabajo o carpeta de referencia, rangos IP, horario, caducidad y límites de uso de su clave de API. **Duplicar ajustes** copia restricciones visibles, pero deja vacíos los límites de uso y fija la caducidad en **No caduca nunca**.

La nueva clave secreta S3 de 40 caracteres se muestra una vez. Guárdala en el gestor de secretos del cliente, no en comandos, capturas o solicitudes de soporte.

## Pasos

1. Abre **Perfil → Claves API**, despliega la clave antigua y pulsa **Duplicar ajustes**.
2. Pon un nombre específico para esta renovación. Restablece límites de uso y caducidad necesarios, mantén **Pasarela S3** y pulsa **Generar clave**.
3. Despliega la fila nueva, pulsa **Activar** y guarda los nuevos **ID de clave de acceso**, **Clave secreta de acceso**, punto de conexión y región de **Credenciales S3**.
4. Configura un cliente de prueba con el par y verifica una operación permitida por su ámbito en el espacio de trabajo o prefijo previsto.
5. Sustituye el par antiguo en todos los clientes de producción. Reinicia o recarga cada uno si hace falta y confirma que las solicitudes correctas usan la nueva clave.
6. En la fila de la clave de API retirada, pulsa **Revocar** y confirma el diálogo irreversible. Con solicitudes inocuas, verifica que se rechaza el ID S3 antiguo con **InvalidAccessKeyId**, teniendo en cuenta la caché descrita más abajo.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Referencia de «Renueva una clave de acceso S3 sin interrupciones»: página general de acceso compatible con S3 de dosya." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Renueva una clave de acceso S3 sin interrupciones»: página general de acceso compatible con S3 de dosya. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Las solicitudes nuevas se autentican con el par nuevo. Borrar la clave de API antigua inicia la invalidación de su caché normal y de la caché de la credencial S3 vinculada. Otro entorno aislado de ejecución o caché perimetral puede conservar brevemente la autorización tras confirmar en la interfaz. El TTL de caché de clave de API es de cinco minutos. Sigue usando el par nuevo probado y envía solicitudes inocuas con el retirado hasta que se rechace. No hay interrupción si mantienes ambos hasta acabar las pruebas.

Si no puedes activar el par S3 nuevo, verifica que la clave incluye S3, no ha caducado y está fijada a un espacio de trabajo cuyo rol del usuario permite S3. **S3 credentials already exist for this API key. Delete and recreate to regenerate.** confirma que no puedes renovar la clave secreta en la misma clave de API.

## Guías relacionadas

- [Conecta con herramientas compatibles con S3](/integrations/s3-connect)
- [Resuelve problemas de acceso S3](/troubleshooting/s3)
