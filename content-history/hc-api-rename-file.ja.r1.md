---
{
  "articleId": "hc-api-rename-file",
  "locale": "ja",
  "revision": 1,
  "title": "REST APIでファイル名を変更する",
  "summary": "ファイル名を正確に検証してIDで名前を変更し、親と識別情報を維持しながら、ロック、権限、同じフォルダー内の競合に安全に対処します。",
  "category": "developers",
  "articleSlug": "api-rename-file",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/api/src/pages/api/files/[id]/rename.ts、apps/api/src/pages/api/files/[id]/index.ts、apps/api/src/lib/repo/resolve.ts、apps/api/src/lib/db.ts、apps/api/src/middleware.ts、apps/api/src/lib/validation-policy.generated.tsをもとにローカルで確認しました。本番環境での変更は行っていません。",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API ファイル名変更",
    "REST API変更操作の安全対策",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "a609c8410611a80923f184e347d030da5f943f3887ebc056eb87b335639dc2da"
}
---
`PUT /api/files/:id/rename`はファイルID、親、バージョン履歴を維持したまま保存名を変更します。拡張子は`name`の一部です。変更するとクライアントによるファイルの分類やプレビューが変わる場合があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" alt="現在のファイルの読み取り、検証済みの名前を含む本文の作成、名前変更の受領情報の解釈、同じIDと親の再読み取りを4つのパネルで示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>現在のファイルの読み取り、検証済みの名前を含む本文の作成、名前変更の受領情報の解釈、同じIDと親の再読み取りを図で示しています。 <a class="workflow-map-full" href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-rename-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-rename-file-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- フルアクセスのAPIキーと`rename_files`を持つワークスペースのロールを使用してください。
- 現在のファイルを読み取り、ID、親、ロック状態、現在の名前を確認してください。
- 前後の空白を除いて1〜255文字の名前を選んでください。`/`、`\`、C0制御文字を含めることや、`.`または`..`だけで構成することはできません。

## 手順

1. `GET /api/files/file_id`を送信して親IDを保持してください。拡張子が重要な場合は、新しい名前に必要な拡張子を明示します。
2. 正確なJSON本文を作成してください。例：`{"name":"Q4 forecast.pdf"}`。引用符と山括弧は使用できますが、クライアントでJSONを正しくエスケープする必要があります。
3. `PUT /api/files/file_id/rename`をBearer認証と`Content-Type: application/json`とともに送信してください。この呼び出しは無関係なバッチ処理と分けます。
4. HTTP 200と`{ "ok": true, "name": "Q4 forecast.pdf" }`を確認してください。400は入力が無効、403はスコープ、ロール、ロックによる拒否、404は利用不可、409は同じ親の項目との名前の競合を示します。
5. 同じファイルIDを再度読み取り、親IDが変わらず`name`が変わったことを確認してください。返された`X-D1-Bookmark`はD1を使う確認に引き継ぎますが、ワークスペースオブジェクトの内容の順序を保証するものではありません。
6. 拡張子を変更した場合は、名前を変更したファイルを開くかダウンロードしてください。バイトが変わっていなくても、自動処理が誤って拡張子を変更したことを検出できます。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="APIとSDKへのリンクがあるdosyaの開発者向け概要画面です。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>開発者向け概要画面には、このガイドで参照するAPIとSDKへのリンクがあります。 <a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

成功時の受領情報には正規化された名前が返ります。新たにメタデータを読み取ると、同じファイルIDと親に新しい名前が表示されます。バージョンはそのIDに紐付いたままです。

## トラブルシューティング

**400が返る場合** 値の前後の空白を除き、長さ、スラッシュ、バックスラッシュ、制御文字、`.`、`..`のルールを確認してください。

**409が返る場合** 同じ親の項目が既に指定した名前を使用しています。別の名前を選ぶか、その項目との競合を解消してから新しいリクエストを送信してください。

**403が返る場合** キーのフルスコープ、`rename_files`、呼び出し元に対してファイルがロックされていないことを確認してください。

## 関連ガイド

- [フォルダー操作を使用する](/developers/api-folder-operations)
- [REST APIクイックスタート](/developers/rest-api-quickstart)
