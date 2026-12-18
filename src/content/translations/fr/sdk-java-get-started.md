---
{
  "articleId": "hc-sdk-java-get-started",
  "locale": "fr",
  "revision": 1,
  "title": "Premiers pas avec le SDK Java",
  "summary": "Ajoutez dev.dosya:dosya-java depuis Maven Central, connectez-le avec une clé API, puis importez, listez et téléchargez votre premier fichier avec Java 11 ou une version ultérieure.",
  "category": "developers",
  "articleSlug": "sdk-java-get-started",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "Vérification locale dans le code source le 18/12/2026, d’après apps/sdk-java/{pom.xml,README.md,CHANGELOG.md} et apps/sdk-java/src/main/java/dev/dosya/sdk/{DosyaClient,DosyaClientOptions}.java, exception/*.java, model/{UploadParams,ListFilesParams,ListFilesResponse,DownloadOptions,UploadProgress}.java et resource/{UploadResource,DownloadResource}.java. Maven Central indique 0.3.0 comme dernière version. Le code d’exemple a été compilé avec javac contre le jar dosya-java 0.3.0. Il n’a pas été exécuté contre l’API de production.",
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
    "dépendance gradle dosya",
    "importer un fichier en java",
    "dev.dosya",
    "envoyer un fichier depuis java"
  ],
  "sourceRevision": 1,
  "sourceHash": "2769c524899f8040ab8e1645f45cac02759edc3a97ef06eb57856286c7984725"
}
---
Notre SDK Java est publié sur Maven Central sous le nom `dev.dosya:dosya-java`. Il nécessite Java 11 ou une version ultérieure et n’a qu’une dépendance d’exécution, Gson. Ce guide l’ajoute à un projet et décrit une première importation, la liste d’un dossier et un lien de téléchargement.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" alt="Quatre volets : ajouter la dépendance Maven, construire le client, importer un fichier et vérifier la liste." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Une fois construit, un même objet client peut être partagé par tous les threads de votre application. <a class="workflow-map-full" href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp">Ouvrir la capture en taille réelle</a>.</figcaption></figure>

## Avant de commencer

- **Java 11 ou version ultérieure.** La version 0.3.0 utilise le client HTTP du JDK. Les projets encore en Java 8 doivent rester sur la branche 0.2, qui n’a pas les correctifs de la 0.3.0.
- **Une clé API.** Créez-en une sous **Profil**, puis **Clés API**, en suivant [Créer et gérer une clé API](/developers/api-key). Choisissez ici **Sauvegarde** ou **Accès total**, car l’exemple importe un fichier puis le relit. Avec **Importation uniquement**, les appels de liste et de téléchargement sont refusés.

## Ajouter la dépendance

Maven :

```xml
<dependency>
    <groupId>dev.dosya</groupId>
    <artifactId>dosya-java</artifactId>
    <version>0.3.0</version>
</dependency>
```

Gradle (DSL Kotlin) :

```kotlin
implementation("dev.dosya:dosya-java:0.3.0")
```

## Première importation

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

`UploadParams.fromPath` lit la taille sur le disque, d’où la déclaration `throws Exception` de `main`. Les exceptions propres au SDK sont non vérifiées.

## Étapes

1. Ajoutez la dépendance dev.dosya:dosya-java 0.3.0 à votre build Maven ou Gradle.
2. Créez une clé API avec le droit Sauvegarde ou Accès total dans votre profil dosya.
3. Exportez la clé dans DOSYA_API_KEY, dans le shell qui lance votre programme Java.
4. Copiez la classe FirstUpload dans votre projet Java et placez report.pdf dans le répertoire de travail.
5. Lancez la classe et regardez le pourcentage d’importation atteindre 100 dans la console.
6. Vérifiez que report.pdf apparaît en tête de la liste de fichiers affichée et que le lien de téléchargement l’ouvre.

## Ajuster le client

Pour une URL de base personnalisée, des délais d’attente ou un nombre de nouvelles tentatives différents, construisez le client à partir de `DosyaClientOptions` plutôt que d’une simple clé. Par défaut : trois nouvelles tentatives, 10 secondes de délai de connexion et 30 secondes de délai de lecture. L’URL de base doit utiliser HTTPS, sauf pour une adresse de bouclage locale lors des tests. Une fois construit, le client peut être partagé sans risque entre plusieurs threads.

## Résultat attendu

La console affiche la progression de l’importation, une liste qui commence par `report.pdf` et un lien de téléchargement présigné qui cesse de fonctionner après le `ttl` défini. Le serveur limite cette durée à une heure.

## Guides associés

- [Créer et gérer une clé API](/developers/api-key)
- [Choisir les droits d’une clé API : lecture, importation, sauvegarde ou accès total](/developers/api-key-scopes)
- [Gérer les erreurs et les nouvelles tentatives dans les SDK dosya](/developers/sdk-errors-retries)
- [Premiers pas avec le SDK JavaScript](/developers/sdk-javascript-get-started)
- [Premiers pas avec l’API REST de stockage cloud](/developers/rest-api-quickstart)
