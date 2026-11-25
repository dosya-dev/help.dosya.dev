---
{
  "articleId": "hc-api-list-folder-children",
  "locale": "ja",
  "revision": 1,
  "title": "REST APIで直下の子フォルダーを一覧表示する",
  "summary": "1つの親の直下にある子フォルダーだけを一覧表示し、各フォルダーの行を解釈します。ファイルも必要な場合は別のファイル一覧エンドポイントを使用します。",
  "category": "developers",
  "articleSlug": "api-list-folder-children",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/api/src/pages/api/folders/children.ts、apps/api/src/lib/listing/folder-children-core.ts、apps/api/src/lib/repo/types.ts、apps/api/src/pages/api/folders/hidden-gate.routes.unit.test.tsと照らし合わせてローカルで確認しました。本番環境の状態：この変更後の実際の直下の子フォルダーの出力は再確認が必要です。",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "API 子フォルダー一覧",
    "REST API読み取りの手順",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "8cd12fb74f2196fc76a17287a4593b159205b7de9ffdbeabde5c9675ea3921cb"
}
---
子フォルダーのエンドポイントはフォルダーだけを返します。ツリーの1階層を遅延読み込みする場合に使用してください。呼び出し元がファイルも必要とする場合は、ファイル一覧エンドポイントを使用してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" alt="親フォルダーを選び、直下の子をリクエストし、has_childrenを展開に使い、ファイルの行が必要な場合はGET filesに切り替える4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>親フォルダーを選び、直下の子をリクエストし、has_childrenを展開に使い、ファイルの行が必要な場合はGET filesに切り替える4つのパネル。 <a class="workflow-map-full" href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-list-folder-children-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## エンドポイントの仕様

`GET /api/folders/children?workspace_id=wks_…&parent_id=fld_…`を呼び出してください。`parent_id`を省略するとルートフォルダーをリクエストします。応答は直下の子だけを含む`{ok:true,folders:[…]}`です。ページ分割はありません。

各行には`id`、`name`、`parent_id`、`file_count`、`has_children`が含まれます。内部の非表示状態の列はシリアライズ前に除外されます。

## 手順

1. RESTを許可し、フォルダーに固定されておらず、`access_files`を持つロールに属する**読み取り専用**または**フルアクセス**のキーを使用してください。
2. 信頼できるフォルダーの応答から既知の親IDを選ぶか、ワークスペースのルートを指定するためにパラメーターを省略してください。
3. `workspace_id`と必要に応じて`parent_id`を付けて子フォルダーをリクエストし、HTTP 200と`ok:true`を確認してください。
4. 返されたすべての行の`parent_id`がリクエストと一致することを確認し、画面で展開を提供するかどうかを`has_children`で判断してください。
5. `file_count`はフォルダー行のメタデータとして扱ってください。この応答にはファイルオブジェクトや継続フィールドは含まれません。
6. ファイルが必要な場合は`GET /api/files?workspace_id=wks_…&folder_id=fld_…`を呼び出し、別の`folders`、`files`、ページ分割データを照合してください。

## アクセスとプライバシーの動作

`workspace_id`が存在しない場合は`workspace_id is required`が返ります。メンバーでない場合は`Not a member`が返ります。このリクエスト元に非表示の親には404 `Folder not found`が返り、制限されたメンバーのフォルダー範囲外の親には`This folder is outside the folder you're confined to`が返ります。

フォルダーに範囲を制限されたメンバーが`parent_id`を省略すると、そのメンバーの固定先が一覧のルートになります。これはAPIキーのフォルダー固定先とは異なります。固定された通常の認証情報はRESTでは拒否されるため、WebDAVまたはS3を使用してください。

このエンドポイントは子孫を再帰的に返しません。返されたIDの`has_children`の値が真の場合に、再度呼び出してください。

## 期待される結果

本文には選択した親の直下にある表示可能なフォルダーだけが含まれます。ファイルの取得、ファイルのページ分割、さらに深い階層の展開には、それぞれ明示的なリクエストが必要です。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="直下の子フォルダー一覧の参考画面：APIキーの取得とSDKドキュメントへのリンクがあるdosyaのREST API概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>REST APIの概要には、直下の子フォルダーをリクエストする前に使う認証情報とSDKの入口があります。 <a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 関連ガイド

- [APIでファイルを一覧表示する](/developers/api-list-files)
- [APIエラーに対処する](/developers/api-errors-pagination)
