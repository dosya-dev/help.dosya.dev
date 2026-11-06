---
{
  "articleId": "hc-s3-aws-cli-connect",
  "locale": "es",
  "revision": 1,
  "title": "Conecta AWS CLI a S3 de dosya",
  "summary": "Configura un perfil AWS CLI aislado para S3 de dosya con direccionamiento por ruta. Lista, sube, descarga, compara y elimina una muestra con seguridad.",
  "category": "integrations",
  "articleSlug": "s3-aws-cli-connect",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado el 14/10/2026 frente al código y pruebas locales. Evidencia: apps/web/src/pages/integrations/s3.tsx; apps/web/src/lib/integrations.ts; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/web/src/components/api-keys/api-keys-section.tsx; apps/api/src/pages/api/me/api-keys/s3-credentials.ts; apps/api/src/lib/api-key-limits.ts; apps/api/src/pages/s3/[...path].ts; apps/api/src/lib/s3/auth.ts; apps/api/src/lib/s3/router.ts; apps/api/src/lib/s3/operations/list-objects.ts; apps/api/src/lib/s3/operations/put-object.ts; apps/api/src/lib/s3/operations/head-object.ts; apps/api/src/lib/s3/operations/get-object.ts; apps/api/src/lib/s3/operations/delete-object.ts; apps/api/src/lib/s3/operations/subresources.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/lib/usage/plan-limits.ts; src/pages/developer/s3.astro. Referencias oficiales: https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html; https://docs.aws.amazon.com/cli/latest/topic/s3-config.html; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-options.html; https://docs.aws.amazon.com/cli/latest/reference/s3api/list-objects-v2.html; https://docs.aws.amazon.com/cli/latest/reference/s3api/put-object.html; https://docs.aws.amazon.com/cli/latest/reference/s3api/get-object.html; https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-returncodes.html. Comandos externos derivados del código y comprobados con datos temporales locales cuando se indica. No se usaron credenciales de producción ni escrituras remotas. Las capturas conservan su alcance original. Fuente oficial adicional comprobada: https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-envvars.html. Corrección de revisión: se sustituyó la ilustración anterior por un diagrama del código y guía actuales. Se inspeccionaron ambos temas de 1200x675 sin texto cortado y su comportamiento en página estrecha y a tamaño completo. Muestran etapas de comandos, no una interfaz inventada. Respuestas a límites de solicitudes: apps/api/src/lib/rate-limit.ts; apps/api/src/lib/usage/enforce.ts.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "punto de conexión S3 compatible para AWS CLI",
    "perfil aws",
    "direccionamiento por ruta",
    "subida S3 de dosya"
  ],
  "sourceRevision": 5,
  "sourceHash": "ec15179628673dcc7855143ff06c5a6d4e982e108272cf33b6311feed7af82f3"
}
---
Usa un perfil AWS CLI con nombre propio para probar S3 de dosya sin cambiar tus credenciales habituales de AWS. Esta guía lista un espacio de trabajo, sube un archivo de texto de nombre único, lo descarga y comprueba los bytes. Usa llamadas directas a `s3api` para facilitar la inspección de la prueba pequeña.

<figure class="help-screenshot"><a class="process-diagram-link" href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14-dark.webp"><picture class="process-diagram"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" alt="Configura un perfil AWS dedicado, lista el contenedor del espacio de trabajo, sube e inspecciona una muestra nueva y descarga y compara sus bytes." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Configura un perfil AWS dedicado, lista el contenedor del espacio de trabajo, sube e inspecciona una muestra nueva y descarga y compara sus bytes. <a class="process-diagram-full" href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Instala AWS CLI v2 con [las instrucciones de AWS para tu plataforma](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html) y ejecuta `aws --version`. Los ejemplos usan sintaxis POSIX de macOS/Linux. Los comandos `aws` también funcionan en PowerShell, pero sustituye las comprobaciones locales `printf`, `cmp` y `$?` por sus equivalentes.

En el espacio de trabajo de dosya previsto, abre **Integraciones → S3** y copia el ID **Bucket**. El punto de conexión es `https://api.dosya.dev/s3`, región `us-east-1`, con direccionamiento por ruta (**path**). No hay prefijo `All/` de WebDAV. Con una carpeta de referencia, las claves parten de ella. Usa `aws-check.txt` para escribir dentro, no `AnchorName/aws-check.txt`.

Prepara credenciales en **Perfil → Claves API → Crear clave API**: elige **Acceso completo** para las tres pruebas, el **Espacio de trabajo** previsto y **Pasarela S3** en **Restricciones y caducidad → Protocolos → Solo los que elija**. Genera la clave, despliega su fila y pulsa **Credenciales S3 → Activar**. Copia **ID de clave de acceso** y **Clave secreta de acceso**. El token `dos_…` no es la clave secreta para AWS CLI. La clave secreta S3 solo se muestra al generarla. **Activa · mostrar** no permite recuperarlo. Si la pierdes, sustituye la clave y el par, migra clientes y revoca la antigua.

Tu rol debe permitir S3, listar, subir y descargar archivos. Un prefijo anidado nuevo exige crear carpetas. Puedes usar el plan gratuito dentro de sus cuotas: hasta tres claves de API en gratuito y 20 como máximo general. Las restricciones explícitas de acceso y uso se aplican a cada comando.

## Pasos: configura un perfil privado

1. **Elige un perfil que no exista.** Aquí usamos `dosya-help-check`. Comprueba primero `aws configure list-profiles`. Si ya pertenece a una conexión, usa otro nombre de forma coherente.
2. **Introduce el par de forma interactiva.** Ejecuta:

```sh
aws configure --profile dosya-help-check
```

Cuando se pida, introduce el ID de acceso S3 generado, la clave secreta S3, `us-east-1` y `json`. No pegues credenciales como argumentos ni guardes los archivos resultantes en el repositorio. Así no incrustas la clave secreta en el historial, pero no uses una sesión de terminal grabada: configurar AWS CLI no garantiza ocultar lo que introduces.

AWS CLI guarda el par en `~/.aws/credentials` y ajustes en `~/.aws/config` por defecto, también bajo tu carpeta de usuario en Windows. Son archivos locales, no un almacén cifrado de contraseñas. En una cuenta Unix privada, restringe esos archivos tras configurar:

```sh
chmod 600 ~/.aws/credentials ~/.aws/config
```

3. **Fija el direccionamiento por ruta de S3 para este perfil.** Solo cambia su configuración:

```sh
aws configure set s3.addressing_style path --profile dosya-help-check
aws configure get region --profile dosya-help-check
aws configure get s3.addressing_style --profile dosya-help-check
```

Deben aparecer `us-east-1` y `path`. Cada comando remoto indica `--endpoint-url`. Omitirlo puede enviar solicitudes a AWS en vez de dosya. No valides las credenciales con un comando de identidad STS. dosya ofrece una pasarela S3, no AWS STS.

4. **Comprueba en privado los orígenes elegidos.** Ejecuta `aws configure list --profile dosya-help-check`. En este perfil nombrado explícito, las credenciales deben proceder del archivo compartido y la región de su configuración. Omitir `--profile` cambia la resolución y puede usar credenciales del entorno. Mantén la opción de perfil en cada prueba. Aunque oculta casi todos los caracteres de credenciales, el listado sigue siendo diagnóstico privado. Consulta [la precedencia de credenciales AWS](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html).

## Pasos: lista, sube y descarga una muestra

Sustituye `ws_example` en todos los casos por el ID del espacio de trabajo copiado y `aws-check-20261014-unique.txt` por un nombre nuevo que hayas confirmado libre. Ejecuta desde una carpeta local prescindible. No elijas una clave importante existente: PUT puede sustituir su contenido actual por una versión nueva de dosya.

```sh
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api list-objects-v2 --bucket ws_example --max-keys 10 --no-paginate
printf 'Dosya AWS CLI connection check\n' > ./aws-check-20261014-unique.txt
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api put-object --bucket ws_example --key aws-check-20261014-unique.txt --body ./aws-check-20261014-unique.txt
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api head-object --bucket ws_example --key aws-check-20261014-unique.txt
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api get-object --bucket ws_example --key aws-check-20261014-unique.txt ./aws-check-downloaded.txt
cmp ./aws-check-20261014-unique.txt ./aws-check-downloaded.txt
```

`--max-keys 10 --no-paginate` solicita una página pequeña. Una raíz vacía autorizada puede no tener Contents. No demuestra que no haya otras páginas. Los recorridos grandes deben seguir la paginación: la pasarela limita cada página a 1.000 entradas.

PUT suele producir JSON con **ETag**. HEAD incluye **ContentLength**. GET escribe el archivo de destino e imprime metadatos de respuesta. La línea de muestra anterior tiene 31 bytes con el salto de línea. Elige también otro nombre de descarga: puede sobrescribirse un archivo local existente. `cmp` no imprime nada y sale con cero si coinciden. En PowerShell compara `(Get-FileHash ./source.txt).Hash` con `(Get-FileHash ./download.txt).Hash` y mira `$LASTEXITCODE` justo tras cada comando AWS nativo. En POSIX usa `echo $?` de inmediato. Un comando posterior sustituye ese estado.

En **Archivos** de dosya, confirma nombre y tamaño en el espacio de trabajo o carpeta de referencia elegidos. La prueba de conexión exige código de salida CLI cero y bytes descargados idénticos. Los ETag multiparte no son huellas MD5 normales. No se da al destinatario ningún enlace público.

## Resultado esperado y limpieza controlada

Tienes un perfil dedicado que lista el contenedor directamente y cuya muestra supera la comparación de bytes tras descargar. Conserva el perfil solo si vas a usarlo y mantén privados los archivos de credenciales.

Para borrar **solo esta muestra conocida**, revisa otra vez contenedor y clave y ejecuta:

```sh
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api delete-object --bucket ws_example --key aws-check-20261014-unique.txt
```

DeleteObject devuelve 204 aunque la clave no exista. Un resultado sin salida no prueba que el objeto existiera. Borrar un archivo real lo mueve a la papelera de dosya y revoca sus enlaces, sin liberar almacenamiento de inmediato. Se purga según el plan efectivo del propietario: siete días en gratuito y 30 en pago. Purgar destruye los bytes recuperables.

Para retirar la conexión, usa **Revocar** en su clave de API dedicada. Es irreversible, desactiva el par S3 y conserva tus datos en la nube. Tras confirmar que editas el perfil previsto, quita solo el bloque `[dosya-help-check]` de credenciales y `[profile dosya-help-check]` de configuración. No borres los archivos compartidos de configuración AWS. Borra muestras locales solo tras las inspecciones necesarias.

## Solución de problemas

**AccessDenied al listar o descargar.** Solo subidas no basta. Revisa ámbito, protocolo S3, espacio de trabajo fijado, rol del miembro, direcciones y horario. El listado raíz usa rutas normales de archivo, no colecciones WebDAV.

**SignatureDoesNotMatch.** Comprueba que el ID y la clave secreta proceden del mismo diálogo S3 y que se firman punto de conexión, región y ruta exactos enviados. Una reescritura del proxy u otro perfil elegido por un envoltorio pueden causar fallos con un perfil bien guardado.

**Límites de uso o de acceso.** Un 429 XML **SlowDown** procede de límites de clave o rol. Lee su campo Message y respeta Retry-After si se facilita. Reduce paralelismo si se rechaza por concurrencia. Reintentar no repone cuota de bytes. El límite independiente de acceso devuelve 429 JSON **{"ok":false,"error":"Too many requests"}** con Retry-After tras 600 solicitudes/minuto por usuario o 1.200 por IP. Espera ese intervalo y escalona tareas con muchas solicitudes. Las políticas de almacenamiento y archivos del espacio de trabajo y la transferencia diaria de salida son límites separados.

**Un cliente de copias de seguridad exige versiones de contenedor u Object Lock.** No se admiten esas funciones AWS. Configurar direccionamiento por ruta no las aporta. Las subidas al mismo nombre usan el historial de dosya: 10 versiones por defecto, depuración y retención de siete días para versiones antiguas de propietarios gratuitos. No son ID de versión S3 de AWS. Conserva originales independientes.

No incluyas en una incidencia pública credenciales completas, URL de solicitudes firmadas ni salida de `--debug` sin ocultar secretos. Para rechazos de reloj o firma previa, consulta la guía de firma y hora.

## Guías relacionadas

- [Ajustes S3, operaciones admitidas y errores de permisos](/integrations/s3-connect)
- [Firma de solicitudes S3 y recuperación tras caducidad](/integrations/s3-fix-signature-time-error)
- [Referencia de configuración de AWS CLI](https://docs.aws.amazon.com/cli/latest/topic/s3-config.html)
