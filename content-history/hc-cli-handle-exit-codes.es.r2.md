---
{
  "articleId": "hc-cli-handle-exit-codes",
  "locale": "es",
  "revision": 2,
  "title": "Gestiona códigos de salida de la CLI de dosya",
  "summary": "Controla el flujo de los scripts según los códigos de salida de la CLI, conserva stderr y distingue resultados de uso, autenticación, red, permisos, ejecución parcial y mantenimiento.",
  "category": "developers",
  "articleSlug": "cli-handle-exit-codes",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Revisado localmente el 11/12/2026 con apps/cli/src/index.ts, apps/cli/src/output.ts, apps/cli/src/errors.ts, apps/cli/src/sync/outcome.ts, apps/cli/src/commands/sync.ts, apps/cli/src/commands/verify.ts y apps/cli/src/commands/upload.ts para la CLI 1.2.0. No se ejecutaron comandos en producción.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "gestionar códigos de salida de CLI",
    "automatización con la CLI de dosya",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "633692c4c2bc62297d578cb2148c84cd60fc997730da23a9f4d96ea8cd700e1f"
}
---
La CLI usa códigos de salida estables: 0 éxito, 1 fallo genérico, 2 error de uso, 3 autenticación, 4 red, 5 prohibido, 6 parcial y 75 mantenimiento. Las salidas por señal siguen siendo 130 para SIGINT y 143 para SIGTERM. La salida 6 apareció en la CLI 1.2.0; comprueba tu versión con `dosya --version`.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" alt="Cuatro paneles: captura los flujos y el estado, distingue una salida 6 parcial de una salida 1 fallida, clasifica errores de uso o autenticación y reprograma por mantenimiento." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El diagrama muestra cómo capturar flujos y estado, distinguir una ejecución parcial (salida 6) de una fallida (salida 1), clasificar errores de uso o autenticación y reprogramar por mantenimiento. <a class="workflow-map-full" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-12-11-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Captura stdout, stderr y `$?` por separado. El texto habitual y el JSON van a stdout. Diagnósticos, avisos, depuración y progreso van a stderr.
- Decide qué clases puede reintentar la tarea. Los fallos de autenticación y permisos exigen corregir el problema, no reintentar sin pausa.
- Una respuesta 503 con código `surface_disabled` se convierte directamente en salida 75 de mantenimiento.

## Pasos

1. Ejecuta el comando sin enviar stdout directamente a otro proceso. Conserva antes ambos flujos y el estado de salida original.
2. Trata 0 como éxito del comando. Trata 6 como resultado parcial: `dosya sync run` hizo parte del trabajo, pero algunos archivos fallaron o hay eliminaciones retenidas, o bien `dosya verify` encontró archivos que faltan o no coinciden. Repite el mismo comando o lee su salida `--json` para saber qué archivos están afectados. Un `dosya upload` recursivo sigue saliendo con 1 cuando falla algún archivo, y con `--json` su comprobante enumera los archivos subidos y los fallidos.
3. Asocia 2 a sintaxis o argumentos no válidos, 3 a credencial ausente o rechazada y 5 a solicitante autenticado sin permiso.
4. Asocia 4 a fallo de transporte o conexión. Aplica reintentos limitados solo si es seguro repetir el comando.
5. Asocia 75 a mantenimiento temporal, incluido `surface_disabled`. Reprograma tras una espera aprobada por el operador, sin tratarlo como un error permanente de configuración.
6. Registra stderr y el estado numérico. Conserva 130 y 143 como cancelaciones para que el planificador no marque una tarea interrumpida como fallo de la aplicación.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Vista general de la CLI de dosya con instalación y comandos para gestionar códigos de salida." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vista general de la CLI ofrece instalación y referencias de comandos para «Gestiona códigos de salida de la CLI de dosya». <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La automatización decide según el estado numérico original, conserva los diagnósticos legibles de stderr y nunca analiza un mensaje para adivinar si el fallo fue de uso, autenticación, red, permiso o mantenimiento.

## Solución de problemas

**La cadena comunica el estado del analizador.** Guarda el estado del proceso de dosya antes de llamar a `jq` o activa expresamente la gestión de estados de comandos encadenados del shell.

**La salida 1 aporta pocos detalles.** Revisa stderr. Es la clase genérica de fallos sin un estado más específico. En `dosya sync run`, la salida 1 indica que no se pudo hacer nada de lo planificado; la salida 6, que se hizo una parte.

**Una tarea dio por buena la salida 6.** La salida 6 nunca indica éxito. Un planificador que solo comprueba si el código es distinto de cero ya la detecta; uno que solo busca el 1 la pasa por alto.

**Reintentar podría modificar los datos dos veces.** Comprueba primero el estado remoto. El código de salida identifica el tipo de fallo, no si el servidor confirmó la operación antes de perder la conexión.

## Guías relacionadas

- [Autentica la CLI de dosya](/developers/cli-authenticate)
- [Usa la salida JSON de la CLI](/developers/cli-json-output)
- [Haz una copia de seguridad de una carpeta con la CLI de dosya](/developers/cli-backup-folder)
