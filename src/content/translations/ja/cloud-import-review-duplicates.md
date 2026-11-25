---
{
  "articleId": "hc-cloud-import-review-duplicates",
  "locale": "ja",
  "revision": 1,
  "title": "クラウドインポート後に名前の重複を確認する",
  "summary": "インポート後の同名項目の結果を確認し、統合されたフォルダーと失敗したファイルを区別します。内容が同一だと確認できるまで両方の元データを保持してください。",
  "category": "integrations",
  "articleSlug": "cloud-import-review-duplicates",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/api/src/lib/cloud-import/discover-d1.ts、apps/api/src/lib/cloud-import/transfer.ts、apps/api/src/lib/cloud-import/types.ts、apps/web/src/lib/cloud-import-toasts.tsを基にローカルで原文を確認しました。この記事の本番環境での動作は検証しておらず、この改訂は公開待ちです。",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "クラウドインポート 重複の確認",
    "クラウドインポートの結果確認",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "e3ea9d05c4ef86ae5038563da95e92a97dc5e40526218647a0fccb7d567ede9b"
}
---
重複を確認するときは、エンジンの2つのルールに注意してください。同じ親の下にある同名の有効なフォルダーは統合されますが、インポート先フォルダーに同名のファイルがあると、そのファイルはインポートされません。完了通知に表示されるのは件数であり、競合したファイル名ではありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" alt="クラウドインポート後に名前の重複を確認する4段階の手順図。結果画面を離れる前に完了時の失敗数を記録します。プロバイダーの子項目と統合されたdosyaフォルダーを比較します。インポート先の同名ファイルすべての大きさ、日付、内容を確認します。意図的に名前を変更し、不足しているインポート元だけをインポートして確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>図はインポート結果を離れる前に完了時の失敗数を記録するところから始まり、意図的に名前を変更して不足したインポート元だけをインポートし、確認するところで終わります。<a class="workflow-map-full" href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-review-duplicates-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. インポート結果から移動する前に、完了時の通知に表示された件数、特に失敗数を記録してください。
2. インポートされた最上位のフォルダーを開き、リモートのフォルダー名がdosyaの既存フォルダーと一致した場所を特定してください。
3. プロバイダーの子項目の一覧と統合されたdosyaフォルダーを比較してください。項目の合計数だけに頼らず、名前を確認して内容を開いてください。
4. 存在するはずのファイルが見つからない場合は、そのフォルダー内に同名のdosyaの行がないか探し、大きさ、日付、内容を確認してください。
5. インポート元の名前を変更するか、インポート先の名前を変更するか、片方だけを残すかを決めるまで、プロバイダーの元データと既存のdosyaファイルの両方を保持してください。
6. 一意の名前に変更したら、不足しているインポート元だけをインポートしてください。他の場所で何かを削除する前に、2つ目の項目を開けることを確認してください。

ファイルの競合は項目の失敗であり、上書きの記録ではありません。競合コピーも作成されません。再利用されたフォルダーは既存のIDと日付を保持します。新たに作成されたインポートフォルダーだけに、プロバイダーが提供する場合は元の日付が設定されます。Dropboxはフォルダーのタイムスタンプを提供しません。

## 期待される結果

予定した各ファイルは、確認済みのdosyaコピーとして存在するか、同名による失敗として把握されています。既存ファイルは置き換えられず、統合されたフォルダーの子項目もすべて確認されています。

## 関連ガイド

- [インポートの進行状況を確認する](/integrations/import-progress)
- [フォルダー構造を確認する](/integrations/cloud-import-verify-folders)
