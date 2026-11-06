---
{
  "articleId": "hc-s3-download-object",
  "locale": "es",
  "revision": 1,
  "title": "Descarga un objeto con un cliente S3",
  "summary": "Descarga un objeto de dosya con AWS CLI a través de la pasarela S3. Usa el punto de conexión, región, contenedor del espacio de trabajo y permisos de lectura documentados.",
  "category": "integrations",
  "articleSlug": "s3-download-object",
  "status": "published",
  "lastReviewed": "2026-10-28",
  "verification": "Revisión local del código el 14/10/2026: apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/auth.ts, apps/api/src/lib/s3/operations/get-object.ts, apps/api/src/lib/s3/operations/head-object.ts y pruebas de rutas y carpetas de referencia S3. No se descargaron objetos de producción. Corrección puntual comprobada el 22/10/2026 en las referencias de configuración de AWS CLI (https://docs.aws.amazon.com/cli/latest/reference/configure/), configuración S3 (https://docs.aws.amazon.com/cli/latest/topic/s3-config.html) y la guía de perfil dedicado apps/help/src/content/articles/s3-aws-cli-connect.md: se sustituyeron argumentos con secretos y escrituras en el perfil predeterminado por configuración interactiva de un perfil con nombre, direccionamiento por ruta de ese perfil y selección explícita del perfil en cada comando remoto. La fecha de revisión integral y las capturas conservan su alcance original. No se introdujeron credenciales ni se ejecutaron peticiones remotas.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "descargar objeto S3",
    "descarga de almacenamiento en la nube con AWS CLI",
    "punto de conexión S3 de dosya",
    "credenciales S3 de solo lectura"
  ],
  "sourceRevision": 6,
  "sourceHash": "321e5d15247163ff15fb636625c038fa5e4b1a1b788a83f6a724261da0f34c0a"
}
---
dosya ofrece cada espacio de trabajo como contenedor compatible con S3. El punto de conexión es `https://api.dosya.dev/s3`; la región de firma, `us-east-1`; el nombre del contenedor es el ID del espacio de trabajo en **Integraciones → S3**.

<figure class="help-screenshot"><a href="/screenshots/s3-download-object-help-workflow-2026-10-14.webp"><img src="/screenshots/s3-download-object-help-workflow-2026-10-14.webp" alt="Flujo de descarga de un objeto con AWS CLI: punto de conexión S3 de dosya, región us-east-1, contenedor con ID de espacio de trabajo, clave de objeto y ruta local." width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>Identifica el contenedor del espacio de trabajo y la clave de objeto relativa, revisa su longitud y copia los bytes a la ruta local elegida. <a href="/screenshots/s3-download-object-help-workflow-2026-10-14.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Prepara credenciales y permisos

Tu rol del espacio de trabajo debe permitir **Pasarela S3**, acceder a archivos y descargarlos. Si se deniega S3, la página de configuración indica **Tu rol no permite usar la pasarela S3.**. Un propietario o administrador debe cambiar ese rol.

En **Perfil → Claves API**, crea una clave **Solo lectura** y limita sus protocolos a **Pasarela S3** si solo vas a descargar. Añade credenciales S3 a esa clave de API. dosya muestra la clave secreta de acceso una sola vez; cópiala en un almacén seguro de credenciales al crearla.

Fijar la credencial a un espacio de trabajo la limita al contenedor deseado. También admite una carpeta de referencia: será `/` en la vista S3. Las claves de objeto serán relativas a ella; no se accede a rutas superiores ni externas.

Elige un nuevo perfil de AWS CLI dedicado a esta descarga. Consulta antes `aws configure list-profiles`. Si ya existe `dosya-download-test`, usa otro nombre libre de forma coherente en todos los comandos siguientes.

Introduce el ID de acceso S3 y el secreto mostrados de forma interactiva:

```sh
aws configure --profile dosya-download-test
```

Cuando se pida, introduce el ID de acceso S3, el secreto, `us-east-1` y `json`. No pongas el secreto como argumento ni grabes la sesión del terminal. El diálogo evita el historial de comandos, pero no garantiza que oculte lo que escribas. AWS CLI guarda por defecto las credenciales en `~/.aws/credentials` y los ajustes en `~/.aws/config`. Son archivos locales, no un almacén cifrado de contraseñas; mantenlos privados y fuera de transcripciones compartidas o repositorios.

Configura el direccionamiento por ruta solo para este perfil:

```sh
aws configure set s3.addressing_style path --profile dosya-download-test
```

Conserva `--profile dosya-download-test` en cada comando remoto para que esta guía no use ni cambie el perfil predeterminado.

## Pasos

1. Copia el ID del espacio de trabajo de **Integraciones → S3** e identifica la clave de objeto exacta listando un prefijo concreto:

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3api list-objects-v2 --bucket WORKSPACE_ID --prefix 'path/to/'
   ```

2. Consulta el `ContentLength` del objeto S3 sin descargar el contenido:

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3api head-object --bucket WORKSPACE_ID --key 'path/to/object.bin'
   ```

3. Elige un nombre local nuevo o haz una copia de seguridad de la ruta actual. `aws s3 cp` puede sobrescribir el destino local indicado en el comando.
4. Descarga el objeto:

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3 cp 's3://WORKSPACE_ID/path/to/object.bin' './object.bin'
   ```

5. Compara los bytes locales con `ContentLength` de `head-object`. Si el origen tiene una suma de comprobación de confianza independiente, calcula la suma local con el mismo algoritmo y compáralas. No supongas que todos los ETag de S3 son hashes de contenido portables.

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="Integración S3 de dosya: creación de credenciales, punto de conexión de la pasarela, región us-east-1 e ID de contenedor del espacio de trabajo activo." width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>La integración S3 proporciona las tres constantes de conexión de AWS CLI: punto de conexión, región de firma y contenedor con ID de espacio de trabajo. <a href="/screenshots/developer-s3-overview-2026-10-13.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Resuelve problemas

- `AccessDenied: API key scope 'upload' cannot download files` indica que la clave solo permite subir. Emite una de solo lectura o acceso completo.
- `AccessDenied: Access denied` indica que al rol le falta acceso general a archivos. `AccessDenied: Download not allowed` identifica el permiso independiente de descarga.
- `NoSuchBucket` suele indicar un ID de espacio de trabajo incorrecto, una clave fijada a otro o que el usuario ya no pertenece a ese espacio de trabajo.
- `NoSuchKey` indica que la ruta relativa no resuelve a un archivo activo visible. El contenido oculto también figura como ausente. Una clave limitada a una carpeta debe omitir los segmentos por encima de su carpeta de referencia.
- `AccessDenied: Object is locked` indica un bloqueo completo del archivo o de una carpeta superior. Tu desbloqueo personal en la web no permite la descarga mediante una petición S3.
- `SignatureDoesNotMatch` exige revisar el par de claves de acceso, el punto de conexión y la región de firma `us-east-1`. No puedes regenerar solo el secreto: se muestra una vez. Si lo pierdes, añade un par nuevo de credenciales S3.
- Un intervalo de bytes imposible devuelve HTTP `416` con `Content-Range: bytes */SIZE`. Revisa el tamaño actual y reintenta sin el intervalo obsoleto.

La descarga es de solo lectura para dosya: no elimina, mueve ni cambia el objeto en la nube. Sobrescribir una ruta de salida local existente es un efecto local; dosya no puede recuperarla si no existe otra copia local.

## Resultado esperado

AWS CLI termina correctamente, el tamaño del archivo local coincide con el `ContentLength` de S3 y, si tienes una suma de comprobación independiente, también coincide. El objeto de origen sigue en la misma ruta del espacio de trabajo de dosya, sin cambios en la nube.

## Guías relacionadas

- [Conecta un cliente S3](/integrations/s3-connect)
- [Restringe los permisos S3](/developers/s3-permissions)
