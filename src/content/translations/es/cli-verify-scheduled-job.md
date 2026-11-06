---
{
  "articleId": "hc-cli-verify-scheduled-job",
  "locale": "es",
  "revision": 1,
  "title": "Verifica una tarea programada de la CLI",
  "summary": "Ejecuta una tarea con rutas, secreto y espacio de trabajo explícitos. Conserva el JSON y el código de salida y verifica el resultado remoto antes de darla por correcta.",
  "category": "developers",
  "articleSlug": "cli-verify-scheduled-job",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente el 15/10/2026 con apps/cli/src/index.ts, apps/cli/src/runtime.ts, apps/cli/src/config.ts, apps/cli/src/output.ts y packages/prod-smoke. No se ejecutaron tareas programadas en producción.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "verificar tarea programada de CLI",
    "automatización con la CLI de dosya",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "d981bc267339d24272cfa99dc11d7e479508648f6fb875996ca07508e93e860e"
}
---
Los planificadores ofrecen un entorno mínimo y pueden ejecutarse desde un directorio inesperado. Una tarea fiable de dosya usa rutas absolutas, aislamiento explícito de credenciales, salida estructurada y una lectura de verificación aparte.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14.webp" alt="Cuatro paneles: registra el contexto del planificador, verifica la identidad y el espacio de trabajo, clasifica la salida original y comprueba el estado remoto." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El diagrama muestra cómo registrar el contexto del planificador, verificar identidad y espacio de trabajo, clasificar la salida original y comprobar el estado remoto. <a class="workflow-map-full" href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-verify-scheduled-job-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Usa rutas absolutas para el binario y la entrada local. El tiempo de espera predeterminado es de 30 segundos. Define un `--timeout` positivo solo si la operación necesita otro límite.
- Inyecta `DOSYA_API_KEY` desde el planificador o asigna un `XDG_CONFIG_HOME` privado. No existe la opción `--profile`.
- Fija y verifica el espacio de trabajo antes de modificar datos.

## Pasos

1. Al empezar, registra la hora UTC, la versión de la CLI, el ejecutable absoluto, el nombre no secreto de la tarea y el espacio de trabajo esperado. No registres el secreto ni el entorno completo.
2. Ejecuta `whoami --json` con la credencial programada y rechaza cuentas inesperadas. Confirma el espacio de trabajo de destino con una lectura explícita.
3. Ejecuta el comando de la tarea con rutas absolutas, `--json` y el tiempo de espera aprobado. Redirige stdout y stderr a archivos protegidos separados.
4. Guarda el estado original del proceso. Clasifica 3 como autenticación, 4 red, 5 prohibido, 75 mantenimiento y 130 o 143 cancelación. Reintenta solo operaciones seguras de repetir.
5. Analiza el comprobante propio del comando y extrae el ID del recurso. Revisa fallos parciales del lote sin suponer un éxito genérico.
6. Verifica en remoto mediante una lectura el ID, la carpeta superior, el nombre, el tamaño o el estado de eliminación previstos. Marca la tarea como correcta solo si coincide el estado esperado.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Vista general de la CLI de dosya con instalación y comandos para verificar una tarea programada." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vista general de la CLI ofrece instalación y referencias de comandos para «Verifica una tarea programada de la CLI». <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El planificador registra identidad, comprobante del comando, estado de salida y estado esperado remoto verificado con solo lectura. Una salida local cero sin el estado remoto previsto no puede considerarse una ejecución correcta.

## Solución de problemas

**Funciona manualmente, pero no al programarlo.** Compara la ruta del ejecutable, el directorio de trabajo, la raíz XDG, la inyección del secreto y el acceso a la red.

**La tarea agota el tiempo de espera.** Aumenta un `--timeout` positivo solo tras confirmar que lo permiten la operación y el plazo del planificador.

**Una modificación da salida 4 de red.** Lee el estado remoto antes de reintentar. Un fallo de transporte no demuestra que el servidor rechazara la escritura.

## Guías relacionadas

- [Autentica la CLI de dosya](/developers/cli-authenticate)
- [Usa la salida JSON de la CLI](/developers/cli-json-output)
