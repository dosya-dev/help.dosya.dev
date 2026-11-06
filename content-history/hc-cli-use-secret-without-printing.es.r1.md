---
{
  "articleId": "hc-cli-use-secret-without-printing",
  "locale": "es",
  "revision": 1,
  "title": "Pasa una credencial a la CLI sin mostrarla",
  "summary": "Proporciona una clave de API por stdin o una variable secreta de entorno, restringe los permisos del archivo y revoca credenciales guardadas sin registrarlas.",
  "category": "developers",
  "articleSlug": "cli-use-secret-without-printing",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado localmente el 15/10/2026 con apps/cli/src/commands/auth.ts, apps/cli/src/config.ts, apps/cli/src/commands/config-cmd.ts y apps/cli/tests. No se crearon ni revocaron credenciales en producción.",
  "related": [
    "hc-cli-auth",
    "hc-cli-json-output"
  ],
  "keywords": [
    "usar secreto en CLI sin mostrarlo",
    "automatización con la CLI de dosya",
    "ayuda de dosya",
    "API de almacenamiento en la nube"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebe1f0dc5e47ddabb37002517f9817f164c3f4f00b81e262111f3ff2d61e2984"
}
---
Las claves de API de dosya empiezan por `dos_`. Evita argumentos con secretos literales: la lista de procesos y el historial del shell pueden revelarlos. La CLI avisa si pasas una clave directamente por línea de comandos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" alt="Cuatro paneles: carga la clave en privado, pásala sin usar argv, borra el secreto temporal y elige el cierre de sesión local o la revocación en el servidor." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El diagrama muestra cómo cargar la clave en privado, pasarla fuera de argv, borrar el secreto temporal y elegir cierre local o revocación en el servidor. <a class="workflow-map-full" href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cli-use-secret-without-printing-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- Obtén la clave de un gestor de secretos aprobado al ejecutar la tarea.
- Usa un `XDG_CONFIG_HOME` privado para guardarla. Conserva los modos 0700 y 0600 del directorio y los archivos.
- `config get` oculta la clave. No diseñes procesos que intenten recuperarla de esa salida.

## Pasos

1. Carga el secreto en una variable temporal de entorno sin mostrarlo. Desactiva el trazado de comandos durante la obtención y la llamada a la CLI.
2. Para un comando, exporta `DOSYA_API_KEY` solo a ese proceso. Para guardar la autenticación, pasa el secreto por una tubería a la forma admitida de lectura de clave por stdin con `--key -`.
3. Ejecuta `dosya whoami --json` y valida la identidad prevista. Captura stdout y stderr sin mostrar el entorno.
4. Elimina la variable del shell justo tras el proceso. Evita que registros de tareas, informes de fallos o scripts de depuración vuelquen el entorno.
5. Usa el cierre de sesión local para quitar solo la credencial guardada en el equipo. Usa `logout --revoke` si también debes invalidar la clave del servidor.
6. Comprueba la revocación: si falla en el servidor, se conserva la clave local para reintentar. Un 401 elimina una credencial local ya inutilizable. Verifica que la salida de configuración siga ocultando la clave.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Vista general de la CLI de dosya con instalación y comandos para pasar credenciales sin mostrarlas." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La vista general de la CLI ofrece instalación y referencias de comandos para «Pasa una credencial a la CLI sin mostrarla». <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resultado esperado

La CLI se autentica sin poner la clave en argv ni en registros. Su archivo guardado sigue siendo privado y el cierre de sesión corresponde a la opción elegida: solo local o con revocación del servidor.

## Solución de problemas

**La CLI avisa de una clave literal.** Renueva la credencial expuesta y usa stdin o inyección de un secreto en el entorno.

**La revocación falla por la red.** La clave local se conserva para reintentar la acción del servidor. Protege hasta entonces el archivo de configuración.

**Un registro de CI contiene el entorno.** Quita los pasos que vuelcan el entorno y renueva la clave. Que `config get` la oculte no limpia los registros de otras herramientas.

## Guías relacionadas

- [Autentica la CLI de dosya](/developers/cli-authenticate)
- [Usa la salida JSON de la CLI](/developers/cli-json-output)
