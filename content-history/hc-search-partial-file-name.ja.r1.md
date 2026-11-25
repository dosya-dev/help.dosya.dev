---
{
  "articleId": "hc-search-partial-file-name",
  "locale": "ja",
  "revision": 1,
  "title": "ファイル名の一部からファイルを探す",
  "summary": "変わりにくいファイル名の一部で検索し、大文字と小文字を区別しない部分一致や、ヘッダーで検索する際の2文字以上という条件を確認してから、メタデータで候補を絞り込みます。",
  "category": "files",
  "articleSlug": "search-partial-file-name",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/layout/global-search.tsx、apps/web/src/pages/search.tsx、apps/api/src/lib/listing/file-search-core.ts、apps/web/src/lib/search/match.tsのローカルコードを確認しました。本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "ファイル名の一部で検索",
    "ファイルの詳細検索",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "879ba0b01efd49067ef18fe606d8c24b294eb591f87c46ba847fab083dc9411e"
}
---
プロジェクトコード、珍しい名詞、日付の一部など、ファイル名の中で変わりにくい部分を使ってください。dosyaはワイルドカード文字を使わずに、名前のどの位置にある文字列でも一致するファイルを探せます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" alt="ファイル名の一部による検索手順。特徴的な文字列を選び、2文字以上入力してFilesに絞り込み、候補のメタデータを比較して保存先フォルダーを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ファイル名の一部による検索手順。特徴的な文字列を選び、2文字以上入力してFilesに絞り込み、候補のメタデータを比較して保存先フォルダーを確認します。<a class="workflow-map-full" href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-partial-file-name-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

ヘッダーのファイル検索では、前後の空白を除いた検索語が2文字以上になると、さらに250 ms待ってから結果をリクエストします。一致判定は大文字と小文字を区別しないSQLの部分文字列検索です。パーセント記号やアンダースコアはエスケープされ、ワイルドカードではなく文字として扱われます。

## 手順

1. ファイル名の一部を検索する前に、使用中のワークスペースを確認し、2文字以上の特徴的な文字列を選びます。
2. はっきり覚えていない一時的な競合の接尾辞を除いて、ファイル名の一部を入力します。
3. 検索結果の**ファイル**グループを選ぶか、コンパクトメニューに表示しきれない場合は検索結果の全画面を開きます。
4. 拡張子が分かっている場合にのみ、先頭または末尾に`ext:_type_`を追加します。
5. 検索候補のファイル名、サイズ、アップロードした人、作成日時を比較します。
6. 選択したファイルを変更または共有する前に、保存先フォルダーとビューアーの詳細を開いて確認します。

ヘッダーで1文字だけ検索しても、ファイルのエンドポイントは呼び出されません。ただし、固定のナビゲーション候補は表示される場合があります。コンパクトメニューにはファイルが最大5件、フォルダーが最大3件表示されます。この上限により候補が表示されない場合は、検索結果の全画面を使ってください。

## 完了後の状態

名前の一部による検索で関連性の高い少数の候補が表示され、ファイル名の一部だけでなく、フォルダーやメタデータからも目的のファイルを確認できます。

## 関連ガイド

- [ファイルを検索する](/files/search-files)
- [ファイルの種類で検索結果を絞り込む](/files/search-file-type)
