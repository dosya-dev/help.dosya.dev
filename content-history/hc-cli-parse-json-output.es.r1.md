---
{
  "articleId": "hc-cli-parse-json-output",
  "locale": "es",
  "revision": 1,
  "title": "Analiza JSON de la CLI de dosya en un script",
  "summary": "Conserva el estado de salida de la CLI, analiza el JSON propio de cada comando incluso con fallos parciales e inicia tareas dependientes solo tras verificar el éxito.",
  "category": "developers",
  "articleSlug": "cli-parse-json-output",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente el 15/10/2026 con apps/cli/src/output.ts, apps/cli/src/commands/whoami.ts, apps/cli/src/commands/ls.ts, apps/cli/src/commands/rm.ts, apps/cli/src/commands/mv.ts, apps/cli/src/commands/download.ts y apps/cli/src/commands/sync.ts. No se ejecutaron comandos en producción.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "analizar salida JSON de CLI",
    "automatización con la CLI de dosya",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "83c48c0a7a3c2f939082c7189a59d212d463438c04b3c654de42fea04091c68d"
}
---
Un script de shell robusto conserva el estado del proceso de dosya antes de ejecutar `jq`. Cada comando tiene su JSON. Los lotes suelen emitir comprobantes útiles de éxitos y fallos antes de salir con 1 si falló algún elemento.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" alt="Cuatro paneles: separa las salidas, conserva la clase de salida de la CLI, valida el JSON del comando e inspecciona los comprobantes de fallos del lote." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El diagrama muestra cómo separar salidas, conservar la clase de salida, validar el JSON del comando e inspeccionar fallos del lote antes de tareas dependientes. <a class="workflow-map-full" href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-parse-json-output-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Usa archivos temporales con permisos restrictivos para salidas que puedan contener nombres o ID.
- Conserva `set -o pipefail` si encadenas comandos, o evita encadenarlos para que el analizador no oculte el estado de la CLI.
- Elige una comprobación precisa con `jq -e` para la respuesta documentada del comando.

## Pasos

1. Crea archivos separados para stdout y stderr y ejecuta el comando con `--json`. Por ejemplo, `dosya whoami --json >result.json 2>result.err`.
2. Captura `status=$?` de inmediato y clasifícalo sin sustituirlo por el estado de `jq`. Conserva stderr junto al resultado numérico original.
3. Si stdout no está vacío, ejecuta `jq -e . result.json` aunque el código de salida no sea cero. Conserva la salida válida. Si no se puede analizar, informa de ello por separado sin perder el estado de dosya.
4. Aplica un selector propio del comando, como el ID de usuario necesario de `whoami` o la colección de elementos esperada de `ls`. No hay una envoltura universal.
5. En `mv`, `rm`, descarga recursiva o lotes de trash, star o sync, revisa las entradas `failures` y los recuentos de éxito. Un trabajo parcial suele producir JSON válido y salir con 1.
6. Inicia tareas dependientes solo con estado 0 de dosya y el estado esperado del comando comprobado. Conserva un comprobante parcial sin datos sensibles para recuperar el proceso y elimina los temporales sensibles.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Vista general de la CLI de dosya con instalación y comandos para analizar JSON en un script." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vista general de la CLI ofrece instalación y referencias de comandos para «Analiza JSON de la CLI de dosya en un script». <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

El script conserva la clase de fallo de la CLI, extrae comprobantes útiles de salidas válidas con código distinto de cero e inicia tareas dependientes solo tras el código 0 y la comprobación del estado esperado propio del comando.

## Solución de problemas

**El archivo JSON está vacío.** Lee stderr y el estado guardado del proceso. No dejes que `jq` se convierta en el fallo comunicado.

**Un lote sale con 1 y JSON válido.** Conserva los recuentos correctos y los fallos, corrige o comunica cada elemento fallido y mantén la tarea global como fallida.

**Los avisos impiden analizar.** Deben estar en stderr. Quita la mezcla de flujos y confirma que el script usa el binario actual de la CLI.

## Guías relacionadas

- [Autentica la CLI de dosya](/developers/cli-authenticate)
- [Usa la salida JSON de la CLI](/developers/cli-json-output)
