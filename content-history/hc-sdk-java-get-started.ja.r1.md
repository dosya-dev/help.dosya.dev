---
{
  "articleId": "hc-sdk-java-get-started",
  "locale": "ja",
  "revision": 1,
  "title": "Java SDKを使い始める",
  "summary": "Maven Centralからdev.dosya:dosya-javaを追加してAPIキーで接続し、Java 11以降で最初のファイルのアップロード、一覧表示、ダウンロードを行います。",
  "category": "developers",
  "articleSlug": "sdk-java-get-started",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18に、apps/sdk-java/{pom.xml,README.md,CHANGELOG.md}と、apps/sdk-java/src/main/java/dev/dosya/sdk/{DosyaClient,DosyaClientOptions}.java、exception/*.java、model/{UploadParams,ListFilesParams,ListFilesResponse,DownloadOptions,UploadProgress}.java、resource/{UploadResource,DownloadResource}.javaに照らしてローカルでソースを確認しました。Maven Centralでは0.3.0が最新リリースとして掲載されています。サンプルコードはdosya-java 0.3.0のjarに対してjavacでコンパイルしました。本番APIに対しては実行していません。",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-rest-api-connect",
    "hc-sdk-errors-retries",
    "hc-sdk-javascript-get-started"
  ],
  "keywords": [
    "Java SDK",
    "dosya-java Maven",
    "Maven Central dosya",
    "Gradle dosya 依存関係",
    "Java ファイル アップロード",
    "dev.dosya",
    "Javaからファイルをアップロード"
  ],
  "sourceRevision": 1,
  "sourceHash": "2769c524899f8040ab8e1645f45cac02759edc3a97ef06eb57856286c7984725"
}
---
dosyaのJava SDKは、Maven Centralで`dev.dosya:dosya-java`として公開しています。Java 11以降が必要で、実行時の依存関係はGsonの1つだけです。このガイドでは、プロジェクトにSDKを追加し、最初のアップロード、フォルダーの一覧表示、ダウンロードリンクの取得までを順に説明します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" alt="4つの図で、Mavenの依存関係の追加、クライアントの作成、ファイルのアップロード、一覧の確認を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>作成したクライアントオブジェクトは1つで、アプリケーションのすべてのスレッドから共有できます。<a class="workflow-map-full" href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-java-get-started-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- **Java 11以降。** バージョン0.3.0はJDK標準のHTTPクライアントを使います。Java 8のままのプロジェクトは0.2系を使い続ける必要があり、0.3.0の修正は含まれません。
- **APIキー。** [APIキーの作成と管理](/developers/api-key)に従い、**プロフィール**の**API（APIキー）**で作成してください。サンプルはファイルをアップロードしてから読み戻すため、ここでは**バックアップ**または**フルアクセス**を選びます。**アップロードのみ**では、一覧表示とダウンロードの呼び出しが拒否されます。

## 依存関係を追加する

Maven：

```xml
<dependency>
    <groupId>dev.dosya</groupId>
    <artifactId>dosya-java</artifactId>
    <version>0.3.0</version>
</dependency>
```

Gradle（Kotlin DSL）：

```kotlin
implementation("dev.dosya:dosya-java:0.3.0")
```

## 最初のアップロード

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

`UploadParams.fromPath`はディスクからサイズを読み取るため、`main`は`throws Exception`を宣言しています。SDK自身の例外は非チェック例外です。

## 手順

1. MavenまたはGradleのビルドに、dev.dosya:dosya-java 0.3.0の依存関係を追加します。
2. dosyaのプロフィールで、バックアップまたはフルアクセスの権限を持つAPIキーを作成します。
3. Javaプログラムを実行するシェルで、キーをDOSYA_API_KEYとしてエクスポートします。
4. FirstUploadクラスをJavaプロジェクトにコピーし、作業ディレクトリにreport.pdfを置きます。
5. クラスを実行し、コンソールでアップロードの割合が100に達するのを確認します。
6. 出力されたファイル一覧の先頭にreport.pdfがあり、ダウンロードリンクでそのファイルが開くことを確認します。

## クライアントを調整する

独自のベースURL、タイムアウト、再試行回数を使うには、キーだけを渡す代わりに、`DosyaClientOptions`からクライアントを作成します。既定値は、再試行3回、接続タイムアウト10秒、読み取りタイムアウト30秒です。ベースURLにはHTTPSが必要です。ただし、テストでのローカルのループバックアドレスは例外です。作成したクライアントは、複数のスレッドで安全に共有できます。

## 期待される結果

コンソールに、アップロードの進行状況、`report.pdf`から始まる一覧、署名付きのダウンロードリンクが表示されます。このリンクは、設定した`ttl`が過ぎると使えなくなります。有効期間はサーバー側で最大1時間に制限されます。

## 関連ガイド

- [APIキーの作成と管理](/developers/api-key)
- [APIキーの読み取り、アップロード、バックアップ、フルアクセス権限を選ぶ](/developers/api-key-scopes)
- [dosya SDKでエラーと再試行に対処する](/developers/sdk-errors-retries)
- [JavaScript SDKを使い始める](/developers/sdk-javascript-get-started)
- [クラウドストレージREST APIクイックスタート](/developers/rest-api-quickstart)
