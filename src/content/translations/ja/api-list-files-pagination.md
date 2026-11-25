---
{
  "articleId": "hc-api-list-files-pagination",
  "locale": "ja",
  "revision": 1,
  "title": "REST APIのファイル一覧をページごとに取得する",
  "summary": "RESTファイル一覧の1ページ目からtotal_pagesまで番号順に処理し、ページサイズの10〜500の制限を守り、変更中の重複処理を防ぎます。",
  "category": "developers",
  "articleSlug": "api-list-files-pagination",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/api/src/pages/api/files/index.ts、apps/api/src/lib/paging.ts、apps/api/src/lib/listing/folder-listing-core.ts、src/pages/developer/api.astroと照らし合わせてローカルで確認しました。本番環境の状態：書き直し後の実際の番号付きページの応答はまだ取得していません。",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "APIファイル一覧 ページ分割",
    "REST API読み取りの手順",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "722da09bba46cefd9876ca24d82b2c08bd50888cf0bf0f086459b594e6eaffbc"
}
---
ファイル一覧は番号付きのオフセットページを使用します。`GET /api/files`から保存する継続トークン、カーソル、次ページの値はありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" alt="一覧のクエリを固定し、番号によるページ分割のメタデータを読み、total_pagesまでページを進め、処理後に一意のファイルIDを照合する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>一覧のクエリを固定し、番号によるページ分割のメタデータを読み、total_pagesまでページを進め、処理後に一意のファイルIDを照合する4つのパネル。 <a class="workflow-map-full" href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-pagination-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## リクエストと応答

`GET /api/files?workspace_id=wks_…&folder_id=fld_…&page=1&per_page=100`を呼び出してください。ワークスペースのルートには`folder_id`を省略します。`page`の初期値は1、`per_page`の初期値は100で、10〜500の範囲に制限されます。ページ番号の上限は10,000,000です。小数は切り捨てられ、不正な値には安全な既定値が使用されます。

応答には`folders`、ページ分割された`files`、`breadcrumbs`、解決された`workspace_id`と`folder_id`、`can_lock`、`can_hide`、`folder_view_only`、`pagination`が含まれます。

## 手順

1. 走査中のワークスペース、フォルダー、フィルター、検索、並べ替えを固定し、10〜500の`per_page`を選択してください。
2. `page=1`をリクエストして`ok:true`を確認し、`pagination.page`、`per_page`、`total_files`、`total_pages`を記録してください。
3. `files`の各要素を安定した`id`で処理してください。`folders`配列はファイルのページ件数には含めず、フォルダーの情報として扱ってください。
4. ページ番号を増やし、返されたページが`pagination.total_pages`と等しくなるまで同じクエリを繰り返してください。
5. 1つの安定したエクスポートが必要な場合は、ファイルIDの重複を除き、並行するアップロード、移動、削除を避けてください。
6. 処理済みの一意のIDの数を表示可能な結果と照合し、403、404、429、503によるページの失敗を復旧のために保持してください。

## ページ分割の詳細

`pagination.total_files`はフォルダーではなくファイルを数えます。`total_pages`は一致するファイルがなくても1以上です。これはlimit/offset方式のページ分割なので、処理中の変更によって行がページ間で移動することがあります。IDによる重複排除は二重処理を防ぎますが、過去のスナップショットを再現することはできません。

このエンドポイントは応答のETagに対応しています。シリアライズされた一覧に変更がない場合、条件付きリクエストはHTTP 304を返すことがあります。

RESTが有効な**読み取り専用**または**フルアクセス**のキーと、`access_files`を持つロールを使用してください。アップロード専用は`This credential's scope is 'upload' and cannot perform GET /api/files`で拒否されます。フォルダーに固定されたキーはこのRESTルートを使用できません。

## 期待される結果

クライアントは1ページ目から`total_pages`までを処理し、選択したクエリで表示可能な各ファイルIDを1回ずつ処理します。APIが返さない継続フィールドを待つことはありません。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="「REST APIのファイル一覧をページごとに取得する」の参考画面：Get API KeyとView SDKsへのリンクがあるdosyaのREST API概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「REST APIのファイル一覧をページごとに取得する」の参考画面：Get API KeyとView SDKsへのリンクがあるdosyaのREST API概要ページ。 <a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 関連ガイド

- [APIでファイルを一覧表示する](/developers/api-list-files)
- [APIエラーに対処する](/developers/api-errors-pagination)
