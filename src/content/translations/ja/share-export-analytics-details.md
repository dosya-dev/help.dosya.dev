---
{
  "articleId": "hc-share-export-analytics-details",
  "locale": "ja",
  "revision": 1,
  "title": "共有の分析情報をレビュー用に記録する",
  "summary": "7日、30日、90日の分析情報と表示される最大25件のイベントテーブルを確認して記録します。WebではCSVエクスポートを利用できません。",
  "category": "sharing",
  "articleSlug": "share-export-analytics-details",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14に現在の実装の動作をローカルで確認しました。本番環境へのデプロイは確認していません。確認先：apps/web/src/pages/share-analytics.tsx、apps/api/src/pages/api/shares/[id]/analytics.ts。2026-10-23にapps/web/src/pages/share-analytics.tsxとapps/api/src/pages/api/shares/[id]/analytics.tsを限定的に確認しました。リンクごとのエクスポート操作はなく、タイトルは表示される限定的な情報の手動記録や取得を表すよう変更しました。本文の手順と元の全記事レビュー日は維持し、本番エクスポートは試みていません。",
  "related": [
    "hc-share-analytics",
    "hc-link-activity"
  ],
  "keywords": [
    "共有の分析情報を記録",
    "共有分析の詳細",
    "dosyaヘルプ",
    "ファイル共有"
  ],
  "sourceRevision": 6,
  "sourceHash": "a2468fb54251226414d4c38c970ad372681c6d146e0910154cc77a4ff37928b0"
}
---
現在のWeb版分析ページにCSVやエクスポートの操作はありません。期間、カウンター、リーチ、受信者、最新25件のイベントを確認し、表示された情報を保存できます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" alt="対象リンクの分析を開き、最新25件のイベントを絞り込み、表示された列を記録し、CSVエクスポートなしで画面を保存する4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>現在のクライアントにはエクスポート操作がないため、選択した期間、読み込み行の上限、国が不明な場合の意味とともにWebの分析情報を保存してください。<a class="workflow-map-full" href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-export-analytics-details-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **共有** → **自分が作成**を開いてリンクを選択し、分析ページで正確なURLと状態を確認してください。
2. **7d**、**30d**、**90d**を選択してください。タイムラインには日ごとの初回閲覧とダウンロードが表示されます。同じハッシュ化されたIPからの再訪問は別の初回閲覧として数えられません。
3. アクセスログの上にある**すべて**、**開封**、**ダウンロード**を使用してください。フィルターは読み込み済みの行だけに適用されます。Webページは最新25件のイベントを取得し、**全Y件中N件のイベントを表示**と示します。
4. 表示された**日時**、**イベント**、**訪問者**、**国**、**デバイス**の各列を記録してください。訪問者は一方向のIPハッシュの8文字の断片です。国別集計の**不明なユーザー**は、エッジで位置を特定できない場合や国の記録開始前の古い行を示します。
5. レビュー用の記録が必要な場合は、ブラウザの印刷またはスクリーンショット機能でページを保存してください。現在のWebクライアントには**Export**、CSV、分析情報のダウンロード操作はありません。
6. レビュー用メモに選択期間、取得時刻、読み込まれた行数、イベントの合計数を追加してください。表示された国別集計が読み込み済みの25件を超えるイベントも含むと示唆しないでください。

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="レビュー用の記録に使うアクセスとダウンロードの行を示す共有アクティビティの概要。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>Webクライアントにはエクスポートボタンがないため、選択期間と**全Y件中N件のイベントを表示**を含めてアクティビティの概要を保存してください。<a href="/screenshots/share-activity-overview-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できること

実際にWebアプリで表示される分析情報を、期間と行数の上限を含めて対象範囲が明確な形で保存できます。存在しないエクスポート機能を使ったと主張することはありません。

**リーチは最大5,000人の異なる訪問者の行からデバイスとブラウザを集計し、上限で切り詰めた場合は表示します。**
**制限付きリンクのイベントを個々の受信者に結び付けることはできません。**

## 関連ガイド

- [共有の分析を確認する](/sharing/analytics)
- [リンクのアクティビティを確認する](/sharing/link-activity)
