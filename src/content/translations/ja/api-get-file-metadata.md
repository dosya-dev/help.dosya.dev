---
{
  "articleId": "hc-api-get-file-metadata",
  "locale": "ja",
  "revision": 1,
  "title": "APIで識別子からファイルのメタデータを取得",
  "summary": "識別子からファイルレコードを1件取得し、返されたメタデータの各フィールドとnull値を解釈します。ファイルが存在しない場合と、非表示、ロック、アクセス拒否の応答を区別します。",
  "category": "developers",
  "articleSlug": "api-get-file-metadata",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/api/src/pages/api/files/[id]/index.ts、apps/api/src/lib/repo/types.ts、apps/api/src/pages/api/files/[id]/index.content-hash.unit.test.ts、apps/api/src/pages/api/files/[id]/index.folder-lock.unit.test.tsを照合してローカルで確認しました。本番環境の状態：更新されたフィールド一覧は、実際の応答でまだ再検証されていません。",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "API ファイル メタデータ取得",
    "REST API 読み取り",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "32b5ec8a47882ca7033034815847aeef766bf5b6a097d87faa2dd905894358ae"
}
---
単一ファイルのエンドポイントは、識別情報、ストレージ、保存場所、バージョン、表示状態、共同作業の件数を1件のレコードで返します。nullフィールドも有効なデータであり、必ずしも検索の失敗を意味しません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" alt="信頼できるファイルIDの取得、メタデータのエンドポイントの呼び出し、識別情報とバイト数の照合、nullやロック、非表示、アクセス拒否への対応を4つのパネルで示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>信頼できるファイルIDの取得、メタデータのエンドポイントの呼び出し、識別情報とバイト数の照合、nullやロック、非表示、アクセス拒否への対応を4つのパネルで示しています。<a class="workflow-map-full" href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-get-file-metadata-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## アクセス要件

**REST API**で許可された**読み取り専用**または**フルアクセス**キーで`GET https://api.dosya.dev/api/files/:id`を呼び出してください。キーの対象をワークスペースに限定できますが、フォルダーをアンカーに設定するとRESTは使用できません。現在のメンバーのロールには`access_files`が必要です。

## 手順

1. 信頼できる一覧、アップロードの応答、またはWebhookから既知の`file_…`のIDを取得し、想定されるワークスペースとともに保持してください。
2. Bearerヘッダーを付けて`GET /api/files/:id`を送信し、画面表示用の値ではなくJSONを取得してください。
3. `file.id`、`workspace_id`、`folder_id`、`name`を連携先で選択したレコードと照合してください。
4. `size_bytes`、`mime_type`、`extension`、`region`、`current_version`、`etag`、`content_hash`を検証対象の操作と比較してください。
5. `created_at`と`updated_at`をUnix時刻の秒数として解釈し、`uploader_name`や`content_hash`などにnullが入ることを考慮してください。
6. アプリに必要なメタデータを記録し、公開ログには表示状態や識別情報の詳細を含めず、403/404は応答本文に応じて処理してください。

## 返されるファイルのフィールド

成功時の本文は`{ok:true,file:{…}}`です。ファイルオブジェクトには`id`、`name`、`size_bytes`、`mime_type`、`extension`、`region`、`uploaded_by`、`uploader_name`、`created_at`、`updated_at`、`deleted_at`、`lock_mode`、`is_hidden`、`hidden_mode`、`current_version`、`workspace_id`、`folder_id`、`content_hash`、`etag`、`share_count`、`comment_count`が含まれます。

検証済みハッシュまたは遅延計算されたハッシュがまだない場合は、`content_hash:null`が返されることが想定されます。アップロード者の行がない場合、`uploaded_by`が存在していても`uploader_name`はnullになることがあります。

## 期待される結果

HTTP 200で、呼び出し元が想定したファイルIDとワークスペースが返されます。整合性や同期の判断に使えるバイト単位のサイズとバージョンのメタデータも含まれます。

## トラブルシューティング

`Missing file ID`はルート入力の400エラーです。`File not found`は、ファイルの不存在またはプライバシーを守るための非表示やアクセス範囲の制限を示す場合があります。403はメンバーシップ、ファイルページの権限、メンバーのフォルダー制限、フォルダー全体のロック、キースコープ、接続先、ワークスペースの固定を示すことがあります。これらの異なる条件を一律の再試行ループで処理しないでください。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="「APIの識別子でファイルのメタデータを取得」の参考画面。Get API KeyとView SDKsのリンクがあるdosyaのREST API概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「APIの識別子でファイルのメタデータを取得」の参考画面。Get API KeyとView SDKsのリンクがあるdosyaのREST API概要ページ。<a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 関連ガイド

- [APIでファイルを一覧表示](/developers/api-list-files)
- [APIエラーへの対応](/developers/api-errors-pagination)
