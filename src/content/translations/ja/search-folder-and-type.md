---
{
  "articleId": "hc-search-folder-and-type",
  "locale": "ja",
  "revision": 1,
  "title": "フォルダーの範囲とファイルの種類を組み合わせて検索する",
  "summary": "現在のフォルダーのパンくずリストとファイル画面のサイドバーの種類別表示、画面内検索を組み合わせます。画像、動画、ドキュメントの表示が全フォルダーを対象にする場合も確認します。",
  "category": "files",
  "articleSlug": "search-folder-and-type",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/web/src/components/files-sidebar.tsx、apps/web/src/lib/files-params.ts、apps/web/src/lib/files-request.tsのコードをローカルで確認しました。本番環境での動作は試していません。この改訂版は公開待ちです。検索欄のラベルに限定した修正を2026-10-22にapps/web/src/pages/files.tsxとapps/web/src/components/library/library-view.tsxで確認しました。ライブラリ表示では種類に応じた検索プレースホルダーを使い、通常のフォルダー表示ではSearch filesを使います。手順4では現在の表示の検索欄を指定し、すべての表示で同じプレースホルダーが使われるとは記載していません。既存の全記事の確認日とキャプチャーは元の範囲のままです。本番環境で検索は行っていません。",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "フォルダーと種類で検索",
    "ファイルの詳細検索",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "802316ca2bedc13689deaad0244d740d048e51e554049f0860c6b7a619a81759"
}
---
フォルダーと種類による絞り込みは、全体検索の結果ページではなく、Web版の**ファイル**ページで行います。ファイル画面のURLにはフォルダー、フィルター、検索語、ページが表示状態として明示的に含まれます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" alt="目的のパンくずリストを開き、ワークスペース全体が対象となるメディアライブラリに注意し、表示されたパンくずリストまたは全フォルダーのラベルを確認して、正しい範囲の結果だけを開く手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>目的のパンくずリストを開き、メディアライブラリがワークスペース全体を対象にすることを考慮してください。表示されたパンくずリストまたは全フォルダーのラベルを確認し、正しい範囲の結果だけを開きます。 <a class="workflow-map-full" href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-folder-and-type-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

通常のサーバー側フィルターは、フォルダー間を移動しても維持されます。**画像**、**動画**、**ドキュメント**は意図的に全フォルダーを対象とするライブラリ表示です。ヘッダーには**すべてのフォルダー**と表示され、以前のフォルダーのパラメーターは、ライブラリを離れるときに元のフォルダーへ戻るためだけに保持されます。

## 手順

1. **ファイル**を開き、パンくずリストを使って検索したいフォルダーに移動してください。
2. サイドバーで種類の行を選び、フォルダーによる絞り込みが続いていると判断する前にメインのヘッダーを確認してください。
3. **画像**、**動画**、**ドキュメント**では、明示された**すべてのフォルダー**の範囲を確認するか、フォルダーの一覧に戻るために**すべて**を選んでください。
4. 現在の表示の検索欄に拡張子を除いたファイル名を入力し、300ミリ秒後にURLが更新されるまで待ってください。
5. パンくずリストまたはライブラリの**すべてのフォルダー**ラベルと、選択中のサイドバーの行を一緒に確認してください。
6. 表示された範囲とファイルの種類が目的に合っている場合にのみ結果を開いてください。

**削除済み**に入るか、そこから離れると現在のフォルダーは解除されます。ゴミ箱のフォルダーは意味が異なるためです。グループを開くとフォルダーとフィルターの両方が解除されます。グループは階層のないコレクションだからです。検索語や移動先の状態が変わると、ページ番号はリセットされます。

## 期待される結果

結果一覧にはファイル画面に明示された範囲が反映されます。通常のフォルダー一覧はパンくずリストに示された範囲にとどまり、ライブラリの種類別表示は全フォルダーが検索対象であることを示します。

## 関連ガイド

- [ファイルを検索する](/files/search-files)
- [ファイルの種類で検索結果を絞り込む](/files/search-file-type)
