---
{
  "articleId": "hc-cloud-import-disconnect-after-verify",
  "locale": "ja",
  "revision": 1,
  "title": "確認後にクラウドアカウントの接続を解除する",
  "summary": "サービスへのアクセスを解除する前にインポート結果を確認し、完了したdosyaのコピーとそのストレージ使用量を維持したまま安全に接続を解除します。",
  "category": "integrations",
  "articleSlug": "cloud-import-disconnect-after-verify",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/profile/integrations.tsx、apps/web/src/components/cloud-import/connected-accounts-card.tsx、apps/api/src/pages/api/cloud/accounts/[id].ts、apps/api/migrations/0148_control_plane_fks_to_object_tables.sqlを照合し、ローカルでコードを確認しました。「確認後にクラウドアカウントの接続を解除する」の本番環境での動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "確認後 クラウドインポート接続解除",
    "クラウドインポート結果の確認",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "24daef95b7f68269f789b8eadabed262a3eb9108bb0c219c8c16a710634c021c"
}
---
ジョブの最終結果の通知が表示されるのを待ち、代表的な結果を開いて確認してから接続を解除してください。接続済みアカウントを削除すると、そのクラウドインポートのジョブ記録も連鎖的に削除され、サーバー側の記録と未完了の処理が失われます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" alt="確認後にクラウドアカウントの接続を解除する4段階の手順図。インポートの最終結果を待ち、転送中は解除せず、フォルダー名、項目数、ファイル1件を確認し、Settingsを開いてサービスのアカウントのメールアドレスを照合して、アカウント削除後に確認済みのdosyaのコピーを再び開きます。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は「インポートの最終結果を待ち、転送中は接続を解除しない」から始まり、「アカウント削除後に確認済みのdosyaのコピーを再び開く」で終わります。<a class="workflow-map-full" href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-disconnect-after-verify-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **インポート完了**、**インポートできませんでした。**、**インポートのキャンセル**のいずれかを待ってください。進捗カードに**Preparing import**または**Importing**と表示されている間は接続を解除しないでください。
2. クラウドインポート先のワークスペースルートを開き、想定した最上位フォルダー、ファイル名、ファイル1件の内容をサービスのインポート元と比較してください。
3. 再び参照するために必要なサービスのアカウントを外す前に、インポート漏れ、同名による失敗、ポリシーによる拒否を解決してください。
4. **設定 → 連携**を開き、サービスのグループを探して、インポートに使用したアカウントのメールアドレスを正確に照合してください。
5. その行の**接続を解除**を選び、**Account disconnected — The account has been removed.**の表示を待ってください。
6. ファイル画面に戻り、確認済みのサンプルをもう一度開いて、dosyaのコピーがサービスとの接続から独立して残っていることを確認してください。

ユーザーが接続を解除すると、dosyaに保存されたアカウントとトークンが削除されますが、意図しない接続解除の通知は送信されません。完了したファイルは削除されず、使用したストレージ容量も解放されません。また、サービス自身のセキュリティダッシュボードにあるアプリへの付与権限も削除されません。別のインポートが必要な場合は後で再接続してください。

## 確認できること

選択したメールアドレスが**接続済みのアカウント**から消え、その行からは以後参照できなくなります。以前に完了したdosyaのファイルは引き続き開けます。アカウント行の削除後、以前のインポートジョブ履歴は利用できません。

## 関連ガイド

- [インポートの進捗を監視する](/integrations/import-progress)
- [フォルダー構造を確認する](/integrations/cloud-import-verify-folders)
