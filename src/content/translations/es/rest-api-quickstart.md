---
{
  "articleId": "hc-rest-api-connect",
  "locale": "es",
  "revision": 1,
  "title": "Primeros pasos con la API REST de almacenamiento en la nube",
  "summary": "Crea una clave REST de solo lectura, lista espacios de trabajo y archivos con curl y diagnostica respuestas de autenticación, acceso y reintento sin cambiar datos guardados.",
  "category": "developers",
  "articleSlug": "rest-api-quickstart",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026. Evidencias: src/pages/developer/api.astro; apps/api/src/middleware.ts; apps/api/src/lib/api-key-auth.ts; apps/api/src/lib/api-key-auth.unit.test.ts; apps/api/src/lib/api-key-limits.ts; apps/api/src/pages/api/me/api-keys/index.ts; apps/api/src/lib/auth-guards.ts; apps/api/src/lib/access/rest-scope.ts; apps/api/src/lib/access/conditions.ts; apps/api/src/pages/api/workspaces/index.ts; apps/api/src/pages/api/files/index.ts; apps/api/src/lib/paging.ts; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/pages/api/files/[id]/download-url.ts; apps/api/src/lib/listing/folder-listing-core.ts; apps/api/src/lib/access/rest-scope.unit.test.ts; apps/api/src/pages/api/me/api-keys/index.refusal.unit.test.ts. Contratos y pruebas del repositorio verificados en local. No se usaron solicitudes ni credenciales de producción.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-api-key-revoke"
  ],
  "keywords": [
    "API REST",
    "inicio rápido de la API",
    "token Bearer",
    "integración de API",
    "solicitud HTTP",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "d1335b2d00671adbbbec3fd70b8ed44cf95ba1d9205a82c68bd197fc4edcd1ea"
}
---
Usa la API REST de almacenamiento en la nube en `https://api.dosya.dev/api` para listar tus espacios de trabajo, elegir destino y leer sus archivos. Esta guía hace solicitudes de lectura autenticadas sin cambiar archivos guardados. La API usa `/api`: no añadas `/v1` ni `/v2`.

## Crea la credencial de prueba

1. Inicia sesión en [Perfil → Claves API](https://app.dosya.dev/profile/api) y elige **Crear clave API**.
2. Escribe una etiqueta reconocible en **¿Para qué sirve?** y elige **Solo lectura** en **¿Qué puede hacer?**
3. Expande **Restricciones y caducidad**. En **Protocolos**, elige **Solo los que elija** y marca **API REST**. Selecciona el **Espacio de trabajo** previsto si solo debe acceder a un espacio de trabajo. Deja **Carpeta** sin configurar: REST rechaza las claves normales ancladas a carpetas.
4. Elige **Caduca en 30 días**, revisa el resumen y pulsa **Generar clave**. Copia el token `dos_` completo del diálogo **está lista** antes de pulsar **Listo**. No podrás recuperarlo de la lista.

Una cuenta gratuita admite tres claves de API. Los demás planes tienen un máximo de 20 en toda la cuenta. Las caducadas cuentan para esos totales. Los permisos de la clave restringen el acceso de tu cuenta: no te hacen miembro de un espacio de trabajo ni conceden permisos del rol que no tengas.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rest-api-quickstart-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" alt="Flujo para conectar una pequeña integración a la API REST: guarda el secreto en una variable de entorno o gestor de secretos, prueba una operación que deba rechazarse y revoca la clave desechable." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flujo para conectar una pequeña integración a la API REST: guarda el secreto en una variable de entorno o gestor de secretos, prueba una operación que deba rechazarse y revoca la clave desechable. <a class="workflow-map-full" href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos: envía la primera solicitud

Los ejemplos requieren un intérprete de comandos, curl y Python 3. Define `DOSYA_API_KEY` con tu gestor de secretos o una entrada interactiva. Nunca sustituyas la variable por un token real en un comando guardado. Esta es una opción interactiva para Bash:

```bash
read -r -s -p 'API key: ' DOSYA_API_KEY
printf '\n'
export DOSYA_API_KEY
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/workspaces' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -o workspaces.json
python3 -c 'import json; d=json.load(open("workspaces.json")); print([(w["id"],w["name"]) for w in d["workspaces"]])'
```

Una solicitud correcta devuelve HTTP **200**, `ok: true` y un array `workspaces`. Usa un ID de espacio de trabajo devuelto, no su nombre visible. Una clave fijada a un espacio solo ve ese espacio. Un array vacío no prueba que la cuenta no tenga ninguno. Revisa alcance de la clave y pertenencia actual.

Lee archivos de la carpeta raíz de un espacio de trabajo:

```bash
DOSYA_WORKSPACE_ID='REPLACE_WITH_RETURNED_WORKSPACE_ID'
curl --fail-with-body --silent --show-error --get \
  'https://api.dosya.dev/api/files' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  --data-urlencode "workspace_id=$DOSYA_WORKSPACE_ID" \
  --data-urlencode 'page=1' --data-urlencode 'per_page=100' \
  -o files.json
python3 -m json.tool files.json
```

El listado devuelve 100 elementos por página por defecto y admite `per_page` de 10 a 500. Añade `folder_id` para listar una subcarpeta conocida. Los IDs devueltos se usan en rutas de metadatos y descarga. El rol del espacio de trabajo debe permitir la página de archivos. Contenido oculto y restricciones de carpeta pueden limitar el listado.

## Revisa fallos antes de añadir escrituras

| Respuesta | Qué cambiar |
| --- | --- |
| **401**, `Invalid or expired API key` | Usa el token completo, revisa caducidad y revocación y conserva la cabecera exacta `Authorization: Bearer …`. |
| **403**, `This API key is not permitted to use the api surface` | Incluye API REST en los protocolos de la credencial. |
| **403**, `This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway` | Genera una clave REST fijada a un espacio de trabajo, sin carpeta de referencia. |
| **403**, `This API key is restricted to specific source addresses` | Usa una dirección permitida. No falsifiques cabeceras de reenvío. |
| **403**, `This API key is being used outside its allowed hours` | Revisa zona horaria, días de la semana y franja semanal. |
| **429** con `Retry-After` | Espera los segundos indicados. Reduce las solicitudes simultáneas en vez de reintentar sin pausa. |
| **503**, `Service temporarily unavailable` | Conserva la credencial y reintenta tras los cinco segundos de la respuesta. Este fallo de consulta de autenticación no exige sustituir la clave. |

Tras autenticar, se comprueban protocolo, dirección/horario, carpeta de referencia, ámbito y espacio de trabajo fijado antes de contabilizar la solicitud. Una clave **Solo lectura** lista y descarga, pero una escritura se rechaza indicando ámbito, método y ruta. No pruebes ese límite con datos valiosos y una clave de acceso completo.

El estado HTTP y el campo JSON `error` identifican el fallo. Muchas respuestas incluyen `ok`, pero el punto de conexión de URL de descarga devuelve `url`, `size`, `name` y `region` sin `ok`. Valida la respuesta real de cada punto de conexión. Conserva estado, error y cualquier ID de solicitud proporcionado, sin la cabecera de autorización.

## Resultado esperado y limpieza segura de la prueba

Compara IDs de espacios de trabajo y nombres de archivo con la aplicación de la sesión iniciada. Listar no sube, elimina ni crea enlaces para compartir. Estas solicitudes no envían archivos a destinatarios. Guarda solo metadatos que tengas permiso para conservar.

Vuelve a **Perfil → Claves API**, expande la clave de prueba, elige **Revocar** y confirma **Revocar** al acabar. No se puede deshacer. Las integraciones con esa credencial dejan de autenticarse. Crear, listar y eliminar claves por ID exige una sesión iniciada: un token Bearer no crea ni administra otras claves. En producción, separa credenciales de lectura, subida y administración. Comprueba escrituras de resultado incierto antes de repetir solicitudes.

## Guías relacionadas

- [Crea y gestiona claves de API](/developers/api-key)
- [Sube bytes de archivos y reanuda transferencias multiparte](/developers/api-upload-file)
- [Descarga mediante una URL firmada temporal](/developers/api-download-file)
- [Registra y verifica un receptor de webhooks](/developers/webhook-create)
