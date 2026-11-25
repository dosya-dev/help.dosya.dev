---
{
  "articleId": "hc-s3-permissions",
  "locale": "ja",
  "revision": 1,
  "title": "S3認証情報を制限してアクセスを確認する",
  "summary": "S3認証情報を権限、プロトコル、ワークスペース、フォルダー、アドレス、時間帯、使用量で制限し、許可される操作と拒否されるオブジェクト操作を確認します。",
  "category": "developers",
  "articleSlug": "s3-permissions",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に実装をレビューしました。APIキーの制御、S3認証情報の作成、ロールによる制限、固定先、スコープエラー、エンドポイント設定、リクエスト制限をapps/web/src/components/api-keys/create-key-dialog.tsx、apps/web/src/components/api-keys/api-keys-section.tsx、apps/web/src/lib/api-keys.ts、apps/web/src/pages/integrations/s3.tsx、apps/web/src/lib/integrations.ts、apps/api/src/pages/api/me/api-keys/s3-credentials.ts、apps/api/src/pages/s3/[...path].ts、apps/api/src/lib/s3/auth.ts、apps/api/src/lib/s3/operations/list-objects.ts、apps/api/src/lib/s3/operations/get-object.ts、apps/api/src/lib/s3/operations/put-object.ts、apps/api/src/lib/s3/operations/delete-object.ts、apps/api/src/lib/s3/operations/scope.upload-cannot-read.unit.test.tsで確認しました。ローカルリポジトリの根拠のみで、本番リクエストは実行していません。2026-10-22にapps/api/src/pages/s3/[...path].ts、apps/api/src/lib/rate-limit.ts、apps/api/src/lib/usage/enforce.ts、apps/api/src/pages/s3/[...path].byte-metering.unit.test.tsと照合し、限定的な修正を確認しました。XMLの使用量拒否と別のJSONリクエスト制限を区別し、ゲートウェイの確認順序を修正して、拒否理由に応じた再試行の案内にしました。既存の全記事レビュー日とキャプチャーの対象範囲は変わりません。リモートリクエストは実行していません。",
  "related": [
    "hc-s3-connect",
    "hc-api-key-scopes",
    "hc-api-key-folder"
  ],
  "keywords": [
    "S3 権限",
    "S3 AccessDenied エラー",
    "フォルダーに制限したS3キー",
    "S3 読み取り専用キー",
    "最小権限 S3認証情報"
  ],
  "sourceRevision": 7,
  "sourceHash": "aad2335dd6f30fedb2647875305c7ecf21f90ebc78760b5369779e0d3e0db641"
}
---
S3リクエストは、認証情報とワークスペースに設定されたすべての制限を通過する必要があります。APIキーの権限は操作を制限し、**プロトコル**でS3ゲートウェイを許可する必要があります。ワークスペースとフォルダーの設定は場所を制限し、実行者の現在のワークスペースロールによってアクセスがさらに制限される場合があります。認証情報を作成できても、その後のロールやメンバー資格の変更より優先されることはありません。

## 手順

dosyaではS3用に3種類のAPIキー権限を選べます。

| 権限 | 想定されるS3の用途 | 意図的に拒否される操作 |
| --- | --- | --- |
| **読み取り専用** | バケットとオブジェクトの一覧表示、メタデータの確認、オブジェクトのダウンロード。 | アップロードでは`API key scope 'read' cannot upload files`が返ります。削除とコピーにもフルアクセスが必要です。 |
| **アップロードのみ** | 保存済みの内容を公開せずに新しいオブジェクトを追加。 | 一覧取得では`API key scope 'upload' cannot list files`、読み取りでは`API key scope 'upload' cannot download files`が返ります。 |
| **フルアクセス** | ロールでも許可される場合に、対応クライアントの操作で読み取り、アップロード、コピー、移動、削除。 | ロール権限、ロック、固定先、使用量制限、ワークスペースポリシーは引き続き適用されます。 |

S3オブジェクトを削除すると、dosyaのファイルはゴミ箱に移動し、204が返ります。ストレージは直ちに解放されません。キーには**フルアクセス**、ロールにはそのオブジェクトに対する`delete_own_files`または`delete_any_file`が必要です。ゴミ箱から復元できる場合でも、`aws s3 rm`は破壊的な操作として扱ってください。

## 範囲を絞ったキーを作成する

1. [プロフィール → APIキー](https://app.dosya.dev/profile/api)にサインインし、**API：APIキーを作成**を選択してください。
2. **用途**にクライアントを識別するラベルを入力し、**何ができますか？**で**読み取り専用**、**アップロードのみ**、**フルアクセス**のいずれかを選択してください。
3. **制限と有効期限**を展開し、**アクセス範囲はどこまでですか？**を開いてください。
4. **プロトコル**で**選択したもののみ**を選び、**「S3」ゲートウェイ**をオンにしてください。S3をオフのままにすると、認証情報の有効化時に**許可されていません**が表示され、ゲートウェイは`This API key is not permitted to use the S3 gateway`を返します。
5. 正確な**ワークスペース**を選択してください。クライアントからそのフォルダーと配下だけを参照できるようにするには**フォルダー**を選択してください。固定されたキーでは、選択したフォルダーがS3のルートになります。
6. クライアントの要件が一定している場合は、**許可するIP範囲**、**毎週指定した曜日と時間帯のみ**、または**どれくらい利用できますか？**の制限を追加してください。使用量欄が空の場合はキーに明示的な制限はありませんが、プランとロールの上限は適用される場合があります。
7. 有効期限を選び、キーを説明する文章を確認して**キーを生成**を選択してください。一度だけ表示される`dos_`の値を保存してください。
8. 新しいキーを展開し、**S3認証情報**の横の**有効化**を選択して、表示された`access_key_id`と`secret_access_key`の両方を保存してください。シークレットは後から取得できません。

S3認証情報はキーのスコープ、アクセス範囲、接続元の条件、有効期限、使用量制限を引き継ぎます。認証情報がすでにある場合、有効化では`S3 credentials already exist for this API key. Delete and recreate to regenerate.`が返ります。作成後のAPIキーは編集できません。**重複した設定を作成**を使い、修正した代替キーを作成してテストした後、古いキーを無効化してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-permissions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-permissions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" alt="APIキーの権限とフォルダーのアクセス範囲から、許可されるオブジェクト操作と拒否される境界のテストまでを示す、最小権限のS3手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>本番データを移動する前に、必要なS3操作を1つ実行し、キーに設定した境界外で影響のないリクエストを1つ試してください。<a class="workflow-map-full" href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-permissions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-permissions-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="dosyaの新しいAPIキーの制限画面。プロトコル、ワークスペース、フォルダーのアクセス範囲、有効期限を設定します。" width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>S3ゲートウェイを明示的に選択し、認証情報をクライアントに必要な最小限のワークスペースまたはフォルダーに固定してください。<a href="/screenshots/api-key-restrictions-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## クライアントを設定する

エンドポイントに`https://api.dosya.dev/s3`、リージョンに`us-east-1`、バケット名にワークスペースIDを使用してください。表示名はバケットの識別子ではありません。

```bash
export AWS_ACCESS_KEY_ID='REPLACE_WITH_DOSYA_ACCESS_KEY_ID'
read -r -s -p 'S3 secret: ' AWS_SECRET_ACCESS_KEY
printf '\n'
export AWS_SECRET_ACCESS_KEY

DOSYA_WORKSPACE_ID='REPLACE_WITH_WORKSPACE_ID'
aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
  s3 ls "s3://$DOSYA_WORKSPACE_ID/"
```

フォルダーに固定されたキーでは、パスは選択したフォルダーから始まります。Webアプリ上のフォルダーパスを先頭に追加しないでください。固定先の下に同じ名前の子フォルダーを探すことになります。

## 境界の両側をテストする

機密性のないファイルと、選択したスコープに適したコマンドを使用してください。

```bash
printf 'S3 permission check\n' > s3-permission-check.txt

# Upload test: suitable for Upload only or Full access.
aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
  s3 cp s3-permission-check.txt "s3://$DOSYA_WORKSPACE_ID/tests/s3-permission-check.txt"

# Read test: suitable for Read only or Full access.
aws --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
  s3 cp "s3://$DOSYA_WORKSPACE_ID/tests/s3-permission-check.txt" ./received.txt
```

次に、失敗するはずの影響のないリクエストを実行してください。アップロード専用キーでの一覧取得、読み取り専用キーでのアップロード、ワークスペース固定キーでの別のワークスペースIDの使用、フォルダー固定先の外にある同階層パスへのリクエストのいずれかを試します。HTTP 403と`AccessDenied`を含むS3 XMLエラーが返ります。別のワークスペースへの試行では`This API key is pinned to a different workspace`が返ります。

ワークスペースロールには**S3ゲートウェイを使用**が必要です。オブジェクトの一覧取得にはファイルページへのアクセスも必要です。ダウンロードには`download_files`、アップロードには`upload_files`、存在しないパスのフォルダーを自動作成するには`create_folders`が必要です。関連する拒否には`This role is not permitted to use the S3 gateway`、`This role cannot list files`、`Download not allowed`、`Upload not allowed`、`Creating folders is not allowed`があります。

別途、ユーザーごとに毎分600リクエスト、IPごとに毎分1,200リクエストの制限があります。ゲートウェイはこれらの制限より先に、明示的なキーとロールのリクエスト使用量制限を確認します。キーまたはロールの使用量による拒否ではHTTP `429`とXMLの`SlowDown`、`Retry-After`が返ります。別のリクエスト制限ではHTTP `429`とJSONの`{"ok":false,"error":"Too many requests"}`、`Retry-After`が返ります。レスポンスの理由を読み、`Retry-After`に従ってください。同時実行数による拒否では同時実行数を減らしてください。待機したり有効な認証情報を交換したりしても、使い切ったバイト数の許容量は補充されません。

## 有効期限、固定先、無効化

有効期限が切れたAPIキーでは認証もS3認証情報の発行もできません。選択した固定先フォルダーがゴミ箱に移動または削除されると、リクエストは`This API key's anchor folder is no longer available`で拒否されます。後から別のフォルダーに制限されたメンバーは、許可された階層の外にある認証情報の固定先を使用できません。

APIキーを無効化すると、そのベアラートークンと紐付くS3アクセスキーでは認証できなくなります。無効化は元に戻せないため、バックアップや自動処理で使用中の認証情報を無効化する前に、テスト済みの代替情報でS3クライアントを更新してください。アップロード済みのファイルはdosyaに残り、無効化しても削除や回収はされません。

## 期待される結果

必要な操作は選択したバケットとフォルダー内で成功し、計画した範囲外または誤ったスコープのリクエストには`AccessDenied`が返ります。キーの行には権限、S3プロトコル、アクセス範囲、有効期限、最終使用日時が表示され、認証情報を個別に監査して無効化できます。

## 関連ガイド

- [S3互換クライアントを接続する](/integrations/s3-connect)
- [読み取り、アップロード、フルアクセスの権限を選ぶ](/developers/api-key-scopes)
- [キーを1つのフォルダーに固定する](/developers/api-key-folder-access)
