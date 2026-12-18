---
{
  "articleId": "hc-sdk-errors-retries",
  "locale": "ja",
  "revision": 1,
  "title": "dosya SDKでエラーと再試行に対処する",
  "summary": "JavaScriptとJavaのSDKが自動で再試行するリクエスト、スローされるエラーの種類、途中で止まったアップロードを再開する方法を説明します。",
  "category": "developers",
  "articleSlug": "sdk-errors-retries",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18に、dosya-jsリポジトリ（README.md、src/http.ts、src/errors.ts、src/types/common.ts、src/resources/{upload,remote-downloads}.ts）と、apps/sdk-java/{README.md,CHANGELOG.md}、apps/sdk-java/src/main/java/dev/dosya/sdk/DosyaClientOptions.java、exception/*.javaに照らしてローカルでソースを確認しました。どちらのサンプルもdosyadev 0.2.0とdosya-java 0.3.0に対して型チェックまたはコンパイルを行いました。本番環境からの実際の429や5xxのレスポンスに対する再試行のタイミングは試していません。",
  "related": [
    "hc-sdk-javascript-get-started",
    "hc-sdk-java-get-started",
    "hc-api-rate-limit-handling",
    "hc-api-errors-pagination",
    "hc-api-upload-idempotency"
  ],
  "keywords": [
    "SDK 再試行",
    "DosyaApiError",
    "DosyaApiException",
    "SDK レート制限 429",
    "SDK アップロード 再開",
    "SDK タイムアウト",
    "dosya SDK エラー処理"
  ],
  "sourceRevision": 1,
  "sourceHash": "5a4c1ae90d7d65d22b1bc7b9c1cf4ae6b59cfbec4761a9e368d596a6df41c391"
}
---
公式SDKであるJavaScript用の`dosyadev`と`dosya-java`は、どちらも失敗に対して同じルールで動作します。繰り返しても結果が変わらない場合にだけリクエストを再試行し、それ以外はすべて型付きのエラーとして返します。このルールを知っておけば、どの失敗を自分のコードで処理する必要があるかがわかります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" alt="4つの図で、再試行の調整、APIエラーの捕捉、止まったアップロードの再開、結果のログ記録を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>失敗したPOSTが自動で再送されることはないため、再試行によって共有リンクやWebhookが二重に作成されることはありません。<a class="workflow-map-full" href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-light-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/sdk-errors-retries-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## SDKが自動で再試行するもの

- **GET、HEAD、PUT、DELETE**は、サーバーエラー（5xx）、タイムアウト、接続の切断の後に再試行されます。待ち時間は500ミリ秒から始まって毎回2倍になり、ランダムなゆらぎが加わります。30秒を超えることはありません。既定では再試行は3回で、試行は合計で最大4回です。
- **POSTとPATCH**は、`Retry-After`付きの429を受け取った場合にだけ繰り返されます。APIはこの応答を処理を始める前に返すため、繰り返しても安全です。
- **`Retry-After`のない429**は1日の上限などの業務上の制限で、すぐにスローされます。
- **最大待ち時間より長い待機**は行いません。再試行までの時間を設定したエラーがスローされるため、ジョブのスケジューラー側で判断できます。
- **ゴミ箱への移動、完全な削除、復元、移動など一部の呼び出しは再試行されません。** 2回目の試行が別の意味になる可能性があるためです。
- **アップロード**は、再試行の前に、確認できなかった試行がどう終わったかをサーバーに問い合わせます。そのため、ファイルが二重に保存されることはありません。

## エラーの種類

| JavaScript | Java | 意味 |
|---|---|---|
| `DosyaApiError` | `DosyaApiException` | APIがエラーのステータスで応答しました。 |
| `DosyaTimeoutError` | `DosyaTimeoutException` | 試行が時間切れになり、再試行も残っていません。 |
| `DosyaNetworkError` | `DosyaNetworkException` | 応答がまったく届きませんでした。 |
| `DosyaUploadError` | `DosyaUploadException` | アップロードが止まりました。セッションIDを含みます。 |

再開できるのは、パートに分けて送信される50 MiBを超えるファイルです。サーバーがすでに受け取ったパートは飛ばされ、元のファイルとサイズが異なるファイルは拒否されます。それより小さいファイルは1回のリクエストで送信されるため、失敗した場合は新しくアップロードし直してください。再開しようとすると、新しいアップロードエラーがスローされます。

タイムアウトの型はネットワークの型のサブクラスなので、先に捕捉してください。Javaではこれらはすべて非チェック例外で、`DosyaException`を継承しています。APIエラーからは、HTTPステータス、APIのメッセージ、機械向けのコード（ある場合のみ。例：`version_conflict`、`folder_locked`、`quota`）、再試行までの秒数を取得できます。

```javascript
try {
  await client.upload.file({ workspaceId, fileName: "report.pdf", body });
} catch (err) {
  if (err instanceof DosyaUploadError) {
    // Only a multipart upload (over 50 MiB) can be resumed.
    await client.upload.resume(err.sessionId, body);
  } else if (err instanceof DosyaApiError) {
    console.error(err.status, err.code, err.errorMessage, err.retryAfter);
  } else if (err instanceof DosyaTimeoutError) {
    console.error("timed out after", err.timeoutMs, "ms");
  } else if (err instanceof DosyaNetworkError) {
    console.error("no response", err.cause);
  } else {
    throw err;
  }
}
```

```java
try {
    client.upload().file(UploadParams.fromPath(workspaceId, path));
} catch (DosyaUploadException e) {
    // Only a multipart upload (over 50 MiB) can be resumed.
    client.upload().resume(e.getSessionId(), UploadSource.ofPath(path));
} catch (DosyaApiException e) {
    System.err.println(e.getStatus() + " " + e.getCode() + " " + e.getRequestId());
} catch (DosyaTimeoutException e) {
    System.err.println("timed out after " + e.getTimeoutMs() + " ms");
} catch (DosyaNetworkException e) {
    System.err.println("no response: " + e.getCause());
}
```

## 手順

1. 既定の再試行のタイミングがジョブに合わない場合にだけ、クライアントにmaxRetries、baseDelay、maxDelayを設定します。
2. onRateLimitコールバックを追加し、制限がリセットされるまでに残っているリクエスト数をログに記録します。
3. アップロードエラーを最初に捕捉し、50 MiBを超えるファイルの場合は、そのセッションIDと同じファイルを渡して再開します。
4. APIエラーのステータスとコードを読み、リクエストを修正すべきか待つべきかを判断します。
5. 移動、ゴミ箱への移動などの変更でタイムアウトやネットワークエラーが起きた場合は、結果が不明なものとして扱い、繰り返す前に対象の項目を確認します。
6. エラーのステータスとコード、JavaではリクエストIDをログに記録します。APIキーは決して記録しないでください。

## 期待される結果

短い障害やレート制限はコードが気づかないうちに解消され、中断された大きなアップロードは送信済みのパートを再送せずに続行されます。残りの失敗はすべて4種類のエラーのいずれかとしてハンドラーに届き、対処に必要な情報が含まれています。

## 関連ガイド

- [JavaScript SDKを使い始める](/developers/sdk-javascript-get-started)
- [Java SDKを使い始める](/developers/sdk-java-get-started)
- [dosya APIのリクエスト制限に対処する](/developers/api-rate-limit-handling)
- [REST APIのエラーとページ分割に対処する](/developers/api-errors-pagination)
