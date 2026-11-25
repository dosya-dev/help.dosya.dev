---
{
  "articleId": "hc-file-breadcrumbs",
  "locale": "ja",
  "revision": 1,
  "title": "パンくずリストでファイルの場所を確認",
  "summary": "深い階層からパンくずリストをたどり、フィルターを維持したままルートに戻ります。パスが見つからない場合やロックされている場合の対処法も説明します。",
  "category": "files",
  "articleSlug": "file-breadcrumbs",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/web/src/lib/files-params.ts、apps/web/src/pages/files.test.tsxを照合しました。本番環境での移動操作は行っていません。",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "ファイルのパンくずリスト",
    "ファイルの詳細とコピー",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "52b7e066aa3bfe0d8fbdb48dc589d12d5188aac3c8940db50c3939966b7ef6ef"
}
---
パンくずリストには、ファイルの現在地より上位のフォルダーが表示されます。各項目から移動でき、ホームアイコンからワークスペースのルートに戻れます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" alt="ファイルを開き、パンくずリストの各階層をたどって親のパス全体を確認し、更新する4段階の手順図。ライトとダークの両テーマを表示。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>テーマに対応した手順図は、パンくずリストで現在のフォルダー階層を確認する方法を示しています。<a class="workflow-map-full" href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-breadcrumbs-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**パンくずリストの表示場所。** 通常のフォルダー画面にはホーム操作と`listing.breadcrumbs`の上位フォルダーが表示されます。写真、動画、ドキュメントなどのライブラリ画面では、同じフォルダー階層の代わりにライブラリ名とすべてのフォルダーを対象とする範囲が表示されます。

## 手順

1. 対象のワークスペースで**ファイル**を開き、必要な最も深いフォルダーまで移動してください。
2. パンくずリストを左から右に読んでください。長い名前は画面上で省略され、ボタンにツールチップはありません。似た階層がある場合は項目を開き、ブラウザのタイトルとフォルダーの内容を確認してください。
3. 上位の項目を選ぶと、そのフォルダーに直接移動します。dosyaは選択中の行の選択を解除し、URLのフォルダーとページを更新します。
4. ホームアイコンを選ぶとルートに戻ります。フォルダー間の移動中も現在のフィルターは維持されるため、空に見える親フォルダーにもフィルターが適用されている場合があります。
5. ブラウザのタイトルと表示されたフォルダーの内容で、選んだパンくずリストの項目が現在地になったことを確認してください。

**アクセスとロック。** サーバーはサインイン中のメンバーが表示できるパスのパンくずリストだけを返します。フォルダー制限により上位のフォルダーを利用できない場合や、完全ロックされたフォルダーの一覧を表示する前に通常のロック解除が必要な場合があります。フォルダーが非表示または削除済みの場合も、保存したURLを開けなくなることがあります。

**パスが違うように見える場合。** 有効なファイルフィルターを解除し、ホームに戻って、わかっているフォルダー名を再度たどってください。ファイルを移動するとフォルダーの参照先が変わるため、ファイルが別の場所に存在していても、以前記録したパスは古くなっている場合があります。パンくずリストは場所を示すもので、移動履歴は記録しません。

**移動による変更。** パンくずリストを開くと現在の一覧が変わり、行の選択が解除されます。項目の移動、コピー、名前の変更、削除や、ワークスペースのストレージの変更は行われません。

## 結果の確認

ファイルページに選んだ上位フォルダーまたはルートが表示され、URLもそのフォルダーを反映します。パンくずリストは表示中の階層と一致します。移動操作でファイルデータは変わりません。

## 関連ガイド

- [フォルダーのパスをたどってファイルを開く](/files/preview-files)
- [移動先でフォルダーを管理する](/files/organize-files)
