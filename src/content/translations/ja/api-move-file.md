---
{
  "articleId": "hc-api-move-file",
  "locale": "ja",
  "revision": 1,
  "title": "REST APIでファイルを安全に移動する",
  "summary": "REST APIでファイルをアトミックに移動し、スコープ、ロック、名前の競合に対処してから、ルート固有の読み取りで変わらないIDと移動後の親を確認します。",
  "category": "developers",
  "articleSlug": "api-move-file",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/api/src/pages/api/files/[id]/move.ts、apps/api/src/pages/api/files/[id]/index.ts、apps/api/src/pages/api/files/index.ts、apps/api/src/lib/repo/resolve.ts、apps/api/src/lib/db.ts、apps/api/src/middleware.tsをもとにローカルで確認しました。本番環境での変更や操作は行っていません。",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API ファイル移動",
    "REST API変更操作の安全対策",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "1d8ce1789748e20f356d4711bd1da0c897ba89f2bf61225ae28b8aabdc882882"
}
---
`PUT /api/files/:id/move`はファイルのIDやバージョンを変えずに親を変更します。移動先がフォルダーの場合は`folder_id`にそのIDを、ワークスペースのルートの場合は`null`を指定してください。同じアトミックなリクエストで名前も変更する場合に限り`name`を追加します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-move-file-help-workflow-2026-10-14.webp" alt="ファイルと移動先のIDの記録、移動用の本文の作成、200または拒否の解釈、返された親の確認を4つのパネルで示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ファイルと移動先のIDの記録、移動用の本文の作成、200または拒否の解釈、返された親の下で同じファイルIDを確認する流れを図で示しています。 <a class="workflow-map-full" href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-move-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-move-file-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- フルアクセスのREST APIキーを使用してください。読み取り専用およびアップロード専用キーではファイルを移動できません。
- ワークスペースのロールに`upload_files`が必要です。`name`も指定するリクエストには`rename_files`が必要です。
- ファイルID、現在のフォルダー、移動先フォルダーを記録してください。自動処理のテストには不要になってもよいファイルを選んでください。
- 移動先は同じワークスペースに属し、呼び出し元が参照できる必要があります。

## 手順

1. まずファイルと移動先を読み取ってください。変更操作を送る前にファイルID、現在の親、正確な移動先IDを記録します。
2. 移動先を指定するJSONを用意してください。例：`{"folder_id":"folder_destination"}`。ルートには`{"folder_id":null}`を使用し、移動と名前の変更を同時に行う場合は`"name":"renamed.pdf"`を追加してください。
3. `PUT /api/files/file_id/move`を`Authorization: Bearer $DOSYA_API_KEY`と`Content-Type: application/json`とともに送信してください。レスポンスが失われた場合、確認せずに再試行しないでください。
4. HTTP 200を確認し、`{ "ok": true, "name": "…" }`を読み取ります。400は既にそのフォルダーにあることを示す場合があり、403は権限またはロックによる拒否、404は利用できない対象、409は同じフォルダー内の名前の競合を示します。
5. `GET /api/files/file_id`を送信し、同じIDに意図した`folder_id`と、指定した場合は新しい名前が表示されることを確認してください。変更操作で`X-D1-Bookmark`が返された場合は引き継ぎます。ただしD1を使う読み取りの順序付けに限られ、ファイルのコンテンツのメタデータはワークスペースリポジトリから取得される場合があります。
6. 後続の処理がファイルがどのフォルダーに属するかに依存する場合は、移動元と移動先の両方の親を一覧表示してください。元の親にIDがなく、移動先にIDがあることを確認してから続行します。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="APIとSDKへのリンクがあるdosyaの開発者向け概要画面です。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>開発者向け概要画面には、このガイドで参照するAPIとSDKへのリンクがあります。 <a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

APIは`ok: true`とともに200を返し、ルート固有のメタデータ読み取りでは元のファイルIDが選択した親の下に表示されます。同時に名前を変更した場合、確認結果に指定した名前が表示されます。

## トラブルシューティング

**409が返る場合** 別の`name`を選ぶか、移動先の既存項目との競合を解消してから再試行してください。

**403が返る場合** `upload_files`を確認し、同時に名前を変更する場合は`rename_files`を追加して、ロック状態を確認してください。APIキーのスコープを変更してもワークスペースのロールやロックは回避できません。

**レスポンスが失われた場合** 別の変更操作を送る前にファイルを読み取ってください。移動ルートに冪等性キーはありません。移動先を確認できれば最初のリクエストは既に確定しています。

## 関連ガイド

- [フォルダー操作を使用する](/developers/api-folder-operations)
- [REST APIクイックスタート](/developers/rest-api-quickstart)
