---
{
  "articleId": "hc-cli-transfer",
  "locale": "es",
  "revision": 1,
  "title": "Sube y descarga archivos con la CLI de dosya",
  "summary": "Transfiere un archivo de prueba con espacio de trabajo y rutas explícitos. Entiende la reanudación, la concurrencia y la sobrescritura y verifica los datos descargados.",
  "category": "developers",
  "articleSlug": "cli-transfer",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 2026-10-14. Se verificaron opciones, resolución de rutas, filtrado de subidas, reintentos, umbrales multiparte, reanudación con archivos asociados, descarga por segmentos, renovación de URL, confirmaciones de sobrescritura, verificación ETag, JSON y salidas en apps/cli/src/commands/upload.ts; apps/cli/src/batch-upload.ts; apps/cli/src/multipart.ts; apps/cli/src/commands/download.ts; apps/cli/src/resolver.ts; apps/cli/tests/integration/upload.test.ts; apps/cli/tests/integration/download.test.ts; apps/cli/tests/unit/multipart.test.ts y apps/cli/README.md. Solo se usaron pruebas del repositorio local. No se hizo ninguna solicitud a producción. Corrección de unidades revisada localmente el 22/10/2026 con apps/api/src/pages/api/upload/init.ts y apps/api/src/lib/upload/body-pipeline.ts: el umbral multiparte es de 50 × 1024 × 1024 bytes, por lo que ahora se usa MiB. No se hizo ninguna solicitud a producción.",
  "related": [
    "hc-cli-workspace",
    "hc-cli-download-folder",
    "hc-upload-files"
  ],
  "keywords": [
    "subir con CLI de dosya",
    "descargar con CLI de dosya",
    "subida reanudable de archivos",
    "transferir archivos por línea de comandos",
    "subida de archivos"
  ],
  "sourceRevision": 7,
  "sourceHash": "8ee67f68bcd13283faa88e7e2da8dab1d8e2aaa33c7edfc0bcb6ae9f684ff8cf"
}
---
Empieza con un archivo no confidencial, un espacio de trabajo explícito y rutas locales de origen y descarga distintas. Una subida correcta crea contenido guardado en dosya. Una descarga con `--force` puede sustituir un archivo local. Comprueba la ida y vuelta antes de automatizar los comandos.

## Pasos

Elige un espacio de trabajo y, si quieres, un ID de carpeta de destino:

```bash
DOSYA_WORKSPACE_ID='ws_REPLACE_ME'
DOSYA_FOLDER_ID='fld_REPLACE_ME'

printf 'Dosya CLI transfer check\n' > cli-transfer-check.txt
dosya upload ./cli-transfer-check.txt \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --folder "$DOSYA_FOLDER_ID"
```

Omite `--folder` para subir a la raíz del espacio de trabajo. Si no hay `--workspace` ni valor predeterminado guardado, se detiene con `Workspace ID required. Use -w <id> or set default: dosya workspace use <id>`. Una ruta local ausente produce `File not found: …`. Se rechaza un directorio sin `--recursive` en vez de aplanarlo sin avisar.

La CLI lee las reglas de subida actuales del espacio de trabajo antes de transferir si ese punto de conexión está disponible. Las extensiones bloqueadas y los archivos mayores del máximo se rechazan localmente con la regla del servidor. Un total mayor que el almacenamiento libre genera un aviso, pero el servidor decide la cuota final. Tanto el rol como la clave deben permitir subir.

Los archivos de más de **50 MiB** usan subida multiparte. Se reintentan partes individuales y un archivo asociado `<filename>.dosya-upload` guarda la sesión reanudable. Repite el comando tras una interrupción: solo se usa si coinciden el tamaño y la hora de modificación, y se borra al completarse. Los archivos menores usan una solicitud de flujo único, con esperas de 1, 3 y 8 segundos ante fallos reintentables.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-transfer-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cli-transfer-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" alt="Archivo de ida y vuelta con la CLI de dosya: espacio de trabajo explícito, resultado de subida, ruta de descarga aparte y comparación de tamaño o integridad." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conserva el archivo original, realiza una subida, descarga con otro nombre y compara antes de ampliar el uso del comando. <a class="workflow-map-full" href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-light-href="/screenshots/cli-transfer-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/cli-transfer-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Obtén el ID del archivo subido

En scripts, usa JSON en vez de analizar el texto de progreso:

```bash
dosya upload ./cli-transfer-check.txt \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --folder "$DOSYA_FOLDER_ID" \
  --json > upload-result.json

DOSYA_FILE_ID=$(python3 -c 'import json; print(json.load(open("upload-result.json"))["file"]["id"])')
printf '%s\n' "$DOSYA_FILE_ID"
```

La respuesta de un archivo contiene `file.id` y `file.name`. Conserva `upload-result.json` solo si necesitas sus metadatos. No contiene la clave de API. Para subir expresamente un sustituto como versión nueva, usa `--version-of` con el ID o la ruta de un archivo existente:

```bash
dosya upload ./report-v2.pdf --workspace "$DOSYA_WORKSPACE_ID" --version-of reports/report.pdf
```

Subir una versión cambia la versión actual del archivo guardado. Conserva el origen local hasta que aparezca la nueva en dosya. No uses `--version-of` para crear un archivo aparte.

## Descarga a otra ruta local

Indica el archivo por el ID devuelto o una ruta relativa al espacio de trabajo:

```bash
mkdir -p ./dosya-transfer-check
dosya download "$DOSYA_FILE_ID" --output ./dosya-transfer-check/received.txt
cmp ./cli-transfer-check.txt ./dosya-transfer-check/received.txt
```

Si `--output` indica un directorio, se usa dentro el nombre del servidor. Sin esa opción, se usa el directorio actual. Si ya existe el destino, un terminal interactivo pide confirmación. En JSON o sin interacción, se detiene con `already exists. Use --force to overwrite.` `--force` sustituye esa ruta local sin otra confirmación.

Las descargas usan una conexión con archivos pequeños y hasta **8 conexiones paralelas por defecto** con los grandes. `--connections` admite 1–16. Las descargas segmentadas interrumpidas guardan `<output>.dosya-download`. Repite el comando con el mismo archivo y ruta para continuar los rangos completados. Las URL temporales caducadas se renuevan hasta tres veces.

Tras transferir, la CLI comprueba el contenido guardado con un ETag de origen reconocido: MD5 normal o el compuesto multiparte de dosya. Omite formatos desconocidos en vez de adivinarlos. `--no-verify` desactiva la comprobación: resérvalo para una incompatibilidad diagnosticada. El tamaño por sí solo no detecta todos los casos de corrupción.

<figure class="help-screenshot"><a href="/screenshots/zapier-setup-2026-10-10.webp"><img src="/screenshots/zapier-setup-2026-10-10.webp" alt="Configuración de dosya en Zapier, independiente de los comandos y la clave de API de la CLI de dosya." width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>La CLI usa su propia clave de API con REST habilitado. Los controles de invitación y configuración de Zapier no configuran transferencias del terminal. <a href="/screenshots/zapier-setup-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Transfiere carpetas y varios archivos

Sube un directorio con `--recursive`. Por defecto, dosya crea una carpeta superior con su nombre local. Añade `--contents` para colocar solo su contenido en el destino elegido:

```bash
dosya upload ./project --recursive --workspace "$DOSYA_WORKSPACE_ID" --parallel 3
dosya upload ./project --recursive --contents --workspace "$DOSYA_WORKSPACE_ID"
```

La concurrencia de subida predeterminada es 3, con un máximo de 16, y se reduce si el espacio de trabajo permite menos subidas simultáneas. Para descargar una carpeta remota, sigue el proceso recursivo específico. Para varios archivos concretos en un archivo comprimido, usa `dosya download --zip FILE... -o bundle.zip`.

## Resultado esperado

La subida devuelve un ID de archivo concreto en el espacio de trabajo y la carpeta previstos. Descargar ese ID a otra ruta local acaba sin ambigüedad de sobrescritura. `cmp` o la comprobación de integridad confirma que los datos recibidos coinciden con el origen.

## Guías relacionadas

- [Elige el espacio de trabajo correcto de la CLI](/developers/cli-workspace)
- [Descarga toda una rama de carpetas](/developers/cli-download-folder)
- [Sube archivos desde la web](/uploading/files-and-folders)
