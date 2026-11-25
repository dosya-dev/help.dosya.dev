---
{
  "articleId": "hc-api-create-upload-session",
  "locale": "ja",
  "revision": 1,
  "title": "REST APIのアップロードセッションを作成",
  "summary": "正しい保存先、サイズ、スコープ、マルチパート設定でREST APIのアップロードを開始し、バイトを送信する前に返されたセッションを確認します。",
  "category": "developers",
  "articleSlug": "api-create-upload-session",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/api/src/pages/api/upload/init.ts、apps/api/src/lib/upload/body-pipeline.ts、apps/api/src/lib/upload/init-gates.ts、apps/api/src/lib/upload/upload-page-gate.unit.test.ts、src/pages/developer/api.astroを照合してローカルで確認しました。本番環境での再確認は未実施です。",
  "related": [
    "hc-api-upload-file",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API アップロード",
    "REST API アップロードセッション",
    "dosya ヘルプ",
    "クラウドストレージ API"
  ],
  "sourceRevision": 5,
  "sourceHash": "662e0cbf577067cdc7342d42f72b5aef84fe68a81b7205fd9005e8666a93e3c7"
}
---
保存先と認証情報の適用範囲を確認してから、アップロードセッションを作成してください。RESTのベースは`https://api.dosya.dev/api`で、リクエストは`Authorization: Bearer dos_…`で認証します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" alt="四つのパネルに、ワークスペースとフォルダーの選択、アップロード初期化フィールドの送信、201セッションの確認、単一PUTまたは10 MiBのマルチパート転送への分岐が表示されています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>四つのパネルに、ワークスペースとフォルダーの選択、アップロード初期化フィールドの送信、201セッションの確認、単一PUTまたは10 MiBのマルチパート転送への分岐が表示されています。 <a class="workflow-map-full" href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-upload-session-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 要件

**REST API**へのアクセスを許可する**アップロードのみ**または**フルアクセス**キーを使用してください。ワークスペースの固定はRESTに対応していますが、フォルダーのアンカーは対応していません。フォルダーにアンカーされたキーはアップロードルートの実行前に拒否されます。

通常のRESTアップロードには、現在のワークスペースロールに`upload_files`と`access_upload`の両方が必要です。SFTPゲートウェイのみ、別の`access_sftp`権限で制御されるため、アップロードページのチェックが免除されます。RESTのロールによるいずれかの制限に抵触すると、dosyaは`You don't have upload permission in this workspace`または`You don't have access to the upload page`を返すことがあります。

## 手順

1. 保存先のワークスペースを選択し、フォルダーの下にファイルを保存する場合は、そのフォルダーの`fld_…`識別子を記録します。
2. `workspace_id`、`file_name`、バイト数を表す`file_size`を含むJSONで`POST /api/upload/init`を送信します。ルート以外を保存先にする場合のみ`folder_id`を追加します。
3. 分かっている場合は`mime_type`を追加します。初期値は`application/octet-stream`です。`file_id`と`expected_version`は意図的にバージョンを置き換える場合に使用し、`force_multipart`は真偽値にします。
4. 201レスポンスで、同じワークスペース、無害化されたファイル名、宣言サイズ、MIMEタイプ、拡張子、リージョン、新しい`session_id`を確認します。
5. `resumable`を確認します。`null`の場合は`upload_url`に1回PUTを送信し、オブジェクトの場合はその`part_upload_url`、`complete_url`、`status_url`の値を使用します。
6. セッションの詳細をローカルの転送状態とともに保存し、返された保存先と転送モードが意図したアップロードと一致してからバイトの送信を開始します。

## リクエストのルールと上限

ファイル名は検証前に無害化され、最大255文字です。正確な数値の`file_size`を指定してください。省略すると0として扱われ、負の値は拒否されます。`expected_version`を指定する場合は0以上の整数にしてください。`force_multipart:true`には0バイトより大きいファイルが必要です。

50 MiBを超えるファイルは自動的にマルチパートになります。それ以下のファイルは`force_multipart:true`で指定できます。マルチパートセッションは10 MiBのパートを使用し、`total_parts`を返します。それ以下の通常のセッションは`resumable:null`を返します。

初期化時には、ストレージ容量の上限、認証情報の最大ファイルサイズ、ワークスペースの拡張子とサイズのポリシー、メンバーごとのストレージ、保存先フォルダー、ロック、同時実行数も確認します。このエンドポイントに専用の`Idempotency-Key`ヘッダーはありません。

## 期待される結果

APIはHTTP 201とともに`ok:true`、一意の`session_id`、`upload_url`、正規化されたファイルの詳細、マルチパートの指示オブジェクトまたは`resumable:null`を返します。セッションが存在するだけではファイルは完成していません。

## トラブルシューティング

`workspace_id is required`、`file_name is required`、`file_size must not be negative`は不正な入力を示します。`force_multipart must be a boolean`と`force_multipart requires a file_size greater than 0`はマルチパート設定のエラーを示します。フォルダーのアンカーに言及する403が返された場合は、RESTに対応しないその制限を外してキーを作り直してください。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="「REST APIのアップロードセッションを作成」の参照画面。Get API KeyとView SDKsのリンクがあるdosya REST API概要ページです。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「REST APIのアップロードセッションを作成」の参照画面。Get API KeyとView SDKsのリンクがあるdosya REST API概要ページです。 <a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 関連ガイド

- [APIでアップロード](/developers/api-upload-file)
- [REST APIクイックスタート](/developers/rest-api-quickstart)
