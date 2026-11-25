---
{
  "articleId": "hc-archive-inspect-folder-tree",
  "locale": "ja",
  "revision": 1,
  "title": "アーカイブのフォルダーツリーを確認する",
  "summary": "入れ子の項目を開く前に、アーカイブの階層を安全に展開し、推定されたフォルダーや整形済みのパス、フィルターと一覧の制限を確認します。",
  "category": "files",
  "articleSlug": "archive-inspect-folder-tree",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/components/archive-viewer/archive-viewer.tsx、apps/web/src/lib/archive-tree.ts、apps/api/src/lib/zip/central-directory.ts、apps/api/src/lib/container/iso/directory.tsを用いてローカルで検証しました。本番環境でアーカイブのインデックス作成は再検証していません。",
  "related": [
    "hc-archive-preview",
    "hc-archive-save-entry"
  ],
  "keywords": [
    "アーカイブ フォルダーツリー 確認",
    "アーカイブの確認と展開の詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "7d2b858ec73690b910b980935561e2a3676d837e54aea0277dfc11d9e271bb69"
}
---
アーカイブビューアーはフォルダーの記録から安全な階層を構築し、最初はフォルダーを閉じて表示します。明示されたフォルダーと、入れ子の項目のパスから推定された親フォルダーを表示できます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" alt="アーカイブを開き、フォルダーを1階層ずつ展開し、取得した項目を絞り込み、項目を開く前に整形済みのフルパスを確認する流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>アーカイブを開き、フォルダーを1階層ずつ展開して取得した項目を絞り込みます。項目を開く前に整形済みのフルパスを確認してください。 <a class="workflow-map-full" href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-light-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/archive-inspect-folder-tree-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

### 始める前に

- ブラウザのビューアーはZIPと、`.iso`または`.img`として保存されたISO 9660の内容に対応しています。EPUBとCBZは別のリーダーを使用します。
- 一覧表示ではアーカイブのフォルダー情報を読み取り、項目の内容を展開しません。確認操作は読み取り専用です。
- 選択したファイルのバージョンを確認してください。インデックスの応答は最大3,600秒間プライベートキャッシュに保存でき、リクエストにはバージョン番号が含まれます。

## 手順

1. **ファイル**からアーカイブを開き、項目数、アーカイブの容量、種類が**アーカイブの内容**の上に表示されるまで待ちます。
2. 最初のフォルダーを展開します。フォルダー行にキーボードフォーカスがある場合はEnterまたはSpaceを押し、1階層ずつ進みます。
3. 末端の項目を選ぶ前に、すべての親パスを確認します。ツリーではフォルダーがファイルより先に並び、大文字と小文字を区別せず自然順で名前を比較するため、`2`と`10`のような数字の並びも読みやすく表示されます。
4. 階層が深い場合は**項目を絞り込み**を使用します。フィルターは一致項目を表示するために必要な親フォルダーを開きますが、検索対象はサーバーから返された項目だけです。
5. 目的の末端項目を選び、プレビュー、ダウンロード、保存の前に、階層内の位置、容量、利用可否のマークを確認します。


### パスの表示方法

バックスラッシュは`/`に統一されます。空の部分、`.`および`..`の部分は除外され、表示名から制御文字と双方向書式制御文字が取り除かれます。そのため、アーカイブに個別のフォルダー記録がなくても、推定されたフォルダーが表示される場合があります。項目の操作にはサーバーが返す数値インデックスを使用するため、表示パスは位置を示すものであり、ローカルの展開先ではありません。

ZIPとISOのフォルダー処理はそれぞれ20,000件、フォルダーデータ16 MiBを上限とします。デコードされた名前全体の上限は2 MiBで、ISOの探索はフォルダーの読み取り400回までです。**Showing the first X of Y entries**は返されたツリーが不完全であることを示します。**このアーカイブは大きすぎるため一覧を表示できません。**が表示された場合は、元のアーカイブをダウンロードし、信頼できるローカルのアーカイブツールを使用してください。

## 期待される結果

展開した行から、整形済みの完全な階層を通じて目的の項目を特定できます。ノードの展開、絞り込み、選択だけでは、ファイルは展開されず、元のオブジェクトも変更されません。

## 関連ガイド

- [ファイルを展開する前にアーカイブを確認する](/files/archive-preview)
- [入れ子のアーカイブパスを確認する](/files/archive-review-nested-paths)
