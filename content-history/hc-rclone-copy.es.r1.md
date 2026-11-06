---
{
  "articleId": "hc-rclone-copy",
  "locale": "es",
  "revision": 1,
  "title": "Copia archivos con rclone por WebDAV",
  "summary": "Configura rclone WebDAV con una clave de API del espacio de trabajo. Simula una copia de prueba, verifica los archivos subidos y conoce las rutas raíz y los límites de sustitución.",
  "category": "integrations",
  "articleSlug": "rclone",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Código revisado el 14/10/2026: src/pages/developer/rclone.astro; apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/api/src/lib/webdav/auth.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/views.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/put.ts; apps/api/src/lib/webdav/methods/mkcol.ts; apps/api/src/lib/webdav/xml.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/plans.ts. Referencias oficiales: https://rclone.org/webdav/; https://rclone.org/commands/rclone_copy/; https://rclone.org/commands/rclone_sync/; https://rclone.org/commands/rclone_obscure/; https://rclone.org/docs/. Se conserva la verificación del 11/10/2026: suma de comprobación y configuración nativa de rclone oficial 1.75.2 macOS ARM64, entorno HTTPS aislado con código actual, seis colecciones raíz, subida real de 56 bytes con conservación de archivo solo remoto, descarga separada idéntica al origen y simulación sin cambios con salida cero. Las capturas mantienen la muestra. Se añadieron reglas de límites/sustitución revisadas en código; no se verificaron borrado de sincronización ni producción. Corrección: adquisición de plaza de uso por GET comprobada en apps/api/src/lib/webdav/methods/get.ts; archivos paralelos frente a intervalos por archivo contrastados con https://rclone.org/docs/#multi-thread-streams-int y #multi-thread-cutoff-sizesuffix. Análisis de opciones y contenido del comando de descarga en serie verificados en un entorno local temporal, no una conexión remota de producción.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key",
    "hc-upload-files",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "configuración rclone WebDAV",
    "comando rclone copy",
    "conexión remota dosya",
    "clave de API WebDAV",
    "colección All",
    "simulación",
    "subida al almacenamiento en la nube"
  ],
  "sourceRevision": 3,
  "sourceHash": "75a2be2ac5ecb64612cc96a46c5f8eeaea7e349693d7625a7ebf6f08724ee9fa"
}
---
Crea una conexión remota de rclone con **WebDAV**, la dirección HTTPS copiada del espacio de trabajo, tu correo y una clave de API. En una conexión normal, envía la primera muestra a **All** o una subcarpeta. Previsualiza con `--dry-run`, ejecuta `copy` y comprueba el destino y una copia descargada aparte.

## Antes de empezar

- Instala rclone para tu sistema desde las [descargas oficiales](https://rclone.org/downloads/) y confirma que `rclone version` funciona en el terminal. La guía se comprobó con 1.75.2 en macOS; los mensajes pueden variar por versión.
- Inicia sesión en dosya y elige el espacio de trabajo previsto. Tu rol debe permitir WebDAV y las operaciones deseadas.
- Prepara una carpeta local `sample-source` con una muestra inocua, no vacía y de nombre único. Conserva el original. Ejecuta comandos desde el directorio que contiene la carpeta o usa tu ruta de origen real.
- Elige un destino de prueba separado. La guía usa una carpeta existente del espacio de trabajo, `rclone-checks`; créala en **Archivos** si hace falta.
- Este proceso accede a archivos normales del espacio de trabajo. Vault usa su propio proceso.

## Pasos: prepara la clave y la dirección

1. **Crea una clave dedicada en Perfil → Claves API.** Ponle un nombre reconocible, como **rclone en este Mac**. Elige **Acceso completo** para esta prueba de subida. También permite mover y borrar dentro del alcance de tu cuenta. **Solo lectura** basta para listar y descargar; **Solo subidas** no permite explorar carpetas.
2. **Limita su alcance.** Abre **Restricciones y caducidad**, elige **Solo los que elija** en **Protocolos**, marca **WebDAV** y selecciona el **Espacio de trabajo** previsto. Revisa otros límites antes de generar la clave.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-key-restrictions-2026-10-11.webp"><img src="/screenshots/rclone-key-restrictions-2026-10-11.webp" alt="Formulario de clave de API de muestra para rclone con WebDAV y el espacio de trabajo rclone help samples fijado." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Para esta conexión remota WebDAV, elige <strong>WebDAV</strong> y el espacio de trabajo previsto. Permisos, protocolo y restricción de espacio de trabajo son ajustes separados. <a href="/screenshots/rclone-key-restrictions-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

3. **Guarda la clave completa en privado.** Elige **Generar clave** y cópiala antes de cerrar el resultado. La introducirás en la petición de contraseña de rclone. El nombre o prefijo guardado no autentican al cliente. Consulta [Gestión de claves de API](/developers/api-key).
4. **Copia la dirección WebDAV del espacio de trabajo.** Abre **Integraciones → WebDAV** y copia la URL completa de **Punto de conexión y credenciales**, con ruta de montaje, espacios codificados y barra final.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-endpoint-2026-10-11.webp"><img src="/screenshots/rclone-endpoint-2026-10-11.webp" alt="Integración WebDAV del espacio de trabajo de muestra con dirección completa de montaje y credenciales de correo y clave de API." width="1160" height="850" loading="lazy" decoding="async" /></a>
  <figcaption>Copia la dirección de <strong>Integraciones → WebDAV</strong> del espacio de trabajo actual. El usuario es el correo de la cuenta; la contraseña, la clave de API. <a href="/screenshots/rclone-endpoint-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: configura la conexión remota

1. **Inicia el asistente.** Ejecuta `rclone config`, elige **New remote** y llámala `dosya-webdav`. Si ya existe, elige un nombre nuevo y úsalo en todos los comandos siguientes.
2. **Elige backend y credenciales.** Escribe los valores de opción en texto, no el número de proveedor de una captura: puede cambiar. Sigue la [configuración WebDAV de rclone](https://rclone.org/webdav/) con estos valores:

| Campo | Valor |
| --- | --- |
| Storage | `webdav` |
| URL | Dirección HTTPS completa de montaje de dosya copiada |
| Vendor | `other` |
| User | Correo de la cuenta propietaria de la clave de API |
| Password | Elige introducir tu contraseña, escribe la clave de API completa y confírmala |
| Bearer token | Vacío |
| Edit advanced config? | No para esta primera conexión |
| Keep this remote? | Sí; sal después del asistente |

Usa las peticiones ocultas de contraseña. Guarda el archivo de configuración en privado: la ofuscación de contraseñas de rclone es reversible y no lo convierte en un almacén cifrado de secretos. Consulta la [explicación de rclone](https://rclone.org/commands/rclone_obscure/). No pongas la clave en argumentos, fragmentos de configuración compartidos ni capturas.

3. **Revisa la conexión remota y el listado de carpetas.** Ejecuta:

```sh
rclone listremotes
rclone lsf dosya-webdav:
```

En una conexión normal del espacio de trabajo aparecen **All**, **Documents**, **Videos**, **Images**, **Shared** y **Deleted**. Los dos puntos separan nombre y ruta de la conexión remota. Una clave limitada a una carpeta tiene otra raíz; consulta los límites más abajo.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-config-list-2026-10-11.webp"><img src="/screenshots/rclone-config-list-2026-10-11.webp" alt="Salida real del terminal con conexión remota WebDAV, credenciales ocultas por rclone y las seis colecciones raíz de dosya." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>El cliente real lista seis colecciones. La captura usa <strong>rclone config redacted</strong>, que oculta usuario y contraseña. Sustituye su URL local de muestra por tu dirección HTTPS de dosya copiada. <a href="/screenshots/rclone-config-list-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Pasos: previsualiza y copia la muestra

1. **Comprueba ambas rutas.** La carpeta local `./sample-source` debe existir en el directorio actual del terminal. `dosya-webdav:All/rclone-checks` es la carpeta `rclone-checks` bajo la colección editable **All**. Pon entre comillas las rutas con espacios.
2. **Previsualiza la operación.** Ejecuta:

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --dry-run --progress
```

Revisa los nombres y la dirección. Una simulación puede mostrar totales previstos o 100 % de progreso. Busca **Skipped copy as --dry-run is set**: es una previsualización, no prueba de que llegó un archivo.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-copy-dry-run-2026-10-11.webp"><img src="/screenshots/rclone-copy-dry-run-2026-10-11.webp" alt="Salida nativa de simulación de rclone que indica que se omitió copiar la muestra de 56 bytes por activar dry-run." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption><strong>Skipped copy as --dry-run is set</strong> identifica la previsualización. La muestra figura en el plan, pero este comando no la ha subido. <a href="/screenshots/rclone-copy-dry-run-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

3. **Ejecuta la copia.** Cuando las rutas y la previsualización sean correctas, quita `--dry-run`:

```sh
rclone copy ./sample-source dosya-webdav:All/rclone-checks --progress
rclone lsf dosya-webdav:All/rclone-checks
```

Espera a que finalice y revisa los errores. `copy` puede actualizar nombres coincidentes del destino, pero no borra otros archivos allí. Copia los archivos de `sample-source` dentro del destino sin añadir otra carpeta `sample-source`. La [referencia de copy de rclone](https://rclone.org/commands/rclone_copy/) explica este comportamiento.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-copy-complete-2026-10-11.webp"><img src="/screenshots/rclone-copy-complete-2026-10-11.webp" alt="Copia real de rclone completada con salida cero; lista la muestra subida y un archivo que ya existía solo en remoto." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>A la copia completa de muestra le sigue un listado de destino. <strong>existing-remote-only.txt</strong> sigue junto a la muestra nueva. <a href="/screenshots/rclone-copy-complete-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

4. **Verifica en dosya.** Abre **Archivos → rclone-checks** en el mismo espacio de trabajo y actualiza si hace falta. Confirma el nombre y el tamaño. La colección WebDAV **All** corresponde al árbol normal del espacio de trabajo en Archivos.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-destination-2026-10-11.webp"><img src="/screenshots/rclone-destination-2026-10-11.webp" alt="Archivos de dosya en rclone-checks con la muestra subida de 56 bytes y existing-remote-only.txt conservado." width="1440" height="900" loading="lazy" decoding="async" /></a>
  <figcaption>La muestra subida está en la carpeta prevista del espacio de trabajo como <strong>rclone-upload-check.txt</strong>, con 56 bytes. El archivo remoto existente sigue a su lado. <a href="/screenshots/rclone-destination-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

5. **Comprueba una copia descargada aparte.** Elige una carpeta local nueva y vacía y copia desde la conexión remota:

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress
```

Esta dirección descarga archivos de la carpeta remota. Abre tu muestra descargada y confirma que es el archivo esperado. Conserva el archivo original durante la comprobación.

<figure class="help-screenshot">
  <a href="/screenshots/rclone-download-complete-2026-10-11.webp"><img src="/screenshots/rclone-download-complete-2026-10-11.webp" alt="Descarga real de rclone de la carpeta de prueba del espacio de trabajo a sample-download, con dos transferencias y salida cero." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>El origen es ahora la carpeta remota y el destino, un directorio local separado. El ejemplo descarga ambos archivos de <strong>rclone-checks</strong>. <a href="/screenshots/rclone-download-complete-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

## Resultado esperado

La muestra aparece en el listado de destino de rclone y en **Archivos** de dosya. Los archivos del destino ausentes del origen siguen tras `copy`, y la muestra descargada coincide con el original.

## Límites y otras operaciones

- **Copiar y sincronizar tienen efectos distintos.** `sync` ajusta el destino al origen y borra si hace falta. Simula y revisa dirección y destino antes de usarlo. Esta guía usa `copy`; consulta la [referencia de sync](https://rclone.org/commands/rclone_sync/) antes de replicar.
- **La raíz normal es una colección.** Sube a **All** o sus subcarpetas. La raíz de conexión y **Documents**, **Videos**, **Images**, **Shared** y **Deleted** son de solo lectura.
- **Las raíces limitadas a carpeta difieren.** Una clave con carpeta de referencia muestra directamente sus hijos, sin colección **All**. No añadas `All/` sin comprobarlo. Consulta [Restricciones de carpetas WebDAV](/integrations/webdav#folder-restricted-keys-and-other-limits).
- **Los metadatos admitidos varían.** Con el proveedor `other`, rclone usa WebDAV básico, sin todas sus funciones de comparación de hashes/fecha de modificación. dosya sirve fechas de archivos, ETags y SHA-256 guardado cuando existe; no garantiza que el backend los use para comprobar todo el contenido. Compara una muestra descargada antes de fiarte de las decisiones al repetir transferencias.
- **Otros backends usan otros ajustes.** **Integraciones → rclone** describe el nativo. Esta guía elige `webdav`; una conexión remota `dosya`, S3 o SFTP usa otras credenciales, opciones y rutas.
- **Copiar no programa ejecuciones.** Tareas automáticas, montajes y sincronización bidireccional requieren configurarse aparte. Esta guía no establece un emparejamiento de sincronización de carpeta con escritorio.


## Reglas, límites y sustituciones del espacio de trabajo

Una clave no concede permisos que falten a tu pertenencia. Listar exige acceso a archivos; descargar, además permiso de descarga. Subir y crear carpetas requieren sus permisos de rol. La clave y el rol deben permitir **WebDAV**. Fijar un espacio de trabajo impide acceder a otro; la carpeta de referencia limita la conexión remota a esa rama. Los archivos o antecesores bloqueados pueden devolver HTTP **423 Locked** aunque el rol permita la operación.

En una conexión limitada a carpeta, usa primero `rclone lsf dosya-webdav:`. Si `rclone-checks` está dentro de esa raíz, usa `dosya-webdav:rclone-checks` sin `All/`. Una clave cuya raíz es la propia carpeta de prueba accede con `dosya-webdav:`. Las colecciones inteligentes son vistas virtuales de un montaje normal: no sincronices su raíz como sistema de archivos editable.

Si el nombre transferido ya existe en la carpeta real elegida, sustituye el contenido como **versión nueva del mismo archivo**. Las versiones anteriores consumen almacenamiento y tienen límites: por defecto, **10 versiones** por espacio de trabajo; un máximo configurado no positivo quita ese límite de cantidad. Las versiones antiguas de propietarios gratuitos también pueden depurarse tras **7 días**, conservando la más reciente. Copiar protege más los elementos solo remotos que replicar, pero no garantiza dejar intactos nombres coincidentes.

Se aplican a WebDAV las reglas de extensión, tamaño máximo de archivo del espacio de trabajo, límites de tamaño de credencial/rol y almacenamiento disponible. La solicitud debe incluir `Content-Length`. Si el cliente envía sin longitud conocida, puede recibir **Content-Length header is required** en vez de subir. Las descargas consumen cuota de transferencia de salida diaria. El valor gratuito del código es **100 GiB al día**; el catálogo activo de planes o límites explícitos de clave/rol pueden fijar otro. Siguen los límites explícitos de solicitudes y concurrencia de transferencias, aunque WebDAV no aplique máximos de solicitudes/concurrencia impuestos por el plan.

rclone transfiere por defecto **4 archivos en paralelo**. `--transfers 1` los reduce, pero no hace una descarga grande secuencial. Por encima de **256 MiB**, umbral para varios flujos en descargas remotas a local, puede abrir **4 flujos de intervalos para un archivo**. dosya toma una plaza por GET en curso: un archivo puede superar un límite de una plaza de clave o rol. Para reintentar de forma controlada, desactiva también los flujos paralelos de cada archivo:

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress --transfers 1 --multi-thread-streams 0
```

Consulta [Archivos paralelos rclone](https://rclone.org/docs/#transfers-int) y [Flujos por archivo](https://rclone.org/docs/#multi-thread-streams-int). Reducen descargas simultáneas sin evitar límites de solicitudes o transferencia de salida. HTTP **429** incluye una espera si la política la indica. Volver a leer un archivo descargado para verificar consume más transferencia de salida: usa una muestra pequeña.

Tras copiar, consulta enseguida el código de salida: `echo $?` en POSIX o `$LASTEXITCODE` en PowerShell. **0** indica que no quedan errores del comando, incluso si no hubo que transferir nada. Ante otro código, revisa el registro antes de que una tarea programada dé la ejecución por completa. Consulta [Códigos de salida de rclone](https://rclone.org/docs/#exit-code) y [Controles de transferencia](https://rclone.org/docs/#transfers-int).

## Resuelve problemas

**No se encuentra el comando.** Revisa la instalación y el PATH del ejecutable con las instrucciones oficiales. Abre otro terminal si cambió su PATH.

**Conexión remota desconocida o archivo de configuración ausente.** Ejecuta `rclone listremotes` y `rclone config file` con la misma cuenta/entorno del comando. Revisa el nombre, los dos puntos y la ruta `--config` personalizada. Otra consola, tarea programada o contenedor puede usar otra configuración.

**No se encuentra el directorio de origen.** Confirma el directorio actual del terminal y la ruta de la carpeta local. Una ruta relativa como `./sample-source` parte del directorio actual. Pon entre comillas rutas con espacios.

**Unauthorized o fallos repetidos de autenticación.** Usa el correo del propietario de la clave y la clave de API completa en la petición de contraseña del asistente. Revisa caducidad/revocación y actualiza esta conexión remota si cambió la clave. Pegarla sin transformar en `pass` de configuración no equivale a completar la petición de contraseña.

**Forbidden o subida rechazada.** **This API key is not permitted to use WebDAV**, **This role is not permitted to use WebDAV**, **Upload not allowed** y **API key scope 'read' cannot upload files** son controles distintos. Revisa el ajuste correspondiente sin sustituir una contraseña válida. En una conexión normal, usa **All**, no una vista inteligente. Siguen aplicándose restricciones de dirección, horario, uso y destino.

**Error de certificado.** Revisa la dirección HTTPS copiada y el servidor previsto. No desactives las comprobaciones para ocultar un fallo inexplicado en producción. Comparte el error con soporte en privado.

**La simulación dice 100 %, pero no aparece el archivo.** Solo planificó la transferencia. Ejecuta la copia revisada sin `--dry-run` y verifica el destino real.

Si persiste, envía a [soporte privado](https://app.dosya.dev/support) la versión de rclone, el backend, la operación y el error. Quita credenciales y rutas privadas del diagnóstico. Revisa de nuevo incluso una configuración con secretos ocultos antes de compartirla.

## Preguntas frecuentes

### ¿WebDAV y el backend nativo dosya son lo mismo?

Son backends de rclone distintos. La guía usa `type = webdav`, la dirección WebDAV del espacio de trabajo y la ruta **All** de una raíz normal.

### ¿copy borra archivos que solo están en dosya?

`copy` deja otros archivos del destino. Puede actualizar uno de nombre coincidente. `sync` puede borrar: revisa esa operación aparte.

### ¿Dónde puedo subir si falta All?

Comprueba si la clave o pertenencia al espacio de trabajo están limitadas a una carpeta. Esa carpeta permitida es la raíz y muestra sus hijos directamente.

## Guías relacionadas

- [Conecta dosya por WebDAV](/integrations/webdav)
- [Gestiona claves de API](/developers/api-key)
- [Sube archivos y carpetas](/uploading/files-and-folders)
- [Configura la sincronización de escritorio](/desktop/sync-folder)
