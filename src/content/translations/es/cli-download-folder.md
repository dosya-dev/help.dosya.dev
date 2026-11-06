---
{
  "articleId": "hc-cli-download-folder",
  "locale": "es",
  "revision": 1,
  "title": "Descarga una carpeta con la CLI de dosya",
  "summary": "Identifica la carpeta remota, descarga su estructura a un directorio local vacío, revisa los fallos parciales y compara nombres y tamaños con seguridad.",
  "category": "developers",
  "articleSlug": "cli-download-folder",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 2026-10-14. Se verificaron la sintaxis recursiva, la resolución de carpetas, las instantáneas, los límites de rutas relativas, los grupos de 500 archivos del manifiesto, los temporales, la salida y los fallos en apps/cli/src/commands/download.ts; apps/cli/src/resolver.ts; apps/cli/src/sync/remote.ts; apps/cli/src/sync/safe-path.ts; apps/api/src/pages/api/sync/download-manifest.ts; apps/cli/tests/unit/sync-safe-path.test.ts; apps/cli/tests/unit/sync-safe-path-symlink.test.ts y apps/cli/README.md. Solo se usaron pruebas del repositorio local. No se hizo ninguna solicitud a producción.",
  "related": [
    "hc-cli-transfer",
    "hc-cli-workspace",
    "hc-download-folder-archive"
  ],
  "keywords": [
    "descargar carpeta con CLI de dosya",
    "descarga recursiva de carpetas",
    "descargar carpeta de la nube",
    "dosya descarga recursiva",
    "copia de seguridad de carpeta con CLI"
  ],
  "sourceRevision": 5,
  "sourceHash": "fe8b286b28ee2d5bb64851a711bbeb568ac92b3379a18b04b4952181669b0c0e"
}
---
Usa `dosya download --recursive` para copiar cada archivo visible de una carpeta de dosya a un directorio local y conservar su estructura relativa. Empieza con un destino vacío: el modo recursivo escribe cada ruta devuelta sin pedir confirmación de sobrescritura por archivo.

## Prepara el origen y el destino

La credencial necesita lectura del espacio de trabajo y el rol debe permitir acceso a archivos y descargas. El límite de carpetas, el contenido oculto y los bloqueos pueden reducir lo que devuelve la instantánea.

Lista primero la carpeta superior y copia el ID de la carpeta o confirma su ruta exacta:

```bash
DOSYA_WORKSPACE_ID='ws_REPLACE_ME'
dosya ls --workspace "$DOSYA_WORKSPACE_ID"
```

Crea un destino local nuevo y confirma que está vacío:

```bash
DEST='./dosya-folder-check'
mkdir -p "$DEST"
find "$DEST" -mindepth 1 -print -quit
```

Si el último comando muestra algo, elige otro directorio. La descarga recursiva no aplica la confirmación de sobrescritura de archivos individuales, el control `--force`, el archivo asociado de reanudación por segmentos ni el verificador de integridad ETag.

<figure class="help-screenshot"><a href="/screenshots/cli-download-folder-help-workflow-2026-10-14.webp"><img src="/screenshots/cli-download-folder-help-workflow-2026-10-14.webp" alt="Descarga recursiva de la CLI de dosya desde una ruta de carpeta remota verificada a un destino vacío, seguida de comparación de estructura y tamaños." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Identifica primero la carpeta remota, deja vacío el destino local y compara la estructura completa con el origen al acabar el comando. <a href="/screenshots/cli-download-folder-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Pasos

Usa una ruta relativa al espacio de trabajo:

```bash
dosya download --recursive reports/2026 \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --output "$DEST"
```

También puedes usar un ID de carpeta o incluir el espacio de trabajo en la referencia:

```bash
dosya download -r fld_REPLACE_ME -w "$DOSYA_WORKSPACE_ID" -o "$DEST"
dosya download -r "${DOSYA_WORKSPACE_ID}:reports/2026" -o "$DEST"
```

La forma `ws_ID:path` tiene prioridad sobre `--workspace`; `--workspace` tiene prioridad sobre el valor predeterminado guardado. Si no se resuelve la ruta, aparece `No such folder: …` o `No such file or folder: …`. Pasar un archivo al modo recursivo falla porque se espera expresamente una carpeta.

El comando toma una instantánea remota, crea rutas bajo la carpeta elegida y pide URL temporales de descarga en grupos de hasta **500 ID de archivo**. Cada objeto se escribe primero en una ruta `.dosya-partial` y solo se renombra al completarse esa respuesta. Se rechazan rutas del servidor que salgan del destino, incluidos recorridos a carpetas superiores o enlaces simbólicos inseguros.

Una carpeta remota vacía muestra `No files to download.` y acaba correctamente. Las carpetas se representan mediante las rutas de archivos descargados, por lo que una subcarpeta vacía puede no crear un directorio local.

## Lee el resultado final

La salida interactiva acaba con `Downloaded N file(s) to DEST/`. Si falla un archivo, se muestra una línea como `Failed: relative/path: HTTP STATUS`, se sigue con los demás, se resumen las descargas completadas y se sale con código distinto de cero.

Para automatizar, pide salida estructurada:

```bash
dosya download --recursive reports/2026 \
  --workspace "$DOSYA_WORKSPACE_ID" \
  --output "$DEST" \
  --json > recursive-download-result.json
python3 -m json.tool recursive-download-result.json
```

El JSON contiene `ok`, `downloaded` y `failures`. Trata `ok: false` o cualquier fallo como copia local incompleta. Los archivos completados siguen en el destino: decide si reintentar en otro directorio vacío o reconciliar deliberadamente la estructura parcial. No supongas que otra ejecución sustituye todo de forma atómica.

## Compara el contenido remoto y local

Registra la estructura local y los tamaños sin modificarlos:

```bash
find "$DEST" -type f -print0 \
  | sort -z \
  | xargs -0 -n1 sh -c 'wc -c < "$1" | tr -d "\n"; printf "  %s\n" "$1"' sh
```

Compara el recuento, los nombres relativos y los tamaños en bytes con la carpeta de dosya. Para verificar una copia de seguridad con más garantías, descarga archivos críticos por separado con `dosya download FILE -o NEW_PATH`, que comprueba el contenido mediante ETag, o calcula y compara una suma de comprobación de la aplicación que ya sea de confianza. El modo recursivo confirma que se completa la transferencia HTTP e indica los fallos. No calcula el resumen de cada archivo guardado.

<figure class="help-screenshot"><a href="/screenshots/developer-cli-overview-2026-10-13.webp"><img src="/screenshots/developer-cli-overview-2026-10-13.webp" alt="Vista general de la CLI de dosya con el comando de descarga recursiva de carpetas para usuarios del terminal." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Usa la compilación actual de la CLI y `dosya download --help` si tu versión local no incluye las opciones recursivas mostradas. <a href="/screenshots/developer-cli-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Recupérate de errores habituales

**`Folder required.`** Pon la carpeta remota después de `--recursive`, por ejemplo `dosya download -r reports -o ./backup`.

**`No workspace for "…".`** Añade `ws_ID:` a la ruta, pasa `--workspace` o define un espacio de trabajo predeterminado.

**Faltan rutas sin errores HTTP.** Comprueba si la clave o el miembro tiene un límite de carpetas, si hay contenido oculto y si el rol actual permite descargar.

**Ya existía un archivo local.** El modo recursivo requiere un destino preparado y no pregunta por cada ruta. Si se sustituyó la copia local anterior, restáurala desde su copia de seguridad y repite en un directorio vacío.

**Se interrumpió la ejecución.** Revisa y conserva la lista de fallos o stderr para diagnosticar. Usa otro destino para una comprobación limpia. La reanudación `.dosya-download` de archivos individuales no se aplica a carpetas recursivas.

## Resultado esperado

El comando acaba correctamente sin fallos. El destino contiene las mismas rutas de archivo visibles y tamaños en bytes que la rama remota elegida. El directorio local existente se mantuvo vacío hasta empezar esta descarga controlada.

## Guías relacionadas

- [Sube y descarga archivos individuales](/developers/cli-transfer)
- [Verifica el espacio de trabajo de la CLI](/developers/cli-workspace)
- [Descarga una carpeta desde la web](/uploading/download-folder-archive)
