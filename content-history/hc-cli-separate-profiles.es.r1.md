---
{
  "articleId": "hc-cli-separate-profiles",
  "locale": "es",
  "revision": 1,
  "title": "Separa perfiles de la CLI de dosya",
  "summary": "Aísla credenciales con raíces XDG distintas o claves de entorno y verifica la cuenta y el espacio de trabajo de destino antes de cada tarea de la CLI.",
  "category": "developers",
  "articleSlug": "cli-separate-profiles",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente el 15/10/2026 con apps/cli/src/config.ts, apps/cli/src/parse-args.ts, apps/cli/src/commands/config-cmd.ts y apps/cli/src/commands/whoami.ts. No se cambiaron perfiles en producción.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "separar perfiles de CLI",
    "automatización con la CLI de dosya",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "6ce28624c74eac3d3d1af501de7c3c582de5e02ecc82644d745569ca5d6dcd61"
}
---
La CLI no guarda perfiles con nombre ni tiene la opción `--profile`. Aísla identidades con directorios `XDG_CONFIG_HOME` distintos o inyecta valores `DOSYA_API_KEY` diferentes en cada proceso.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" alt="Cuatro paneles: crea raíces XDG privadas, inicia sesión sin una opción de perfil inexistente, comprueba whoami y fija el espacio de trabajo." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El diagrama muestra cómo crear raíces XDG privadas, iniciar sesión sin una opción de perfil inexistente, comprobar whoami y fijar el espacio de trabajo. <a class="workflow-map-full" href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-separate-profiles-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- El archivo XDG habitual es `$XDG_CONFIG_HOME/dosya/config.json`. Sin configuración XDG, se usa `~/.dosya/config.json`.
- La prioridad de claves es `--key`, después `DOSYA_API_KEY` y luego la configuración. La URL base del entorno tiene prioridad sobre el valor guardado y el predeterminado.
- La CLI crea su directorio con modo 0700 y el archivo con 0600. Los permisos existentes demasiado amplios generan un aviso.

## Pasos

1. Crea una raíz privada por identidad, como `~/.config/dosya-work` y `~/.config/dosya-personal`, y restringe cada directorio superior al propietario de la cuenta.
2. Define `XDG_CONFIG_HOME` para la identidad deseada y guarda su clave mediante stdin, no como argumento literal. No inventes `--profile`: el analizador no la admite.
3. Ejecuta `XDG_CONFIG_HOME=… dosya whoami --json` y comprueba el ID de cuenta esperado antes de modificar datos.
4. Indica el espacio de trabajo expresamente en comandos que lo admitan o verifica el actual devuelto por la lectura correspondiente. Aislar la configuración no elige un espacio de trabajo.
5. En tareas efímeras, usa preferentemente `DOSYA_API_KEY` del almacén de secretos del planificador y una raíz XDG vacía y aislada. Recuerda que `--key` tiene prioridad sobre ambas fuentes.
6. Registra la etiqueta no secreta del perfil, la raíz, el ID de cuenta verificado y el ID del espacio de trabajo. Impide la ejecución si algún valor difiere de la definición de la tarea.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Vista general de la CLI de dosya con instalación y comandos para separar perfiles." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vista general de la CLI ofrece instalación y referencias de comandos para «Separa perfiles de la CLI de dosya». <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Cada proceso obtiene la clave prevista de una raíz privada o del entorno, verifica la cuenta y actúa solo en el espacio de trabajo comprobado expresamente. No necesita una opción de perfiles inexistente.

## Solución de problemas

**Aparece otra cuenta.** Busca un `--key` o `DOSYA_API_KEY` con mayor prioridad antes de editar el archivo de configuración.

**La CLI avisa de permisos.** Restaura 0700 en el directorio y 0600 en `config.json`. Comprueba después quién es el propietario.

**Dos tareas siguen interfiriendo.** Usa valores `XDG_CONFIG_HOME` distintos y evita exportar una clave compartida en el shell superior.

## Guías relacionadas

- [Autentica la CLI de dosya](/developers/cli-authenticate)
- [Usa la salida JSON de la CLI](/developers/cli-json-output)
