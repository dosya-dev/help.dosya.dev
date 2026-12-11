---
{
  "articleId": "hc-api-list-files",
  "locale": "ja",
  "revision": 2,
  "title": "REST APIでフォルダーとファイルを一覧表示",
  "summary": "読み取り可能なキーでGET /api/filesを呼び出し、ワークスペースまたはフォルダー内のページを順に取得します。アクセス、ロック、非表示コンテンツ、スコープに関する拒否への対処も説明します。",
  "category": "developers",
  "articleSlug": "api-list-files",
  "status": "published",
  "lastReviewed": "2026-12-11",
  "verification": "2026-10-14にコードを確認しました。apps/api/src/pages/api/files/index.ts、apps/api/src/lib/listing/folder-listing-core.ts、apps/api/src/lib/paging.ts、apps/api/src/lib/list-sort.ts、apps/api/src/lib/access/rest-scope.ts、apps/api/src/lib/access/rest-scope.unit.test.ts、apps/api/src/pages/api/files/index.homes.unit.test.ts、apps/api/src/pages/api/files/index.hidden-parent.unit.test.ts、apps/api/src/pages/api/files/index.folder-lock-ancestor.unit.test.tsで、クエリパラメーター、ページの範囲、応答フィールド、並べ替え、ワークスペースとフォルダーの制限、非表示およびロックされたフォルダーの動作、ロール権限、RESTスコープの強制を検証しました。ローカルリポジトリの証拠のみで、本番環境へのリクエストは行っていません。2026-10-22の例の修正：Pythonのページ分割例でDOSYA_WORKSPACE_IDをエクスポートし、APIリクエストなしで分離されたローカルシェル内での伝播を確認しました。",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "GET /api/files 一覧",
    "クラウドストレージ ファイル一覧 API",
    "REST API ファイル一覧",
    "ファイル ページ分割 API",
    "folder_id フォルダーID"
  ],
  "sourceRevision": 8,
  "sourceHash": "6c92d9f8cae89f38d41e9acf10ac28d88ef3aebe92379e349fbb7ca389e0f161"
}
---
`GET https://api.dosya.dev/api/files`を使って、ワークスペース内の1か所で表示可能なフォルダーとファイルを一覧表示します。リクエストはメタデータ、パンくずリスト、権限、ファイル一覧のページ情報を返します。ファイルの内容は返さず、共有リンクも作成しません。

## 認証情報とアクセスの要件

**プロトコル**で**REST API**を許可した**読み取り専用**、**バックアップ**、**フルアクセス**のいずれかのAPIキーを作成してください。連携から他のワークスペースを列挙させない場合は、対象のワークスペースに固定してください。フォルダーアンカー付きの通常のAPIキーはRESTで拒否されるため、このエンドポイントではフォルダーアンカーを設定せずワークスペースを固定してください。

キーは、そのキーを作成したアカウントのアクセス範囲を制限します。アカウントは引き続きワークスペースのメンバーである必要があり、そのロールには`access_files`が必要です。一覧を返す前に、フォルダーのアクセス制限、非表示フォルダーのルール、完全ロック、ワークスペースのメンバーシップが確認されます。

**アップロードのみ**キーでは、このGETエンドポイントを呼び出せません。拒否時には対象の操作が明示されます：`This credential's scope is 'upload' and cannot perform GET /api/files`。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-list-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-list-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-list-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-list-files-workflow-map-2026-10-14.webp" alt="ワークスペースIDと読み取り可能なキーから、ページ分割されたメタデータとアクセス範囲の確認までのRESTファイル一覧取得の流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>既知のワークスペースのルートを一覧表示し、ページを順に取得してから、制限されたコンテンツや非表示のコンテンツが応答に含まれないことを確認してください。<a class="workflow-map-full" href="/screenshots/api-list-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-list-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-list-files-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

シークレットを非公開で設定し、`GET /api/workspaces`から返されたワークスペースIDを使用してください：

```bash
read -r -s -p 'API key: ' DOSYA_API_KEY
printf '\n'
export DOSYA_API_KEY
export DOSYA_WORKSPACE_ID='ws_REPLACE_ME'

curl --fail-with-body --silent --show-error --get \
  'https://api.dosya.dev/api/files' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  --data-urlencode "workspace_id=$DOSYA_WORKSPACE_ID" \
  --data-urlencode 'page=1' \
  --data-urlencode 'per_page=100' \
  --data-urlencode 'sort=name' \
  --data-urlencode 'dir=asc' \
  -o files-page-1.json

python3 -m json.tool files-page-1.json
```

`workspace_id`は必須です。省略すると`workspace_id is required`が返されます。`folder_id`を指定しない場合、このルートはワークスペースのルートを一覧表示します。メンバーのアカウントがフォルダーに制限されている場合は、その制限されたルートを一覧表示します。

成功時のJSONには次が含まれます：

- `folders`：現在の場所にある子フォルダーのメタデータ。
- `files`：現在のページのファイルメタデータ。後続のファイルルートで使うIDを含みます。
- `breadcrumbs`：サブフォルダーを一覧表示する場合の、ルートから現在のフォルダーまでの名前。
- `workspace_id`と特定された`folder_id`。
- 呼び出し元の現在のロールとフォルダーの状態を示す`can_lock`、`can_hide`、`folder_view_only`。
- `pagination.page`、`per_page`、`total_files`、`total_pages`。

フォルダーとファイルは別々の配列です。`total_files`と`total_pages`はファイルのページを表し、子フォルダーの数ではありません。

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-12-11.webp"><img src="/screenshots/api-key-permission-2026-12-11.webp" alt="RESTでフォルダーとファイルのメタデータを一覧表示するのに適した読み取り専用を選択できるdosyaのAPIキー権限選択画面。" width="580" height="737" loading="lazy" decoding="async" /></a><figcaption>一覧表示には**読み取り専用**キーで十分です。同じ認証情報によるコンテンツのアップロード、移動、共有、削除も防げます。<a href="/screenshots/api-key-permission-2026-12-11.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## サブフォルダーの一覧表示と名前による絞り込み

既知のフォルダーIDを渡して、そのフォルダーの直下の項目を一覧表示します：

```bash
DOSYA_FOLDER_ID='fld_REPLACE_ME'
curl --fail-with-body --silent --show-error --get \
  'https://api.dosya.dev/api/files' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  --data-urlencode "workspace_id=$DOSYA_WORKSPACE_ID" \
  --data-urlencode "folder_id=$DOSYA_FOLDER_ID" \
  --data-urlencode 'q=invoice' \
  --data-urlencode 'page=1' \
  --data-urlencode 'per_page=100'
```

`q`は前後の空白が取り除かれ、大文字と小文字を区別せず名前と照合されます。特殊なワイルドカード文字は、生のSQLパターンではなく検索テキストとして扱われます。フォルダーに制限されたメンバーが、許可されたサブツリーの外にあるフォルダーを明示的に指定すると、HTTP 403と`This folder is outside the folder you're confined to`が返されます。

対応する並べ替えキーには`name`、`size`、`created`、`modified`、`taken`、`type`、`extension`、`version`、`uploader`、`region`、`origin`、`shares`、`comments`があります。キーを単独で指定し、`dir=asc`または`dir=desc`を併用してください。`newest`、`oldest`、`largest`、`smallest`などの従来の値も受け付けます。不明な並べ替え入力は新しい順にフォールバックします。

## ファイルのすべてのページを取得

標準の1ページあたりの件数は100です。`per_page`は**10–500**の範囲に収められ、`page`は1から始まります。返されたページが`pagination.total_pages`に達するまで続けてください：

```python
import json, os, urllib.parse, urllib.request

base = 'https://api.dosya.dev/api/files'
workspace = os.environ['DOSYA_WORKSPACE_ID']
key = os.environ['DOSYA_API_KEY']
page = 1

while True:
    query = urllib.parse.urlencode({
        'workspace_id': workspace,
        'page': page,
        'per_page': 500,
        'sort': 'name',
        'dir': 'asc',
    })
    req = urllib.request.Request(base + '?' + query,
        headers={'Authorization': 'Bearer ' + key})
    with urllib.request.urlopen(req) as response:
        body = json.load(response)
    for item in body['files']:
        print(item['id'], item['name'], item['size_bytes'])
    if page >= body['pagination']['total_pages']:
        break
    page += 1
```

オフセット方式では、ページを取得している間にファイルが変化する場合があります。安定したエクスポートのため、実行中は名前変更、アップロード、削除を同時に行わず、収集した行をファイルIDで重複排除してください。

## アクセスとロックの応答を解釈

| 応答 | 意味と次の操作 |
| --- | --- |
| **401**、`Not authenticated`または無効なキーを示すテキスト | 完全なBearerトークンを設定し直し、有効期限や取り消しを確認してください。 |
| **403**、`This API key is not permitted to use the api surface` | プロトコルの選択にREST APIを含むキーを作成してください。 |
| **403**、`Not a member of this workspace` | ワークスペースIDを確認し、メンバーシップを復元してください。キーでメンバーシップを付与することはできません。 |
| **403**、`You don't have access to the files page` | 現在のロールに`access_files`がありません。ワークスペースの管理者に変更を依頼してください。 |
| **403**と`error: "folder_locked"`、`lock_mode: "full_lock"` | 連携がロックされたフォルダーに対応している場合は、許可された手順でフォルダーのロックを解除し、現在の`ut`トークンを渡してください。 |
| **404**、`Folder not found` | このリクエスト元にとってフォルダーは存在しません。非表示フォルダーや非表示の親の配下にあるフォルダーも含まれます。この応答から非表示コンテンツを推測しないでください。 |

呼び出し元に非表示コンテンツを管理する権限がない場合、非表示のファイルとフォルダーは通常の結果から除外されます。`view_only`フォルダーは引き続き一覧表示でき、クライアントがダウンロード操作を抑制できるよう、応答に`folder_view_only: true`が設定されます。

## 期待される結果

各リクエストはHTTP 200とともに、指定した場所で認証情報の持ち主が表示できるフォルダーとファイルだけを返します。`pagination.total_pages`に従ってページを取得すると、ファイルの内容をダウンロードしたりワークスペースを変更したりせずに、アクセス可能なファイル一式を取得できます。

## 関連ガイド

- [REST APIを使い始める](/developers/rest-api-quickstart)
- [読み取り可能なAPIキーを選択](/developers/api-key-scopes)
- [APIエラーとページ分割への対応](/developers/api-errors-pagination)
