---
{
  "articleId": "hc-s3-upload-object",
  "locale": "ja",
  "revision": 1,
  "title": "S3クライアントでオブジェクトをアップロードする",
  "summary": "dosyaのS3エンドポイントから小さなオブジェクトをアップロードし、返されたETagを確認して、キー、バイトサイズ、上書き時の動作を安全に検証します。",
  "category": "integrations",
  "articleSlug": "s3-upload-object",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にリリース済みの実装と照合し、「S3クライアントでオブジェクトをアップロードする」をローカルで確認しました：`apps/api/src/lib/s3/operations/put-object.ts`、`apps/api/src/lib/s3/router.ts`、`apps/api/src/pages/s3/[...path].ts`、`apps/web/src/lib/integrations.ts`。本番環境は引き続き`apps/web/src/router.tsx`と対応するAPIハンドラーで処理されます。未リリースの動作は記載していません。",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "S3オブジェクトのアップロード",
    "S3互換クライアントの操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "78eb80c48891645d791a7c01de72b9efd82ce3e2ba7fa469a68fa014e2f51ab8"
}
---
dosya S3の`PutObject`は、バケット`{workspace-id}`の設定されたキーに書き込みます。メンバーのロールでフォルダーの作成が許可されている場合、存在しないプレフィックスの各部分がフォルダーになることがあります。既存のファイルキーにアップロードすると、dosyaの新しいバージョンが作成されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" alt="S3クライアントでオブジェクトをアップロードする4段階の手順図。テストファイルのサイズとオブジェクトキーを記録し、上書きの心配がない保存先を選びます。シークレットをシェル履歴に残さず、ワークスペースIDをバケットに指定して一度アップロードします。PutObjectのHTTP 200とETagを確認し、同じキーにHEADを発行して保存サイズとETagを比較します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>このS3の図は、テストファイルのサイズとキーを記録し、上書きの心配がない保存先を選ぶところから始まります。シークレットをシェル履歴に残さず、ワークスペースIDをバケットに指定して一度アップロードし、PutObjectのHTTP 200と返されたETagを確認します。最後に同じキーにHEADを発行し、保存サイズとETagを比較します。<a class="workflow-map-full" href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-upload-object-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-upload-object-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

エンドポイント`https://api.dosya.dev/s3`、リージョン`us-east-1`、パス形式のアドレス指定、アップロードまたはフルスコープのS3認証情報を使用してください。メンバーのロールでS3とアップロードが許可されている必要があります。

まず50 MB未満の使い捨てのオブジェクトを使用してください。通常のリクエストには有効な`Content-Length`が必要です。クライアントは代わりに対応するAWSチャンク形式を使用できます。ワークスペースの拡張子ポリシー、ファイルごとの制限、認証情報やロールの制限、容量制限、非表示パス、フォルダーロックはすべて引き続き適用されます。

## 手順

1. 小さなローカルテストファイルを作成し、正確なバイトサイズと保存先のキーを、大文字と小文字やプレフィックスの各部分を含めて記録します。
2. バケットがワークスペースIDであり、キーが認証情報に割り当てられたフォルダーアンカーの内側にあることを確認します。
3. 認証情報をコマンド履歴に残さず、クライアントの`put`、`cp`、または`PutObject`コマンドで一度アップロードします。
4. HTTP `200`の応答を確認し、返された`ETag`を保存します。チェックサムヘッダーはdosyaが検証した後にのみ返されます。
5. 同じキーに対して`HEAD`または許可された一覧取得を行い、報告されたサイズと保存されたETagをアップロード結果と比較します。
6. dosyaで保存先を開き、ファイルが1件あることを確認します。意図的に同じキーに再度アップロードする場合は、バージョン番号が進むことを確認します。

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="「S3クライアントでオブジェクトをアップロードする」の参照画面：dosyaのS3互換アクセスの概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「S3クライアントでオブジェクトをアップロードする」の参照画面：dosyaのS3互換アクセスの概要ページ。<a href="/screenshots/developer-s3-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

指定したキーに、期待どおりのバイト内容でオブジェクトが1つ保存されます。新しい入れ子のプレフィックスに対応するフォルダーは、許可されている場合にのみ作成されます。上書きすると同名の行がもう1つ作られるのではなく、新しいファイルバージョンとして履歴が保持されます。

拒否のメッセージから原因となる制限を特定できます：**API key scope 'read' cannot upload files**、**Upload not allowed**、**Creating folders is not allowed**、**Destination folder is locked**、**Object is locked**、**QuotaExceeded**、**EntityTooLarge**。再試行する前に該当する制限を解消してください。

## 関連ガイド

- [S3クライアントを接続する](/integrations/s3-connect)
- [S3権限を制限する](/developers/s3-permissions)
