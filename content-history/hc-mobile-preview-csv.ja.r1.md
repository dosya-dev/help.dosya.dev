---
{
  "articleId": "hc-mobile-preview-csv",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルでCSVデータを表示",
  "summary": "200 KiBのプレビュー上限内でCSVやTSVを読み、区切り文字の検出と300行の表示上限を理解して、データ全体を安全に確認します。",
  "category": "files",
  "articleSlug": "mobile-preview-csv",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/viewer/useFilePreview.ts、apps/mobile/src/viewer/viewerModel.ts、apps/mobile/src/viewer/stages/CsvStage.tsx、apps/mobile/src/viewer/csvTable.ts、apps/mobile/src/viewer/stages/TextStage.tsxと照合してローカルでソースコードを確認しました。本番環境での動作は確認しておらず、この改訂は公開待ちです。",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "モバイル CSV プレビュー",
    "モバイルのドキュメントプレビュー",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "fa3db83b41319682226bc7a9f6534f70098fbb60315b5c58ce0ca23b4c80d204"
}
---
CSVとTSVのファイルは、申告された容量が200 × 1024バイト以下で、本文に2行以上かつ2列以上ある場合にのみインラインの表で表示されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" alt="容量の条件、区切り文字の検出、行数と列数、縦横の表スクロール、300行の上限、外部での確認を示すCSVプレビュー手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>CSVのプレビュー手順：ファイルが条件を満たすことを確認し、行数と列数を読み、縦横にスクロールし、省略や代替表示のメッセージを確認して、外部で検証します。<a class="workflow-map-full" href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-csv-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

dosyaは最初の行で引用符の外にあるカンマ、セミコロン、タブを検出します。引用符で囲まれたフィールド、引用符の重複によるエスケープ、引用符内の区切り文字や改行に対応しています。

## 手順

1. CSVまたはTSVを開き、ファイル名、容量、ロックバッジ、表のヘッダーを確認してください。
2. ヘッダーの概要**_N_行×_M_列**を確認してください。行数にヘッダーは含まれません。
3. 横にスクロールして後の列を表示し、縦にスクロールして表示されたデータ行を確認してください。
4. ヘッダーと特徴的な値をいくつか、ファイルの生成元と比較してください。
5. **+ _N_行（_N_行）を含めてファイル全体を保存**と表示された場合、このNは追加の行数です。インライン表示は一部として扱ってください。
6. 全行や長いセルの値を省略せずに確認する必要がある場合は、判断する前に、許可されていればファイルを保存して表計算アプリで開いてください。

### 表示の制限

表にはヘッダーの後のデータ行が最大300行表示されます。解析された行の合計数と省略された行数も表示されます。列幅はヘッダーと表示された最初の20行から推定され、72～208ピクセルに制限されます。各セルは1行で表示されます。

区切り文字を検出できないファイル、レコードが1件しかないファイル、列が1列しかないファイルは、行番号付きのテキスト表示に切り替わります。先頭にExcelのバイトオーダーマークがある場合、解析前に削除されます。

200 KiBを超えるファイルはJavaScriptに読み込まれません。ダウンロードが許可されている場合、主な操作は**スマートフォンに保存**になります。閲覧のみの容量超過CSVはエクスポートできないため、オーナーから別のアクセス権で入手する必要があります。

## 期待される結果

条件を満たす構造化データが縦横にスクロールできる表として表示され、正しい行数と列数が示されます。表にできないデータはテキスト表示に切り替わり、300行を超える行や途中で切れた長いセルを確認するには元のファイルが必要です。

## 関連ガイド

- [モバイルでファイルを閲覧](/files/mobile-browse-files)
- [モバイルでダウンロード](/files/mobile-download-file)
