---
{
  "articleId": "hc-api-key-naming",
  "locale": "es",
  "revision": 1,
  "title": "Nombra una clave de API según su responsable y finalidad",
  "summary": "Elige para tu clave de API un nombre fácil de buscar, de hasta 64 caracteres, que identifique al cliente y su finalidad. Para cambiarlo, sustituye la credencial de forma segura.",
  "category": "developers",
  "articleSlug": "api-key-naming",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del 2026-10-15 frente a apps/web/src/components/api-keys/create-key-dialog.tsx, apps/web/src/components/api-keys/api-keys-section.tsx, apps/web/src/lib/api-keys.ts y apps/api/src/lib/api-key-limits.ts. Estado en producción: el flujo reescrito de nombres y sustitución aún no se ha comprobado en una sesión real.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "nombres de claves de API",
    "operaciones con claves de API",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "b50f196712df3a7b903dab95e4fdf50bc4bd2be57b734fb95c94ea2fefd09774"
}
---
El nombre de una clave de API es una etiqueta que puedes buscar y se guarda junto a la credencial. dosya no lo divide en responsable, entorno ni finalidad. Se admiten nombres duplicados.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" alt="Cuatro paneles: convención de cliente y finalidad, nombre de hasta 64 caracteres, búsqueda de la fila con identificador oculto y sustitución de la clave si el nombre queda desactualizado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Cuatro paneles: convención de cliente y finalidad, nombre de hasta 64 caracteres, búsqueda de la fila con identificador oculto y sustitución de la clave si el nombre queda desactualizado. <a class="workflow-map-full" href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-key-naming-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-key-naming-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Elige una convención útil

En **Perfil → Claves API**, el diálogo **Crear clave API** pregunta **¿Para qué sirve?** y sugiere `p. ej., copia de seguridad con rclone`. Puedes usar `client-environment-owner` o `client-purpose`, por ejemplo `rclone-prod-ops`. Es una forma de organizarte, no un formato que imponga el servidor.

## Pasos

1. Identifica la única aplicación, el entorno y el equipo o persona responsables de la credencial.
2. Crea una etiqueta breve con esos datos. Evita secretos, datos de clientes y números temporales de solicitudes de soporte.
3. Escríbela en **¿Para qué sirve?** sin superar los 64 caracteres.
4. Elige permisos y restricciones, pulsa **Generar clave** y guarda el valor `dos_…`, visible una sola vez, separado de su etiqueta.
5. Vuelve a la tabla de claves de API y usa **Buscar nombre o prefijo** para comprobar que puedes localizar la nueva fila sin ambigüedad.
6. Si el nombre deja de ser correcto, duplica los ajustes en una clave de sustitución con el nombre adecuado, migra el cliente y revoca la clave anterior.

## Validación e identidad

Los errores exactos de la API son `Name is required` y `Name must be 64 characters or less`. La ayuda web dice **Solo es una etiqueta para reconocerla después.** El nombre no sirve para autenticar y no tiene que ser único.

La lista muestra una huella parcialmente oculta y permite buscar por nombre o prefijo guardado. No puedes editar nombres existentes. La sustitución crea otro secreto: espera a actualizar el cliente antes de revocar la clave anterior.

Puedes tener hasta 20 claves de API en la cuenta, o 3 con el plan gratuito. Las caducadas siguen contando hasta que las elimines.

## Resultado esperado

Puedes reconocer la fila por su etiqueta y huella parcialmente oculta sin revelar la credencial, e identificar su único cliente antes de renovar o revocar la clave.

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Referencia para nombrar claves de API: página general de la API REST de dosya con enlaces Get API Key y View SDKs." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Referencia para nombrar claves de API: página general de la API REST de dosya con enlaces Get API Key y View SDKs. <a href="/screenshots/developer-api-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Guías relacionadas

- [Crea una clave de API](/developers/api-key)
- [Elige ámbitos de la clave](/developers/api-key-scopes)
