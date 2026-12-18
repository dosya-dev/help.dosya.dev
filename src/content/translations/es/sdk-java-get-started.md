---
{
  "articleId": "hc-sdk-java-get-started",
  "locale": "es",
  "revision": 1,
  "title": "Empieza con el SDK de Java",
  "summary": "Añade dev.dosya:dosya-java desde Maven Central, conéctalo con una clave de API y sube, lista y descarga tu primer archivo desde Java 11 o posterior.",
  "category": "developers",
  "articleSlug": "sdk-java-get-started",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Revisión local del código el 2026-12-18 frente a apps/sdk-java/{pom.xml,README.md,CHANGELOG.md} and apps/sdk-java/src/main/java/dev/dosya/sdk/{DosyaClient,DosyaClientOptions}.java, exception/*.java, model/{UploadParams,ListFilesParams,ListFilesResponse,DownloadOptions,UploadProgress}.java and resource/{UploadResource,DownloadResource}.java. Maven Central muestra la 0.3.0 como última versión. El código de ejemplo se compiló con javac frente al jar de dosya-java 0.3.0. No se ejecutó contra la API de producción.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-rest-api-connect",
    "hc-sdk-errors-retries",
    "hc-sdk-javascript-get-started"
  ],
  "keywords": [
    "sdk de java",
    "dosya-java maven",
    "dosya en maven central",
    "dependencia de dosya en gradle",
    "subir archivos con java",
    "dev.dosya",
    "subir un archivo desde java"
  ],
  "sourceRevision": 1,
  "sourceHash": "2769c524899f8040ab8e1645f45cac02759edc3a97ef06eb57856286c7984725"
}
---
Nuestro SDK de Java está publicado en Maven Central como `dev.dosya:dosya-java`. Necesita Java 11 o posterior y tiene una sola dependencia en tiempo de ejecución, Gson. Esta guía lo añade a un proyecto y te acompaña en una primera subida, un listado de carpeta y un enlace de descarga.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" alt="Cuatro paneles: añadir la dependencia de Maven, crear el cliente, subir un archivo y revisar el listado." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Una vez creado, un mismo objeto cliente se puede compartir entre todos los hilos de tu aplicación. <a class="workflow-map-full" href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp">Abrir captura a tamaño completo</a>.</figcaption></figure>

## Antes de empezar

- **Java 11 o posterior.** La versión 0.3.0 usa el cliente HTTP propio del JDK. Los proyectos que siguen en Java 8 tienen que quedarse en la rama 0.2, que no incluye las correcciones de la 0.3.0.
- **Una clave de API.** Crea una en **Perfil** y después **Claves API**, siguiendo [Crea y gestiona una clave de API](/developers/api-key). Elige aquí **Copia de seguridad** o **Acceso completo**, porque el ejemplo sube un archivo y después lo vuelve a leer. Con **Solo subidas**, las llamadas de listado y descarga se rechazan.

## Añadir la dependencia

Maven:

```xml
<dependency>
    <groupId>dev.dosya</groupId>
    <artifactId>dosya-java</artifactId>
    <version>0.3.0</version>
</dependency>
```

Gradle (Kotlin DSL):

```kotlin
implementation("dev.dosya:dosya-java:0.3.0")
```

## Primera subida

```java
import dev.dosya.sdk.DosyaClient;
import dev.dosya.sdk.model.*;
import java.nio.file.Paths;

public class FirstUpload {
    public static void main(String[] args) throws Exception {
        DosyaClient client = new DosyaClient(System.getenv("DOSYA_API_KEY"));

        String workspaceId = client.workspaces().list().getWorkspaces().get(0).getId();

        UploadResult uploaded = client.upload().file(
                UploadParams.fromPath(workspaceId, Paths.get("report.pdf"))
                        .onProgress(p -> System.out.println(p.getPercent() + "%")));
        String fileId = uploaded.getFile().getId();

        ListFilesResponse listing = client.files().list(
                new ListFilesParams(workspaceId).sort("modified_desc"));
        for (FileListItem f : listing.getFiles()) {
            System.out.println(f.getName() + " " + f.getSizeBytes());
        }

        DownloadLink link = client.download().getUrl(fileId, new DownloadOptions().ttl(600));
        System.out.println(link.getUrl());
    }
}
```

`UploadParams.fromPath` lee el tamaño del disco, y por eso `main` declara `throws Exception`. Las excepciones propias del SDK son no comprobadas.

## Pasos

1. Añade la dependencia dev.dosya:dosya-java 0.3.0 a tu compilación de Maven o Gradle.
2. Crea una clave de API con el permiso Copia de seguridad o Acceso completo en tu perfil de dosya.
3. Exporta la clave como DOSYA_API_KEY en el terminal que ejecuta tu programa Java.
4. Copia la clase FirstUpload en tu proyecto Java y pon report.pdf en el directorio de trabajo.
5. Ejecuta la clase y observa en la consola cómo el porcentaje de subida llega a 100.
6. Confirma que report.pdf encabeza el listado de archivos impreso y que el enlace de descarga lo abre.

## Ajustar el cliente

Para usar una URL base personalizada, otros tiempos de espera u otro número de reintentos, crea el cliente a partir de `DosyaClientOptions` en lugar de solo con la clave. Los valores predeterminados son tres reintentos, un tiempo de espera de conexión de 10 segundos y uno de lectura de 30 segundos. La URL base tiene que usar HTTPS, salvo una dirección local de loopback en pruebas. Una vez creado, el cliente se puede compartir sin riesgo entre hilos.

## Resultado esperado

La consola muestra el progreso de la subida, un listado que empieza por `report.pdf` y un enlace de descarga prefirmado que deja de funcionar pasado el `ttl` que fijaste. El servidor limita esa duración a una hora.

## Guías relacionadas

- [Crea y gestiona una clave de API](/developers/api-key)
- [Elige el permiso de lectura, subidas, copia de seguridad o acceso completo para una clave de API](/developers/api-key-scopes)
- [Gestiona errores y reintentos en los SDK de dosya](/developers/sdk-errors-retries)
- [Empieza con el SDK de JavaScript](/developers/sdk-javascript-get-started)
- [Primeros pasos con la API REST de almacenamiento en la nube](/developers/rest-api-quickstart)
