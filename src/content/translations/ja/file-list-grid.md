---
{
  "articleId": "hc-file-list-grid",
  "locale": "ja",
  "revision": 1,
  "title": "グリッド表示とリスト表示を切り替える",
  "summary": "ファイル画面をグリッドとリストで切り替え、Live Photosや列の違いを確認します。フォルダー、フィルター、選択項目、データは変わりません。",
  "category": "files",
  "articleSlug": "file-list-grid",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/web/src/lib/file-columns.tsx、apps/web/src/pages/files.test.tsxと照合しました。本番環境のブラウザストレージは変更していません。",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "ファイルのリストとグリッド",
    "検索、並べ替え、表示",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "482652cb325758104d7f60fc9d745f5483bbdb3e9c78ccb6d01330398ba050af"
}
---
グリッドとリストを切り替えると、現在のファイル画面の結果の表示方法が変わります。選んだ表示はこのブラウザの`dosya_files_view`に保存され、ワークスペースや別のデバイスの設定は変わりません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" alt="Filesを開き、表示を切り替えて名前と操作を比較し、表示方法だけが変わったことを確認する4段階の明暗両テーマの図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>テーマに対応した図で、表示方法の切り替えとファイルの集合が変わらないことの確認を示します。<a class="workflow-map-full" href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-light-href="/screenshots/file-list-grid-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/file-list-grid-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**表示の違い。** グリッドでは**フォルダー**と**ファイル**をカードに分け、Live Photosの静止画と対になる動画をまとめます。リストは表形式で、ペアの動画を別の行に表示することがあります。標準の列は**名前**、**サイズ**、**作成日時**、**元**です。列の選択画面で他のメタデータを追加できますが、**名前**は必須です。

## 手順

1. 対象のワークスペースで**ファイル**を開き、フォルダーとフィルターを指定します。いくつかのファイル名と結果の件数を控えてください。
2. ツールバーの2つの表示アイコンでグリッドまたはリストを選択します。通常のフォルダー画面では現在、アイコンにテキストラベルやツールチップがないため、カードの格子と行のリストの記号で見分けてください。
3. リスト表示でメタデータを追加したい場合は、列の選択画面を開きます。並べ替えとページ分割は引き続き現在の同じクエリに適用されます。
4. 表示を戻し、フォルダー、フィルター、選択項目、並べ替え、元のAPI結果が変わっていないことを確認します。Live Photosはペアの表示方法により、グリッドでは1項目でもリストでは複数行に見えることがあります。
5. ページを再読み込みします。同じブラウザプロファイルでは最後に選んだ表示に戻ります。

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="選択チェックボックス、ファイル名、大きさ、作成日、Origin、表示切り替えボタン、Columns操作を含む表形式のFiles検索結果。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>参考画面は、情報が密なリスト表示とファイルのメタデータを比較するツールバーの操作を示しています。<a href="/screenshots/search-files-results-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**設定がリセットされる場合。** サイトデータの消去、プライベートウィンドウの使用、ブラウザやプロファイルの変更によって、ローカル設定が消去されたり、別の設定が使われたりします。この設定はワークスペース内の他の人とは同期されません。

**表示される項目が異なる場合。** データが見つからないと報告する前に、検索とフィルターを解除し、現在のフォルダーのURLを比較して、Live Photosのペア表示を考慮してください。表示の切り替えでアップロード、コピー、移動、名前の変更、削除が行われることはありません。本当にない項目は、両方の表示で同じフォルダーを更新しても表示されません。

## 完了後の状態

選んだレイアウトはローカルに保持され、現在のフォルダーのクエリと保存済みファイルは変わりません。グリッドはカードを見やすく表示し、リストは情報量の多い行と設定可能なメタデータを表示します。

## 関連ガイド

- [現在のファイル画面で検索する](/files/search-files)
- [レイアウトを選んで項目を整理する](/files/organize-files)
