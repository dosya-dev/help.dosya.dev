---
{
  "articleId": "hc-share-analytics-export",
  "locale": "ja",
  "revision": 1,
  "title": "共有の分析情報を安全に記録する",
  "summary": "リンクごとの分析情報を現在エクスポートできない理由、表示される25行のログの内容、安全に記録できる情報を確認します。",
  "category": "sharing",
  "articleSlug": "export-analytics",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "ローカルの分析UI、API、リポジトリの仕様、アカウントエクスポートの生成処理と照合しました：apps/web/src/pages/share-analytics.tsx；apps/api/src/pages/api/shares/[id]/analytics.ts；apps/api/src/lib/repo/repo-d1/shares.ts；apps/api/src/lib/repo/contract/shares.contract.unit.test.ts；apps/api/src/lib/account/export/report.ts。本番環境でエクスポートは試みていません。2026-10-23にapps/web/src/pages/share-analytics.tsxとapps/api/src/pages/api/shares/[id]/analytics.tsを限定的に確認：リンクごとのエクスポート操作はなく、タイトルは表示される限定的な情報の手動記録や取得を表すよう変更しました。本文の手順と元の全記事レビュー日は維持し、本番エクスポートは試みていません。",
  "related": [
    "hc-share-analytics",
    "hc-workspace-activity"
  ],
  "keywords": [
    "分析情報のエクスポート",
    "共有のCSVレポート",
    "ダウンロードアクティビティレポート",
    "ファイル共有"
  ],
  "sourceRevision": 7,
  "sourceHash": "735ea521b635dacef221f675e0146dac2fd65e07720dfe027c7bf51be68b876e"
}
---
現在、1件のリンクの分析情報をCSVやスプレッドシートとして取得したり、ダウンロードしたりする操作はありません。ブラウザのページは確認用で、アクセスログには最新の25件のみが読み込まれます。スクリーンショットやコピーした表を完全なエクスポートとして提示しないでください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/export-analytics-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/export-analytics-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/export-analytics-workflow-map-2026-10-14.webp" alt="Shared、選択したリンク、期間とイベントのフィルター、25行の上限、管理されたメモ作成を示す分析情報の記録手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>選択したリンクをブラウザで確認し、ページに実際に表示される限られた情報だけを記録してください。リンクごとのエクスポート操作はありません。<a class="workflow-map-full" href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-light-href="/screenshots/export-analytics-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/export-analytics-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. Webアプリを開き、**共有 → 自分が作成**を選択してください。ファイル名、リージョン、有効期限、状態から該当する行を選んでください。行の**閲覧数**セルには全期間のダウンロード数も表示されます。分析の詳細にはどちらのカウンターも表示されないため、確認に必要なら一覧の値をここで記録してください。
2. 記録する前にURLバーとヘッダーを確認してください。ページにはファイルまたはフォルダー、共有者、作成時刻、**有効**、**まもなく期限切れ**、**有効期限切れ**、**無効化済み**のいずれかの状態が表示されます。バンドルは最初のファイル名で表示されるため、似たバンドルがある場合はリンク識別子を控えてください。
3. **時間別のアクセス**の上で**7d**、**30d**、**90d**を設定してください。変わるのは日ごとの**初回アクセス**と**ダウンロード**のグラフだけです。閲覧状況の見出し、リーチ、受信者リスト、アクセスログの合計は選択期間に絞られません。全期間の閲覧数とダウンロード数は**共有**の行に表示されています。
4. **アクセスログ**で**すべて**、**開封**、**ダウンロード**を使ってください。フィルターは返された新しい順の25行にブラウザ内で適用され、一致するイベントをすべて取得するものではありません。**全Y件中X件のイベントを表示**で表示行数と全期間の合計を区別してください。
5. レビューに証拠が必要な場合は、リンク識別子、現在の状態、選択したグラフの期間、開く前に控えた全期間の一覧カウント、**全Y件中X件のイベントを表示**の表示、およびレビューに必要な表示項目だけを記録してください。各行には**日時**、**イベント**、8文字の匿名の**訪問者**値または`unknown`、2文字の国コードまたは利用不可の表示、解析された**デバイス**情報が含まれます。
6. `Y`が25を超える場合は、ブラウザで確認した一部の情報であると記録に明記してください。国別の集計も現在読み込まれた行から算出されます。デバイスとブラウザのリーチは最大で最初の5,000人の異なる訪問者を対象とし、上限が関係する場合は**最初の5,000人の訪問者をもとに集計しています。**を表示します。
7. **証拠の取り扱い：** 手動で取得した分析情報は組織が承認した非公開のシステムに保存し、レビュー期間後に一時コピーを削除してください。ここでは生のIPアドレスは表示されませんが、訪問者ラベル、受信者のメールアドレス、タイムスタンプは運用データです。

<figure class="help-screenshot"><a href="/screenshots/share-activity-overview-2026-10-12.webp"><img src="/screenshots/share-activity-overview-2026-10-12.webp" alt="完全なダウンロード可能レポートではなく、ブラウザ上で確認する情報源として注釈を付けた共有分析の概要。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>概要はある時点での確認に役立ちますが、最新25件のアクセステーブルから完全なイベント履歴を把握することはできません。<a href="/screenshots/share-activity-overview-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## アカウントのエクスポートとの違い

アカウントデータのエクスポートアーカイブには、共有リンクとファイルリクエストの記録用の`sharing.csv`と、ワークスペースの監査操作用の`activity.csv`が含まれます。分析画面に表示されるリンクごとの`share_views`アクセスログの行は含まれません。そのため、アカウントのアーカイブを生成しても、リンクの分析情報をエクスポートできない制限は回避できません。

受信者を指定したリンクでも、個々の閲覧やダウンロードの受信者を特定することはできません。受信者リストはどのアドレスでワンタイムコードが確認されたかを示しますが、保存された閲覧行に受信者の列がないため、イベントテーブルは匿名のままです。

## ページを表示できない場合

**この共有リンクは利用できません。**は、記録や関連する対象が削除された、対象が非表示になっている、フォルダーの範囲に対象が含まれない、またはロールにアクセス権がないことを示す場合があります。リンクの作成者は**view_own_shares**を使用できます。チームメイトのリンクを確認するには**view_all_shares**が必要です。APIによる拒否には**You don't have permission to view share links**と**You don't have permission to view this share link**があります。

## 確認できること

レビュー担当者は、選択したリンクについて、限定的な観察結果であると明記された記録を得られます。分析ページはファイルを生成せず、受信者に連絡したりリンク設定を変更したりすることもありません。

## 関連ガイド

- [共有リンクの分析を確認する](/sharing/analytics)
- [共有アクセスイベントを確認する](/sharing/share-access-event)
- [ダウンロードイベントを確認する](/sharing/share-review-download-events)
- [ワークスペースのアクティビティを確認する](/workspaces/activity)
