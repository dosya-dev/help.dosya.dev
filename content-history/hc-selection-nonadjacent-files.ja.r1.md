---
{
  "articleId": "hc-selection-nonadjacent-files",
  "locale": "ja",
  "revision": 1,
  "title": "離れた位置にあるファイルを選択する",
  "summary": "チェックボックスやCommand/Ctrlキーを押しながらのクリックで離れたファイルを選択します。ロックされた行や異なる種類の項目を混在させる場合の制限と、一括操作の対象件数の確認方法を説明します。",
  "category": "files",
  "articleSlug": "selection-nonadjacent-files",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/web/src/components/select-checkbox.tsx、apps/web/src/components/library/library-view.tsxのローカルコードを確認しました。本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "離れたファイルの選択",
    "複数ファイルの選択操作",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "87a5109ca59e0d835133cf17d2d4a8b31b9d3e27fabda34e64cda281c668ecd2"
}
---
Web版のファイル画面では、離れた位置にある項目を選択に追加できます。各行のチェックボックスを使うか、macOSではCommandキー、WindowsまたはLinuxではCtrlキーを押しながらクリックすると、項目を開かずに選択を切り替えられます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" alt="離れた項目の選択手順。ファイルを1件選択し、強調表示された項目と合計件数を確認して、対応する一括操作を選ぶか、Clearで選択を解除します。選択を解除してもファイルは変更されません。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>離れた項目の選択手順。ファイルを1件選択し、強調表示された項目と合計件数を確認して、対応する一括操作を選ぶか、Clearで選択を解除します。選択を解除してもファイルは変更されません。<a class="workflow-map-full" href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-nonadjacent-files-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

通常のフォルダー一覧では、修飾キーを押さずに行をクリックすると、選択に追加されず詳細が開きます。画像、動画、ドキュメントのライブラリでは、選択モードを開始した後に行をクリックすると、その行の選択が切り替わります。完全にロックされたファイルは、ロックを解除するまで選択に追加できません。

## 手順

1. 最初のファイルのチェックボックスをクリックするか、使用中のOSに応じてCommand/Ctrlキーを押しながらクリックして選択を始めます。
2. 間にある行は選択せず、離れた位置にある各ファイルを選択に追加します。
3. `_N_ selected`に表示された合計件数と、強調表示されたファイル名をすべて確認します。
4. 誤って選んだ項目は、選択済みのチェックボックスをクリックするか、もう一度Command/Ctrlキーを押しながらクリックして選択を解除します。
5. 表示される操作が選択内容に対応していることを確認します。共有では複数のファイルを選べますが、ファイルとフォルダーを混在させることはできません。
6. 確認後に操作を実行するか、**選択を解除**を押して、ファイルを変更せずに選択をすべて解除します。

選択は現在の表示に限られ、フォルダー、ライブラリの表示、検索語、ワークスペースを変更すると解除されます。Command/Ctrl+Aは読み込まれた画面で**すべて選択**を実行するショートカットで、行を1件だけ追加するものではありません。削除には別途確認が必要です。

## 完了後の状態

個別に選んだファイルだけが強調表示され、一括操作の件数は選択したファイルの数と一致します。間にある行は変更されません。選択を解除してもクラウド上の内容は変わりません。

## 関連ガイド

- [複数のファイルを選択する](/files/select-multiple-files)
- [ファイルの選択を解除する](/files/clear-file-selection)
