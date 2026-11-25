---
{
  "articleId": "hc-clear-file-filters",
  "locale": "ja",
  "revision": 1,
  "title": "ファイルを隠しているフィルターを解除する",
  "summary": "Web版で検索文字列、サイドバーのフィルター、グループ表示、マップの日付やフォルダーの条件を解除し、目的のdosyaファイル一覧を再表示します。",
  "category": "files",
  "articleSlug": "clear-file-filters",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/web/src/lib/files-params.ts、apps/web/src/components/files-sidebar.tsx、apps/web/src/components/map-filter-panel.tsxを使いローカルで確認しました。本番環境のフィルター状態は変更していません。",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "ファイル フィルター 解除",
    "検索 並べ替え 表示",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "8912fc2e24b1db55120b350e26b5a151cd11ff3e2b291a666a4c738a07d598d7"
}
---
Web版のファイル画面では、検索文字列、フォルダー、サイドバーのフィルター、グループの状態はそれぞれ独立しています。すべてを解除するボタンはないため、必要な範囲を残しながら、項目を隠している条件を解除してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" alt="検索文字列の消去、サイドバーのAllの選択、フォルダーの移動、ページのリセット、別のマップのClear操作を示すフィルター復旧の流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ファイルが見つからないと判断する前に、絞り込みを個別に解除し、現在のフォルダーとURLの状態を確認してください。<a class="workflow-map-full" href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-filters-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-filters-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. まずパンくずリストを確認してください。別のフォルダーを開いている場合は、目的のパンくず項目または**ホーム**を選択してください。フォルダーを移動しても検索文字列と種類フィルターは残るため、残りの項目も確認してください。
2. **ファイルを検索…**欄を空にしてください。画面は300ミリ秒待ってから空の検索を適用し、自動的にページを1ページ目に戻します。
3. サイドバーで**すべて**を選択すると、**ドキュメント**、**動画**、**画像**、**共有**、**削除済み**、**非表示**から離れ、開いているグループ表示も閉じます。**すべて**を選んでも現在のフォルダーと検索文字列は残ります。一方、**削除済み**に入るか離れるとその表示の最上位に戻ります。ゴミ箱内のフォルダーIDは別の意味を持つためです。
4. URLに不要なq、filter、groupの値が残っていないことを確認してください。フォルダーは別に表されるので、必要な範囲に応じて残すか解除してください。
5. 見た目を変えたい場合を除き、レイアウト、タイルの大きさ、列、並べ替えはリセットしないでください。これらは表示設定であり、フィルターではありません。
6. 見えない項目が**マップ**上にあった場合は、**選択を解除**ボタンを使ってください。このラベルの操作でマップの条件を解除できます。**選択を解除**は選択したフォルダー、**から**、**まで**を解除しますが、**おおよその保存場所を表示**は変更しません。

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="検索欄、現在の結果一覧、絞り込み状態の解除に使う操作項目があるdosyaのファイル検索結果。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>この結果欄でファイル名の検索文字列を消してください。別のサイドバーやフォルダーの範囲が残る場合は、画像の**All**に相当する**すべて**とパンくずリストを使ってください。<a href="/screenshots/search-files-results-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 操作後の状態

ファイル一覧は選択したフォルダーに戻り、検索文字列、グループ、サイドバーのフィルターが解除されます。検索、フィルター、フォルダーを変更するとページ番号もリセットされ、結果の最初のページが表示されます。条件の解除は読み取り専用の操作で、削除済みファイルの復元、保護されたファイルのロック解除、メンバーに割り当てられたフォルダー階層外の項目の表示は行いません。

## トラブルシューティング

- **すべてを選んでもファイルが見つかりません。** **ファイルを検索…**を空にし、パンくずリストを確認して、項目が削除済み、非表示、または完全にロックされていないか確認してください。
- **検索中もフォルダーが残ります。** これは正常な動作です。ファイル名の検索は直下のファイル行を絞り込みます。フォルダー行は別に読み込まれます。
- **検索に一致するファイルがないと表示されます。** ファイル名の検索文字列を消すか変更してください。読み込みに失敗している場合は、**このフォルダーを読み込めませんでした。**の下にある**再試行**を使ってください。
- **条件を解除してもマップのピンが表示されません。** 項目にアップロード元の座標しかない場合は**おおよその保存場所を表示**をオンにしてください。

## 関連ガイド

- [ファイルを検索する](/files/search-files)
- [ファイルを整理する](/files/organize-files)
