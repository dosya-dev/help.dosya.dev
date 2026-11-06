---
{
  "articleId": "hc-api-key-revoke",
  "locale": "es",
  "revision": 1,
  "title": "Revoca y sustituye una clave de API",
  "summary": "Identifica la clave de API por nombre y prefijo, sustitúyela en el orden seguro para el incidente, revócala y verifica que se rechace el secreto anterior.",
  "category": "developers",
  "articleSlug": "revoke-api-key",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local de código del 2026-10-14 frente a apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/components/api-keys/create-key-dialog.tsx, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/api-key-limits.ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/lib/kv-defer.ts. No se probó en producción el comportamiento de «Revoca y sustituye una clave de API». Esta revisión está pendiente de publicación.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-suspicious-activity"
  ],
  "keywords": [
    "revocar clave de API",
    "renovar clave",
    "sustituir credencial",
    "token comprometido",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "5a31bf75dcd441e7a00a5ba1a6d47d1884c4c4350cc4dc495d7a4d115b54c2ae"
}
---
Revocar una clave de API invalida esa credencial sin cambiar la contraseña, las sesiones del navegador ni otras claves. Elige el orden de sustitución según importe más mantener el servicio o contener el incidente de inmediato.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" alt="Cuatro paneles: identifica la clave de API, prepara la sustitución, inicia la revocación irreversible y espera cinco minutos antes de comprobar el rechazo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: identifica la clave de API, prepara la sustitución, inicia la revocación irreversible y espera cinco minutos antes de comprobar el rechazo. <a class="workflow-map-full" href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-api-key-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-api-key-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

1. Abre **Perfil → Claves API**, busca por nombre descriptivo del cliente o prefijo visible `dos_····` y expande la fila. Compara **Permiso**, **Protocolos**, **Alcance**, **Creado**, **Caduca** y **Último uso** antes de actuar.
2. Detén el cliente o la tarea programada que usa la clave. Si no es de WordPress, elige **Duplicar ajustes**, crea una sustitución de ámbito limitado, copia el secreto visible una sola vez y actualiza el cliente. Prueba una operación permitida y otra rechazada antes de revocar la anterior. Una fila `wp_site` no tiene **Duplicar ajustes**: vuelve a conectar el sitio desde su complemento de WordPress.
3. Si sospechas una filtración, omite el solapamiento: revoca primero la clave expuesta y acepta la interrupción temporal. La nueva puede usar **Solo lectura**, **Solo subidas** o **Acceso completo**, protocolos elegidos, alcance de espacio de trabajo o carpeta, rangos IP, horario y caducidad.
4. Elige **Revocar** en la fila exacta. En **¿Revocar _name_?**, lee `Todo lo que siga usando esta clave dejará de funcionar de inmediato. No se puede deshacer.` y pulsa **Revocar**. Se elimina la fila definitivamente, pero la autorización en caché puede sobrevivir brevemente a la confirmación visual.
5. Confirma **Clave revocada** y `A partir de ahora, se rechazará todo lo que siga usándolas.` dosya inicia la invalidación de la caché de la clave de API y de cualquier clave de acceso S3 asociada. Otro entorno aislado de ejecución o caché perimetral puede seguir usando la autorización guardada hasta que caduque.
6. Haz solicitudes inocuas con el secreto retirado hasta que se rechace la autenticación. Deja hasta cinco minutos para la caché de la clave de API más larga. Mantén detenido el cliente anterior y reanúdalo solo con la sustitución probada.

Una cuenta Free admite tres claves de API. El máximo absoluto por usuario es 20. No puedes editar claves creadas. Revocar una clave `wp_site` también desconecta el sitio WordPress, porque es su única credencial.

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Lista de claves de API de dosya con nombres y controles de gestión para identificar la clave correcta que se va a revocar." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Usa nombres descriptivos para revocar con precisión el cliente comprometido o retirado. <a href="/screenshots/api-key-listed-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La fila anterior desaparece de **Claves API**, empieza la invalidación de la caché y el secreto retirado se rechaza en cinco minutos. La sustitución habitual conserva solo las restricciones copiadas y supera la prueba de límites. En una renovación urgente, el cliente anterior sigue detenido hasta verificar el rechazo.

**No se pudo revocar.** deja el resultado sin confirmar. Recarga la lista. Si sigue la fila, detén el cliente y reintenta. Si no está, prueba el secreto anterior antes de crear sustituciones duplicadas.

**No se puede crear la sustitución.** Elimina una clave sin uso o mejora el plan si dosya indica `The free plan allows 3 API keys. Delete one or upgrade for more.` El rechazo global es `Maximum of 20 API keys reached`.

## Guías relacionadas

- [Crea y gestiona una clave de API](/developers/api-key)
- [Elige el permiso de la clave](/developers/api-key-scopes)
- [Responde a actividad sospechosa](/account/suspicious-activity)
