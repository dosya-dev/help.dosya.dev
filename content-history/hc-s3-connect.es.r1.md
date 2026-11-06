---
{
  "articleId": "hc-s3-connect",
  "locale": "es",
  "revision": 1,
  "title": "Conecta un cliente compatible con S3",
  "summary": "Configura S3 con direccionamiento por ruta, el contenedor del espacio de trabajo y credenciales S3 generadas. Verifica transferencias y conoce las operaciones admitidas y los límites.",
  "category": "integrations",
  "articleSlug": "s3-connect",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisado el 14/10/2026 frente al código y pruebas locales. Evidencia: apps/web/src/pages/integrations/s3.tsx; apps/web/src/lib/integrations.ts; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/web/src/components/api-keys/api-keys-section.tsx; apps/api/src/pages/api/me/api-keys/s3-credentials.ts; apps/api/src/pages/api/me/api-keys/s3-credentials.unit.test.ts; apps/api/src/lib/api-key-limits.ts; apps/api/src/lib/s3/auth.ts; apps/api/src/lib/s3/router.ts; apps/api/src/pages/s3/[...path].ts; apps/api/src/lib/s3/operations/list-buckets.ts; apps/api/src/lib/s3/operations/list-objects.ts; apps/api/src/lib/s3/operations/put-object.ts; apps/api/src/lib/s3/operations/get-object.ts; apps/api/src/lib/s3/operations/delete-object.ts; apps/api/src/lib/s3/operations/delete-objects.ts; apps/api/src/lib/s3/operations/upload-part.ts; apps/api/src/lib/s3/operations/create-multipart.ts; apps/api/src/lib/s3/operations/complete-multipart.ts; apps/api/src/lib/s3/operations/subresources.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; src/pages/developer/s3.astro. Los comandos externos proceden del código y se comprobaron con datos temporales locales cuando se indica. No se usaron credenciales de producción ni escrituras remotas. Las capturas conservan su alcance original de verificación. Visibilidad: apps/api/src/lib/hidden/decide.ts; apps/api/src/lib/hidden/visibility.ts. Respuestas a límites de solicitudes: apps/api/src/lib/rate-limit.ts; apps/api/src/lib/usage/enforce.ts.",
  "related": [
    "hc-api-key-protocols",
    "hc-api-key-folder"
  ],
  "keywords": [
    "conectar cliente S3 a almacenamiento compatible",
    "punto de conexión S3",
    "direccionamiento por ruta",
    "contenedor del espacio de trabajo",
    "credenciales S3"
  ],
  "sourceRevision": 6,
  "sourceHash": "3d080e171b3ef533380247f39cc349904036e883b0dc8b8dcd3e3363d40c2ac0"
}
---
Conecta tu cliente S3 a `https://api.dosya.dev/s3` con **direccionamiento por ruta**, región `us-east-1` y el par de credenciales S3 asociado a una clave de API de dosya. El contenedor es el ID del espacio de trabajo, no su nombre visible. La pasarela muestra archivos normales. No admite administración de contenedores AWS ni sus funciones de inmutabilidad.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-connect-workflow-map-2026-10-14.webp" alt="Conecta un cliente compatible con S3: crea una clave restringida que permita S3, descarga y compara la muestra y revoca la clave de prueba." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Conecta un cliente compatible con S3: crea una clave restringida que permita S3, descarga y compara la muestra y revoca la clave de prueba. <a class="workflow-map-full" href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-connect-workflow-map-2026-10-14-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

Elige el espacio de trabajo y abre **Integraciones → S3**. **Ajustes de conexión** muestra Endpoint, Region y Bucket del espacio actual. Si aparece **Tu rol no permite usar la pasarela S3.**, pide acceso S3 al propietario o administrador antes de configurar el cliente. Los permisos del rol para listar, subir, descargar y borrar se aplican por separado.

Puedes usar S3 con el plan gratuito dentro de sus cuotas de almacenamiento y descarga. Los usuarios considerados gratuitos pueden crear hasta tres claves de API. El máximo general es 20. Los límites explícitos de clave o rol pueden reducir tamaño de archivo, bytes de descarga diarios, solicitudes por minuto o transferencias activas. El protocolo evita los máximos de solicitudes y concurrencia del plan, pero conserva restricciones explícitas y límites de transferencia de salida.

## Pasos: genera el par de credenciales correcto

1. Abre **Perfil → Claves API → Crear clave API**. Pon un nombre en **¿Para qué sirve?**. Para probar listado, subida y descarga, elige **Acceso completo**. **Solo lectura** permite explorar y descargar, pero rechaza subidas. **Solo subidas** no permite listar ni descargar objetos.
2. En **Restricciones y caducidad**, elige **Solo los que elija** para **Protocolos**, marca **Pasarela S3** y fija el **Espacio de trabajo** previsto. Elige una caducidad corta y revisa direcciones, horario y límites de uso adecuados. **Elegir carpeta…** puede hacer de una carpeta la raíz del cliente.
3. Pulsa **Generar clave**. Guarda la clave de API `dos_…` completa si también la necesitas: solo se muestra al crearla. S3 necesita otro par, no ese valor.
4. Despliega la fila guardada. En **Credenciales S3**, pulsa **Activar**. En el diálogo **Credenciales S3**, copia **ID de clave de acceso**, **Clave secreta de acceso**, **Punto de conexión** y **Región** antes de **Listo**. El ID empieza por `DOSYA` y la clave secreta tiene 40 caracteres. Guárdala en el almacén protegido de credenciales del cliente.

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="Referencia de «Conecta un cliente compatible con S3»: diálogo Crear clave API con Protocolos, Espacio de trabajo y caducidad." width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>Referencia de «Conecta un cliente compatible con S3»: diálogo Crear clave API con Protocolos, Espacio de trabajo y caducidad. <a href="/screenshots/api-key-restrictions-2026-10-10.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

La captura muestra las restricciones de la clave de API, no el diálogo posterior de la clave secreta S3. **Activa · mostrar** permite ver otra vez el ID, pero sustituye la clave secreta por **(La clave secreta no se puede recuperar. Para renovarla, revoca la clave y crea otra.)**. Activar dos veces la misma clave devuelve **S3 credentials already exist for this API key. Delete and recreate to regenerate.** Si pierdes la clave secreta, crea otra clave de API y otro par S3. Actualiza clientes y revoca la antigua. La revocación es irreversible y rechaza la clave y su par S3. No borra archivos guardados.

## Pasos: introduce los ajustes de conexión

| Campo del cliente | Valor de dosya |
| --- | --- |
| Punto de conexión S3 compatible / URL del servicio | `https://api.dosya.dev/s3` |
| Región | `us-east-1` |
| Firma / autenticación | AWS Signature Version 4 |
| Clave de acceso | ID de acceso `DOSYA…` generado |
| Clave secreta | Clave secreta S3 asociada, nunca la clave de API `dos_…` |
| Direccionamiento | Por ruta (`forcePathStyle: true` en AWS SDK para JavaScript) |
| Contenedor | ID exacto del espacio de trabajo de Integraciones → S3, como `ws_example` |

No pongas el contenedor en el servidor. El objeto con clave `checks/sample.txt` está en `/s3/ws_example/checks/sample.txt` y aparece como `sample.txt` dentro de `checks` en Archivos. S3 no añade la colección `All` de WebDAV. `All/sample.txt` sería una carpeta normal. Copia los ID exactos aunque cambie el nombre del espacio de trabajo.

Una clave limitada a carpeta conserva el ID de contenedor del espacio de trabajo, pero resuelve cada clave de objeto **desde su carpeta de referencia**. Si esta es `Projects`, `checks/sample.txt` accede a `Projects/checks/sample.txt`. No antepongas otra vez `Projects`. Se combinan los límites de pertenencia y clave: esta no accede a una rama más amplia que la del miembro, a otro espacio fijado ni a una carpeta de referencia en la papelera. Se excluyen elementos ocultos al propietario de la clave o su rol, salvo que el rol tenga **hide_files**, que permite verlos. La clave no evita esas reglas de visibilidad por sí sola.

## Pasos: demuestra una transferencia de prueba

1. Lista el contenedor elegido, mejor por su ID directo. El descubrimiento puede filtrar espacios de trabajo permitidos. Descubrirlo no demuestra permiso para subir.
2. Elige un nombre de muestra nuevo bajo un prefijo prescindible autorizado, como `checks/s3-first-sample.txt`. Sube bytes inocuos y espera el resultado del cliente. Una ruta nueva anidada puede crear carpetas si tu rol permite crearlas.
3. Actualiza **Archivos** en dosya. Comprueba ruta real del espacio o carpeta de referencia, nombre y tamaño en bytes. Descarga esa clave exacta a otro archivo local y compara contenido o SHA-256 calculado en local.
4. Decide qué hacer con `checks/s3-first-sample.txt`: conservarlo para inspección o borrar ese objeto exacto desde el cliente. Para retirar la conexión de prueba, pulsa **Revocar** en su fila dedicada de **Perfil → Claves API**. Borrar solo el perfil local conserva muestra y clave en la nube.

PutObject devuelve HTTP 200 con ETag tras guardar. GET devuelve bytes o un intervalo. El listado es XML con hasta 1.000 entradas por página. Sigue los tokens de continuación. ETag no es una huella universal de archivo: los objetos multiparte usan ETag multiparte. No se crea una URL pública para compartir. Usa las funciones de compartir de dosya si el destinatario necesita acceso sin tus credenciales.

## Operaciones admitidas y consecuencias

El enrutador admite listar contenedores y objetos, HEAD, subir, descargar, copiar, borrar, borrar por lotes, marcadores de directorio y subida multiparte: iniciar, subir parte, copiar parte, listar, completar y abortar. El borrado por lotes admite hasta 1.000 claves con errores por clave. Los números de parte van de 1 a 10.000 y cada parte admite un máximo de 5 GiB. Tus límites de objeto y almacenamiento pueden ser mucho menores. Si falla una subida multiparte, puede quedar abierta. Usa abortar en el cliente sin suponer que cancelar en local borró las partes.

Los contenedores son espacios de trabajo existentes. CreateBucket sobre uno accesible puede devolver 200 por compatibilidad, pero no crea un espacio. No se admiten borrar contenedores, IAM/ACL de AWS, reglas de ciclo de vida, CORS configurable, replicación, versiones S3 de AWS ni Object Lock, retención o retención legal. Escribir configuraciones devuelve 501 **NotImplemented**. Algunas lecturas devuelven configuración vacía o un error de ausencia concreto. No uses este punto de conexión con software que exija inmutabilidad S3 o garantías de retención legal.

Sobrescribir una ruta crea otra **versión de archivo de dosya**, no un ID de versión AWS. El historial del espacio de trabajo admite 10 por defecto. Un máximo positivo configurado depura el exceso y las versiones antiguas de propietarios gratuitos se revisan para depurarlas a los siete días. Conserva los originales para poder recuperarlos. Borrar un objeto apto devuelve 204 aunque ya no exista. El archivo existente va a la papelera y se revocan sus enlaces para compartir. La papelera ocupa almacenamiento hasta purgarse, con retención según el plan efectivo del propietario: siete días en gratuito y 30 en los demás. Reconectar no recupera bytes purgados ni credenciales revocadas.

## Solución de problemas

| Resultado | Comprobación o acción |
| --- | --- |
| `InvalidAccessKeyId` / `The access key ID does not exist` | Confirma el ID de acceso S3. Se rechazan claves caducadas, revocadas o inválidas. |
| `SignatureDoesNotMatch` / `The request signature does not match` | Revisa la clave secreta asociada y punto de conexión y ruta exactos firmados. Descarta la solicitud antigua y deja que el cliente firme otra. |
| `AccessDenied` / `This API key is not permitted to use the S3 gateway` | Crea una clave cuyos protocolos incluyan S3. |
| `This API key is pinned to a different workspace` | Usa el ID de contenedor copiado que coincida con el espacio fijado en la clave. |
| `This role is not permitted to use the S3 gateway` | El propietario o administrador debe revisar el acceso S3 del rol. |
| `Upload not allowed`, `Creating folders is not allowed` o `Object is locked` | Ajusta la operación a permisos del rol y estado del destino. |
| `EntityTooLarge` o `QuotaExceeded` | Revisa tamaño máximo de archivo, almacenamiento del espacio de trabajo y límites explícitos de clave y rol. |
| 429 XML `SlowDown` | Los límites de uso de clave o rol rechazaron la solicitud o transferencia. Lee su campo Message y respeta Retry-After si se facilita. Reduce paralelismo si se rechazó por concurrencia. Una cuota de bytes necesita reiniciarse o un cambio autorizado del límite. |
| 429 JSON `{"ok":false,"error":"Too many requests"}` | Se alcanzó el límite independiente de acceso: 600 solicitudes/minuto por usuario o 1.200 por IP. Espera Retry-After, reduce frecuencia y escalona tareas del mismo usuario o IP. |

La autenticación precede a los controles de protocolo, condiciones de clave, uso, espacio de trabajo fijado, miembro, carpeta de referencia y rol. Corregir un rechazo puede revelar otro. No amplíes una clave restringida para ocultar el fallo de otra operación.

## Resultado esperado

El cliente accede al contenedor del espacio de trabajo copiado con solicitudes SigV4 por ruta. El destino de la muestra está visible en Archivos y los bytes descargados aparte coinciden con el original. Guardar un nombre de conexión o iniciar sesión sin comprobarlo deja la configuración incompleta.

## Guías relacionadas

- [Ejecuta la muestra de AWS CLI con un perfil aislado](/integrations/s3-aws-cli-connect)
- [Resuelve errores de firma y hora de solicitud](/integrations/s3-fix-signature-time-error)
- [Restringe los protocolos de una clave](/developers/api-key-protocols)
