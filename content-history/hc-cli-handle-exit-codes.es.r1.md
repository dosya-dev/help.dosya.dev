---
{
  "articleId": "hc-cli-handle-exit-codes",
  "locale": "es",
  "revision": 1,
  "title": "Gestiona códigos de salida de la CLI de dosya",
  "summary": "Controla el flujo de los scripts según los códigos de salida de la CLI, conserva stderr y distingue errores de uso, autenticación, red, permisos y mantenimiento.",
  "category": "developers",
  "articleSlug": "cli-handle-exit-codes",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente el 15/10/2026 con apps/cli/src/index.ts, apps/cli/src/output.ts, apps/cli/src/errors.ts, apps/cli/src/client.ts, apps/cli/src/commands/rm.ts, apps/cli/src/commands/mv.ts, apps/cli/src/commands/download.ts y apps/cli/src/commands/sync.ts. No se ejecutaron comandos en producción.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "gestionar códigos de salida de CLI",
    "automatización con la CLI de dosya",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "6b7330c2bfd19550370d46d3a48f6924867223838f6b151ec34d2cf6544cde19"
}
---
La CLI usa códigos de salida estables: 0 éxito, 1 fallo genérico, 2 error de uso, 3 autenticación, 4 red, 5 prohibido y 75 mantenimiento. Las salidas por señal siguen siendo 130 para SIGINT y 143 para SIGTERM.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" alt="Cuatro paneles: captura los flujos y el estado, analiza el comprobante de un lote con --json y salida 1, clasifica errores de uso o autenticación y reprograma por mantenimiento." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El diagrama muestra cómo capturar flujos y estado, analizar el JSON de un lote ejecutado con `--json` que sale con 1 ante fallos parciales, clasificar errores de uso o autenticación y reprogramar por mantenimiento. <a class="workflow-map-full" href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-handle-exit-codes-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Captura stdout, stderr y `$?` por separado. El texto habitual y el JSON van a stdout. Diagnósticos, avisos, depuración y progreso van a stderr.
- Decide qué clases puede reintentar la tarea. Los fallos de autenticación y permisos exigen corregir el problema, no reintentar sin pausa.
- Una respuesta 503 con código `surface_disabled` se convierte directamente en salida 75 de mantenimiento.

## Pasos

1. Ejecuta el comando sin enviar stdout directamente a otro proceso. Conserva antes ambos flujos y el estado de salida original.
2. Trata 0 como éxito del comando. Si un lote se ejecutó con `--json`, uno o más elementos fallidos suelen producir JSON propio del comando y salida 1. Analiza el comprobante para conservar recuentos correctos y detalles de fallos.
3. Asocia 2 a sintaxis o argumentos no válidos, 3 a credencial ausente o rechazada y 5 a solicitante autenticado sin permiso.
4. Asocia 4 a fallo de transporte o conexión. Aplica reintentos limitados solo si es seguro repetir el comando.
5. Asocia 75 a mantenimiento temporal, incluido `surface_disabled`. Reprograma tras una espera aprobada por el operador, sin tratarlo como un error permanente de configuración.
6. Registra stderr y el estado numérico. Conserva 130 y 143 como cancelaciones para que el planificador no marque una tarea interrumpida como fallo de la aplicación.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Vista general de la CLI de dosya con instalación y comandos para gestionar códigos de salida." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vista general de la CLI ofrece instalación y referencias de comandos para «Gestiona códigos de salida de la CLI de dosya». <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La automatización decide según el estado numérico original, conserva los diagnósticos legibles de stderr y nunca analiza un mensaje para adivinar si el fallo fue de uso, autenticación, red, permiso o mantenimiento.

## Solución de problemas

**La cadena comunica el estado del analizador.** Guarda el estado del proceso de dosya antes de llamar a `jq` o activa expresamente la gestión de estados de comandos encadenados del shell.

**La salida 1 aporta pocos detalles.** Revisa stderr. Es la clase genérica de fallos sin un estado más específico.

**Reintentar podría modificar los datos dos veces.** Comprueba primero el estado remoto. El código de salida identifica el tipo de fallo, no si el servidor confirmó la operación antes de perder la conexión.

## Guías relacionadas

- [Autentica la CLI de dosya](/developers/cli-authenticate)
- [Usa la salida JSON de la CLI](/developers/cli-json-output)
