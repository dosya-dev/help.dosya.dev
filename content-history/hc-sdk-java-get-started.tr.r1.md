---
{
  "articleId": "hc-sdk-java-get-started",
  "locale": "tr",
  "revision": 1,
  "title": "Java SDK ile başlayın",
  "summary": "dev.dosya:dosya-java paketini Maven Central’dan ekleyin, bir API anahtarıyla bağlayın, ardından Java 11 veya sonrasıyla ilk dosyanızı yükleyin, listeleyin ve indirin.",
  "category": "developers",
  "articleSlug": "sdk-java-get-started",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18 tarihinde apps/sdk-java/{pom.xml,README.md,CHANGELOG.md} ve apps/sdk-java/src/main/java/dev/dosya/sdk/{DosyaClient,DosyaClientOptions}.java, exception/*.java, model/{UploadParams,ListFilesParams,ListFilesResponse,DownloadOptions,UploadProgress}.java ile resource/{UploadResource,DownloadResource}.java kaynak dosyalarıyla yerelde karşılaştırılarak incelendi. Maven Central en son sürüm olarak 0.3.0’ı listeler. Örnek kod, dosya-java 0.3.0 jar dosyasına karşı javac ile derlendi. Canlı API’ye karşı çalıştırılmadı.",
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
    "maven central dosya.dev",
    "gradle dosya.dev bağımlılığı",
    "java ile dosya yükleme",
    "dev.dosya",
    "java’dan dosya yükleme"
  ],
  "sourceRevision": 1,
  "sourceHash": "2769c524899f8040ab8e1645f45cac02759edc3a97ef06eb57856286c7984725"
}
---
Java SDK’mız Maven Central’da `dev.dosya:dosya-java` adıyla yayımlanır. Java 11 veya sonrasını gerektirir ve tek bir çalışma zamanı bağımlılığı vardır: Gson. Bu rehber SDK’yı bir projeye ekler ve sizi ilk yükleme, klasör listeleme ve indirme bağlantısı adımlarından geçirir.

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" alt="Dört panel: Maven bağımlılığını ekleme, istemciyi oluşturma, bir dosya yükleme ve listeyi kontrol etme." width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Oluşturulduktan sonra tek bir istemci nesnesi uygulamanızdaki tüm iş parçacıkları tarafından paylaşılabilir. <a class="workflow-map-full" href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp">Ekran görüntüsünü tam boyutta açın</a>.</figcaption></figure>

## Başlamadan önce

- **Java 11 veya sonrası.** 0.3.0 sürümü JDK’nın kendi HTTP istemcisini kullanır. Hâlâ Java 8 kullanan projeler, 0.3.0’daki düzeltmeleri içermeyen 0.2 serisinde kalmak zorundadır.
- **Bir API anahtarı.** [API anahtarı oluşturun ve yönetin](/developers/api-key) rehberini izleyerek **Profil**, ardından **API anahtarları** altında bir anahtar oluşturun. Örnek bir dosya yükleyip sonra geri okuduğu için burada **Yedekleme** veya **Tam erişim** seçin. **Yalnızca yükleme** ile listeleme ve indirme çağrıları reddedilir.

## Bağımlılığı ekleyin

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

## İlk yükleme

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

`UploadParams.fromPath` boyutu diskten okur. `main` yönteminin `throws Exception` bildirmesinin nedeni budur. SDK’nın kendi istisnaları denetlenmeyen (unchecked) istisnalardır.

## Adımlar

1. dev.dosya:dosya-java 0.3.0 bağımlılığını Maven veya Gradle derlemenize ekleyin.
2. dosya.dev profilinizde Yedekleme veya Tam erişim izniyle bir API anahtarı oluşturun.
3. Java programınızı çalıştıran kabukta anahtarı DOSYA_API_KEY olarak dışa aktarın.
4. FirstUpload sınıfını Java projenize kopyalayın ve report.pdf dosyasını çalışma dizinine koyun.
5. Sınıfı çalıştırın ve konsolda yükleme yüzdesinin 100’e ulaşmasını izleyin.
6. report.pdf dosyasının yazdırılan dosya listesinin başında olduğunu ve indirme bağlantısının onu açtığını doğrulayın.

## İstemciyi ayarlama

Özel bir temel URL, zaman aşımları veya yeniden deneme sayıları için istemciyi yalın bir anahtar yerine `DosyaClientOptions` ile oluşturun. Varsayılanlar üç yeniden deneme, 10 saniyelik bağlantı zaman aşımı ve 30 saniyelik okuma zaman aşımıdır. Testlerdeki yerel geri döngü (loopback) adresi dışında temel URL HTTPS kullanmalıdır. Oluşturulduktan sonra istemci iş parçacıkları arasında güvenle paylaşılabilir.

## Beklenen sonuç

Konsol yükleme ilerlemesini, `report.pdf` ile başlayan bir listeyi ve belirlediğiniz `ttl` süresinden sonra çalışmayı durduran önceden imzalanmış bir indirme bağlantısını gösterir. Sunucu bu süreyi en fazla bir saatle sınırlar.

## İlgili rehberler

- [API anahtarı oluşturun ve yönetin](/developers/api-key)
- [API anahtarı için okuma, yükleme, yedekleme veya tam erişim izni seçin](/developers/api-key-scopes)
- [dosya.dev SDK’larında hataları ve yeniden denemeleri yönetin](/developers/sdk-errors-retries)
- [JavaScript SDK ile başlayın](/developers/sdk-javascript-get-started)
- [Bulut depolama REST API başlangıç kılavuzu](/developers/rest-api-quickstart)
