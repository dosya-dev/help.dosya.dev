---
{
  "articleId": "hc-cli-workspace",
  "locale": "es",
  "revision": 1,
  "title": "Elige y verifica un espacio de trabajo en la CLI de dosya",
  "summary": "Lista los ID de espacios de trabajo, fija o sustituye el valor por defecto de la CLI, revisa la prioridad de las rutas y verifica el destino antes de subir, mover o eliminar.",
  "category": "developers",
  "articleSlug": "cli-workspace",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026. Se verificaron los comandos para listar/elegir espacio de trabajo, configuración guardada, prioridad del resolutor, sintaxis de rutas, listados y errores exactos por falta de contexto en apps/cli/src/commands/workspace.ts; apps/cli/src/commands/config-cmd.ts; apps/cli/src/commands/ls.ts; apps/cli/src/resolver.ts; apps/cli/src/config.ts; apps/cli/tests/integration/workspace.test.ts; apps/cli/tests/unit/resolver.test.ts; y apps/cli/README.md. Solo evidencias del repositorio local. Sin solicitudes a producción.",
  "related": [
    "hc-cli-auth",
    "hc-cli-review-config",
    "hc-switch-workspaces"
  ],
  "keywords": [
    "espacio de trabajo de la CLI de dosya",
    "comando dosya workspace use",
    "ajuste default_workspace",
    "ID del espacio de trabajo de la CLI",
    "prefijo de ruta del espacio de trabajo"
  ],
  "sourceRevision": 6,
  "sourceHash": "d1d9ad2bead972d9288e9eaa5436c36df992726feb96d6e914ebae239fe50b38"
}
---
La mayoría de rutas de la CLI son relativas a un espacio de trabajo. Fija uno por defecto para uso habitual, pasa `--workspace` para un comando o antepón `ws_ID:` a la ruta para indicar su propio espacio de trabajo. Verifica el contexto antes de subir, mover, copiar o eliminar.

## Pasos

Autentícate y lista todos los espacios de trabajo visibles para la credencial:

```bash
dosya workspace list
```

La tabla muestra **ID**, **NAME** y **STORAGE**. Usa el valor que empieza por `ws_`. No se admiten nombres visibles como ID de espacio de trabajo. Para scripts, `dosya workspace list --json` devuelve la respuesta del servidor con el array `workspaces`.

Una clave de API fijada a un espacio de trabajo solo muestra ese espacio de trabajo. Una clave de toda la cuenta solo ve aquellos donde su propietario siga siendo miembro. Si falta la fila prevista, revisa **Alcance**, la pertenencia actual y el punto de conexión antes de fijar un valor por defecto.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" alt="Espacio de trabajo en la CLI de dosya: lista los ID, fija el valor por defecto o el contexto de un comando y comprueba el destino sin cambios." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Copia un ID de espacio de trabajo devuelto, elige cómo lo indicará el comando y compara una carpeta conocida antes de escribir datos. <a class="workflow-map-full" href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-workspace-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-workspace-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Fija y revisa el valor por defecto

Guarda el ID elegido:

```bash
dosya workspace use ws_REPLACE_ME
dosya config get default_workspace
dosya ls
```

`workspace use` escribe `default_workspace` en la configuración de la CLI y muestra `Default workspace set to …`. No contacta con la API ni valida si existe el ID. La comprobación decisiva es el `dosya ls` siguiente: compara una carpeta o un archivo conocidos de la raíz con el mismo espacio de trabajo en la web.

Usa `dosya config path` para localizar la configuración activa, normalmente `~/.dosya/config.json` o `$XDG_CONFIG_HOME/dosya/config.json`. Iniciar sesión de nuevo combina la autenticación con ese archivo y conserva el espacio de trabajo por defecto.

## Sustituye el valor por defecto a propósito

Para comandos que aceptan rutas, la prioridad del espacio de trabajo es:

1. Prefijo explícito `ws_ID:path/to/item` en la referencia.
2. `--workspace ws_ID` o `-w ws_ID` en el comando.
3. El `default_workspace` guardado.

Ejemplos:

```bash
# Uses the saved default.
dosya info reports/q3.pdf

# Overrides the default for this command.
dosya info reports/q3.pdf --workspace ws_OTHER

# The prefix belongs to the reference and wins over --workspace.
dosya info ws_EXPLICIT:reports/q3.pdf --workspace ws_OTHER
```

Los ID de archivo como `file_…` se resuelven globalmente sin espacio de trabajo para buscarlos. Los ID de carpeta y nombres en comandos que necesitan espacio de trabajo pueden exigir contexto. Si la ruta no lo tiene, el resolutor indica `No workspace for "PATH". Use ws_id:path, --workspace <id>, or set a default workspace.`

`dosya ls` tiene su propia forma posicional: `dosya ls ws_ID` toma el primer argumento antes que `--workspace` y el valor guardado por defecto. Usa un único mecanismo de contexto por comando para facilitar la revisión.

## Comprueba antes de escribir o eliminar

Haz una lectura sin cambios con el mismo contexto que vayas a usar:

```bash
TARGET_WORKSPACE='ws_REPLACE_ME'
dosya ls --workspace "$TARGET_WORKSPACE" --json > workspace-check.json
```

Revisa `workspace_id`, nombres de carpetas conocidas e ID de archivos devueltos. Pasa el mismo valor `--workspace` a la escritura:

```bash
dosya upload ./sample.txt --workspace "$TARGET_WORKSPACE" --folder fld_REPLACE_ME
```

Para automatizar, es más fácil auditar `--workspace` o el prefijo `ws_ID:` explícitos que heredar un valor por defecto mutable del equipo. Cambiarlo afecta a futuros comandos por ruta, pero no mueve archivos ni cambia el espacio de trabajo activo de la web.

<figure class="help-screenshot"><a href="/screenshots/api-key-listed-2026-10-10.webp"><img src="/screenshots/api-key-listed-2026-10-10.webp" alt="Lista de claves de API de dosya para comparar el alcance de la credencial con el espacio de trabajo elegido en la CLI." width="1160" height="750" loading="lazy" decoding="async" /></a><figcaption>La elección de espacio de trabajo en la CLI no amplía el alcance guardado de la clave de API. Revisa ambos si falta o se rechaza un espacio de trabajo. <a href="/screenshots/api-key-listed-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resuelve un contexto inesperado

**`Workspace ID required.`** Proporciona `dosya ls ws_ID`, añade `--workspace ws_ID` o fija `default_workspace`.

**Una ruta se resuelve en otro espacio de trabajo.** Revisa primero el prefijo `ws_ID:`, después las opciones y por último `dosya config get default_workspace`.

**Se aceptó el valor por defecto, pero falla el listado.** `workspace use` guarda texto localmente sin validarlo. Copia el ID actual de `dosya workspace list` y fíjalo de nuevo.

**El espacio de trabajo aparece, pero una operación devuelve 403.** Se eligió correctamente. Revisa el permiso de la clave, el acceso al protocolo, el rol, la restricción a carpetas, los bloqueos y las condiciones de origen de esa operación.

**Dos espacios de trabajo tienen la misma ruta de archivo.** Usa `ws_ID:path` o un ID de archivo en scripts repetibles. Los nombres de archivos y carpetas no son ID válidos para toda la cuenta.

## Resultado esperado

El listado sin cambios y la web identifican el mismo espacio de trabajo y contenido conocido. Los comandos posteriores lo indican expresamente o heredan un valor por defecto verificado, sin buscar por nombres visibles ambiguos.

## Guías relacionadas

- [Autentica la CLI](/developers/cli-authenticate)
- [Revisa el punto de conexión y la configuración de la CLI](/developers/cli-review-config)
- [Cambia de espacio de trabajo en la web](/account/switch-workspaces)
