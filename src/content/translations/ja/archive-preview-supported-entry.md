---
{
  "articleId": "hc-archive-preview-supported-entry",
  "locale": "ja",
  "revision": 1,
  "title": "アーカイブ内の対応する項目をプレビューする",
  "summary": "パス、圧縮方式、容量、表示の制限を確認して対象の項目をプレビューします。クラウドにある元のアーカイブは変更されません。",
  "category": "files",
  "articleSlug": "archive-preview-supported-entry",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/components/archive-viewer/archive-viewer.tsx、apps/web/src/lib/archive-tree.ts、apps/api/src/pages/api/files/[id]/archive/entry.ts、apps/api/src/lib/container/refusals.tsを用いてローカルで検証しました。本番環境でプレビューの動作は再検証していません。",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "アーカイブ 対応項目 プレビュー",
    "アーカイブの確認と展開の詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "2bf3ca65facb40a37c757b6aad703d9b609017c57d4fd0161af6fac37a55a994"
}
---
dosyaではZIPまたは対応するディスクイメージから、選択した項目を直接プレビューできます。プレビューでは1件の項目を読み取り、アーカイブをクラウドストレージに展開しません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" alt="StoreまたはDeflateの対象ファイル行を選び、パスと容量を確認して対応するビューアーを開く、元のアーカイブを変更しないプレビューの流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>StoreまたはDeflateの対象ファイル行を選び、パスと容量を確認して対応するビューアーを開きます。元のアーカイブは変更されません。 <a class="workflow-map-full" href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-preview-supported-entry-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

### 始める前に

- 暗号化されていないファイルを選んでください。ZIPの項目はStore（0）またはDeflate（8）を使用している必要があります。他の圧縮方式の項目は表示されますが、利用できません。
- 項目へのリクエストには、親のロックや非表示パスを含むアーカイブの閲覧制限が適用されます。
- 画像、PDF、動画、音声、認識されたテキストを表示できます。メディアの表示可否はブラウザのデコード機能にも左右されます。

## 手順

1. **ファイル**でアーカイブを開き、**アーカイブの内容**を展開して目的のフォルダーに移動します。
2. 確認したい項目のパスと非圧縮時の容量を確認し、該当するファイルの行を選択します。
3. 行にロックや非対応の圧縮方式を示すマークがないことを確認します。マークがある場合は、アーカイブ全体をダウンロードしてから信頼できるローカルツールを使用してください。
4. 右側の表示を待ちます。画像、PDF、音声、動画の応答はそれぞれ対応するビューアーで開き、テキストと認識されたファイルはテキスト表示で開きます。
5. **ダウンロード**または**「dosya」に保存**の操作を行う前に、プレビューと選択した行を比較します。


### プレビューの制限と対処方法

テキストを画面内に取得できるのは2 MiBまでです。この制限内でも、表示されるのは最大200,000文字で、**Showing the first 200,000 characters. Download the file to see the rest.**と表示されます。アーカイブのプレビューにはMIME値がないため、テキストの認識にはファイル名または拡張子を使用します。

対象の項目がそれより大きい場合は、**Too large to preview inline (size)**と**このファイルをダウンロード**が表示されます。対応していない種類の内容にもダウンロードカードが表示されます。**この項目を開けませんでした。**は選択した項目を取得できなかったことを示します。アーカイブを開き直してインデックスを更新し、ファイルのバージョンを切り替えていないか確認してください。

パスワード保護された項目は409で拒否されます。非対応の圧縮方式には方式名を示す415応答が返されます。不正な形式または変更されたアーカイブでは、外側のファイルが存在していても422が返される場合があります。

## 期待される結果

数値インデックスで選択された項目が表示され、整形済みの名前と容量で識別できます。アーカイブのバイト列は変更されず、後で**「dosya」に保存**を選択しない限り、dosyaに独立したファイルは作成されません。

## 関連ガイド

- [ファイルを展開する前にアーカイブを確認する](/files/archive-preview)
- [アーカイブ内の項目を保存する](/files/archive-save-entry)
