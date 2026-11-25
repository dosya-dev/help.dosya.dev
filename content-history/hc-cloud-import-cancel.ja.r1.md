---
{
  "articleId": "hc-cloud-import-cancel",
  "locale": "ja",
  "revision": 1,
  "title": "クラウドインポートをキャンセルする",
  "summary": "進行中のクラウドインポートを停止し、キャンセルと同時に完了した場合の結果、コピー済みファイル、スキップされた処理を確認します。",
  "category": "integrations",
  "articleSlug": "cloud-import-cancel",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/cloud-import/import-progress-card.tsx、apps/web/src/lib/cloud-import-toasts.ts、apps/api/src/pages/api/cloud/imports/[id]/cancel.ts、apps/api/src/lib/cloud-import/durable-object.tsを照合してローカルでコードを確認しました。「クラウドインポートをキャンセルする」の本番動作は実行しておらず、この改訂は公開待ちです。",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "クラウドインポート キャンセル",
    "クラウドインポートの操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "d92287e71edcd7c8d38136d84d9f3cc61df3d9714f9cbe849f8640c3ddf3248c"
}
---
インポートをキャンセルできるのは、進行状況カードが**インポートを準備しています**または**インポート中**の間だけです。キャンセルすると、それ以降の検出や転送は停止しますが、すでにインポート先に届いたファイルやフォルダーは元に戻りません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" alt="クラウドインポートをキャンセルする4段階の手順図。サービスとインポート元アカウントのメールアドレスで進行中のインポートを探します。キャンセル前にPreparing importまたはImportingの件数を確認します。Cancelを1回選択してリクエストの完了を待ちます。ワークスペースのルートを開き、キャンセル前に完了したファイルを残します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この図は「サービスとインポート元アカウントのメールアドレスで進行中のインポートを探す」から始まり、「ワークスペースのルートを開き、キャンセル前に完了したファイルを残す」で終わります。<a class="workflow-map-full" href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-help-workflow-2026-10-14-dark.webp">スクリーンショットを拡大表示</a>。</figcaption></figure>

## 手順

1. **ファイル**または該当するサービスのページを開き、サービスとインポート元アカウントのメールアドレスで進行中のカードを探してください。
2. まず状態と件数を確認してください。**インポートを準備しています**の段階では合計は不明ですが、**Y件中X件のファイルをインポート中**なら検出は完了しています。
3. そのカードの**キャンセル**を1回選択し、繰り返し押さずにリクエストの完了を待ってください。
4. **インポート元：account@example.com**を含む**インポートのキャンセル**の通知を確認してください。リクエスト中に完了したジョブでは、実際の終了結果が表示される場合があります。
5. **インポートのキャンセル**の後、インポート先のワークスペースのルートを開いてください。インポートが完了したファイルは残ります。
6. 再度インポートする前に、残った内容をサービス側のツリーと比較し、すでに届いたファイルを再選択しないようにしてください。

サーバーは残っている待機中または処理中の項目をスキップ済みにし、未完了のマルチパートアップロードを中止します。完了済みファイルの行とストレージ使用量はそのまま残ります。完了、失敗、またはキャンセル済みのジョブに対する再度のキャンセルは**Job is already …**として拒否されます。遅れてクリックしても終了状態は書き換わりません。

## 結果

進行中のジョブの進行状況カードが消え、キャンセル通知にサービスのアカウントが表示されます。新しい項目は転送されず、インポートが完了したファイルはdosyaで引き続き利用できます。不要な場合は通常どおり削除してください。

## 関連ガイド

- [クラウドアカウントを接続する](/integrations/connect-cloud-account)
- [インポートを確認する](/integrations/import-progress)
