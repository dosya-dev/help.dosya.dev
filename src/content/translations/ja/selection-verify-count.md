---
{
  "articleId": "hc-selection-verify-count",
  "locale": "ja",
  "revision": 1,
  "title": "複数ファイルの選択件数を確認する",
  "summary": "一括操作の前に、ファイル画面の選択件数バッジを、強調表示された行、ページの範囲、ロックされた項目、Live Photoのペアと照らし合わせます。",
  "category": "files",
  "articleSlug": "selection-verify-count",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/web/src/lib/live-photos.ts、apps/web/src/lib/files-request.tsと照合して確認しました。本番環境の動作は調査していません。この改訂版は公開待ちです。2026-10-22にapps/web/src/pages/files.tsxとapps/web/src/components/library/library-view.tsxを使い、選択時のクリック操作に関する限定的な修正を確認しました。通常のフォルダー行は修飾キーなしのクリックで開き、ライブラリでは選択モード中にロック解除済みの行をクリックすると選択が切り替わります。ライブラリの追加ページの読み込みは、動的な件数ボタンを汎用的なラベルに置き換えずに説明しています。記事全体の既存の確認日とキャプチャの範囲は変わりません。本番環境での一括操作は行っていません。",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "選択件数を確認",
    "複数ファイルの選択操作",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "5ca2a8e2eeff682a622349eb7bc4e972e89c66c8fa99d6d942ce31ef264bc920"
}
---
**N selected**バッジには、現在の画面で選択されたファイルとフォルダーの行の合計が表示されます。すべての結果ページの一致項目が選択されたことを意味するものではありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" alt="テーマに対応した4段階の図。行を選択し、強調表示と選択件数バッジを照らし合わせ、現在のページを確認して、誤った選択を解除します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この手順では、現在のファイル画面で一括操作の対象となる項目を確認します。<a class="workflow-map-full" href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-verify-count-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-verify-count-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**選択の範囲。** 通常のフォルダー一覧と検索結果はページ分割されています。**前へ**または**次へ**で移動したり、フォルダー、検索、フィルター、ワークスペース、表示先を変更したりすると、選択は解除されます。ライブラリ画面の**すべて選択**は既に読み込まれた項目だけが対象で、次のページを読み込むことで表示できる項目は含みません。

## 手順

1. 一括操作を行う対象のフォルダー、フィルター、ライブラリのセクションを開きます。ページ分割がある場合は**Page X of Y**を確認します。
2. チェックボックスを使うか、Ctrl/Commandキーを押しながらクリックして行を選択します。通常のフォルダー画面では、修飾キーを使わずにクリックすると、選択に追加されず、項目が開くか別の画面に移動します。ライブラリで選択モードが有効な場合、修飾キーを使わずにクリックすると、ロック解除済みの行の選択が切り替わります。
3. 強調表示されたすべての行を**N selected**バッジと照らし合わせます。合計にはファイルとフォルダーの両方が含まれますが、選択したフォルダーの中身は数えられません。
4. **すべて選択**を使う場合は、続行する前に現在のページを確認します。完全にロックされたファイルは、ロックを解除しない限り除外されます。ページ上のフォルダーは含まれます。
5. Live Photoの場合、バッジには選択した行の数が表示されます。削除または移動ではペアの動画も含まれることがあり、その場合は確認文にその動画が別途示されます。
6. バッジや強調表示が意図した対象と一致しない場合は、**選択を解除**を選び、選択し直します。**移動**、**削除**、**復元**、**完全に削除**を使う前に行ってください。

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="release-notes.txtとannual-report.pdfが選択され、ツールバーのバッジに2 selectedと表示された英語版ファイル一覧。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>このファイル画面の例では、強調表示されたファイルの行が2件あり、2 selectedバッジの件数と一致しています。<a href="/screenshots/download-multi-select-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**キーボードの動作。** フォーカスが入力欄やエディターの外にある場合、Ctrl+AまたはCommand+Aでこの画面に読み込まれたファイルとフォルダーを選択します。テキストエディターではキー操作がページ全体のショートカットに渡らないため、テキストを選択してもファイルの行は選択されません。

## 完了後の状態

バッジの件数が、現在のページで選択する予定だった行数と一致します。確認する前にペアのメディアへの影響を把握し、次の一括操作の対象となる各行を特定できます。

## 関連ガイド

- [複数ファイルを選択する](/files/select-multiple-files)
- [選択した行をすべて解除する](/files/clear-file-selection)
