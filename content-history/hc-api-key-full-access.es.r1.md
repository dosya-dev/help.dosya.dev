---
{
  "articleId": "hc-api-key-full-access",
  "locale": "es",
  "revision": 1,
  "title": "Crea una clave de API de acceso completo de forma segura",
  "summary": "Crea una clave de API de acceso completo con límites explícitos de alcance, protocolo, origen, uso y caducidad. Verifica el cambio necesario y el límite configurado.",
  "category": "developers",
  "articleSlug": "api-key-full-access",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 2026-10-15 frente a apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts, apps/api/src/pages/api/me/api-keys/s3-credentials.ts, apps/api/src/pages/api/me/api-keys/[id].ts, apps/api/src/lib/access/rest-scope.ts, apps/api/src/lib/kv-cache.ts, apps/api/src/lib/kv-defer.ts y apps/api/src/middleware.ts. Estado en producción: el flujo revisado de acceso completo está pendiente de verificación en una sesión real.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "clave de API de acceso completo",
    "operaciones con claves de API",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "0a8f282a19dc24e0e504a47534ff19d0a733fe6616060f4f491c41909529f3ee"
}
---
**Acceso completo** permite todas las clases de operaciones al alcance de la credencial. Siguen aplicándose el rol del miembro de la cuenta y todas las restricciones configuradas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" alt="Cuatro paneles: Acceso completo, SFTP sin restricciones IP y credenciales S3 independientes, prueba de operaciones necesarias y comprobación de un límite configurado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: Acceso completo, SFTP sin restricciones IP y credenciales S3 independientes, prueba de operaciones necesarias y comprobación de un límite configurado. <a class="workflow-map-full" href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-full-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-full-access-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Decide si necesitas acceso completo

La interfaz describe este permiso así: **Todo lo que permite tu cuenta: leer, subir, mover y eliminar.** Elígelo si el cliente debe renombrar, mover, crear enlaces para compartir o eliminar. Para lectura e informes o tareas de solo recepción, usa un permiso más limitado.

## Pasos

1. Abre **Perfil → Claves API**, pulsa **Crear clave API** y escribe un nombre que indique su finalidad en **¿Para qué sirve?**.
2. En **¿Qué puede hacer?**, elige **Acceso completo** y lee la insignia **el permiso más amplio** antes de seguir.
3. Abre **Restricciones y caducidad**, elige solo los protocolos del cliente y fija un espacio de trabajo si no necesita acceder a toda la cuenta.
4. Configura los rangos IP, el horario, los límites de uso y una caducidad de 30 o 90 días si son adecuados. No añadas un rango IP si la clave debe usar SFTP.
5. Pulsa **Generar clave** y guarda el valor `dos_…`, visible una sola vez. Para S3, expande la fila, elige **Activar** en **Credenciales S3** y guarda el **ID de clave de acceso** independiente, el secreto mostrado una sola vez, el punto de conexión y la región antes de probar.
6. Intenta cruzar un límite configurado inocuo, como un protocolo excluido u otro espacio de trabajo. Confirma el rechazo antes de permitir datos de producción.

## Permiso efectivo

Acceso completo sigue sujeto al rol del miembro, la política del espacio de trabajo, los límites de espacio o carpeta, los datos ocultos o bloqueados, la selección de protocolo, las condiciones IP u horarias, los límites de uso o plan y los bloqueos de copias de seguridad. Cada regla restringe la solicitud.

Una carpeta de referencia solo es válida para WebDAV y S3. Para gestionar por REST, fija un espacio de trabajo sin anclar una carpeta. Una clave restringida por IP no puede usar SFTP: la pasarela no verifica la dirección de origen de la persona. No puedes editar claves creadas. **Duplicar ajustes** genera otro secreto si debes cambiar restricciones.

El valor `dos_…` solo aparece en el diálogo **está lista**. El secreto S3 solo aparece al activar sus credenciales. Revocar elimina definitivamente la fila y programa la invalidación de cachés REST y S3. La autenticación en caché puede durar hasta cinco minutos. Detén el cliente y verifica el rechazo de todas las credenciales retiradas antes de dar por cerrado el acceso.

## Resultado esperado

La credencial completa el cambio administrativo concreto y la lectura que necesita su cliente. El espacio de trabajo, el protocolo, el origen o la franja horaria excluidos siguen siendo inaccesibles.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referencia para crear claves de acceso completo: página general de la API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia para crear claves de acceso completo: página general de la API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guías relacionadas

- [Crea una clave de API](/developers/api-key)
- [Elige ámbitos de la clave](/developers/api-key-scopes)
