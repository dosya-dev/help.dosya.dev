---
{
  "articleId": "hc-webhook-payload-versioning",
  "locale": "ja",
  "revision": 1,
  "title": "Webhookペイロードのバージョンを扱う",
  "summary": "現在のバージョン番号のないWebhookエンベロープをイベントの種類ごとに検証し、ファイルのバージョンとスキーマのバージョンを区別して、追加項目を安全に受け入れます。",
  "category": "developers",
  "articleSlug": "webhook-payload-versioning",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/api/src/lib/webhooks/emit.ts、apps/api/src/lib/webhooks/events.ts、apps/api/src/lib/webhooks/is-new-version-contract.unit.test.ts、apps/api/src/lib/webhooks/share-accessed-timestamp-contract.unit.test.ts、apps/api/src/pages/api/share/[token].ts、apps/api/src/pages/api/share/[token]/download.ts、apps/api/src/pages/api/share/[token]/download-all.ts、apps/api/src/pages/api/files/[id]/index.ts、apps/api/src/pages/api/folders/[id]/index.ts、apps/api/src/lib/s3/operations/delete-object.tsを参照してローカルで実装を確認しました。この手順の本番環境での動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-rest-api-connect",
    "hc-webhook-deliveries"
  ],
  "keywords": [
    "Webhook ペイロード バージョン",
    "開発者向け操作",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "952a7e2ac1afc1f6f1293c5d611309f2723f742d293f4292a0dfe4720f9bf62f"
}
---
現在のdosya Webhookエンベロープにはスキーマのバージョン項目がありません。安定した外側の構造は`id`、`type`、`created`、`workspace_id`、`data`です。アップロードの`data.version`はファイルのバージョンであり、ペイロードのスキーマのバージョンではありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" alt="バージョン番号のない現在のエンベロープを検証し、イベントの種類で処理を分け、ファイルとスキーマのバージョンを区別し、追加項目を受け入れる4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>バージョン番号のない現在のエンベロープを検証し、イベントの種類で処理を分け、ファイルとスキーマのバージョンを区別し、追加項目を受け入れる4つのパネル。<a class="workflow-map-full" href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webhook-payload-versioning-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 生のリクエスト本文に対する署名を検証してJSONを解析し、最上位に文字列の`id`、対応する`type`、数値の`created`、文字列の`workspace_id`、オブジェクトの`data`があることを確認します。
2. 現在のイベントの種類である`file.uploaded`、`file.deleted`、`share.accessed`のみを受け付けます。不正または未対応の入力はスキーマを推測せず、永続的な隔離先に送ってください。イベントIDは最上位の`id`が検証に通った場合にのみ付け、それ以外は受信側で生成したトレースIDを記録します。
3. `file.uploaded`では`file_id`、`name`、バイト単位の`size`、nullを取り得る`folder_id`、整数の`version`、真偽値の`is_new_version`を検証します。そのバージョンは指定されたファイルの改訂順序にのみ使用してください。
4. `file.deleted`では`file_id`、`name`、真偽値の`permanent`を検証します。ゴミ箱への移動では`false`、ファイルまたはフォルダーの完全消去では消去されたファイルごとに`true`が送られます。
5. `share.accessed`では`share_id`、機密性のある`token`、`accessed_at`、`view`、`download`、`download_all`のいずれかの`access_type`を必須にします。バンドルの`view`では`file_id`と`folder_id`がどちらも`null`になることがあります。全体で一律に必須とせず、そのアクセスの種類で許可される識別子を検証してください。トークンを診断情報に記録しないでください。
6. 受信側に不要な追加項目は無視し、追加プロパティを1つ含む例と必須プロパティが1つ欠けた例でテストします。追加項目を含む例は処理され、不正な入力は部分的な副作用を起こさず、確認できる形で隔離される必要があります。

現在は振り分けに使用するスキーマのバージョンがないため、`payload.version`を必須とするコードは有効なdosyaイベントをすべて拒否します。`type`で処理を分け、将来の仕様を意図的に追加できるようイベント固有の検証を分離してください。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="Webhookペイロードのバージョンに関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Webhookペイロードのバージョンに関する参考画面。Get API KeyとView SDKsのリンクを示すdosya REST API概要。<a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

現在のペイロードは種類ごとの検証に通り、追加プロパティによって処理が止まることはなく、`data.version`はファイルの改訂番号として扱われます。不正なイベントは共有トークンを漏らしたり処理を部分的に適用したりせず、確認できる形で失敗します。

**すべてのペイロードで不明なバージョンが報告されます。** 最上位のスキーマバージョンを必須とする条件を取り除いてください。現在の実装はその項目を送信しません。

**新しい項目があると拒否されます。** オブジェクト全体の厳密な一致ではなく必須項目の検証に変更し、受信側が使用する項目の型チェックは維持してください。

## 関連ガイド

- [REST APIクイックスタート](/developers/rest-api-quickstart)
- [Webhookの配信を確認する](/developers/webhook-deliveries)
