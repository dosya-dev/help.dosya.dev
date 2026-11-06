---
{
  "articleId": "hc-rclone-transfer-filters",
  "locale": "es",
  "revision": 1,
  "title": "Filtra archivos en una transferencia con rclone",
  "summary": "Excluye archivos con reglas de rclone, revisa las rutas elegidas, simula una copia WebDAV de dosya y verifica bytes sin borrados accidentales por sincronización.",
  "category": "integrations",
  "articleSlug": "rclone-transfer-filters",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado el 14/10/2026 con implementación y pruebas del repositorio local. Pruebas locales: src/pages/developer/rclone.astro; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/web/src/pages/integrations/webdav.tsx; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/delete.ts; apps/api/src/lib/versioned-write.ts. Referencias oficiales: https://rclone.org/filtering/; https://rclone.org/webdav/; https://rclone.org/commands/rclone_copy/; https://rclone.org/commands/rclone_sync/; https://rclone.org/commands/rclone_check/; https://rclone.org/docs/; https://rclone.org/commands/rclone_obscure/. Los comandos externos derivan de las fuentes y se comprobaron en entornos locales temporales donde se indica. No se usaron credenciales ni escrituras remotas de producción. Las capturas mantienen su alcance de verificación original. Corrección de revisión: se sustituyó la ilustración anterior por un esquema derivado de las fuentes que sigue la guía actual. Se inspeccionaron ambos temas 1200x675 sin texto cortado y el comportamiento en página estrecha y a tamaño completo. El esquema muestra etapas de comandos, no una interfaz inventada.",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "excluir archivos de transferencia rclone",
    "reglas rclone filter-from",
    "reglas de inclusión y exclusión",
    "subida WebDAV"
  ],
  "sourceRevision": 5,
  "sourceHash": "fb0cff1d62ccf508cad476e232637e5ed5872e6b9f7afcbfc24a87d928e86b4e"
}
---
Usa filtros de rclone para omitir archivos de copia de seguridad, carpetas temporales o extensiones no deseadas de una transferencia. Lista primero las rutas elegidas y simula **copy** con las mismas reglas. Un filtro limita un comando del cliente. No restringe el acceso de una credencial de dosya robada.

<figure class="help-screenshot"><a class="process-diagram-link" href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14-dark.webp"><picture class="process-diagram"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" alt="Esquema del proceso: lista las rutas elegidas por transfer.rules, previsualiza y ejecuta la misma copia filtrada y compara los bytes elegidos del destino." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Esquema del proceso: lista las rutas elegidas por transfer.rules, previsualiza y ejecuta la misma copia filtrada y compara los bytes elegidos del destino. <a class="process-diagram-full" href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-transfer-filters-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Los ejemplos suben el **contenido** de `./sample-source` a una carpeta `filter-checks` existente mediante una conexión remota WebDAV llamada `dosya-webdav`. Crea un árbol de origen sin datos importantes con `report.pdf`, `draft.bak`, `tmp/cache.txt` y `photos/photo.jpg`. El destino no debe contener archivos importantes.

Para configurar otra conexión remota, crea una clave en **Perfil → Claves API → Crear clave API**. Elige **Acceso completo** y tu **Espacio de trabajo**. En **Restricciones y caducidad → Protocolos → Solo los que elija**, permite **WebDAV**. Guarda la clave `dos_…` entera al generarla. En **Integraciones → WebDAV**, copia toda la URL HTTPS de montaje. Ejecuta `rclone config`, elige una nueva conexión remota `webdav`, Vendor `other`, esa URL, correo del propietario como User y la clave de API en el campo oculto Password. Guarda la configuración en privado: la contraseña ofuscada de rclone es reversible.

Un montaje normal lista seis colecciones. Escribe en `All`, no en una vista inteligente como `Images`. Con carpeta de referencia, sus hijos ya son la raíz: sustituye `dosya-webdav:All/filter-checks` por `dosya-webdav:filter-checks` abajo. Crea antes ese destino en Archivos o con `rclone mkdir`. Los permisos de la clave y del rol del espacio de trabajo deben permitir WebDAV y la transferencia. Elegir acceso completo no amplía tu rol.

## Pasos: excluye archivos y previsualiza la transferencia

1. **Confirma ambas rutas.** El primer argumento de copia es el origen. El segundo recibe los archivos. Para descargar, inviértelos y elige un destino local vacío. Estos ejemplos nunca usan `sync`.
2. **Lista los archivos de origen elegidos.** Las opciones `--exclude` repetidas omiten archivos `.bak` en cualquier lugar y la rama `tmp` del nivel superior:

```sh
rclone lsf ./sample-source --recursive --files-only --exclude '*.bak' --exclude '/tmp/**'
```

En el árbol de ejemplo deben aparecer `report.pdf` y `photos/photo.jpg`, sin `draft.bak` ni `tmp/cache.txt`. La `/` inicial fija la regla a **la raíz del argumento de origen**. `/tmp/**` no excluye `photos/tmp/cache.txt`. `**` cruza separadores de directorio. `*` queda dentro de un segmento de ruta. Usa barras inclinadas en patrones en todas las plataformas. Se distinguen mayúsculas salvo que añadas `--ignore-case`.

3. **Previsualiza sin escribir.** Conserva exactamente esos filtros:

```sh
rclone copy ./sample-source dosya-webdav:All/filter-checks --exclude '*.bak' --exclude '/tmp/**' --dry-run -vv
```

Lee las rutas previstas y los errores. La simulación puede contactar con el destino o listarlo, pero no sube los archivos previstos. Sus contadores de transferencia simulada no prueban que llegaran bytes. Si se elige un nombre inesperado, corrige la regla y repite el listado y la simulación.

4. **Ejecuta la copia comprobada.** Quita solo `--dry-run` y conserva rutas y reglas:

```sh
rclone copy ./sample-source dosya-webdav:All/filter-checks --exclude '*.bak' --exclude '/tmp/**' --progress
```

Entrecomilla los patrones para que el intérprete pase el comodín a rclone. En estos ejemplos, usa comillas simples en POSIX y PowerShell. En el símbolo del sistema de Windows, usa dobles. No sustituyas un filtro por `dosya-webdav:*.pdf`.

## Incluye tipos elegidos u ordena reglas mixtas

Para incluir solo PDF, usa únicamente la familia de inclusión:

```sh
rclone lsf ./sample-source --recursive --files-only --include '*.pdf'
```

`--include` añade implícitamente una regla final que excluye todo. Si necesitas tipos permitidos y excepciones, usa **solo** la familia de filtros. No mezcles `--include`, `--exclude` y `--filter`. Crea `transfer.rules` fuera del árbol de origen con este contenido:

```text
# Drop private and temporary material before allowing document types.
- /private/**
- *.bak
+ *.pdf
+ *.jpg
- **
```

Las reglas se aplican de arriba abajo. Gana la primera coincidencia. `+ *.pdf` por sí sola no rechaza lo demás: aquí es esencial la `- **` final explícita. Se admiten comentarios de línea completa con `#` y `;`. Un comentario al final de una regla forma parte del patrón. Usa el mismo archivo durante todo el flujo:

```sh
rclone lsf ./sample-source --recursive --files-only --filter-from ./transfer.rules
rclone copy ./sample-source dosya-webdav:All/filter-checks --filter-from ./transfer.rules --dry-run -vv --dump filters
rclone copy ./sample-source dosya-webdav:All/filter-checks --filter-from ./transfer.rules --progress
rclone check ./sample-source dosya-webdav:All/filter-checks --filter-from ./transfer.rules --one-way --download
```

En el árbol de ejemplo, ese archivo de reglas elige `report.pdf` y `photos/photo.jpg`. `check --download` lee bytes para compararlos y consume cuota de descarga. `--one-way` comprueba archivos elegidos del origen sin exigir que no haya extras en destino. El código de salida cero, la lista esperada y una comprobación de bytes correcta confirman esta copia filtrada. Investiga un código de salida distinto de cero.

## Resultado esperado y riesgos de borrado

Solo se copian los archivos elegidos por las reglas comprobadas. Los excluidos siguen en tu ordenador. El comando **copy** normal no borra objetos exclusivos del destino. Si rclone decide transferir, sí puede sustituir nombres coincidentes. dosya crea una versión nueva con historial de conservación limitado. No garantiza la recuperación indefinida de versiones.

Si cambias el comando a **sync**, pueden borrarse archivos del destino dentro de la selección para igualar el origen. Normalmente, las rutas excluidas se protegen del borrado por sincronización. `--delete-excluded` quita esa protección y puede borrar justo los archivos ocultos por tus filtros. `rclone purge` ignora filtros. No uses ninguno como atajo para limpiar la prueba. El borrado remoto mueve archivos aptos a la papelera y revoca enlaces para compartir. El borrado en destino local no tiene recuperación en la papelera de dosya.

## Solución de problemas

**No se elige nada.** Revisa la barra relativa a la raíz, las mayúsculas del nombre y si elegiste solo un directorio (`/photos/`), en vez de sus archivos (`/photos/**`). `--dump filters -vv` muestra las reglas aplicadas. No cambies la dirección mientras corriges patrones.

**Se ignora una excepción.** Pon la exclusión antes de la inclusión más amplia en el archivo de filtros. Mezclar familias no conserva el orden visual de la línea de comandos. Convierte el comando a un único archivo `--filter-from`.

**403, Locked o rechazo de cuota.** Los filtros no evitan restricciones de rol o clave, destinos bloqueados, extensiones prohibidas ni cuota de almacenamiento. La subida WebDAV requiere Content-Length y carpeta padre existente. Ante 429, respeta Retry-After y reduce concurrencia. Varias descargas GET por rangos pueden requerir `--multi-thread-streams 0` además de `--transfers 1`.

## Guías relacionadas

- [Configura una conexión remota rclone de dosya](/integrations/rclone)
- [Conoce el borrado de copy y sync](/integrations/rclone-copy-vs-sync)
- [Reglas oficiales de filtros rclone](https://rclone.org/filtering/)
