---
{
  "articleId": "hc-cloud-import-disconnect",
  "locale": "ja",
  "revision": 1,
  "title": "クラウドインポートのアカウント接続を解除する",
  "summary": "リンク済みのクラウドアカウントを外します。トークンの削除はインポートの取り消しではありません。実行中の転送は先に完了またはキャンセルしてください。",
  "category": "integrations",
  "articleSlug": "disconnect-cloud-account",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/profile/integrations.tsx、apps/web/src/components/cloud-import/connected-accounts-card.tsx、apps/api/src/pages/api/cloud/accounts/[id].ts、apps/api/migrations/0148_control_plane_fks_to_object_tables.sqlを基にローカルで原文を確認しました。この記事の本番環境での動作は検証しておらず、この改訂は公開待ちです。2026-10-23にapps/api/src/pages/api/cloud/accounts/[id].tsとapps/api/migrations/0148_control_plane_fks_to_object_tables.sqlを基に限定的な原文修正を確認し、リンク済みアカウントと連鎖するジョブ・項目の削除が接続解除成功時の結果であることを明記しました。記事全体の確認日と画像の対象範囲は元のままです。本番環境での操作は行っていません。",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress",
    "hc-import-google-drive",
    "hc-sessions"
  ],
  "keywords": [
    "Google Driveの接続解除",
    "OneDriveの接続解除",
    "Dropboxの接続解除",
    "クラウドアカウントを外す",
    "インポートアクセスの取り消し",
    "接続済みアカウント",
    "クラウドストレージ"
  ],
  "sourceRevision": 7,
  "sourceHash": "2586853984daea0c48a1bd3ce9abb6e23ded9390ea8dd67233b5eefe87b03704"
}
---
**接続を解除**を実行すると、リンク済みのプロバイダーのアカウント識別情報が1件すぐに外され、確認ダイアログは表示されません。インポートジョブはこのアカウントを参照しており、連鎖的に削除されるため、操作前に実行中の処理を完了またはキャンセルしてください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" alt="クラウドインポートのアカウント接続を解除する4段階の手順図。アカウントのメールアドレスに紐づく実行中のインポートを確認し、完了またはキャンセルして完了通知を待ちます。Disconnectを一度選び、無効になった操作が完了するまで待ちます。Account disconnectedの通知とアカウント行の消失を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>図はアカウントのメールアドレスに紐づく実行中のインポートの確認から始まり、Account disconnectedの通知とアカウント行の消失の確認で終わります。<a class="workflow-map-full" href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/disconnect-cloud-account-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **ファイル**とプロバイダーのページで、外す予定のアカウントのメールアドレスに紐づく実行中のインポートカードを確認してください。
2. ジョブの完了を待つか、進行状況カードの**キャンセル**を選び、**インポートのキャンセル**の通知を待ってください。
3. **設定 → 連携**を開き、Google Drive、OneDrive、Dropboxの該当グループを探して、メールアドレス全体を確認してください。
4. その行の**接続を解除**を一度選択してください。リクエスト中はスピナーが表示され、操作できなくなります。
5. **アカウントを外しました。**を含む成功通知**アカウントの接続を解除しました。**が表示され、行が消えたことを確認してください。
6. インポート済みのファイルを開いてください。プロバイダー側のdosyaへのアプリ権限も取り消す場合は、別途プロバイダーのセキュリティ設定を開いてください。

削除できなかった場合、dosyaは**接続を解除できませんでした。**と、APIメッセージまたは**アカウントの連携を解除できませんでした。**を表示します。古いIDや所有していないIDには、サーバーが**Account not found**を返します。接続解除に成功すると、完了済みのファイルは通常のdosyaオブジェクトとして残り、リンク済みアカウントとそのインポートジョブ行、未完了の項目レコードは削除されます。

## 期待される結果

選択したプロバイダーのメールアドレスは設定とプロバイダーのページから消えます。既存のコピーは引き続き開けます。次にインポートするにはアカウントを再接続する必要があります。

## 関連ガイド

- [クラウドアカウントを接続する](/integrations/connect-cloud-account)
- [インポートを確認する](/integrations/import-progress)
- [Google Driveからインポートする](/integrations/google-drive)
- [実行中のdosyaセッションを確認する](/account/sessions)
