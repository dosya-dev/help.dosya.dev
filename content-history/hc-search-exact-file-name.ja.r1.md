---
{
  "articleId": "hc-search-exact-file-name",
  "locale": "ja",
  "revision": 1,
  "title": "完全なファイル名で検索する",
  "summary": "拡張子を含む完全なファイル名で検索します。検索は引用符による完全一致ではなく部分一致であることに注意し、開く前にメタデータとフォルダーを確認します。",
  "category": "files",
  "articleSlug": "search-exact-file-name",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/layout/global-search.tsx、apps/web/src/pages/search.tsx、apps/api/src/lib/listing/file-search-core.ts、apps/web/src/components/file-viewer.tsxのローカルコードを確認しました。本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "完全なファイル名で検索",
    "ファイルの詳細検索",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "85e1bc4669ebc920d6a98bfaa39d74605ea2f25afbf7f13f9e7a943433617c51"
}
---
dosyaの検索では、大文字と小文字を区別しない部分一致が使われます。拡張子を含むファイル名全体を入力すると検索結果を絞れますが、引用符を付けても完全一致モードには切り替わりません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" alt="完全なファイル名による検索手順。拡張子を含む名前全体を入力し、Filesの件数と該当する行を確認して、保存先フォルダーを開き、ファイルの詳細を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>完全なファイル名による検索手順。拡張子を含む名前全体を入力し、Filesの件数と該当する行を確認して、保存先フォルダーを開き、ファイルの詳細を確認します。<a class="workflow-map-full" href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-exact-file-name-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

ヘッダー検索では、前後の空白を除いて2文字以上入力すると、入力が止まってから250 ms後にファイルの検索が始まり、ファイルを最大5件、フォルダーを最大3件表示します。検索結果の全画面では、結果の種類ごとに最大50行を取得し、タブと件数で分けて表示します。

## 手順

1. ファイルが属するワークスペースで検索を開き、拡張子を含む完全な名前を入力します。
2. ヘッダー検索で250 ms待つか、検索結果の全画面を開いてカテゴリごとの全件数を確認します。
3. **ファイル**を選択し、表示された名前をすべて1文字ずつ比較します。部分一致で表示された似た名前は除外してください。
4. 完全に同じ名前の行は、サイズ、アップロードした人、作成日時で区別します。
5. 候補のフォルダーを開き、次に**詳細**タブを開いてフォルダー内の位置と現在のバージョンを確認します。
6. 一致するものがない場合は、不確かな文字だけを削除するか、名前の特徴的な部分を検索します。完全一致検索のために引用符を追加しないでください。

拡張子で絞り込むには、`ext:pdf`のような語を先頭または末尾に追加できます。`ext:pdf`だけを入力すると、その種類のファイルが一覧表示されます。アクセスルールにより、非表示の項目、ロックされたフォルダー内の項目、対象範囲外の項目は引き続き除外されます。そのため、結果が見つからない原因は綴りではなく権限の場合もあります。

## 完了後の状態

完全な名前を比較し、フォルダーとメタデータを確認することで、目的の項目を特定できます。似た名前の項目やアクセスできないファイルを、完全に一致した結果と取り違えずに済みます。

## 関連ガイド

- [ファイルを検索する](/files/search-files)
- [ファイルの種類で検索結果を絞り込む](/files/search-file-type)
