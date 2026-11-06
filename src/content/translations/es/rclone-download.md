---
{
  "articleId": "hc-rclone-download",
  "locale": "es",
  "revision": 1,
  "title": "Descarga archivos con rclone",
  "summary": "Descarga archivos de la nube con una conexión remota WebDAV de rclone de solo lectura. Previsualiza rutas, resuelve colisiones locales y verifica el contenido descargado.",
  "category": "integrations",
  "articleSlug": "rclone-download",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión del código el 14/10/2026: apps/api/src/lib/webdav/auth.ts; apps/api/src/pages/webdav/[...path].ts; apps/api/src/lib/webdav/views.ts; apps/api/src/lib/webdav/methods/get.ts; apps/api/src/lib/webdav/methods/get.conditional.unit.test.ts; apps/api/src/lib/webdav/methods/get.ancestor-lock.unit.test.ts; apps/api/src/lib/webdav/xml.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/plans.ts; apps/web/src/pages/integrations/webdav.tsx; apps/web/src/components/api-keys/create-key-dialog.tsx; src/pages/developer/rclone.astro. Referencias oficiales: https://rclone.org/webdav/; https://rclone.org/commands/rclone_copy/; https://rclone.org/commands/rclone_check/; https://rclone.org/local/; https://rclone.org/docs/; https://rclone.org/commands/rclone_obscure/. Se retiró una imagen ajena de Cyberduck y se reutilizó la captura real rclone-download-complete del 11/10/2026 y las comprobaciones de bytes de origen del historial de hc-rclone-copy. Se conserva el esquema; la nueva comprobación y las opciones son documentación, probadas de forma segura con archivos locales de prueba, sin producción. Revisión local del repositorio; comandos comprobados sin credenciales de producción. Corrección: adquisición de plazas de uso por GET comprobada en apps/api/src/lib/webdav/methods/get.ts; archivos en paralelo frente a flujos por intervalos de cada archivo contrastados con https://rclone.org/docs/#multi-thread-streams-int y #multi-thread-cutoff-sizesuffix. Opciones de descarga en serie y contenido verificados con archivos locales temporales, no con una conexión remota de producción.",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "descargar archivos del almacenamiento en la nube con rclone",
    "descarga WebDAV con rclone",
    "copia remota a local",
    "comprobación con rclone",
    "clave de API de solo lectura",
    "descarga de archivos"
  ],
  "sourceRevision": 6,
  "sourceHash": "43ee537b264f63e493d012306cf6ac020ebf0f3cbbe76e612dfa975612ba844a"
}
---
Para descargar archivos del almacenamiento en la nube de dosya con rclone, pon primero la ruta remota y después el directorio local. El ejemplo copia el contenido de `All/rclone-checks` a `./sample-download` y conserva los originales en la nube:

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress
```

Empieza con un destino local nuevo. Revisa la configuración y la vista previa siguientes antes de usar tus archivos.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-download-workflow-map-2026-10-14.webp" alt="Flujo de «Descarga archivos con rclone»: copia desde la conexión remota a una carpeta local vacía y verifica que los archivos locales coincidan con la selección remota." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Flujo de «Descarga archivos con rclone»: copia desde la conexión remota a una carpeta local vacía y verifica que los archivos locales coincidan con la selección remota. <a class="workflow-map-full" href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rclone-download-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rclone-download-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Prepara una conexión remota WebDAV de solo lectura

Instala rclone desde sus [descargas oficiales](https://rclone.org/downloads/) y ejecuta `rclone version`. Inicia sesión en dosya con la cuenta del propietario de la clave. Elige el espacio de trabajo con los archivos. La cuenta debe poder acceder a archivos y descargarlos, y su rol debe permitir WebDAV.

En [Perfil → Claves API](https://app.dosya.dev/profile/api), pulsa **Crear clave API**, elige **Solo lectura** para esta descarga y permite **WebDAV** en **Restricciones y caducidad → Protocolos**. Revisa el acceso al espacio de trabajo y la carpeta. Guarda la clave completa tras **Generar clave**. Una credencial **Solo subidas** no permite leer. En **Integraciones → WebDAV** del espacio de trabajo elegido, copia la dirección HTTPS completa de **Punto de conexión y credenciales**, con ruta de montaje y barra final.

Ejecuta `rclone config`, crea una conexión remota llamada `dosya-webdav` e introduce:

| Ajuste | Valor |
| --- | --- |
| Storage | `webdav` |
| URL | Dirección de montaje WebDAV copiada del espacio de trabajo |
| Vendor | `other` |
| User | Correo del propietario de la clave de API |
| Password | Introduce la clave de API completa en los campos de contraseña ocultos |
| Bearer token | Vacío |
| Advanced configuration | No en esta configuración |
| Keep remote | Sí |

La [referencia oficial de WebDAV](https://rclone.org/webdav/) documenta estos ajustes. Protege el archivo de configuración y no expongas la credencial en argumentos de procesos. La ofuscación de contraseñas es reversible; consulta [rclone obscure](https://rclone.org/commands/rclone_obscure/).

## Pasos: localiza el origen correcto y previsualízalo

```sh
rclone listremotes
rclone lsf dosya-webdav:
rclone lsf dosya-webdav:All/rclone-checks --recursive
rclone copy dosya-webdav:All/rclone-checks ./sample-download --dry-run --progress
```

Usa una carpeta existente de la nube que puedas leer. Una conexión normal lista **All**, **Documents**, **Videos**, **Images**, **Shared** y **Deleted**; `All/` abre el árbol activo del espacio de trabajo. Una clave limitada a una carpeta muestra directamente sus elementos; el origen correcto puede ser `dosya-webdav:rclone-checks`. Si la carpeta de referencia es la propia `rclone-checks`, usa `dosya-webdav:`. Verifica la lista raíz en vez de añadir `All/` a cada dirección.

La vista previa no transfiere datos de forma permanente. Revisa los nombres y confirma que la transferencia vaya desde la conexión remota al destino local; repite la copia sin `--dry-run`. Pon entre comillas una ruta local con espacios. Una ruta relativa parte del directorio actual del terminal. Si no existe, se crea el directorio de destino; recibe el contenido del origen, sin otro nivel `rclone-checks`. Estas reglas figuran en [rclone copy](https://rclone.org/commands/rclone_copy/).

<figure class="help-screenshot">
  <a href="/screenshots/rclone-download-complete-2026-10-11.webp"><img src="/screenshots/rclone-download-complete-2026-10-11.webp" alt="Captura de terminal al descargar la muestra rclone-checks: dos transferencias completadas a sample-download y el comando terminado correctamente." width="2360" height="1000" loading="lazy" decoding="async" /></a>
  <figcaption>Verificación en Terminal nativo: rclone descarga los dos archivos de <strong>All/rclone-checks</strong> al directorio independiente <strong>sample-download</strong> y termina con código cero. <a href="/screenshots/rclone-download-complete-2026-10-11.webp">Abrir captura a tamaño completo</a>.</figcaption>
</figure>

La captura real usa rclone **1.75.2 en macOS** con un espacio de trabajo de dosya aislado de prueba. Los dos archivos descargados se compararon con sus bytes de origen. Tu dirección y los nombres de archivo serán distintos; la captura no demuestra una transferencia en producción ni verifica todos los sistemas operativos.

## Archivos locales existentes y descargas interrumpidas

`copy` conserva los archivos que solo existen en el destino local, pero puede sobrescribir uno distinto en la misma ruta relativa. Elige un directorio vacío para evitarlo. Para añadir descargas a una carpeta existente, `--ignore-existing` omite las rutas existentes, incluidas copias obsoletas o incompletas con esos nombres. No comprueba la integridad. rclone documenta la opción en sus [opciones de copia](https://rclone.org/docs/#ignore-existing).

Por defecto, rclone descarga a un archivo temporal y lo renombra al completar. `--inplace` cambia esto y puede dejar el destino parcialmente escrito. Tras una interrupción, conserva los archivos locales completados y repite la copia revisada. rclone puede omitir elementos que considera sin cambios; no supongas que reanudará un archivo parcial desde el mismo byte entre ejecuciones. Comprueba el resultado tras reintentar, sobre todo si hay pocos metadatos comparables. Consulta el [destino local de rclone](https://rclone.org/local/) y la [opción de transferencia directa](https://rclone.org/docs/#inplace).

WebDAV de dosya anuncia intervalos de bytes y sirve **un intervalo de bytes por petición**. Uno válido devuelve **206** con `Content-Range`; uno imposible, **416**. Cada GET con transmisión, incluidas las peticiones por intervalo, ocupa su propia plaza de uso. Admitir intervalos no garantiza que el cliente reanude un archivo parcial.

rclone suele transferir **4 archivos a la vez**. Además, un archivo de remoto a local que supere el umbral de **256 MiB** puede usar **4 flujos por intervalos simultáneos**. `--transfers 1` solo limita archivos en paralelo; un archivo grande aún puede superar una única plaza disponible. Reintenta la descarga revisada con ambos controles:

```sh
rclone copy dosya-webdav:All/rclone-checks ./sample-download --progress --transfers 1 --multi-thread-streams 0
```

`--multi-thread-streams 0` desactiva varios flujos dentro de cada archivo. El [control de archivos en paralelo](https://rclone.org/docs/#transfers-int) y los [controles de varios hilos](https://rclone.org/docs/#multi-thread-streams-int) limitan concurrencias distintas. Ninguno elimina las cuotas diarias de transferencia de salida ni los límites de solicitudes. Sigue cualquier indicación de reintento HTTP **429** antes de probar otra vez.

## Verifica los bytes descargados

Revisa el resumen y el código de salida justo después de copiar: `echo $?` en macOS/Linux o `$LASTEXITCODE` en PowerShell. rclone devuelve **0** si no quedan errores, incluso si no hubo que transferir archivos. Con un código distinto de cero, revisa los errores anteriores; la [referencia de códigos de salida](https://rclone.org/docs/#exit-code) explica sus categorías.

Lista el directorio descargado, compara los nombres y los tamaños con la selección remota y abre archivos representativos. Para una comprobación más profunda sin depender de un hash compatible del servidor:

```sh
rclone check dosya-webdav:All/rclone-checks ./sample-download --download --one-way
```

Esto vuelve a leer datos remotos y los compara con los locales sin modificar ninguno. `--one-way` ignora archivos que solo existen localmente. Usa la [referencia de rclone check](https://rclone.org/commands/rclone_check/) para interpretar diferencias y archivos ausentes. Si descargas una carpeta entera, verifica los archivos esperados, no solo un recuento de éxitos.

Con el proveedor `other`, WebDAV básico no ofrece todas las comparaciones de hash y fecha de modificación de rclone. dosya devuelve fechas de archivos, ETag y propiedades SHA-256 guardadas cuando existen; eso no garantiza que el cliente genérico las use para comparar byte a byte. Esta configuración no garantiza propietarios Unix, permisos, atributos extendidos ni todos los metadatos originales.

## Transferencia de salida, errores de permisos y datos en la nube

La descarga conserva el archivo de origen de dosya, sus ajustes para compartir y su historial de versiones. Crea una copia local independiente que permanece en tu ordenador aunque se revoque el acceso a la nube. Revocar la cuenta no borra un archivo descargado.

Cada GET de WebDAV descuenta el tamaño solicitado de la cuota de transferencia de salida aplicable antes de transmitir. Un intervalo consume su longitud solicitada. HEAD y respuestas condicionales sin cambios no consumen cuerpo. Repetir descargas o `check --download` consume más cuota; no supongas que una interrupción la devuelve. El valor de reserva integrado para el plan gratuito es **100 GiB diarios**. El catálogo activo y las restricciones más estrictas de clave o rol fijan el límite efectivo. Los protocolos evitan los límites de solicitudes y concurrencia del plan; siguen vigentes los explícitos de clave o rol.

| Respuesta del servidor | Resuélvelo antes de reintentar |
| --- | --- |
| `Unauthorized` (401) | Revisa el correo del propietario, la clave completa, la caducidad y la revocación. |
| `API key scope 'upload' cannot download files` (403) | Sustituye la credencial de solo subidas por una que permita leer. |
| `Download not allowed` (403) | Pide al administrador del espacio de trabajo que revise el permiso de descarga. |
| `Resource not found` (404) | Revisa la raíz remota, la ruta, el acceso a carpetas y la visibilidad para esta pertenencia. |
| `Locked` (423) | Resuelve el bloqueo del archivo o de una carpeta superior mediante el flujo autorizado de dosya. |
| Rechazo por uso (429) | Respeta `Retry-After` si aparece; revisa los límites de transferencia de salida, solicitudes o transferencias. |

Conserva el directorio descargado y la lista original de la nube hasta completar la verificación. No sustituyas la copia por `move` ni `sync` para resolver un fallo de lectura: sus efectos de borrado son distintos.

## Resultado esperado

Los archivos remotos elegidos se pueden leer en sample-download y coinciden con el contenido esperado. La carpeta original sigue en el espacio de trabajo, sin borrar archivos de la nube ni los que solo existían localmente.

## Guías relacionadas

- [Configura WebDAV en rclone](/integrations/rclone)
- [Elige entre copiar y sincronizar](/integrations/rclone-copy-vs-sync)
