---
{
  "articleId": "hc-rest-api-connect",
  "locale": "ja",
  "revision": 1,
  "title": "クラウドストレージREST APIクイックスタート",
  "summary": "読み取り専用RESTキーを作成し、curlでワークスペースとファイルを一覧表示して、保存データを変更せずに認証、アクセス、再試行のレスポンスを調べます。",
  "category": "developers",
  "articleSlug": "rest-api-quickstart",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14に実装を確認しました。確認先：src/pages/developer/api.astro；apps/api/src/middleware.ts；apps/api/src/lib/api-key-auth.ts；apps/api/src/lib/api-key-auth.unit.test.ts；apps/api/src/lib/api-key-limits.ts；apps/api/src/pages/api/me/api-keys/index.ts；apps/api/src/lib/auth-guards.ts；apps/api/src/lib/access/rest-scope.ts；apps/api/src/lib/access/conditions.ts；apps/api/src/pages/api/workspaces/index.ts；apps/api/src/pages/api/files/index.ts；apps/api/src/lib/paging.ts；apps/web/src/components/api-keys/create-key-dialog.tsx；apps/api/src/pages/api/files/[id]/download-url.ts；apps/api/src/lib/listing/folder-listing-core.ts；apps/api/src/lib/access/rest-scope.unit.test.ts；apps/api/src/pages/api/me/api-keys/index.refusal.unit.test.ts。リポジトリの仕様とテストをローカルで確認し、本番環境のリクエストや認証情報は使用していません。",
  "related": [
    "hc-api-key",
    "hc-api-key-scopes",
    "hc-api-key-revoke"
  ],
  "keywords": [
    "REST API 利用",
    "API クイックスタート",
    "Bearer トークン",
    "API連携",
    "HTTPリクエスト",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "d1335b2d00671adbbbec3fd70b8ed44cf95ba1d9205a82c68bd197fc4edcd1ea"
}
---
`https://api.dosya.dev/api`のクラウドストレージREST APIでワークスペースを一覧表示し、対象を選んでそのファイルを読み取ります。このクイックスタートでは保存済みファイルを変更せず、認証済みの読み取りリクエストを行います。APIは`/api`を使用します。`/v1`や`/v2`を追加しないでください。

## テスト用の認証情報を作成する

1. [プロフィール → APIキー](https://app.dosya.dev/profile/api)にサインインし、**API：APIキーを作成**を選択してください。
2. **用途**に分かりやすい名前を入力し、**何ができますか？**で**読み取り専用**を選択してください。
3. **制限と有効期限**を展開してください。**プロトコル**で**選択したもののみ**を選び、**REST API**を選択してください。この連携を1つのワークスペースに限定する場合は対象の**ワークスペース**を選択してください。通常のフォルダーに制限されたキーはRESTで拒否されるため、**フォルダー**は設定しないでください。
4. **30日後に有効期限切れ**を選んで概要を確認し、**キーを生成**を選択してください。**「キー名」の準備ができました。**ダイアログから**完了**を選択する前に完全な`dos_`トークンをコピーしてください。その後はキー一覧から確認できません。

無料アカウントはAPIキーを3個まで保持できます。他のプランのアカウント全体の上限は20個です。期限切れの既存キーもこの合計に含まれます。キーの権限はアカウントのアクセスを制限するもので、持っていないワークスペースのメンバーシップやロール権限を付与するものではありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rest-api-quickstart-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" alt="小さな連携をREST APIに接続する手順。シークレットを環境変数またはシークレットマネージャーに保存し、拒否されると分かっている操作を1つテストしてから使い捨てキーを失効させます。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>小さな連携をREST APIに接続する手順。シークレットを環境変数またはシークレットマネージャーに保存し、拒否されると分かっている操作を1つテストしてから使い捨てキーを失効させます。<a class="workflow-map-full" href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" data-light-href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/rest-api-quickstart-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順：最初のリクエストを送る

例を実行するにはシェル、curl、Python 3が必要です。`DOSYA_API_KEY`はシークレットマネージャーまたは対話式の入力で設定し、保存するコマンド内で変数を実際のトークンに置き換えないでください。Bashでの対話式入力例を示します。

```bash
read -r -s -p 'API key: ' DOSYA_API_KEY
printf '\n'
export DOSYA_API_KEY
curl --fail-with-body --silent --show-error \
  'https://api.dosya.dev/api/workspaces' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  -o workspaces.json
python3 -c 'import json; d=json.load(open("workspaces.json")); print([(w["id"],w["name"]) for w in d["workspaces"]])'
```

成功したリクエストは`ok: true`と`workspaces`配列を含むHTTP **200**を返します。表示名ではなく返されたワークスペースIDを使用してください。ワークスペースに限定されたキーから見えるのはそのワークスペースだけです。空の配列はアカウント全体にワークスペースがない証拠ではありません。キーの範囲と現在のメンバーシップを確認してください。

1つのワークスペースのルートフォルダーからファイルを読み取ります。

```bash
DOSYA_WORKSPACE_ID='REPLACE_WITH_RETURNED_WORKSPACE_ID'
curl --fail-with-body --silent --show-error --get \
  'https://api.dosya.dev/api/files' \
  -H "Authorization: Bearer $DOSYA_API_KEY" \
  --data-urlencode "workspace_id=$DOSYA_WORKSPACE_ID" \
  --data-urlencode 'page=1' --data-urlencode 'per_page=100' \
  -o files.json
python3 -m json.tool files.json
```

ファイル一覧は既定で各ページ100項目で、`per_page`は10〜500を受け付けます。既知のサブフォルダーを一覧するには`folder_id`を指定してください。ここで返されるファイルIDはメタデータとダウンロードのルートで使う値です。ワークスペースのロールにはファイルページへのアクセスが必要です。非表示のコンテンツやフォルダーの制限によって一覧が絞られる場合があります。

## 書き込みを追加する前に失敗を確認する

| レスポンス | 対応 |
| --- | --- |
| **401**、`Invalid or expired API key` | 完全なトークンを使い、有効期限と失効を確認し、正確な`Authorization: Bearer …`ヘッダーを維持してください。 |
| **403**、`This API key is not permitted to use the api surface` | 認証情報のプロトコル選択にREST APIを含めてください。 |
| **403**、`This API key is anchored at a folder and can only be used over WebDAV or the S3 gateway` | フォルダー制限のない、ワークスペースに限定したRESTキーを生成してください。 |
| **403**、`This API key is restricted to specific source addresses` | 許可されたアドレスから送信してください。転送ヘッダーを偽装しないでください。 |
| **403**、`This API key is being used outside its allowed hours` | 選択したタイムゾーン、曜日、週間の時間帯を確認してください。 |
| `Retry-After`を伴う**429** | 指定された秒数を待ち、連続して再試行せず同時リクエストを減らしてください。 |
| **503**、`Service temporarily unavailable` | 認証情報を維持し、レスポンスの5秒の待機後に再試行してください。この認証情報の検索失敗はキーの交換理由にはなりません。 |

認証後、キーのリクエスト数を消費する前にプロトコル、アドレス・時間、フォルダー制限、権限、ワークスペース限定が確認されます。**読み取り専用**キーでは一覧表示とダウンロードができますが、書き込みは権限、メソッド、パスを示すメッセージとともに拒否されます。フルアクセスキーを使い、大切なデータに対してこの境界をテストしないでください。

HTTPステータスとJSONの`error`で失敗を特定します。多くのJSONレスポンスには`ok`がありますが、ダウンロードURLエンドポイントは`url`、`size`、`name`、`region`を返し、`ok`項目は含みません。共通の形式を決めつけず、実際のレスポンスを確認してください。認可ヘッダーを隠したうえでステータス、エラー、提供されたリクエスト識別子を保持してください。

## 期待される結果と安全なテスト後の処理

返されたワークスペースIDとファイル名をサインイン済みアプリと比較してください。一覧表示はアップロード、削除、共有リンクの作成を行わず、このリクエストによって受信者にファイルが送られることもありません。保持が許可されたメタデータだけを保存してください。

テストが終わったら**プロフィール → API（APIキー）**に戻り、テストキーを展開して**招待を取り消す**を選択し、もう一度**招待を取り消す**で確定してください。失効は元に戻せず、その認証情報を使用する連携は認証できなくなります。キーの作成、一覧表示、IDによる削除にはサインイン済みセッションが必要なため、Bearerキーで別のキーを発行・管理することはできません。本番環境では読み取り、アップロード、管理の作業ごとに別の認証情報を使用し、書き込みの結果が不明な場合は再実行前に確認してください。

## 関連ガイド

- [APIキーを作成・管理する](/developers/api-key)
- [ファイルをアップロードしマルチパート転送を再開する](/developers/api-upload-file)
- [一時的な署名付きURLでダウンロードする](/developers/api-download-file)
- [Webhook受信先を登録・検証する](/developers/webhook-create)
