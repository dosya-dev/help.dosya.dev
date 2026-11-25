---
{
  "articleId": "hc-search-clear-stale-filters",
  "locale": "ja",
  "revision": 1,
  "title": "残っている検索フィルターを解除する",
  "summary": "Web検索に設定されている条件を解除します。結果タブをリセットし、extトークンと検索語を消して、全体検索とファイルのフィルターを区別します。",
  "category": "files",
  "articleSlug": "search-clear-stale-filters",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/search.tsx、apps/web/src/components/layout/global-search.tsx、apps/api/src/lib/listing/file-search-core.ts、apps/web/src/pages/files.tsxのコードをローカルで確認しました。本番環境での動作は試していません。この改訂版は公開待ちです。",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "検索 古いフィルターを解除",
    "ファイルの詳細検索",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "a0f603586eb9e825de0bae4c140bde1db0fd485cfb0dc6b6988f3fa36e852d83"
}
---
dosyaには2種類の検索画面があります。ヘッダー検索と`/search`は現在のワークスペースを検索します。**ファイル**のツールバー検索は、フォルダー、サイドバーのフィルター、グループ表示内でも使えます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" alt="検索結果をAllに戻し、検索語を消して入れ直し、Filesのサイドバー表示をリセットして、目的のワークスペースで再検索する手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>検索結果をAllに戻し、検索語を消して入れ直してください。Filesのサイドバー表示をリセットし、目的のワークスペースで再検索します。 <a class="workflow-map-full" href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-clear-stale-filters-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

結果ページには**すべて**、**ファイル**、**フォルダー**、**共有**、**ファイルリクエスト**のタブだけがあります。ファイルの種類は`ext:pdf`のように検索語に含めることができます。このページに日付やフォルダーのフィルターチップはありません。ファイル画面では、パンくずリスト、サイドバーの選択、グループ、検索ボックスがそれぞれ別の条件になります。

## 手順

1. 結果ページで**すべて**を選び、カテゴリータブによって該当する種類の結果が隠れないようにしてください。
2. 拡張子による制限が不要になったら、先頭または末尾の`ext:_type_`トークンを削除してください。
3. 検索欄をすべて消し、引用符や以前の末尾の文字列を付けずに新しい名前を入力してください。
4. 代わりに**ファイル**を使っている場合は、**Search files…**欄を消し、パンくずリスト、グループ、選択中のサイドバーの行を確認してください。
5. ファイル画面のサイドバーで**すべて**を選ぶか、別のコンテンツやステータスの表示が有効なままの場合は**すべてのファイルを表示**を使ってください。
6. 目的のワークスペースで条件を解除した検索を実行し、項目を開く前に結果の件数を確認してください。

`ext:`トークンでは大文字と小文字が区別されず、ドットを付けることもできます。1〜16文字の英字または数字が必要です。フィルターとして解析されるのは先頭と末尾のトークンだけです。結果タブを切り替えると画面上の表示が変わりますが、ワークスペースを対象とした検索範囲が広がるわけではありません。

## 期待される結果

次の検索には新しい検索語と現在のワークスペースだけが反映されます。フォルダーや種類の条件が残っている場合は、ファイル画面のパンくずリストまたはサイドバーに表示されます。結果ページに存在しないフィルターが暗黙に引き継がれることはありません。

## 関連ガイド

- [ファイルを検索する](/files/search-files)
- [ファイルの種類で検索結果を絞り込む](/files/search-file-type)
