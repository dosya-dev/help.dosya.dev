---
{
  "articleId": "hc-cloud-import-retry-failed-items",
  "locale": "ja",
  "revision": 1,
  "title": "クラウドインポートで失敗した項目だけを再試行する",
  "summary": "リリース済みのWebアプリには項目ごとの再試行ボタンや問題一覧がないため、不足分だけを2回目にインポートして失敗したファイルを復旧します。",
  "category": "integrations",
  "articleSlug": "cloud-import-retry-failed-items",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/api/src/lib/cloud-import/transfer.ts、apps/api/src/pages/api/cloud/imports/[id]/index.ts、apps/web/src/lib/cloud-import-toasts.ts、apps/web/src/components/cloud-import/provider-picker-dialog.tsxを基にローカルで原文を確認しました。この記事の本番環境での動作は検証しておらず、この改訂は公開待ちです。",
  "related": [
    "hc-cloud-import-progress",
    "hc-cloud-import-verify-folders"
  ],
  "keywords": [
    "クラウドインポート 失敗項目 再試行",
    "クラウドインポートの結果確認",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "20f248d0162706ac947e037ef6e1579867fbb743651d482d564855be0b755a5a"
}
---
リリース済みの**Retry failed items**操作はありません。サーバーは通常の項目エラーを内部で最大3回試行し、確定的なポリシー拒否は直ちに再試行対象から外します。最終的な件数は完了通知に表示されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" alt="クラウドインポートで失敗した項目だけを再試行する4段階の手順図。通知が消える前に前回の失敗数とスキップ数を記録します。ストレージ、ポリシー、名前の競合、プロバイダーのアクセスに関する原因を先に解決します。元のフォルダーは選び直さず、失敗または不足したインポート元だけを選びます。復旧したファイルを確認し、完了済みの元項目を再選択していないことを確かめます。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>図は通知が消える前の前回の失敗数とスキップ数の記録から始まり、復旧したファイルと完了済みの元項目を再選択していないことの確認で終わります。<a class="workflow-map-full" href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-retry-failed-items-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **インポート完了**の通知が消える前に失敗数とスキップ数を記録してください。ジョブ自体が失敗した場合は、代わりに**インポートできませんでした。**とエラーの内容が表示されます。
2. まず考えられる原因を解決してください。ストレージの空き容量を確保する、最終的な拡張子を許可する、ワークスペースのファイルサイズ上限を引き上げる、同名の競合を解決する、またはプロバイダーに再接続してください。
3. プロバイダーで選択した項目とdosyaのワークスペースのルートを比較し、不足しているファイルや失敗したと分かっているファイルだけの一覧を作成してください。
4. 同じクラウドプロバイダーのアカウントを開き、元のフォルダーを選び直さず、失敗または不足したインポート元をそれぞれ直接選んでください。
5. 新しいインポートを開始し、そのカードを確認してください。これは前回の結果の続きではなく別のジョブです。
6. 再試行のインポート通知が表示されたら、復旧したファイルをすべて開き、完了済みの元項目を再選択して名前の競合が生じていないことを確認してください。

APIはジョブごとに失敗またはスキップされた項目の問題の行を最大50件返せますが、現在のWebクライアントはそのエンドポイントを表示しません。プロバイダーの429応答とワークスペースの移行では、項目の試行回数を消費せずジョブ単位で待機時間を延ばします。その他の一時的な失敗は試行回数を1回消費し、3回目で恒久的な失敗になります。

## 期待される結果

原因を解決した後、対象を絞った新しいジョブで不足していたファイルがインポートされます。再試行の対象から完了済みの項目を除外したため、それらのコピーは1件ずつ残ります。

## 関連ガイド

- [インポートの進行状況を確認する](/integrations/import-progress)
- [フォルダー構造を確認する](/integrations/cloud-import-verify-folders)
