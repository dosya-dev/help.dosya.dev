---
{
  "articleId": "hc-cli-review-config",
  "locale": "es",
  "revision": 1,
  "title": "Revisa la configuración de la CLI de dosya",
  "summary": "Localiza la configuración activa, revisa el punto de conexión de la API y el espacio de trabajo sin mostrar la clave guardada e identifica variables y opciones que los sustituyen.",
  "category": "developers",
  "articleSlug": "cli-review-config",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026. Se verificaron las claves de configuración admitidas, ocultación de clave, ubicación del archivo, prioridad de URL base de la API y espacio de trabajo, ajustes de sincronización y avisos de permisos en apps/cli/src/commands/config-cmd.ts; apps/cli/src/config.ts; apps/cli/src/resolver.ts; apps/cli/src/commands/auth.ts; apps/cli/tests/integration/config.test.ts; apps/cli/tests/unit/resolver.test.ts; y apps/cli/README.md. Solo evidencias del repositorio local. No se hizo ninguna solicitud a producción.",
  "related": [
    "hc-cli-auth",
    "hc-cli-workspace",
    "hc-cli-transfer"
  ],
  "keywords": [
    "comando dosya config get",
    "ruta de configuración de la CLI de dosya",
    "variable DOSYA_API_BASE",
    "ajuste default_workspace del espacio de trabajo por defecto",
    "configuración de la CLI"
  ],
  "sourceRevision": 5,
  "sourceHash": "4cf3268caebe4ba8bd0b66d73055b3d5f6bb75f00ab0bd6d7a64523605b57fb3"
}
---
Revisa la configuración de la CLI si la cuenta, el espacio de trabajo o el servidor no son los esperados. Estos comandos ocultan la clave de API guardada y muestran la URL base de la API, el espacio de trabajo por defecto y las opciones de sincronización que afectan a operaciones futuras.

## Pasos

```bash
dosya config path
dosya config get
dosya config get --json
```

`config path` muestra `~/.dosya/config.json`, salvo que `XDG_CONFIG_HOME` lo redirija a `$XDG_CONFIG_HOME/dosya/config.json`. `config get` muestra estos valores admitidos:

- `api_base`: servidor para solicitudes REST.
- `default_workspace`: espacio de trabajo que heredan los comandos sin contexto explícito.
- `sync_delta`: `true` activa las subidas delta por bloques, opcionales, para cambios de sincronización aptos.
- `sync_parallel`: transferencias de sincronización simultáneas, con 8 por defecto y máximo de 16.

Las formas sin argumentos y JSON nunca muestran el token. Devuelven `api_key: "<redacted>"` si hay una clave guardada. Un nombre desconocido falla con `Unknown config key: NAME. Available keys: api_base, default_workspace, sync_delta, sync_parallel`.

<figure class="help-screenshot"><a href="/screenshots/cli-review-config-help-workflow-2026-10-14.webp"><img src="/screenshots/cli-review-config-help-workflow-2026-10-14.webp" alt="Revisión de la CLI de dosya: ruta de configuración, valores ocultos, variables de entorno que prevalecen y comprobación de identidad sin cambios." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Revisa los valores admitidos con comandos de la CLI y ten en cuenta qué variables de entorno y opciones prevalecen antes de probar el contexto efectivo. <a href="/screenshots/cli-review-config-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Determina el punto de conexión y la credencial efectivos

La URL base de la API por defecto es `https://api.dosya.dev`. Prioridad del punto de conexión efectivo:

1. `DOSYA_API_BASE` en el entorno del proceso.
2. El valor guardado de `api_base`.
3. El valor de producción integrado por defecto.

La prioridad de la credencial es distinta:

1. `--key` o `-k` en el comando.
2. `DOSYA_API_KEY` en el entorno.
3. `api_key` en el archivo de configuración.

Comprueba si el shell sustituye los valores guardados sin mostrar su contenido:

```bash
if test -n "${DOSYA_API_KEY+x}"; then echo 'DOSYA_API_KEY is set'; else echo 'DOSYA_API_KEY is not set'; fi
if test -n "${DOSYA_API_BASE+x}"; then printf 'DOSYA_API_BASE=%s\n' "$DOSYA_API_BASE"; else echo 'DOSYA_API_BASE is not set'; fi
dosya whoami
```

`dosya whoami` comprueba la credencial efectiva. Muestra la identidad de cuenta a la que acceden la clave y el punto de conexión que prevalecen. Un inicio de sesión guardado correcto no garantiza que otro shell lea ese archivo si cambia el directorio personal o `XDG_CONFIG_HOME`.

## Revisa cómo se elige el espacio de trabajo

```bash
dosya config get default_workspace
dosya ls
```

En referencias por ruta normales, `ws_ID:path` prevalece sobre `--workspace`, y este sobre `default_workspace`. El valor por defecto solo afecta a futuros comandos de la CLI, no al espacio de trabajo activo del navegador. Si no reconoces el listado, compara su `workspace_id` en `dosya ls --json` con el ID de `dosya workspace list`.

## Cambia solo valores admitidos

```bash
dosya config set default_workspace ws_REPLACE_ME
dosya config set api_base https://api.dosya.dev
dosya config set sync_delta true
dosya config set sync_parallel 12
```

`config set` exige configuración existente. Si no la hay, devuelve `Not authenticated. Run: dosya auth login`. Guarda los valores como cadenas. Tras cambiar el contexto, repite `config get KEY` y un comando que no modifique datos. En scripts de despliegue, usa `--workspace` explícito si el destino debe permanecer fijo aunque cambie el valor por defecto del equipo.

No edites `api_key` mediante `config set`. Se excluye expresamente de las claves admitidas. Usa `dosya auth login` para guardar la autenticación o `DOSYA_API_KEY` para inyectar una clave secreta.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Página de la CLI de dosya para confirmar instalación en producción y documentación de comandos tras revisar la configuración local." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Compara la CLI instalada con la página actual de la CLI si la configuración local parece usar un punto de conexión o comando obsoleto. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Protege el archivo de configuración

El archivo contiene la clave de API en texto sin cifrar. En sistemas Unix, el inicio de sesión lo crea con modo `0600` en un directorio `0700`. Si una copia de seguridad, otra copia o un archivo comprimido amplía esos permisos, la CLI avisa de la ruta y recomienda `chmod 600`. Windows no usa esa comprobación.

No adjuntes el archivo original a una solicitud de soporte. Usa `dosya config get --json`, `dosya whoami --json`, el comando sin su clave, el código de salida y el error sin datos sensibles. Los registros de depuración nunca deben incluir `DOSYA_API_KEY` ni un valor literal de `--key`.

## Resuelve discrepancias

**`config get` indica que no hay configuración.** Comprueba el directorio personal actual y `XDG_CONFIG_HOME`. Ejecuta `dosya auth login` para este entorno.

**`api_base` muestra producción, pero las solicitudes llegan a otro servidor.** Revisa `DOSYA_API_BASE`: prevalece sobre el archivo.

**`whoami` muestra otra cuenta.** Quita la clave que se impone en el comando o comprueba qué `DOSYA_API_KEY` heredó el proceso.

**La cuenta correcta lista otro espacio de trabajo.** Revisa el prefijo `ws_ID:` de la ruta y `--workspace` antes de cambiar el valor guardado por defecto.

**Cambiar `api_base` rompe la autenticación.** Las claves de API pertenecen al servicio emisor. Restaura `https://api.dosya.dev`, salvo que un entorno de dosya de confianza te diera otro punto de conexión expresamente.

## Resultado esperado

Conoces la ruta de configuración y la clave sigue oculta. `dosya whoami` y un listado de solo lectura confirman el punto de conexión, la cuenta y el espacio de trabajo efectivos. Las variables de entorno y opciones que prevalecen son intencionadas o se retiran antes de ejecutar comandos en producción.

## Guías relacionadas

- [Autentícate sin mostrar un token](/developers/cli-authenticate)
- [Elige y verifica un espacio de trabajo](/developers/cli-workspace)
- [Sube y descarga con la CLI](/developers/cli-transfer)
