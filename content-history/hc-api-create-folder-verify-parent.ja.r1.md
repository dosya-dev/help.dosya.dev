---
{
  "articleId": "hc-api-create-folder-verify-parent",
  "locale": "ja",
  "revision": 1,
  "title": "APIでフォルダーを作成して親を確認する",
  "summary": "REST APIでフォルダーを1件作成し、再利用されたパスの各部分を正しく解釈して、返された子フォルダーが意図した親の直下にあることを確認します。",
  "category": "developers",
  "articleSlug": "api-create-folder-verify-parent",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/api/src/pages/api/folders/index.ts、apps/api/src/pages/api/folders/children.ts、apps/api/src/lib/listing/folder-children-core.ts、apps/api/src/pages/api/folders/index.create-gated.unit.test.tsをもとにローカルで確認しました。改訂した親フォルダーの確認手順は本番環境でまだ確認していません。",
  "related": [
    "hc-api-folder-operations",
    "hc-rest-api-connect"
  ],
  "keywords": [
    "API フォルダー作成 親の確認",
    "REST API変更操作の安全対策",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "ebf9363cdb9bcaa1678d0fef6fcaee6f529478530841433f04c82f9c2b890b32"
}
---
フォルダーの作成では、単一の名前または階層化されたパスを指定できます。レスポンスでは、存在する末尾フォルダーと、このリクエストで実際に追加されたパスの各部分を区別します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" alt="親IDの選択、一意のフォルダー名の送信、201の末尾フォルダーとcreated_countの確認、直接の子のレスポンスでのIDの照合を4つのパネルで示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>親IDの選択、一意のフォルダー名の送信、201の末尾フォルダーとcreated_countの確認、直接の子のレスポンスでのIDの照合を図で示しています。 <a class="workflow-map-full" href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-create-folder-verify-parent-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## アクセスの要件

**REST API**を利用できる**フルアクセス**キーを使用してください。同じ認証情報で作成と読み取りができます。**アップロードのみ**は作成ルートを呼び出せますが、確認用のGETは実行できません。キーの対象をワークスペースに限定できますが、フォルダーアンカーを追加するとRESTは使用できません。

変更には`create_folders`、子フォルダーの一覧表示には`access_files`がメンバーのロールに必要です。

## 手順

1. 表示できる親フォルダーを選び、`fld_…`識別子をコピーしてください。ワークスペースのルートに作成する場合は`parent_id`を省略します。
2. 期待される`created_count`を明確にするため、100文字以内の一意な1階層のテスト名を選んでください。
3. `POST /api/folders`を`{ "workspace_id":"wks_…", "parent_id":"fld_…", "name":"API verification" }`とともに送信してください。
4. HTTP 201を確認し、レスポンスの`folder.id`、`folder.parent_id`、`created_count`、`created_folders`配列を記録してください。
5. `GET /api/folders/children?workspace_id=wks_…&parent_id=fld_…`を呼び出してください。選択した親がワークスペースのルートの場合に限り`parent_id`を省略します。
6. 返されたフォルダーのうちIDが`folder.id`と一致するものがちょうど1件あることを確認し、名前と親を照合してからテストフォルダーを残すかゴミ箱に移動してください。

## パスの動作

作成ルートはパスを`/`と`\`の両方で分割するため、`Reports/2026/October`で複数階層を1回のリクエストで作成できます。パス全体は500文字以内、各部分は100文字以内です。既存の部分は再利用されます。再試行が成功して`created_count:0`が返る場合や、既存部分を含むパスで作成数が部分の数より少なくなる場合があります。

201の本文には末尾フォルダーが`folder:{id,name,parent_id,workspace_id}`として含まれます。`created_folders`にはそのリクエストで追加された行のみが含まれます。作成するとワークスペースのツリーはすぐに変わります。後でテストを削除するには別の変更操作が必要です。

## 期待される結果

作成レスポンスの末尾フォルダーの識別子が、指定した親の直下の子フォルダーとして表示されます。一意の1階層のテストでは`created_count:1`と、`created_folders`内の1件の項目が返ります。

## トラブルシューティング

`workspace_id is required`または`Folder name is required`は本文が不完全であることを示します。メンバーシップやロールの問題は`Not a member of this workspace`または`You don't have permission to create folders`と表示されます。存在しない親フォルダーやロックされた親フォルダーでは`Parent folder not found`または構造化された`folder_locked`レスポンスが返ります。競合により409 `A folder named "<part>" already exists here`が発生する場合は、親の一覧を取得してから再試行を判断してください。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="APIキーの取得やSDKの表示につながるリンクがあるdosya REST APIの概要画面です。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>APIキーの取得やSDKの表示につながるリンクがあるdosya REST APIの概要画面です。 <a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 関連ガイド

- [フォルダー操作を使用する](/developers/api-folder-operations)
- [REST APIクイックスタート](/developers/rest-api-quickstart)
