---
{
  "articleId": "hc-api-key-expiry-rotation",
  "locale": "es",
  "revision": 1,
  "title": "Renueva una clave de API que va a caducar",
  "summary": "Renueva tu clave de API: duplica los ajustes disponibles, restablece los límites y la caducidad omitidos y valida la sustitución. Revoca luego el secreto anterior sin interrumpir el servicio.",
  "category": "developers",
  "articleSlug": "api-key-expiry-rotation",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 2026-10-15 frente a apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/lib/kv-defer.ts, apps/api/src/lib/api-key-limits.ts y apps/api/src/lib/api-key-limits.unit.test.ts. Estado en producción: la secuencia de sustitución y revocación aún no se ha repetido en una sesión real.",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "caducidad y renovación de claves de API",
    "operaciones para desarrolladores",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "80059b088ef1cd2eb98391e645608c5b0d9887e9cf244a4b9cb94dd942a41135"
}
---
La renovación exige un solapamiento: crea y valida la sustitución mientras la clave existente aún funcione. Revoca la credencial anterior cuando todos los clientes hayan migrado.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" alt="Cuatro paneles: duplica los ajustes, restablece los límites y la caducidad, configura el secreto nuevo y espera cinco minutos antes de verificar el rechazo de la clave revocada." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: duplica los ajustes, restablece los límites y la caducidad, configura el secreto nuevo y espera cinco minutos antes de verificar el rechazo de la clave revocada. <a class="workflow-map-full" href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-expiry-rotation-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de renovar

Abre **Perfil → Claves API** en `/profile/api` y expande la clave próxima a caducar. La interfaz muestra **Caduca _date_** para fechas futuras y destaca claves que caducan dentro de 30 días. Las caducadas siguen contando para el máximo gratuito de 3 y el absoluto de 20.

No puedes editar claves. **Duplicar ajustes** abre un borrador de sustitución, pero la caducidad parte de **No caduca nunca** y los límites de uso quedan vacíos: el punto de conexión del listado no los devuelve. No se copia el secreto S3.

## Pasos

1. Inventaría los clientes de la clave anterior, con protocolo, espacio de trabajo, alcance de carpetas, restricciones IP u horarias y límites de uso registrados fuera de dosya.
2. Elige **Duplicar ajustes**, cambia el nombre para identificar la renovación y revisa **Restricciones y caducidad**. No des por hecho que se copiaron todos los campos.
3. Vuelve a indicar solicitudes por minuto, descarga diaria, tamaño máximo de archivo y transferencias simultáneas. Elige expresamente **Caduca en 30 días**, **Caduca en 90 días** o **No caduca nunca**.
4. Pulsa **Generar clave**, copia el secreto `dos_…` del diálogo **está lista**, donde se muestra una sola vez, y crea credenciales S3 nuevas por separado si el cliente usa esa pasarela.
5. Configura la sustitución cliente a cliente y prueba una solicitud permitida real y su alcance previsto antes de retirar el secreto anterior.
6. Expande la fila anterior, elige **Revocar**, lee el aviso irreversible, confirma y verifica que se rechace la credencial retirada mientras siga funcionando la nueva.

## Plazos y recuperación

Al cargar la clave se comprueba la caducidad. La caché de autenticación dura 300 segundos. Trata la fecha mostrada como el corte y renueva antes. No confíes en la caché para ampliar el acceso. Revocar elimina la fila definitivamente y programa el borrado de las cachés REST y S3. Detén el cliente anterior, deja hasta cinco minutos para la autenticación en caché y verifica el rechazo antes de dar el secreto retirado por inutilizable en todas partes.

Con 3 claves en Free, elimina una sin uso o mejora el plan para dejar hueco. El máximo absoluto de todos los planes es 20: al alcanzarlo debes eliminar una credencial confirmada sin uso. Mejorar el plan no lo aumenta. No revoques la activa para dejar hueco hasta disponer de una sustitución segura.

## Resultado esperado

La integración funciona con el secreto nuevo y las restricciones restablecidas. La clave anterior deja de usarse y devuelve un fallo de autenticación tras su revocación irreversible.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referencia para renovar una clave próxima a caducar: página general de la API REST de dosya con Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia para renovar una clave próxima a caducar: página general de la API REST de dosya con Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guías relacionadas

- [Inicio rápido de la API REST](/developers/rest-api-quickstart)
- [Inspecciona entregas de webhooks](/developers/webhook-deliveries)
