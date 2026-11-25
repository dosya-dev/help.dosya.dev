---
{
  "articleId": "hc-api-folder-operations",
  "locale": "ja",
  "revision": 1,
  "title": "REST APIでフォルダーを作成・移動",
  "summary": "指定のRESTエンドポイントでフォルダーを作成、名前変更、移動します。名前を保持し、ツリーの競合を避けながら、最終的な親フォルダーを確認します。",
  "category": "developers",
  "articleSlug": "api-folder-operations",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/api/src/pages/api/folders/index.ts、apps/api/src/pages/api/folders/[id]/rename.ts、apps/api/src/pages/api/folders/[id]/move.ts、apps/api/src/lib/entity-name.ts、apps/api/src/pages/api/folders/[id]/move.conflict.unit.test.tsを照合してローカルで確認しました。本番環境の状態：改訂された作成、名前変更、移動の手順は実環境での検証を待っています。",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "API フォルダー操作",
    "REST API ファイル操作",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "57e7793c2962170f754cfe3e2f1bd12ff301a8f51d988d728a62add1dbbe8b67"
}
---
dosyaにはフォルダーの作成、名前変更、移動用に別々のルートがあります。移動時に最終的な名前への変更も同時に行うことで、移動先で一時的に名前が衝突するのを避けられます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-folder-operations-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-folder-operations-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" alt="元のフォルダーの作成、名前変更、移動と名前変更の同時実行、最終的な親フォルダーの下で同じIDを確認する流れを4つのパネルで示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>元のフォルダーの作成、名前変更、移動と名前変更の同時実行、最終的な親フォルダーの下で同じIDを確認する流れを4つのパネルで示しています。<a class="workflow-map-full" href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-folder-operations-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-folder-operations-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 権限と名前

RESTを有効にした**フルアクセス**の認証情報を使用してください。作成にはロール権限の`create_folders`、名前変更と移動には`rename_folders`、一覧による確認には`access_files`が必要です。ワークスペースの固定は利用できますが、APIキーのフォルダーアンカーはRESTでは利用できません。

作成するパスは複数のセグメントを含めて500文字までです。名前変更や移動時の名前は単一セグメントで、最大100文字です。

## 手順

1. `POST /api/folders`で使い捨ての元フォルダーを作成し、返された末端のIDと元の`parent_id`を保持してください。
2. `PUT /api/folders/:id/rename`で`{ "name":"Quarterly archive" }`を使って名前を変更し、`{ "ok":true,"name":"Quarterly archive" }`を確認してください。
3. 元フォルダーのサブツリーの外にあり、最終的な名前の項目がまだ存在しない、表示可能な移動先フォルダーを選択してください。
4. `PUT /api/folders/:id/move`と`{ "parent_id":"fld_destination","name":"Published archive" }`を使って移動してください。ワークスペースのルートへ移動するにはnullを使用します。
5. 移動の応答に元の名前ではなく、同時に名前を変更した場合も、その最終的な`name`が返されることを確認してください。
6. 移動先の直下の項目を一覧表示し、フォルダーIDが1件だけ表示され、元の親フォルダーの一覧には含まれなくなったことを確認してください。

## 対応が必要な拒否

移動先に自分自身を指定すると`Cannot move a folder into itself`、子孫を指定すると`Cannot move a folder into its own subfolder`が返されます。移動先が存在しないか非表示の場合は`Destination folder not found`、現在のロールに操作権限がない場合は`You don't have permission to move folders`が返されます。

変更のない移動には`Folder is already here`が返されます。移動先で名前が衝突した場合は、HTTP 409と`A folder with this name already exists in the target folder`が返されます。ロックされたバックアップツリーでは名前変更や移動は拒否されます。呼び出し元が明示的に同意していない限り、これらの応答を受けて別の名前を自動的に付けないでください。

移動と名前変更の確定により共有ツリーが変更され、影響を受ける一覧が無効になります。別の許可された操作で元に戻せますが、クライアントからは新しいパスがすぐに見えます。

## 期待される結果

フォルダーは同じIDを保持し、移動の応答には最終的な名前が返されます。移動先の一覧には新しい親子関係が表示され、元の場所に重複は残りません。

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-10-10.webp"><img src="/screenshots/api-key-permission-2026-10-10.webp" alt="「REST APIでフォルダーを作成・移動」の参考画面。連携に付与するアクセス権限を選ぶdosyaのAPIキー権限選択画面。" width="582" height="666" loading="lazy" decoding="async" /></a><figcaption>「REST APIでフォルダーを作成・移動」の参考画面。連携に付与するアクセス権限を選ぶdosyaのAPIキー権限選択画面。<a href="/screenshots/api-key-permission-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 関連ガイド

- [REST APIクイックスタート](/developers/rest-api-quickstart)
- [APIキーのスコープ](/developers/api-key-scopes)
