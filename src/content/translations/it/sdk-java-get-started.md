---
{
  "articleId": "hc-sdk-java-get-started",
  "locale": "it",
  "revision": 1,
  "title": "Iniziare con l’SDK Java",
  "summary": "Aggiungi dev.dosya:dosya-java da Maven Central, collegalo con una chiave API, poi carica, elenca e scarica il tuo primo file da Java 11 o successivo.",
  "category": "developers",
  "articleSlug": "sdk-java-get-started",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Verificato localmente il 2026-12-18 sul codice sorgente, nei file apps/sdk-java/{pom.xml,README.md,CHANGELOG.md} e apps/sdk-java/src/main/java/dev/dosya/sdk/{DosyaClient,DosyaClientOptions}.java, exception/*.java, model/{UploadParams,ListFilesParams,ListFilesResponse,DownloadOptions,UploadProgress}.java e resource/{UploadResource,DownloadResource}.java. Maven Central indica 0.3.0 come ultima versione. Il codice di esempio è stato compilato con javac sul jar di dosya-java 0.3.0. Non è stato eseguito sull’API di produzione.",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-rest-api-connect",
    "hc-sdk-errors-retries",
    "hc-sdk-javascript-get-started"
  ],
  "keywords": [
    "sdk java",
    "dosya-java maven",
    "maven central dosya",
    "dipendenza gradle dosya",
    "caricare file in java",
    "dev.dosya",
    "upload file da java"
  ],
  "sourceRevision": 1,
  "sourceHash": "2769c524899f8040ab8e1645f45cac02759edc3a97ef06eb57856286c7984725"
}
---
Il nostro SDK Java è pubblicato su Maven Central come `dev.dosya:dosya-java`. Richiede Java 11 o successivo e ha una sola dipendenza a runtime, Gson. Questa guida lo aggiunge a un progetto e ti accompagna nel primo caricamento, nell’elenco di una cartella e nella creazione di un link di download.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" alt="Quattro riquadri mostrano l’aggiunta della dipendenza Maven, la creazione del client, il caricamento di un file e il controllo dell’elenco." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Una volta creato, un unico oggetto client può essere condiviso da tutti i thread dell’applicazione. <a class="workflow-map-full" href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp">Apri lo screenshot a dimensione intera</a>.</figcaption></figure>

## Prima di iniziare

- **Java 11 o successivo.** La versione 0.3.0 usa il client HTTP integrato nel JDK. I progetti ancora su Java 8 devono restare sulla serie 0.2, che non include le correzioni della 0.3.0.
- **Una chiave API.** Creala in **Profilo**, poi **Chiavi API**, seguendo [Crea e gestisci una chiave API](/developers/api-key). Scegli **Copia di sicurezza** o **Accesso completo**, perché l’esempio carica un file e poi lo rilegge. Con **Solo caricamento** le chiamate di elenco e di download vengono rifiutate.

## Aggiungi la dipendenza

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

## Primo caricamento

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

`UploadParams.fromPath` legge la dimensione dal disco, per questo `main` dichiara `throws Exception`. Le eccezioni dell’SDK invece non sono controllate.

## Passaggi

1. Aggiungi la dipendenza dev.dosya:dosya-java 0.3.0 alla build Maven o Gradle.
2. Crea una chiave API con il permesso Copia di sicurezza o Accesso completo nel tuo profilo dosya.
3. Esporta la chiave come DOSYA_API_KEY nella shell che avvia il programma Java.
4. Copia la classe FirstUpload nel progetto Java e metti report.pdf nella cartella di lavoro.
5. Esegui la classe e controlla nella console che la percentuale di caricamento arrivi a 100.
6. Verifica che report.pdf sia in cima all’elenco dei file stampato e che il link di download lo apra.

## Configurare il client

Per un URL di base personalizzato, timeout o numero di nuovi tentativi diversi, crea il client da `DosyaClientOptions` invece che dalla sola chiave. I valori predefiniti sono tre nuovi tentativi, un timeout di connessione di 10 secondi e un timeout di lettura di 30 secondi. L’URL di base deve usare HTTPS, tranne un indirizzo di loopback locale nei test. Una volta creato, il client può essere condiviso tra thread senza rischi.

## Risultato previsto

La console mostra l’avanzamento del caricamento, un elenco che inizia con `report.pdf` e un link di download prefirmato che smette di funzionare dopo il `ttl` impostato. Il server limita questa durata a un’ora.

## Guide correlate

- [Crea e gestisci una chiave API](/developers/api-key)
- [Scegli il permesso di lettura, caricamento, copia di sicurezza o accesso completo per la chiave API](/developers/api-key-scopes)
- [Gestire errori e nuovi tentativi negli SDK dosya](/developers/sdk-errors-retries)
- [Iniziare con l’SDK JavaScript](/developers/sdk-javascript-get-started)
- [Guida rapida all’API REST di archiviazione cloud](/developers/rest-api-quickstart)
