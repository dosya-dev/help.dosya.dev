---
{
  "articleId": "hc-api-trash-file",
  "locale": "ja",
  "revision": 1,
  "title": "APIでファイルをゴミ箱に移動する",
  "summary": "trash_onlyを使用してファイルを冪等にゴミ箱へ移動し、削除済み一覧で確認します。2回目にフラグなしのDELETEを送ると全バージョンが完全に消去されるため避けてください。",
  "category": "developers",
  "articleSlug": "api-trash-file",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/api/src/pages/api/files/[id]/index.ts、apps/api/src/lib/files/delete-mode.ts、apps/api/src/pages/api/files/index.ts、apps/api/src/lib/access/rest-scope.tsをもとにローカルで確認しました。本番環境でのデータは削除していません。",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API ファイル ゴミ箱",
    "REST API変更操作の安全対策",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "1ba14ae01cd0765e32799d982d1bdb1708684da9ba013e1bed867c77eafb6ecb"
}
---
自動処理で復元可能な削除を行う場合は`DELETE /api/files/:id?trash_only=1`を使用してください。この保護により繰り返し送信しても問題は起きません。フラグなしのDELETEの動作は状態に依存します。削除前のファイルはゴミ箱に移動し、既にゴミ箱にあるファイルは完全に消去します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" alt="削除前の対象の読み取り、復元可能な削除の送信、安全な受領情報の確認、削除済みで同じIDを探す流れを4つのパネルで示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>削除前の対象の読み取り、復元可能な削除の送信、安全な受領情報の確認、削除済みで同じIDを探す流れを図で示しています。 <a class="workflow-map-full" href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-trash-file-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-trash-file-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- フルアクセスのAPIキーを使用してください。ワークスペースのロールには、呼び出し元のファイルの場合は`delete_own_files`、他のオーナーのファイルの場合は`delete_any_file`が必要です。
- 削除前にファイルID、名前、バージョン数、現在の親を記録してください。
- 削除済みの項目は完全に消去するまでストレージを使用します。消去は取り消せません。

## 手順

1. 対象のメタデータを読み取り、IDが意図したワークスペースに属することを確認してください。既に削除済みの場合は、ジョブがその状態を明示的に扱う場合を除き停止します。
2. Bearerキーを使用して`DELETE /api/files/file_id?trash_only=1`を送信してください。`permanent=1`は含めないでください。2つのフラグを併用することはできません。
3. 最初のゴミ箱への移動では`{ "ok": true, "permanent": false }`を受け取ります。安全なリクエストを繰り返すと`{ "ok": true, "already_trashed": true }`が返る場合があります。
4. `GET /api/files?deleted=1`を照会し、同じIDを探してください。フィルターやページ分割でも項目が見えなくなるため、通常の一覧にないことだけでは十分な証拠になりません。
5. ゴミ箱への移動の受領情報をジョブの記録とともに保存してください。フラグなしの2回目のDELETEを一般的な再試行として送らないでください。サーバーはゴミ箱にある状態を消去の許可と解釈します。
6. 完全な削除が明示的に承認された場合は`DELETE /api/files/file_id?permanent=1`を送信し、削除済み一覧から消えたことを確認してください。この操作は取り消せず、すべてのバージョンを復元できません。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="APIとSDKへのリンクがあるdosyaの開発者向け概要画面です。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>開発者向け概要画面には、このガイドで参照するAPIとSDKへのリンクがあります。 <a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

安全なリクエストは削除前のファイルをゴミ箱に移動し、繰り返すと消去せずに`already_trashed`を返します。ストレージ使用量が減るのは、別途完全な削除をリクエストした後だけです。

## トラブルシューティング

**削除済み一覧にファイルがない場合** 再試行する前にページ分割、ワークスペース、レスポンスのステータスを確認してください。

**403が返る場合** キーのフルスコープ、オーナーの権限、ロックのルールを確認してください。

**フラグなしのDELETEのレスポンスが失われた場合** 次の呼び出しを行う前に通常の一覧と削除済み一覧の両方を確認してください。既にゴミ箱にある可能性がある項目に対してフラグなしで再試行しないでください。

## 関連ガイド

- [フォルダー操作を使用する](/developers/api-folder-operations)
- [REST APIクイックスタート](/developers/rest-api-quickstart)
