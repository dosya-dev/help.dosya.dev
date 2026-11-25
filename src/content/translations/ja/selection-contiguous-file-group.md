---
{
  "articleId": "hc-selection-contiguous-file-group",
  "locale": "ja",
  "revision": 1,
  "title": "連続するファイルをまとめて選択する",
  "summary": "画面上で連続する項目を、Shiftキーによる範囲選択を使わずに選ぶ方法を説明します。行のチェックボックスを使うか、すべて選択してから対象外の項目を選択解除し、含まれる項目をすべて確認します。",
  "category": "files",
  "articleSlug": "selection-contiguous-file-group",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/web/src/components/select-checkbox.tsx、apps/web/src/components/library/library-view.tsxのローカルコードを確認しました。本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "連続するファイルの選択",
    "複数ファイルの選択操作",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "a9d3e82df7db05878580d0d0b742ab1cc46a38397a89b9323a3bbd6dda767032"
}
---
dosyaのWeb版ファイル一覧では、Shiftキーを押しながらクリックして範囲を選択することはできません。連続する項目は各行のチェックボックスで選択するか、**すべて選択**を使ってから対象範囲外の行をすべて選択解除してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" alt="連続する項目を選択する手順。対象を連続して並べ、効率的な場合にのみSelect allを使います。両端を確認し、件数と強調表示が選択対象と一致したら一括操作を始めます。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>連続する項目を選択する手順。対象を連続して並べ、効率的な場合にのみSelect allを使います。両端を確認し、件数と強調表示が選択対象と一致したら一括操作を始めます。<a class="workflow-map-full" href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-contiguous-file-group-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

チェックボックスはポインターを合わせると表示され、項目を選択すると表示されたままになります。WindowsやLinuxではCtrlキー、macOSではCommandキーを押しながらクリックすると1行の選択を切り替えられますが、Shiftキーを押しながらクリックしても範囲は選択されません。完全にロックされたファイルは、ロックを解除するまで対象外です。

## 手順

1. ファイルを並べ替えて画面上で連続させ、最初と最後の名前を確認します。
2. 最初の行から最後の行まで、各行のチェックボックスを使って連続する項目を選択します。
3. ページの大部分を選択する場合は、代わりに**すべて選択**を使い、対象範囲外のファイルとフォルダーをすべて選択解除します。
4. 選択されたフォルダーも含め、`_N_ selected`の件数と対象の行数を比較します。
5. 選択範囲の両端の行を確認し、範囲外に強調表示された項目がないか調べます。
6. 件数と強調表示が選択対象と一致していることを確認してから、一括操作を選択します。一致しない場合は**選択を解除**を使ってやり直してください。

**すべて選択**は現在の画面に読み込まれている項目が対象で、ロックを解除していないファイルは含まれません。ファイルだけでなくフォルダーも含まれることがあります。一括共有ではフォルダー1件またはファイルのみを選択できますが、連続して見えてもファイルとフォルダーを混在させることはできません。

## 完了後の状態

最初から最後までの対象行がすべて選択され、範囲外の行は強調表示されていません。一括操作の件数は、確認した項目数と一致します。対応していないShiftキー操作は使いません。

## 関連ガイド

- [複数のファイルを選択する](/files/select-multiple-files)
- [ファイルの選択を解除する](/files/clear-file-selection)
