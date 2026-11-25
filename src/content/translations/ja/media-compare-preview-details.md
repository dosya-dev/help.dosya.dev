---
{
  "articleId": "hc-media-compare-preview-details",
  "locale": "ja",
  "revision": 1,
  "title": "プレビューのメタデータとファイルの詳細を比較する",
  "summary": "ファイル名、容量、種類、バージョンを使ってプレビューとファイルの詳細を比較します。デコードされた寸法や再生時間はビューアー固有のデータとして扱います。",
  "category": "files",
  "articleSlug": "media-compare-preview-details",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/viewer/viewerModel.ts、apps/mobile/src/viewer/stages/ImageStage.tsx、apps/mobile/src/viewer/stages/VideoStage.tsx、apps/web/src/components/file-detail-panel.tsxを照合し、ローカルでコードを確認しました。本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-preview-files",
    "hc-file-details"
  ],
  "keywords": [
    "メディア プレビュー 詳細 比較",
    "メディアのメタデータと詳細の確認",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "da0945897711937d5402d855537db6d0bea402ada425988332ff45080909ec95"
}
---
プレビューのメタデータと**ファイルの詳細**では、確認できる情報が異なります。まず共通する識別情報を比較し、寸法と再生時間は使用中のビューアーがデコードした値として扱ってください。

<figure class="help-screenshot"><a href="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp"><img src="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp" alt="Files、プレビューのメタデータの比較、File detailsの確認、再読み込みを示す暗色の4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>カードには、メディアファイルを開き、ファイル名、識別子、容量、種類、タイムスタンプを比較し、両方の画面を確認して結果を開き直す流れが示されています。<a href="/screenshots/media-compare-preview-details-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**各画面で確認できる情報**

ファイルレコードにはファイル名、バイト単位の容量、種類、タイムスタンプ、バージョン情報があります。モバイルの画像表示画面では、デコード後に表示画像の固有寸法が追加される場合があります。モバイルの動画表示画面では、再生状態の読み込み後に再生時間が追加される場合があります。これらのメディア固有の値はfiles APIが返す一般的なフィールドではなく、ブラウザのDetailsパネルにも必ず表示されるとは限りません。

## 手順

1. **ファイル**で目的の項目を選択し、開く前に名前、フォルダー、現在のバージョンを記録してください。
2. プレビューを開いてください。ファイル名、読みやすい形式の種類、容量、作成日を一覧の項目と比較してください。寸法や再生時間がないと判断する前に、メディア画面の読み込みを待ってください。
3. 利用できるクライアントで**ファイルの詳細**を開いてください。ファイルの識別情報、ストレージ上の容量、タイムスタンプ、バージョン情報をプレビュー中の項目と比較してください。
4. 画像の寸法や動画の再生時間はデコーダーの結果として扱ってください。形式、ネットワーク、プラットフォームのデコーダーによっては値が得られない場合があります。表示されないからといって、ファイルレコードが破損しているとは限りません。
5. 共通する項目が一致しない場合は、ファイル一覧を再読み込みして現在のバージョンを開き直してください。名前の変更、置き換え、バージョンの変更後に古い画面が残ると、以前のメタデータが表示される場合があります。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="ブラウザのプレビューでCampaign overview.pngを開き、右側にDetailsパネルを表示した画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>このスクリーンショットには、ファイルの識別情報とストレージのメタデータを比較するための、実際のブラウザプレビューとDetailsのレイアウトが表示されています。<a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**よくある不一致を解消する**

容量は保存されたバイト数であり、画像の寸法や動画の再生時間ではありません。作成日と更新日もそれぞれ異なる情報です。HEIC画像の場合、モバイルビューアーは生成された派生画像をデコードすることがあるため、表示された寸法をオリジナルのピクセル配列の証拠として使用しないでください。

プレビューによってファイルが書き換えられることはありません。誤ったバージョンを開いている場合は、ファイルレコードに戻って目的のバージョンを選択してください。再読み込みするためだけに重複ファイルをアップロードしないでください。

## 期待される結果

プレビューと詳細の共通項目で同じファイルと現在のバージョンを確認できます。寸法や再生時間は、該当するビューアーでデコードされた場合にのみ表示されます。

## 関連ガイド

- [ファイルをプレビューする](/files/preview-files)
- [ファイルの詳細を表示する](/files/file-details)
