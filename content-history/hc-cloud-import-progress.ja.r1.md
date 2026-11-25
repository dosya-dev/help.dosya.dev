---
{
  "articleId": "hc-cloud-import-progress",
  "locale": "ja",
  "revision": 1,
  "title": "クラウドインポートの進行状況と結果を確認する",
  "summary": "検出状況、バイト単位の進行状況、速度、残り時間、完了時の通知を正しく読み取ります。実行中のカードは履歴として残らないため、インポート先も確認してください。",
  "category": "integrations",
  "articleSlug": "import-progress",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/cloud-import/import-progress-card.tsx、apps/web/src/stores/cloud-imports.ts、apps/web/src/components/layout/cloud-import-indicator.tsx、apps/web/src/lib/cloud-import-toasts.ts、apps/web/src/lib/import-rate.tsを基にローカルで原文を確認しました。この記事の本番環境での動作は検証しておらず、この改訂は公開待ちです。",
  "related": [
    "hc-cloud-import-destination",
    "hc-cloud-import-troubleshoot",
    "hc-review-duplicates",
    "hc-storage-usage"
  ],
  "keywords": [
    "インポートの進行状況",
    "クラウドインポートジョブ",
    "インポートの確認",
    "インポートに失敗した項目",
    "インポート完了",
    "インポートの重複",
    "ファイル転送"
  ],
  "sourceRevision": 6,
  "sourceHash": "9901adc85651c515f0435588a2c25fd6707fd135788b9402958f188abd04b85d"
}
---
dosyaは1件以上のクラウドインポートジョブが実行中の間、5秒ごとに状態を取得します。メインのファイルページには実行中のすべてのプロバイダーが表示されます。各プロバイダーの設定ページにはそのプロバイダーのカードだけが表示され、サイドバーのリングはページを移動してもインポートの進行状況を示します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-light-href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/import-progress-workflow-map-2026-10-14.webp" alt="クラウドインポートの進行状況と結果を確認する4段階の手順図。プロバイダーとインポート元アカウントのメールアドレスで進行状況カードを特定します。検出中はPreparing importと検出済みファイル数を確認し、転送中はファイル数、バイト数、速度、残り時間を確認します。完了時の通知で完了数、失敗数、スキップ数を記録します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>図はプロバイダーとインポート元アカウントのメールアドレスによるカードの特定から始まり、完了時の通知で完了数、失敗数、スキップ数を記録して終わります。<a class="workflow-map-full" href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-light-href="/screenshots/import-progress-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/import-progress-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 件数を読む前に、プロバイダーのラベルとインポート元の行**from account@example.com**でカードを特定してください。
2. 検出中は**Preparing import — N files found so far**と進捗率が確定していないバーを確認してください。合計数と割合はまだ確定していません。
3. 転送中は**Importing X of Y files**とバイト数を確認してください。速度と残り時間の推定には有効なサンプルが2つ必要で、転送が停滞すると表示されなくなります。
4. 5秒ごとに進行状況を取得できるようdosyaを開いたままにしてください。連携のサイドバーはサイズが分かっている実行中のジョブの割合をまとめて表示します。
5. 完了時の通知を確認してください。**インポート完了**には完了数、スキップ数、失敗数が含まれ、**インポートできませんでした。**にはジョブのエラーが表示されます。キャンセル時はアカウント名が表示されます。
6. 完了状態になると実行中のカードが消えるため、通知後すぐにワークスペースのルートを開き、代表的なフォルダーとファイルを確認してください。

リリース済みのWeb UIには、永続的なインポート履歴画面やAPIの項目ごとの問題一覧は表示されません。検出中のバイト数は「これまでに検出した量」であり、確定した分母ではありません。完了時にファイルと写真のキャッシュは無効化されますが、プロバイダーのデータを削除する前にインポート元とインポート先を照合する必要があります。

## 期待される結果

検出と転送を区別し、途中の件数を最終値と誤解せず、完了時の通知の件数を記録できます。インポート先のサンプルを開くことができ、インポート元のツリーと一致します。

## 関連ガイド

- [インポート先を選ぶ](/integrations/import-destination)
- [クラウドインポートの問題を解決する](/troubleshooting/cloud-imports)
- [完全に重複する項目を確認する](/files/review-duplicates)
- [ストレージの使用量を理解する](/uploading/storage-usage)
