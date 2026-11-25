---
{
  "articleId": "hc-selection-clear-after-action",
  "locale": "ja",
  "revision": 1,
  "title": "一括操作の後に選択を解除する",
  "summary": "Web版でファイルとフォルダーの選択を解除する方法と、完了後に選択が自動的に解除される一括操作を確認します。画面を切り替えた後に以前の選択を持ち越さない方法も説明します。",
  "category": "files",
  "articleSlug": "selection-clear-after-action",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/web/src/components/select-checkbox.tsx、apps/web/src/lib/bulk-run.tsのローカルコードを確認しました。本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "操作後の選択解除",
    "複数ファイルの選択操作",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "1844f133d4710147599fe69077290f8e7c8befc278670c54433b7b756d0b6f61"
}
---
Web版のファイル画面では選択されたファイルとフォルダーが別々に保持され、一括操作バーには合計件数が表示されます。別の操作を始めずに選択モードを終了したい場合は、**選択を解除**を使ってください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" alt="選択解除の手順。合計件数を確認してClearを押し、選択していた画面を離れます。次に、影響のない項目を選び、件数が1から始まることを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>選択解除の手順。合計件数を確認してClearを押し、選択していた画面を離れます。次に、影響のない項目を選び、件数が1から始まることを確認します。<a class="workflow-map-full" href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-light-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/selection-clear-after-action-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

移動、ゴミ箱への移動、完全な削除、復元などの一括操作が正常に完了すると、選択は解除されます。フォルダーや画面、ライブラリの種類、検索語、使用中のワークスペースが変わった場合も選択は解除されます。ダイアログをキャンセルすると、元の行が選択されたままになることがあり、選び直すことができます。

## 手順

1. `_N_ selected`の件数を確認し、操作前に強調表示されたファイルとフォルダーをすべて確認します。
2. 選択モードが表示されている間に確認ダイアログで操作を完了するか、キャンセルします。キャンセルしても、選択されたIDが変わるとは限りません。
3. 一括操作バーの右側にある**選択を解除**を押し、ファイルとフォルダーの両方の選択を解除します。
4. 一括操作バーが閉じ、各行のチェックボックスやカードの強調表示が未選択の状態に戻ったことを確認します。
5. 確実に新しい選択状態から始めたい場合は、選択を解除してから移動または検索します。
6. 次の一括操作を始める前に、影響のない行を1件選び、新しい件数が1から始まることを確認します。

実行中の一括操作は、後で選択が解除されてもキャンセルできない場合があります。画面上の選択を解除しても、既に送信されたリクエストは元に戻りません。削除には確認が必要で、最終状態が表示されるまでに項目が変更されている場合もあります。ゴミ箱への移動を元に戻すには、削除済み画面の**復元**を使ってください。完全な削除は元に戻せません。

## 完了後の状態

以前選択したファイルやフォルダーの強調表示が消え、一括操作バーが閉じます。次に行を選択すると、完了またはキャンセルした操作とは別に、件数が新たに数えられます。

## 関連ガイド

- [複数のファイルを選択する](/files/select-multiple-files)
- [ファイルの選択を解除する](/files/clear-file-selection)
