---
{
  "articleId": "hc-search-distinguish-same-name",
  "locale": "ja",
  "revision": 1,
  "title": "同じ名前のファイルを見分ける",
  "summary": "同名の検索結果をワークスペース、格納先フォルダー、容量、アップロードした人、日付、バージョンで見分け、目的のファイルを変更します。",
  "category": "files",
  "articleSlug": "search-distinguish-same-name",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/search.tsx、apps/web/src/components/layout/global-search.tsx、apps/web/src/components/file-viewer.tsx、apps/api/src/lib/listing/file-search-core.tsのコードをローカルで確認しました。本番環境での動作は試していません。この改訂版は公開待ちです。",
  "related": [
    "hc-search-files",
    "hc-search-file-type"
  ],
  "keywords": [
    "検索 同名ファイルの見分け方",
    "ファイルの詳細検索",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "938d65b99bcd8075d529f6fa759e9fc5095f7ed37002ebd1e172acd6dfd21c57"
}
---
dosyaでは異なるフォルダーに同じ名前のファイルを保存できます。検索結果には完全なパスが表示されないため、まず結果のメタデータを比較し、次に格納先フォルダーまたはビューアーの詳細を開いて確認します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" alt="目的のワークスペースで完全な名前を検索し、候補の各フォルダーを確認してフォルダーとバージョンの情報を照合し、確認済みのファイルだけを操作する手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>目的のワークスペースで完全な名前を検索し、候補の各フォルダーを確認してください。フォルダーとバージョンの情報を照合し、確認したファイルだけを操作します。 <a class="workflow-map-full" href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-light-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/search-distinguish-same-name-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

検索結果ページにはファイルの容量、アップロードした人、作成日時が表示されます。ファイルの結果を選ぶと、そのファイルを含むフォルダーに移動します。コンパクトなヘッダー検索には容量とアップロードした人が表示され、メニューに表示できるファイルは最大5行です。候補がそれを超える場合は検索結果ページを使ってください。

## 手順

1. 同名ファイルを検索する前に、現在のワークスペースを確認し、拡張子を含む完全なファイル名を入力してください。
2. 結果ページで、同名のファイル行すべての容量、アップロードした人、作成日時を比較してください。
3. 候補を1つ開いてそのファイルを含むフォルダーに移動し、フォルダーの**パンくずリスト**を確認してください。
4. ファイルビューアーを開き、表示されている場合は現在のバージョン、容量、保存リージョン、アップロードした人、日時を確認してください。
5. フォルダーとバージョンの情報が使いたいファイルと一致するまで、残りの候補でも繰り返してください。
6. ビューアーとパンくずリストで正しいファイルを確認してから、**名前を変更**、**移動**、**共有**、**復元**、または**削除**を使ってください。

検索では名前の部分一致が使われるため、完全に一致したように見えても、似た名前の結果が含まれることがあります。検索結果の行には、すべての画面で共通したオーナーや完全なパスのラベルはなく、ファイル識別子も通常は一覧に表示されません。格納先フォルダーとビューアーの詳細を決め手として確認してください。

## 期待される結果

選んだファイルは、重複する名前だけでなく、ワークスペース、格納先フォルダー、メタデータ、バージョンによって特定されます。他の同名ファイルは変更されません。

## 関連ガイド

- [ファイルを検索する](/files/search-files)
- [ファイルの種類で検索結果を絞り込む](/files/search-file-type)
