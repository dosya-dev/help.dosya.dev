---
{
  "articleId": "hc-cli-backup-folder",
  "locale": "es",
  "revision": 1,
  "title": "Haz una copia de seguridad de una carpeta con la CLI de dosya",
  "summary": "Configura un emparejamiento de sincronización que solo sube, ejecútalo de forma programada, lee su código de salida y su resultado JSON, y comprueba la copia con dosya verify.",
  "category": "developers",
  "articleSlug": "cli-backup-folder",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Revisado localmente el 11/12/2026 con apps/cli/src/commands/sync.ts, apps/cli/src/commands/verify.ts, apps/cli/src/sync/outcome.ts, apps/cli/src/sync/engine.ts, apps/cli/src/compare.ts y apps/cli/tests/unit/backup-ready-2026-12-11.test.ts para la CLI 1.2.0. No se ejecutaron comandos en producción.",
  "related": [
    "hc-api-key-backup",
    "hc-cli-handle-exit-codes",
    "hc-cli-verify-scheduled-job",
    "hc-cli-upload-directory"
  ],
  "keywords": [
    "copia de seguridad con la CLI de dosya",
    "copia de seguridad programada",
    "sincronización push-safe",
    "dosya verify",
    "copia de seguridad con cron en la nube",
    "ayuda de dosya"
  ],
  "sourceRevision": 1,
  "sourceHash": "5a1e575ad1640a918cd3f26b816d6c9f5dce91b0dc62e5dea0252fd7622dea8e"
}
---
La CLI de dosya puede mantener de forma programada una copia de una carpeta fuera de tu equipo. Esta configuración usa un emparejamiento de sincronización en modo **push-safe**, que sube los archivos nuevos y modificados y nunca elimina nada en dosya, y después revisa la copia con `dosya verify`. Necesitas la CLI 1.2.0 o posterior; ejecuta `dosya --version` para saber cuál tienes.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp" type="image/webp" /><img src="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" alt="Cuatro paneles: añade un emparejamiento de sincronización push-safe, programa dosya sync run, interpreta los códigos de salida 0, 6 y 1 y comprueba la copia con dosya verify." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>El diagrama muestra cómo añadir un emparejamiento push-safe, programar la ejecución, leer su código de salida y comprobar la copia con <code>dosya verify</code>. <a class="workflow-map-full" href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-light-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11.webp" data-dark-href="/screenshots/cli-backup-folder-help-workflow-2026-12-11-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- En el equipo que tiene la carpeta, inicia sesión en la CLI con una [clave de API Copia de seguridad](/developers/api-key-backup). Puede subir y comprobar archivos, pero no eliminarlos ni compartirlos.
- Elige la carpeta de destino en dosya, por ejemplo `ws_example:Backups/Archive`. El emparejamiento copia ahí el contenido de la carpeta local.
- Decide cada cuánto se ejecuta la tarea. Una ejecución nocturna sirve para la mayoría de las carpetas; la primera es la más larga porque todos los archivos son nuevos.

## Pasos

1. Añade el emparejamiento con `dosya sync add ~/Archive ws_example:Backups/Archive --mode push-safe` y apunta el ID que muestra `dosya sync list`.
2. Ejecuta `dosya sync run --dry-run` para ver el plan. Después ejecuta `dosya sync run` una vez a mano y espera a que termine la primera subida.
3. Programa `dosya sync run --json` con cron, launchd o el Programador de tareas, con la ruta absoluta del binario `dosya`, y guarda stdout en un archivo de registro.
4. Haz que la tarea actúe según el código de salida: 0 significa que se subió todo, 6 que parte de la ejecución falló y conviene reintentarla, y 1 que no se pudo hacer nada.
5. Ejecuta `dosya verify --pair <pair-id>` tras la primera ejecución completa y luego cada semana. Compara cada archivo local con su copia en dosya mediante SHA-256.
6. Si verify sale con 6, la copia está incompleta: vuelve a ejecutar `dosya sync run` y verifica otra vez hasta obtener 0.

## Ejemplos de programación

En Linux o macOS con cron, una ejecución nocturna a las 02:30 queda así:

```sh
30 2 * * * /usr/local/bin/dosya sync run --json >> "$HOME/dosya-backup.log" 2>> "$HOME/dosya-backup.err"; echo "exit $?" >> "$HOME/dosya-backup.log"
```

En macOS, launchd puede lanzar el mismo comando desde un LaunchAgent con `StartCalendarInterval`. En Windows, el Programador de tareas puede iniciar `dosya.exe sync run --json` y guardar el último resultado de la tarea, que es el código de salida.

## Qué hace push-safe

Un emparejamiento push-safe sube los archivos nuevos en local y sube cada archivo modificado como versión nueva de la copia en dosya. Nunca elimina, cambia el nombre ni mueve nada en dosya, así que un archivo que borras o renombras en local sigue en la copia con su nombre anterior. Si otra persona elimina un archivo en dosya, la siguiente ejecución lo vuelve a subir, siempre que su carpeta siga existiendo allí; si se eliminó la carpeta entera, la ejecución informa de esos archivos en lugar de crear la carpeta de nuevo. Si también quieres reflejar las eliminaciones locales, usa el modo **push**, que necesita una clave capaz de eliminar.

Al añadir el emparejamiento, usa `--exclude '<glob>'` o un archivo `.dosyaignore` en la carpeta para dejar fuera cachés y archivos temporales. Añade `--one-file-system` cuando la carpeta sea un disco entero, para saltarte las unidades montadas y las carpetas del sistema.

## Cómo leer el resultado

Con `--json`, la ejecución imprime un objeto por emparejamiento. Su `status` vale `ok`, `partial` o `failed`, `failures` enumera cada problema con el motivo del servidor y `files` recoge cada acción planificada con su ruta y `done` o `failed`. Para listar los archivos que no se subieron:

```sh
jq -r '.[].files[] | select(.status=="failed") | .path' run.json
```

`dosya verify` clasifica cada archivo como idéntico, solo del mismo tamaño (dosya aún no ha calculado su hash), distinto, ausente en dosya o presente solo en dosya. Los archivos que solo están en dosya son normales con push-safe, porque las eliminaciones locales se conservan. Añade `--strict` si la tarea también debe fallar con coincidencias solo de tamaño y con archivos de más.

## Resultado esperado

La ejecución programada sale con 0, su JSON muestra `"status": "ok"` y `dosya verify --pair <pair-id>` sale con 0 y marca todos los archivos locales como idénticos.

## Solución de problemas

**La ejecución sale con 6 todas las noches.** Lee `failures` en el JSON. Un archivo que cambia mientras se lee, o uno que rechazan las reglas de subida del espacio de trabajo, falla en cada ejecución hasta que corrijas la causa.

**`dosya verify` muestra muchos archivos solo del mismo tamaño.** Algunas subidas, como los archivos grandes multiparte, se procesan en segundo plano para calcular su hash después de llegar. Vuelve a verificar más tarde; el número baja a medida que termina ese cálculo.

**La ejecución programada no encuentra su credencial.** La tarea se ejecuta con otro usuario o con otra carpeta personal. Inicia sesión como ese usuario o pasa la clave en la variable de entorno `DOSYA_API_KEY` desde el almacén de secretos del planificador.

**Un archivo se sobrescribió por error.** Abre el archivo en dosya y restaura la versión anterior desde su historial de versiones con tu propia cuenta.

## Guías relacionadas

- [Crea una clave de API para copias de seguridad](/developers/api-key-backup)
- [Gestiona códigos de salida de la CLI de dosya](/developers/cli-handle-exit-codes)
- [Verifica una tarea programada de la CLI](/developers/cli-verify-scheduled-job)
- [Sube un directorio con la CLI de dosya](/developers/cli-upload-directory)
