---
{
  "articleId": "hc-preview-csv-table",
  "locale": "ja",
  "revision": 1,
  "title": "CSVファイルを表としてプレビューする",
  "summary": "カンマ、セミコロン、タブで区切られたデータを表としてプレビューします。取得時の2 MBと300行の制限を確認し、元のファイル全体をダウンロードします。",
  "category": "files",
  "articleSlug": "preview-csv-table",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/file-viewer.tsx、apps/web/src/lib/csv-table.ts、apps/web/src/lib/helpers.tsの実装をローカルで確認しました。本番環境での動作は試していません。この改訂版は公開待ちです。",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "CSV表プレビュー",
    "ドキュメントとデータのプレビュー",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "14fd6f2ea23cc13e2643b771c6d1d5ebc9cfb8ef2f9eea1f35126116aae75b46"
}
---
Webビューアーは`.csv`と`.tsv`のファイルを通常のテキスト処理より先に認識し、カンマ、セミコロン、タブで区切られた行を識別できる場合は表を表示します。解析された最初の行が見出しになります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" alt="CSVプレビューの流れ：CSVまたはTSVを開き、解析された先頭付近と末尾付近の行を確認します。2 MBまたは行数の制限に達したらダウンロードし、表計算ツールで合計を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>CSVプレビューの流れ：CSVまたはTSVを開き、解析された先頭付近と末尾付近の行を確認します。2 MBまたは行数の制限に達したらダウンロードし、表計算ツールで合計を確認します。<a class="workflow-map-full" href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-csv-table-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-csv-table-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

テキストプレビューの取得は2 MBで停止します。解析された表には最大300行のデータが表示され、それを超える行がある場合は**+ _N_ more rows - download the file for all of it**と表示されます。セルは1行で表示され、列が狭い場合は表示が短縮されることがありますが、ダウンロードされるデータは変わりません。

## 手順

1. Webのファイルビューアーで`.csv`または`.tsv`ファイルを開いてください。
2. 表が表示されるまで待ち、太字の見出し行を元の形式の最初の行と比較してください。
3. CSVプレビューで先頭付近と末尾付近の数行を確認してください。特に引用符で囲まれたカンマやセミコロン、タブ、改行、空のセルを確認してください。
4. 表の上にある行数を確認してください。データが300行を超える場合は、表の下にある追加行の通知も確認してください。
5. ファイルが2 MBを超える場合、解析できずテキスト表示になる場合、またはプレビューに未表示の行があると示される場合は、**ダウンロード**を選択してください。
6. **ダウンロード**を使ってCSVを表計算ツールで開き、分析に使う前に行と列の総数を確認してください。

パーサーは引用符で囲まれたフィールドと、カンマ、セミコロン、タブで区切られた入力に対応しています。最初の行から区切り文字を判定し、同数の場合はタブ、次にセミコロン、最後にカンマを優先します。有用な表を作れない不完全なドキュメントはプレーンテキストで表示されます。プレビューの切り詰めは表示だけに影響し、クラウドストレージの行を書き換えたり破棄したりすることはありません。

## 操作後の状態

適切なCSVまたはTSVでは、見出しと最大300行のデータが表形式で表示されます。プレビューでファイル全体を表示できない場合は、さらに行があることが画面に示され、ダウンロードした元のファイルは完全なままです。

## 関連ガイド

- [ファイルをプレビューする](/files/preview-files)
- [アーカイブを確認する](/files/archive-preview)
