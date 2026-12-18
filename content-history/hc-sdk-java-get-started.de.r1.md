---
{
  "articleId": "hc-sdk-java-get-started",
  "locale": "de",
  "revision": 1,
  "title": "Erste Schritte mit dem Java-SDK",
  "summary": "dev.dosya:dosya-java aus Maven Central einbinden, mit einem API-Schlüssel verbinden und dann unter Java 11 oder neuer die erste Datei hochladen, auflisten und herunterladen.",
  "category": "developers",
  "articleSlug": "sdk-java-get-started",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Am 2026-12-18 lokal anhand von apps/sdk-java/{pom.xml,README.md,CHANGELOG.md} und apps/sdk-java/src/main/java/dev/dosya/sdk/{DosyaClient,DosyaClientOptions}.java, exception/*.java, model/{UploadParams,ListFilesParams,ListFilesResponse,DownloadOptions,UploadProgress}.java und resource/{UploadResource,DownloadResource}.java quellengeprüft. Maven Central führt 0.3.0 als neueste Version. Der Beispielcode wurde mit javac gegen das JAR von dosya-java 0.3.0 kompiliert. Gegen die Produktions-API wurde er nicht ausgeführt.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-rest-api-connect",
    "hc-sdk-errors-retries",
    "hc-sdk-javascript-get-started"
  ],
  "keywords": [
    "Java-SDK",
    "dosya-java Maven",
    "Maven Central dosya",
    "Gradle-Abhängigkeit dosya",
    "Datei-Upload mit Java",
    "dev.dosya",
    "Datei aus Java hochladen"
  ],
  "sourceRevision": 1,
  "sourceHash": "2769c524899f8040ab8e1645f45cac02759edc3a97ef06eb57856286c7984725"
}
---
Unser Java-SDK ist auf Maven Central als `dev.dosya:dosya-java` veröffentlicht. Es braucht Java 11 oder neuer und hat eine einzige Laufzeitabhängigkeit, Gson. Diese Anleitung bindet es in ein Projekt ein und führt durch einen ersten Upload, eine Ordnerauflistung und einen Downloadlink.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" alt="Vier Schritte: die Maven-Abhängigkeit ergänzen, den Client erstellen, eine Datei hochladen und die Auflistung prüfen." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Ein einmal erstelltes Client-Objekt können alle Threads Ihrer Anwendung gemeinsam nutzen. <a class="workflow-map-full" href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp">Screenshot in voller Größe öffnen</a>.</figcaption></figure>

## Vorbereitung

- **Java 11 oder neuer.** Version 0.3.0 nutzt den HTTP-Client des JDK. Projekte, die noch auf Java 8 laufen, müssen bei der Reihe 0.2 bleiben, der die Korrekturen aus 0.3.0 fehlen.
- **Ein API-Schlüssel.** Erstellen Sie ihn unter **Profil** und dann **API-Schlüssel**, wie in [Einen API-Schlüssel erstellen und verwalten](/developers/api-key) beschrieben. Wählen Sie hier **Sicherung** oder **Vollzugriff**, denn das Beispiel lädt eine Datei hoch und liest sie danach. Mit **Nur Upload** werden Auflistung und Download abgelehnt.

## Die Abhängigkeit ergänzen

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

## Erster Upload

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

`UploadParams.fromPath` liest die Größe von der Festplatte. Deshalb deklariert `main` `throws Exception`. Die eigenen Exceptions des SDK sind ungeprüft.

## Schritte

1. Ergänzen Sie die Abhängigkeit dev.dosya:dosya-java 0.3.0 in Ihrem Maven- oder Gradle-Build.
2. Erstellen Sie in Ihrem dosya-Profil einen API-Schlüssel mit der Berechtigung Sicherung oder Vollzugriff.
3. Exportieren Sie den API-Schlüssel als DOSYA_API_KEY in der Shell, die Ihr Java-Programm startet.
4. Kopieren Sie die Klasse FirstUpload in Ihr Java-Projekt und legen Sie report.pdf in das Arbeitsverzeichnis.
5. Führen Sie die Klasse aus und verfolgen Sie in der Konsole, wie der Upload 100 Prozent erreicht.
6. Prüfen Sie, dass report.pdf in der ausgegebenen Dateiliste oben steht und der Downloadlink die Datei öffnet.

## Den Client anpassen

Für eine eigene Basis-URL, Zeitlimits oder Wiederholungen erstellen Sie den Client aus `DosyaClientOptions` statt nur aus einem Schlüssel. Standardmäßig gelten drei Wiederholungen, 10 Sekunden Zeitlimit für den Verbindungsaufbau und 30 Sekunden für das Lesen. Die Basis-URL muss HTTPS nutzen, außer bei einer lokalen Loopback-Adresse in Tests. Einmal erstellt, lässt sich der Client gefahrlos von mehreren Threads gemeinsam nutzen.

## Erwartetes Ergebnis

Die Konsole zeigt den Upload-Fortschritt, eine Auflistung, die mit `report.pdf` beginnt, und einen vorsignierten Downloadlink, der nach der gesetzten `ttl` nicht mehr funktioniert. Der Server begrenzt diese Dauer auf eine Stunde.

## Weitere Anleitungen

- [Einen API-Schlüssel erstellen und verwalten](/developers/api-key)
- [Lese-, Upload-, Sicherungs- oder Vollzugriff für API-Schlüssel wählen](/developers/api-key-scopes)
- [Fehler und Wiederholungen in den dosya-SDKs behandeln](/developers/sdk-errors-retries)
- [Erste Schritte mit dem JavaScript-SDK](/developers/sdk-javascript-get-started)
- [REST-API-Schnellstart für Cloud-Speicher](/developers/rest-api-quickstart)
