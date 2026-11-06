---
{
  "articleId": "hc-cli-json-output",
  "locale": "es",
  "revision": 1,
  "title": "Usa la salida JSON de la CLI de dosya",
  "summary": "Usa --json para obtener comprobantes propios de cada comando, separa los avisos de stdout y consulta el objeto documentado de cada comando, sin suponer un esquema común.",
  "category": "developers",
  "articleSlug": "cli-json-output",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente el 15/10/2026 con apps/cli/src/parse-args.ts, apps/cli/src/output.ts, apps/cli/src/commands/whoami.ts y apps/cli/src/commands/config-cmd.ts. No se ejecutaron comandos en producción.",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer"
  ],
  "keywords": [
    "salida JSON de CLI",
    "flujos avanzados de la CLI de dosya",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "1758e5edbd8d91a48c892e2b97f47fcdbb7f6c8fd0dfc9b53961b56ea9a568b1"
}
---
Usa `--json` o `-j` para pedir JSON con sangría en stdout. dosya no envuelve todos los comandos en un esquema universal `{ok,data}`: `whoami` devuelve el objeto de usuario, los listados conservan la estructura de su API y usage crea su propio informe.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" alt="Cuatro paneles: pide JSON con flujos separados, guarda el estado del proceso, analiza la estructura propia del comando y valida los campos necesarios." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El diagrama muestra cómo pedir JSON con flujos separados, guardar el estado del proceso, analizar la estructura del comando y validar los campos necesarios. <a class="workflow-map-full" href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-json-output-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-json-output-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Confirma que el comando ofrece los campos necesarios para tu script ejecutándolo una vez con datos desechables o de solo lectura.
- Captura stderr por separado. Los avisos y la información de depuración siguen ahí incluso en modo JSON.
- `config get` oculta la clave de API guardada. Su JSON sirve para diagnosticar con seguridad, pero no para reproducir la credencial.

## Pasos

1. Haz una prueba de solo lectura, como `dosya whoami --json`, redirigiendo stdout y stderr a archivos separados.
2. Guarda el código de salida antes de analizar. Un comando con código distinto de cero puede dejar stdout vacío o incompleto aunque stderr explique el fallo.
3. Analiza la estructura real del nivel superior. En `whoami`, lee los campos de usuario directamente. En `ls`, inspecciona la envoltura del listado en vez de esperar las mismas claves.
4. Elige solo los valores necesarios con `jq -e` para que un campo ausente haga fallar el script. No guardes la respuesta completa de cuenta o archivo si basta un ID.
5. Guarda stderr con el registro de la tarea y el JSON de stdout como comprobante procesable automáticamente. Nunca los mezcles con `2>&1` antes de un analizador JSON.
6. Comprueba el significado del resultado, como el ID de espacio de trabajo previsto o el ID de archivo devuelto, antes de iniciar un comando dependiente.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Vista general de la CLI de dosya con instalación y referencias de comandos para usar su salida JSON." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vista general de la CLI ofrece las referencias de instalación y comandos para «Usa la salida JSON de la CLI de dosya». <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

Un comando correcto escribe en stdout un documento JSON válido propio del comando, con progreso y avisos en stderr. El script comprueba tanto el estado de salida como los campos necesarios.

## Solución de problemas

**`jq` indica JSON no válido.** Confirma que no mezclaste stdout y stderr y revisa el código de salida original.

**Falta un campo de otro comando.** Consulta la estructura de salida de este comando. No hay una envoltura universal de resultados.

**La clave está oculta.** Es lo esperado en `config get`. Obtén los secretos del almacén que los proporcionó, no de la salida de diagnóstico de la CLI.

## Guías relacionadas

- [Instala la CLI](/developers/cli-install)
- [Transfiere con la CLI](/developers/cli-transfer)
