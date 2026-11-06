---
{
  "articleId": "hc-n8n-create-credential",
  "locale": "es",
  "revision": 1,
  "title": "Crea una credencial de dosya en n8n",
  "summary": "Crea una clave REST dedicada con acceso completo, guarda en n8n el secreto mostrado una vez y resuelve los errores de la prueba de credenciales sin exponer tu contraseña.",
  "category": "integrations",
  "articleSlug": "n8n-create-credential",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado en local el 14/10/2026: apps/n8n/credentials/DosyaApi.credentials.ts; apps/n8n/nodes/Dosya/transport.ts; apps/n8n/test/package.test.mts; apps/n8n/test/transport.test.mts; apps/n8n/README.md; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/web/src/components/api-keys/api-keys-section.tsx; apps/api/src/pages/api/me/api-keys/index.ts; apps/api/src/pages/api/me/api-keys/[id].ts; apps/api/src/pages/api/me/api-keys/index.refusal.unit.test.ts; apps/api/src/lib/api-key-limits.ts; y apps/api/src/lib/kv-cache.ts. Se comprobaron las pruebas simuladas del paquete, los contratos de credenciales y la caché al revocar. No se creó ninguna clave ni se llamó a la API de producción.",
  "related": [
    "hc-zapier-connect",
    "hc-n8n-connect"
  ],
  "keywords": [
    "crear credencial de n8n",
    "automatización con Zapier y n8n",
    "ayuda de dosya",
    "integración de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "2fc96c4d0239d32c1e9e72775f082d00afc00e288f48fc955a0f0368c60c4bef"
}
---
El nodo comunitario de dosya tiene un campo de credencial obligatorio: **API Key**. Guarda un token `dos_…` de dosya como contraseña. Lo envía como `Authorization: Bearer` solo a `https://api.dosya.dev` y lo prueba con `GET /api/me`.

<figure class="help-screenshot"><a href="/screenshots/n8n-create-credential-help-workflow-2026-10-14.webp"><img src="/screenshots/n8n-create-credential-help-workflow-2026-10-14.webp" alt="Proceso desde crear una clave REST de dosya dedicada hasta guardarla y probarla como credencial dosya.dev API en n8n." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Crea la clave en dosya, guarda su valor que solo se muestra una vez y pégalo en el único campo secreto de la credencial de n8n. <a href="/screenshots/n8n-create-credential-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de crear la credencial

- Primero instala o selecciona el nodo comunitario `n8n-nodes-dosya`. La versión del paquete en el repositorio es **0.1.1**, compilada y probada con n8n **2.42** (`n8n-workflow` 2.42.4) y Node.js **22**.
- Usa una clave separada con nombre de n8n para renovarla sin interrumpir otras herramientas. El plan gratuito permite **3** claves de API por usuario. El máximo de todas las cuentas es **20**. Las caducadas siguen contando hasta revocarlas.
- Prepara el almacén cifrado de credenciales de n8n antes de generar el token. dosya muestra la clave de API completa una sola vez.
- El nodo actual requiere **Acceso completo** para todas sus operaciones. Una clave de solo lectura se autentica, pero no supera la regla de credenciales. Una de solo subida no supera la prueba de cuenta ni permite leer.

## Pasos

1. En dosya, abre el menú de cuenta, selecciona **Perfil**, elige **Claves API** y selecciona **Crear clave API**.
2. En **¿Para qué sirve?**, escribe un nombre que la identifique, como `n8n production uploads`. El máximo es **64 caracteres**.
3. En **¿Qué puede hacer?**, elige **Acceso completo**. En **Restricciones y caducidad**, pon **Protocolos** en **Solo los que elija** y marca **API REST**.
4. Puedes elegir un **Espacio de trabajo** para fijar la credencial a él. Deja vacía la carpeta de referencia: las claves restringidas a carpetas solo se aceptan en WebDAV y S3. El nodo REST de n8n las rechaza.
5. Fija una caducidad y los controles de IP, horarios y uso que pueda cumplir el servidor de n8n. Fijar un espacio restringe la clave. No da a su propietario permisos más allá de su rol en ese espacio de trabajo.
6. Selecciona **Generar clave**, copia el token entero del diálogo **está lista** y guárdalo en privado antes de elegir **Listo**.
7. En n8n, crea una credencial de tipo **dosya.dev API**. Pega el token en **API Key**. Nunca pongas ahí la contraseña de tu cuenta de dosya.
8. Guarda la credencial y ejecuta su prueba en n8n. La prueba consulta `https://api.dosya.dev/api/me` de inmediato y envía la versión del nodo en `User-Agent`.

<figure class="help-screenshot"><a href="/screenshots/zapier-integration-overview-2026-10-13.webp"><img src="/screenshots/zapier-integration-overview-2026-10-13.webp" alt="Página de dosya con Zapier para distinguir esa configuración de la credencial dosya.dev API necesaria para el nodo comunitario de n8n." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Esta pantalla de Zapier no crea un secreto de n8n. Para n8n, genera la clave REST en Perfil y guárdala en una credencial **dosya.dev API**. <a href="/screenshots/zapier-integration-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

n8n indica que la prueba de credenciales se ha superado y la credencial guardada está disponible para nodos de dosya. Prueba que la clave se acepta y tiene acceso completo. No demuestra que cada espacio de trabajo, carpeta, límite del plan o rol de miembro permita una acción posterior.

En dosya, la fila de la clave muestra nombre, **Acceso completo**, **API REST**, acceso, caducidad y último uso. n8n guarda el secreto. dosya solo conserva un identificador parcial y no puede volver a mostrar el token completo.

## Errores exactos y soluciones

| Resultado | Qué cambiar |
| --- | --- |
| **This key is read-only. Uploads, folders and share links need a key with Full access scope.** | Crea otra con ámbito de acceso completo. Cambiar n8n no amplía la existente. |
| **dosya.dev did not accept the API key** | Comprueba si el token está incompleto, revocado o caducado. Si perdiste el valor mostrado una vez, crea otro. |
| **This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway** | Créala de nuevo sin carpeta de referencia. Sí puedes fijarla a un espacio de trabajo. |
| **The free plan allows 3 API keys. Delete one or upgrade for more.** | Revoca una sin uso o caducada antes de generar otra. |
| **Maximum of 20 API keys reached** | Quita una credencial obsoleta de la lista de la cuenta. |
| **Name must be 64 characters or less** | Acorta **¿Para qué sirve?** y vuelve a enviarlo. |

Revocar la clave es irreversible. Una consulta de clave de API válida puede seguir en caché hasta **5 minutos**, con una capa de memoria del entorno aislado de ejecución de **30 segundos**. Primero crea y valida otra, actualiza los flujos afectados, revoca la antigua y vuelve a probar tras cinco minutos. Si el token aparece en registros, capturas o datos del flujo, renueva la clave. No basta con borrar la copia expuesta.

## Guías relacionadas

- [Conecta Zapier](/integrations/zapier)
- [Conecta n8n](/integrations/n8n-connect)
