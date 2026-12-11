---
{
  "articleId": "hc-cli-upload-directory",
  "locale": "es",
  "revision": 2,
  "title": "Sube un directorio con la CLI de dosya",
  "summary": "Sube carpetas desde la línea de comandos con opciones de espacio de trabajo y carpeta, rutas recursivas, progreso, informes de fallos parciales, transferencias reanudables y repeticiones que omiten los archivos ya subidos.",
  "category": "developers",
  "articleSlug": "cli-upload-directory",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "Revisado localmente el 11/12/2026 con apps/cli/src/commands/upload.ts, apps/cli/src/compare.ts, apps/cli/src/multipart.ts y apps/cli/tests/unit/backup-ready-2026-12-11.test.ts para la CLI 1.2.0. No se ejecutaron comandos en producción.",
  "related": [
    "hc-cli-install",
    "hc-cli-transfer",
    "hc-cli-backup-folder"
  ],
  "keywords": [
    "subir directorio con CLI",
    "subir carpeta desde línea de comandos",
    "subida recursiva",
    "subida multiparte",
    "reanudar subida",
    "ID de espacio de trabajo",
    "almacenamiento en la nube"
  ],
  "sourceRevision": 6,
  "sourceHash": "4d4256f88c6d947aae5e9a04fced2d20ea8b35d815332e82a454576c7ce4bbaa"
}
---
Usa `dosya upload ./sample-source --recursive --workspace ws_example` para subir una carpeta desde la línea de comandos. Sustituye el marcador del espacio de trabajo por su ID real. Por defecto, dosya crea o reutiliza una carpeta de destino llamada `sample-source` y conserva las rutas de los archivos. `--contents` coloca el contenido directamente en el destino elegido.

<figure class="help-screenshot"><a href="/screenshots/cli-upload-directory-help-workflow-2026-10-14.webp"><img src="/screenshots/cli-upload-directory-help-workflow-2026-10-14.webp" alt="Sube un directorio con la CLI de dosya: ejecuta la subida recursiva y conserva el resumen. El destino contiene la estructura de directorios esperada." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Sube un directorio con la CLI de dosya: ejecuta la subida recursiva y conserva el resumen. El destino contiene la estructura esperada. <a href="/screenshots/cli-upload-directory-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La imagen ilustra el flujo. Las opciones y los límites se comprobaron con el analizador de comandos y la implementación de transferencias actuales.

## Autentícate y elige el destino

Instala la CLI y comprueba `dosya upload --help`. En [Perfil → Claves API](https://app.dosya.dev/profile/api), pulsa **Crear clave API**, elige **Acceso completo** para explorar y subir, permite **API REST** en las restricciones de protocolo y fija el espacio de trabajo si hace falta. Guarda la clave completa tras **Generar clave**.

```sh
dosya auth login
dosya workspace list
dosya workspace use ws_example
```

Introduce la credencial en el campo oculto **Enter API key:**. Sustituye `ws_example` por el ID del listado de espacios de trabajo. El último comando guarda ese valor predeterminado. Puedes omitirlo e indicar `--workspace` en cada subida. La variable `DOSYA_API_KEY` tiene prioridad sobre la clave guardada. La CLI tiene una configuración guardada, sin perfiles de cuenta con nombre. Comprueba la cuenta y el espacio de trabajo antes de transferir archivos privados.

Tu pertenencia debe permitir subir y crear las carpetas necesarias. Una clave solo de subida no permite explorar y verificar; una de solo lectura no permite subir. Las reglas del espacio de trabajo, los límites de clave, la cuota de almacenamiento y las restricciones de carpeta siguen aplicándose al acceso completo. Para usar una carpeta existente, obtén su ID con `dosya ls --workspace ws_example` y pasa `--folder fld_example`. Debe pertenecer al espacio de trabajo elegido y estar dentro de tu alcance permitido.

## Revisa la estructura local antes de subir

- Se recorren los directorios anidados. Se incluyen archivos normales ocultos, como `.env` y archivos con punto inicial. No hay archivo de exclusiones ni opción para excluir en este comando. Prepara un directorio con los archivos elegidos si hay secretos o archivos que no quieras subir.
- Se omiten enlaces simbólicos anidados, sockets y dispositivos. La salida normal muestra **Skipping … non-regular file(s)**. La ruta inicial se consulta con un stat normal del sistema: no uses un enlace simbólico como origen si quieres evitar su destino.
- Solo se crean directorios necesarios para los archivos aceptados. No se copian subdirectorios vacíos. Si no hay archivos normales, falla con **Directory is empty.**
- Los nombres de archivos activos coincidentes en la misma carpeta se incorporan como versiones nuevas, no como otro archivo independiente; una clave **Solo subidas** rechaza esos archivos. Sin `--skip-existing`, repetir la subida crea versiones aunque el archivo no haya cambiado. Los archivos que solo están en remoto nunca se eliminan.

Mantén los archivos de origen sin cambios hasta completar la transferencia y la verificación. Prueba primero con otra carpeta si el destino ya contiene copias de trabajo.

## Pasos para subir el directorio

```sh
dosya upload ./sample-source --recursive --workspace ws_example --parallel 3
```

Para anidarlo bajo una carpeta remota existente:

```sh
dosya upload ./sample-source --recursive --workspace ws_example --folder fld_example
```

Para omitir el nivel adicional `sample-source`:

```sh
dosya upload ./sample-source --recursive --contents --workspace ws_example --folder fld_example
```

Pon entre comillas las rutas locales con espacios. `--recursive` se abrevia `-r`; `--workspace`, `-w`. Hay **3** subidas simultáneas por defecto y un máximo de **16**. Lo fija `--parallel` o `-c`. La CLI reduce la concurrencia del directorio al límite inferior de sesiones del espacio de trabajo. En un solo archivo multiparte, controla las partes paralelas.

Los archivos normales de hasta **5 MiB** se agrupan en solicitudes de hasta **200 archivos** y **48 MiB** de datos. Se ejecutan hasta **4** lotes a la vez, limitados también por tu concurrencia elegida. Si no se puede usar un lote, se recurre a subidas individuales. Los archivos de más de **50 MiB** usan subidas reanudables con partes de **10 MiB**; la última puede ser menor. Son umbrales de transferencia, no un permiso para subir archivos de cualquier tamaño: las reglas de extensión, el tamaño máximo, la cuota del miembro y el almacenamiento libre pueden rechazarlo.

La CLI lee las reglas del espacio de trabajo antes de crear carpetas. La salida normal muestra hasta **10** rutas rechazadas y sigue con los archivos aceptados. Omitir infracciones no demuestra que se haya subido todo el directorio. Con `--json`, cualquier archivo rechazado produce `files_rejected` y salida **2** antes de crear carpetas. Si la estimación no cabe en la cuota, el cliente avisa y deja que el servidor decida para cada archivo. Algunos pueden fallar.

## Lee el resultado y verifica la estructura remota

La salida normal indica primero recuento de archivos y tamaño total. El progreso interactivo va a stderr, seguido de **Done. N uploaded, M failed.** Usa JSON para obtener ID y resultados por archivo en un script:

```sh
dosya upload ./sample-source --recursive --workspace ws_example --json > upload-result.json
```

El resultado del directorio contiene `uploaded`, `failed`, `failures` y `files`. Los éxitos incluyen ID, nombre, tamaño y versión. Comprueba el estado de salida del proceso además del JSON. Los fallos de transferencia o creación de carpetas dan **1**, aunque otros archivos se completen. Las categorías globales incluyen **2** uso, **3** autenticación, **4** red, **5** prohibido y **75** mantenimiento. El éxito es **0**.

Abre **Archivos** en el mismo espacio de trabajo y revisa la raíz creada y las carpetas anidadas. Compara nombres, tamaños y recuentos con la estructura local. Descarga y abre un archivo representativo. Revisa rutas omitidas y avisos. Si no se puede crear una carpeta, sus descendientes pueden acabar en una carpeta superior existente: el recuento de éxitos no demuestra por sí solo que la estructura sea correcta.

## Interrupciones, reanudación y reintentos seguros

Ctrl+C muestra **Interrupted.** y sale con **130**. Los archivos completados y las carpetas creadas siguen en el almacenamiento en la nube. Interrumpir no revierte una transacción ni los elimina.

En archivos multiparte, el cliente escribe `<local-file>.dosya-upload` antes de enviar datos y lo elimina al completar. Una subida posterior del mismo archivo puede reutilizar partes si coinciden tamaño y hora de modificación, y las URL de reanudación pertenecen al servidor de API configurado. Conserva el archivo asociado para reintentar y no lo edites. Las subidas de un solo flujo reintentan fallos transitorios hasta **3** veces, tras **1, 3 y 8 segundos**. Un rechazo 4xx no se repite como fallo transitorio.

Para un directorio interrumpido, o para una carpeta que vuelves a subir cada noche, repite el mismo comando con `--skip-existing`:

```sh
dosya upload ./sample-source --recursive --skip-existing --workspace ws_example
```

Antes de enviar nada, la CLI lee lo que ya hay en el destino y compara cada archivo local con el que ocupa la misma ruta, por tamaño y SHA-256. Los que coinciden se omiten, los modificados se suben como versión nueva y los nuevos se suben como siempre. La salida normal muestra **N file(s) already on dosya, skipped** antes de la transferencia, y `--json` añade `skipped` y `skipped_files`. Si dosya aún no ha calculado el hash de un archivo, la comparación usa solo el tamaño y la salida indica cuántos casos hubo. La opción necesita una clave capaz de listar archivos: las claves Solo lectura no pueden subir y las Solo subidas no pueden listar, así que usa Copia de seguridad o Acceso completo. Si no se puede leer el listado, no se sube nada. Sin la opción, repetir el comando envía otra vez todos los archivos y cada uno pasa a ser una versión nueva de sí mismo.

El análisis recursivo nunca sube los archivos asociados `.dosya-upload`. Si la sesión antigua ya no sirve, elimina solo el archivo asociado de ese archivo al reiniciarlo deliberadamente. No afecta a archivos ya guardados en la nube.

## Resuelve el rechazo exacto

| Salida | Siguiente acción |
| --- | --- |
| `Use --recursive to upload a directory.` | Añade `--recursive` tras revisar el origen. |
| `Workspace ID required.` | Indica `--workspace` o define uno predeterminado con `dosya workspace use`. |
| `Every file was refused by this workspace's upload rules.` | Revisa restricciones de extensión y tamaño. No reintentes la misma entrada. |
| `--version-of can only be used with a single file.` | Usa una subida recursiva normal o sube un archivo sustituto con destino de versión explícito. |
| `Warning: failed to create folder` | No te fíes de los recuentos. Mira dónde acabaron sus archivos y corrige los permisos de carpeta o el destino antes de reintentar. |

La opción `--version-of` sirve para un archivo, no un directorio. Permite elegir expresamente un archivo existente. La recuperación de versiones depende de la conservación del historial del espacio de trabajo: guarda la carpeta local original hasta completar la verificación.

## Resultado esperado

Los archivos aceptados aparecen bajo el destino con sus rutas relativas previstas, o directamente en él si usaste --contents. El resultado completo incluye rutas omitidas o rechazadas y fallos parciales, además de los archivos subidos. Revísalos antes de dar la carpeta por completa.

## Guías relacionadas

- [Instala la CLI de dosya](/developers/cli-install)
- [Historial de versiones de archivos](/files/version-history)
- [Haz una copia de seguridad de una carpeta con la CLI de dosya](/developers/cli-backup-folder)
