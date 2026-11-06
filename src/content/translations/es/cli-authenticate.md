---
{
  "articleId": "hc-cli-auth",
  "locale": "es",
  "revision": 1,
  "title": "Autentica la CLI de dosya de forma segura",
  "summary": "Inicia sesión de forma interactiva, por stdin o con DOSYA_API_KEY. Verifica la cuenta, entiende qué credencial prevalece y revoca el acceso guardado de forma segura.",
  "category": "developers",
  "articleSlug": "cli-authenticate",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026. Se verificaron las formas de inicio de sesión, validación de clave, prioridad de credenciales, configuración guardada, permisos del archivo, salida de cuenta, cierre de sesión y revocación en servidor en apps/cli/src/commands/auth.ts; apps/cli/src/commands/whoami.ts; apps/cli/src/config.ts; apps/cli/src/output.ts; apps/cli/tests/integration/auth.test.ts; apps/cli/tests/integration/whoami.test.ts; y apps/cli/README.md. Solo evidencias del repositorio local. Sin solicitudes a producción. Corrección revisada localmente el 22/10/2026 con apps/cli/src/commands/auth.ts, apps/api/src/pages/api/me/api-keys/current.ts, apps/api/src/lib/api-key-auth.ts, apps/api/src/lib/kv-cache.ts y apps/api/src/lib/kv-defer.ts. Confirmado que la autorrevocación elimina la clave y solicita, de forma diferida, la invalidación de la caché. Una autenticación ya en caché no se corta de inmediato en todo el sistema. Sin solicitudes a producción.",
  "related": [
    "hc-cli-install",
    "hc-cli-workspace",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "inicio de sesión en la CLI de dosya",
    "variable DOSYA_API_KEY",
    "autenticación de la CLI",
    "comando dosya auth login",
    "revocar clave de API de la CLI"
  ],
  "sourceRevision": 7,
  "sourceHash": "c38c6f8211f6421631148a1998b7fe5180342e02e51a0a848042c8857c6d5b53"
}
---
La CLI de dosya se autentica con una clave de API `dos_`. Usa la entrada interactiva oculta en tu terminal personal, pasa la clave por la entrada estándar para un script de configuración o proporciona `DOSYA_API_KEY` al entorno de automatización. No pongas una clave secreta reutilizable tras `--key`: el historial del shell y la lista de procesos pueden exponerla.

## Crea una clave para esta instalación de la CLI

Abre [Perfil → Claves API](https://app.dosya.dev/profile/api), selecciona **Crear clave API** y pon un nombre para este equipo o tarea automatizada. Elige el mínimo permiso que permita ejecutar los comandos previstos:

- **Solo lectura** permite listar y descargar, pero no subir, mover ni eliminar.
- **Solo subidas** permite añadir archivos, pero no listar ni descargar los guardados.
- **Acceso completo** permite leer y modificar contenido, sujeto a los permisos del rol en el espacio de trabajo.

En **Protocolos**, incluye **API REST**: la CLI llama a puntos de conexión REST. Fija un espacio de trabajo, rangos de IP, horas activas, límites de uso o caducidad si encajan con la tarea. Guarda el token completo que se muestra una vez. Después, la tabla solo muestra un prefijo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-authenticate-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-authenticate-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" alt="Autenticación de la CLI de dosya por entrada oculta, entrada estándar o clave secreta del entorno, seguida de comprobación de identidad." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Elige de dónde toma la credencial el entorno, verifícala con `dosya whoami` y conserva la posibilidad de revocarla mediante el registro identificado por el nombre de su clave de API. <a class="workflow-map-full" href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-authenticate-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-authenticate-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

Ejecuta el comando interactivo y pega la clave cuando aparezca la entrada oculta:

```bash
dosya auth login
dosya whoami
```

Si inicias sesión correctamente, aparece `Authenticated as NAME (EMAIL)`. Después, `dosya whoami` muestra nombre, correo, ID de usuario y número de espacios de trabajo. `dosya whoami --json` devuelve el objeto de cuenta para scripts.

La CLI guarda el token y la URL base de la API en `~/.dosya/config.json`, o en `$XDG_CONFIG_HOME/dosya/config.json` si se define `XDG_CONFIG_HOME`. En sistemas Unix, crea el directorio con modo `0700` y el archivo con `0600`. La clave queda en texto sin cifrar en ese archivo protegido. Si unos permisos restaurados dejan leerlo al grupo u otros usuarios, la CLI avisa e indica un comando `chmod 600` para corregirlo.

## Autentica un script sin exponer la clave en argv

Pasa la clave por stdin:

```bash
printf '%s\n' "$MY_KEY" | dosya auth login --key -
dosya whoami --json
```

Una entrada vacía falla con `No API key on stdin.` Una ejecución no interactiva sin `--key -` ni `DOSYA_API_KEY` falla con `Cannot prompt for API key in non-interactive mode.` Se rechaza todo valor que no empiece por `dos_` antes de la solicitud de red.

Para CI o un contenedor temporal, inyecta la clave como secreto del entorno sin guardarla en disco:

```bash
export DOSYA_API_KEY="$MY_KEY"
dosya whoami --json
```

La prioridad de credenciales es `--key`, después `DOSYA_API_KEY` y luego la configuración guardada. La del punto de conexión de la API es `DOSYA_API_BASE`, archivo de configuración y `https://api.dosya.dev`. Comprueba qué origen prevalece antes de investigar una cuenta o entorno inesperados.

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Lista de claves de API en Perfil de dosya, con credenciales nombradas por separado para reconocer y revocar cada instalación de la CLI." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Nombra cada credencial de la CLI según su equipo o tarea para revocar la clave correcta sin cambiar otras integraciones. <a href="/screenshots/api-key-listed-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resuelve fallos habituales de autenticación

| Salida de la CLI | Qué hacer |
| --- | --- |
| `Authentication failed: invalid API key.` | Copia el token completo mostrado una vez o crea otro si ya no dispones del original. |
| `Not authenticated. Run: dosya auth login` | Proporciona `DOSYA_API_KEY` o guarda un inicio de sesión. |
| `Authentication failed. Run 'dosya auth login' to re-authenticate.` | El servidor devolvió 401. Revisa caducidad o revocación y sustituye la credencial. |
| `Permission denied. You don't have access to this resource (403).` | La clave sigue activa. Su ámbito, protocolo, condiciones de origen, espacio de trabajo fijado o rol actual impiden la operación. |
| La clave funciona localmente, pero falla en CI | Compara clave inyectada, `DOSYA_API_BASE`, lista de IP de origen permitidas, zona horaria de horas activas y pertenencia al espacio de trabajo elegido. |

El código de salida **3** indica fallo de autenticación. **5**, credencial activa sin permiso. **4**, fallo de red. **2**, uso incorrecto de la CLI. Ante un 5, la automatización no debe iniciar sesión una y otra vez.

## Cierra sesión o revoca la clave

`dosya auth logout` solo elimina el archivo de configuración local. La clave de API sigue funcionando en otros sitios hasta caducar o revocarse:

```bash
dosya auth logout
```

Para destruir la clave guardada en el servidor y después borrar el archivo local, ejecuta:

```bash
dosya auth logout --revoke
```

La revocación en servidor es irreversible. Elimina la clave y solicita la invalidación de la caché. La autenticación en caché puede aceptarse hasta borrarse o caducar. Detén los clientes antiguos y verifica el rechazo antes de dar el acceso por cerrado. Si falla la revocación, la CLI conserva la credencial local para reintentar. Un 401 indica que ya es inválida y permite borrar la copia local. Cerrar sesión no gestiona `DOSYA_API_KEY` definido solo en el entorno. Revoca esa credencial en **Perfil → Claves API**.

## Resultado esperado

`dosya whoami` identifica la cuenta prevista sin mostrar la clave. Conoces el origen de la credencial y el punto de conexión. Si guardas la clave en un archivo, solo su propietario puede leerlo. Puedes revocarla por separado al retirar esta instalación de la CLI.

## Guías relacionadas

- [Instala la CLI de dosya](/developers/cli-install)
- [Elige el espacio de trabajo por defecto de la CLI](/developers/cli-workspace)
- [Elige los permisos de la clave de API](/developers/api-key-scopes)
