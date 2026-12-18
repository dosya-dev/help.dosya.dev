---
{
  "articleId": "hc-sdk-java-get-started",
  "locale": "en",
  "revision": 1,
  "title": "Get started with the Java SDK",
  "summary": "Add dev.dosya:dosya-java from Maven Central, connect it with an API key, then upload, list and download your first file from Java 11 or later.",
  "category": "developers",
  "articleSlug": "sdk-java-get-started",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Source-reviewed locally on 2026-12-18 against apps/sdk-java/{pom.xml,README.md,CHANGELOG.md} and apps/sdk-java/src/main/java/dev/dosya/sdk/{DosyaClient,DosyaClientOptions}.java, exception/*.java, model/{UploadParams,ListFilesParams,ListFilesResponse,DownloadOptions,UploadProgress}.java and resource/{UploadResource,DownloadResource}.java. Maven Central lists 0.3.0 as the latest release. The sample code was compiled with javac against the dosya-java 0.3.0 jar. It was not run against the production API.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-rest-api-connect",
    "hc-sdk-errors-retries",
    "hc-sdk-javascript-get-started"
  ],
  "keywords": [
    "java sdk",
    "dosya-java maven",
    "maven central dosya",
    "gradle dosya dependency",
    "java file upload",
    "dev.dosya",
    "upload file from java"
  ]
}
---
Our Java SDK is published on Maven Central as `dev.dosya:dosya-java`. It needs Java 11 or later and has one runtime dependency, Gson. This guide adds it to a project and walks through a first upload, a folder listing and a download link.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" alt="Four panels show adding the Maven dependency, building the client, uploading a file and checking the listing." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>One client object can be shared by every thread in your application once it is built. <a class="workflow-map-full" href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp">Open full-size screenshot</a>.</figcaption></figure>

## Before you start

- **Java 11 or later.** Version 0.3.0 uses the JDK's own HTTP client. Projects still on Java 8 have to stay on the 0.2 line, which lacks the fixes in 0.3.0.
- **An API key.** Make one under **Profile**, then **API keys**, following [Creating and managing an API key](/developers/api-key). Pick **Backup** or **Full access** here, since the sample uploads a file and then reads it back. With **Upload only**, the listing and download calls are refused.

## Add the dependency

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

## First upload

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

`UploadParams.fromPath` reads the size from disk, which is why `main` declares `throws Exception`. The SDK's own exceptions are unchecked.

## Steps

1. Add the dev.dosya:dosya-java 0.3.0 dependency to your Maven or Gradle build.
2. Create an API key with Backup or Full access permission in your dosya profile.
3. Export the key as DOSYA_API_KEY in the shell that runs your Java program.
4. Copy the FirstUpload class into your Java project and place report.pdf in the working directory.
5. Run the class and watch the upload percentage reach 100 in the console.
6. Confirm report.pdf heads the printed file listing and the download link opens it.

## Adjusting the client

For a custom base URL, timeouts or retry counts, build the client from `DosyaClientOptions` instead of a bare key. The defaults are three retries, a 10 second connect timeout and a 30 second read timeout. The base URL must use HTTPS, except for a local loopback address in tests. Once built, the client is safe to share across threads.

## Expected result

The console shows the upload progress, a listing that starts with `report.pdf`, and a presigned download link that stops working after the `ttl` you set. The server limits that lifetime to one hour.

## Related guides

- [Creating and managing an API key](/developers/api-key)
- [Choose read, upload, backup or full API-key permission](/developers/api-key-scopes)
- [Handle errors and retries in the dosya SDKs](/developers/sdk-errors-retries)
- [Get started with the JavaScript SDK](/developers/sdk-javascript-get-started)
- [Cloud storage REST API quickstart](/developers/rest-api-quickstart)
