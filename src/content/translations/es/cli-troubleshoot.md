---
{
  "articleId": "hc-cli-troubleshoot",
  "locale": "es",
  "revision": 1,
  "title": "Resuelve problemas de autenticación y transferencias de la CLI de dosya",
  "summary": "Usa códigos de salida y la depuración CLI para aislar fallos de instalación, URL base de la API, credenciales, espacio de trabajo, permisos, tiempo de espera, cuota y subida.",
  "category": "troubleshooting",
  "articleSlug": "cli",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026: apps/cli/src/index.ts; apps/cli/src/config.ts; apps/cli/src/client.ts; apps/cli/src/errors.ts; apps/cli/src/output.ts; apps/cli/src/runtime.ts; apps/cli/src/commands/auth.ts; apps/cli/src/commands/whoami.ts; apps/cli/src/commands/workspace.ts; apps/cli/src/commands/ls.ts; apps/cli/src/commands/upload.ts; apps/cli/src/multipart.ts. No se ejecutaron comandos con credenciales de producción.",
  "related": [
    "hc-cli-install",
    "hc-cli-auth",
    "hc-cli-workspace"
  ],
  "keywords": [
    "fallo de autenticación de la CLI de dosya",
    "códigos de salida de la CLI de dosya",
    "subida fallida en la CLI",
    "variable DOSYA_API_BASE"
  ],
  "sourceRevision": 6,
  "sourceHash": "591881bf56f447a83fdff901a5f5b8c671758b9dbdc4b25ba5b696fdb68bb8c2"
}
---
Ejecuta un comando de solo lectura antes de reintentar. La CLI distingue fallos de uso, autenticación, red, permisos y mantenimiento mediante códigos de salida. Conserva el mensaje y `$?`/`%ERRORLEVEL%`; no crees otra clave ante cada rechazo.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-workflow-map-2026-10-14.webp" alt="Diagnóstico CLI: confirma el ejecutable y el origen de la API, ejecuta whoami, lista espacios de trabajo, elige uno explícito y reintenta una transferencia." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Si `whoami` funciona, confirma la credencial y el origen de la API. Listar espacios de trabajo permite distinguir el contexto de una política propia de la transferencia. <a class="workflow-map-full" href="/screenshots/cli-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

Ejecuta en este orden:

```sh
dosya --version
dosya --help
dosya whoami
dosya workspace list
dosya ls --workspace REPLACE_WITH_WORKSPACE_ID
```

Si falla `--version`, falta el ejecutable, está bloqueado o no está en `PATH`. Si funciona `--help`, pero no `whoami`, el ejecutable arranca: revisa la configuración, la red o la autorización. `whoami` muestra nombre, correo, ID de cuenta y número de espacios de trabajo. Verifica la identidad antes de escribir.

`--debug` muestra método, URL, intento y estado HTTP en stderr. No imprime la clave de API a propósito, pero revisa la salida antes de compartirla: comandos, rutas y mensajes pueden revelar nombres privados. `--json` mantiene los resultados para máquinas en stdout y los diagnósticos en stderr.

## Corrige credenciales y origen de la API

Se usa primero la credencial `--key`, después `DOSYA_API_KEY` y, por último, la configuración guardada. Una variable antigua puede imponerse al inicio de sesión recién guardado. Revisa el entorno y repite `dosya whoami` sin valores que lo sobrescriban por accidente.

La URL base de la API habitual es `https://api.dosya.dev`. `DOSYA_API_BASE` prevalece sobre la configuración guardada y el valor predeterminado. Si apunta a la web de presentación u otro punto de conexión HTML, un 4xx incluye **the API returned a non-JSON response - check DOSYA_API_BASE** y el origen configurado.

Usa `dosya auth login` para introducir la clave sin mostrarla, o pásala por una tubería con `dosya auth login --key -`. El valor literal en `--key <key>` queda expuesto en el historial y la lista de procesos. Las claves empiezan por `dos_`; créalas en `https://app.dosya.dev/profile/api`.

| Mensaje / salida | Significado | Acción |
| --- | --- | --- |
| **Not authenticated. Run: dosya auth login** / salida 3 | No hay clave en argumento, entorno ni configuración | Autentícate o define `DOSYA_API_KEY` para el proceso. |
| **Authentication failed. Run 'dosya auth login' to re-authenticate.** / salida 3 | El servidor devuelve 401: clave inválida, caducada o revocada | Sustituye la credencial y prueba `whoami`. |
| Mensaje de permisos del servidor / salida 5 | 403: la credencial es válida, pero la rechazan ámbito, protocolo, regla IP/horaria, pertenencia o rol | Corrige esa restricción. Reautenticar con los mismos permisos repetirá el fallo. |
| **Cannot reach … Check your internet connection.** / salida 4 | Fallo DNS, conectividad o transporte | Revisa la red y la URL base de la API. Reintenta en solo lectura. |
| **Request timed out after …s.** / salida 4 | Se agotó el tiempo de espera | Confirma el estado de la red y del servicio. Aumenta `--timeout <seconds>` solo si se espera que la operación tarde más. |
| **The dosya CLI is paused for maintenance.** / salida 75 | Un interruptor administrativo desactivó las solicitudes CLI | No se subió ni cambió nada. Consulta `https://status.dosya.dev` y repite más tarde. |

`dosya config path` muestra la ruta de configuración. En macOS/Linux suele estar en `~/.dosya/config.json` o `$XDG_CONFIG_HOME/dosya/config.json`, con modo 0600. Si avisa de que otros usuarios pueden leer el archivo, aplica el comando `chmod 600` mostrado y renueva una clave que pueda haberse expuesto.

## Corrige el espacio de trabajo

Ejecuta `dosya workspace list` y copia el ID del espacio de trabajo previsto. `dosya workspace use <id>` guarda un valor predeterminado sin validarlo con el servidor. Confírmalo con:

```sh
dosya ls --workspace ws_example
```

Al diagnosticar, un `--workspace` explícito es más seguro que un valor antiguo. **Workspace ID required** sale con código 2 sin hacer solicitudes. Un 403 tras elegir un espacio de trabajo real indica pertenencia/rol o alcance de la clave. Un 404 puede indicar que el recurso o ruta ya no existe o no es visible.

## Diagnostica fallos de subida

Antes de reintentar, compara nombre y tamaño del archivo local y su destino con las reglas de subida del espacio de trabajo y el almacenamiento disponible. La CLI comprueba extensiones permitidas/bloqueadas, tamaño máximo y espacio restante si ese punto de conexión está disponible. El servidor tiene la última palabra.

`dosya upload` usa tres subidas simultáneas por defecto, admite `--parallel` hasta 16 y respeta el máximo activo del espacio de trabajo. Si no hay hueco, espera 0,5; 1,5; 3; 5 y 8 segundos antes de devolver el rechazo del servidor. Otros dispositivos y sesiones pendientes comparten esa capacidad.

Las subidas pequeñas por flujo reintentan fallos de transporte/5xx tres veces, tras 1, 3 y 8 segundos, recreando el flujo cada vez. Sobre el umbral multiparte se guarda un archivo asociado `.dosya-upload` para reanudar partes al repetir el mismo origen. Consérvalo junto al archivo sin cambios hasta completar la subida. Cambiar tamaño u origen de la API invalida la sesión guardada.

Los metadatos tienen un tiempo de espera de 30 segundos por defecto. Subidas y descargas usan plazos más largos según la operación, como 10 minutos para subir un archivo entero, salvo que los sustituya un `--timeout` global explícito. Un 4xx rechaza la política o entrada; repetir bytes idénticos no lo corrige.

El cliente HTTP reintenta GET, HEAD y PUT tras fallos 5xx/de transporte aptos, con pausas de 1, 3 y 8 segundos. No repite POST a ciegas porque puede duplicar recursos, ni DELETE porque repetirlo puede causar una eliminación definitiva. Tras un error de escritura incierto, revisa dosya antes de repetir.

## Resultado esperado

1. Confirma que `dosya whoami` indique la cuenta prevista.
2. Lista el destino con un ID explícito de espacio de trabajo.
3. Reintenta un archivo inocuo de nombre único con la menor concurrencia práctica.
4. Abre **Archivos** en dosya, revisa el nombre, el tamaño y la carpeta, y descarga y compara la muestra cuando importe la integridad.

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Lista de claves de API de dosya para identificar por nombre la credencial de la CLI antes de revisarla, sustituirla o revocarla." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>Nombra las claves de la CLI según la máquina o automatización. Así puedes renovar la credencial que falle sin revocar clientes ajenos al problema. <a href="/screenshots/api-key-listed-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

Si falla el mismo comando mínimo, facilita a soporte privado la versión de la CLI, el sistema, el comando exacto sin secretos, el código de salida, la hora aproximada y zona horaria, el ID del espacio de trabajo, el tamaño y la depuración o error sin datos sensibles. Excluye claves completas, volcados de entorno, archivos de configuración y bytes confidenciales.

## Guías relacionadas

- [Instala la CLI](/developers/cli-install)
- [Autentica la CLI](/developers/cli-authenticate)
- [Selecciona un espacio de trabajo](/developers/cli-workspace)
