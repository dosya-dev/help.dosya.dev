---
{
  "articleId": "hc-s3-aws-cli-connect",
  "locale": "ja",
  "revision": 1,
  "title": "AWS CLIをdosya S3に接続する",
  "summary": "dosyaのパス形式S3エンドポイント用に独立したAWS CLIプロファイルを設定し、サンプルの一覧表示、アップロード、ダウンロード、比較、後片付けを安全に行います。",
  "category": "integrations",
  "articleSlug": "s3-aws-cli-connect",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にローカルリポジトリの実装とテストに照らして確認。ローカルの根拠： apps/web/src/pages/integrations/s3.tsx; apps/web/src/lib/integrations.ts; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/web/src/components/api-keys/api-keys-section.tsx; apps/api/src/pages/api/me/api-keys/s3-credentials.ts; apps/api/src/lib/api-key-limits.ts; apps/api/src/pages/s3/[...path].ts; apps/api/src/lib/s3/auth.ts; apps/api/src/lib/s3/router.ts; apps/api/src/lib/s3/operations/list-objects.ts; apps/api/src/lib/s3/operations/put-object.ts; apps/api/src/lib/s3/operations/head-object.ts; apps/api/src/lib/s3/operations/get-object.ts; apps/api/src/lib/s3/operations/delete-object.ts; apps/api/src/lib/s3/operations/subresources.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; apps/api/src/lib/usage/plan-limits.ts; src/pages/developer/s3.astro. 公式資料： https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html; https://docs.aws.amazon.com/cli/latest/topic/s3-config.html; https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-options.html; https://docs.aws.amazon.com/cli/latest/reference/s3api/list-objects-v2.html; https://docs.aws.amazon.com/cli/latest/reference/s3api/put-object.html; https://docs.aws.amazon.com/cli/latest/reference/s3api/get-object.html; https://docs.aws.amazon.com/cli/latest/userguide/cli-usage-returncodes.html. 外部コマンドはソースに基づき、記載のある場合は一時的なローカルフィクスチャで確認。本番認証情報やリモート書き込みは使用していません。 既存の画像は元の検証範囲を維持します。 追加で確認した公式資料： https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-envvars.html. レビュー時の修正：以前の図を現行ガイドに沿ったソース由来の手順図に差し替え、1200x675の両テーマで文字の欠けと狭いページおよび原寸大での表示を確認。図はコマンドの段階を示します。 スロットリング応答の根拠： apps/api/src/lib/rate-limit.ts; apps/api/src/lib/usage/enforce.ts.",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "AWS CLI S3互換エンドポイント",
    "AWSプロファイル",
    "パス形式のアドレス指定",
    "dosya S3アップロード"
  ],
  "sourceRevision": 5,
  "sourceHash": "ec15179628673dcc7855143ff06c5a6d4e982e108272cf33b6311feed7af82f3"
}
---
普段のAWS認証情報を変更せずにdosya S3をテストするには、専用の名前付きAWS CLIプロファイルを使います。この手順では1つのワークスペースを一覧表示し、固有の名前を付けたテキストファイルをアップロード、ダウンロードしてバイトを確認します。小さいファイルのテストを確認しやすいよう、`s3api`を直接呼び出します。

<figure class="help-screenshot"><a class="process-diagram-link" href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14-dark.webp"><picture class="process-diagram"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" alt="手順図：専用AWSプロファイルを設定し、ワークスペースのバケットを一覧表示して、新しいサンプルをアップロードして確認し、ダウンロードしたバイトを比較します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図：専用AWSプロファイルを設定し、ワークスペースのバケットを一覧表示して、新しいサンプルをアップロードして確認し、ダウンロードしたバイトを比較します。<a class="process-diagram-full" href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-aws-cli-connect-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

[AWSのプラットフォーム別インストール手順](https://docs.aws.amazon.com/cli/latest/userguide/getting-started-install.html)に従ってAWS CLI v2をインストールし、`aws --version`を実行してください。以下のシェル例はmacOS/LinuxのPOSIX構文を使います。`aws`コマンドはPowerShellでも実行できますが、ローカルの`printf`、`cmp`、`$?`による確認はPowerShellに相当するものに置き換えてください。

対象のdosyaワークスペースで**連携 → S3**を開き、**Bucket** IDをコピーしてください。エンドポイントは`https://api.dosya.dev/s3`、リージョンは`us-east-1`で、アドレス指定は**path**です。WebDAVの`All/`プレフィックスはありません。フォルダーを起点とするキーでは、キーは起点より下から始まります。起点内に書き込むには`AnchorName/aws-check.txt`ではなく`aws-check.txt`を使ってください。

**プロフィール → API（APIキー） → API：APIキーを作成**から認証情報を用意します。3つすべてのテスト用に**フルアクセス**、対象の**ワークスペース**、**制限と有効期限 → プロトコル → 選択したもののみ**の**「S3」ゲートウェイ**を選択してください。生成後、キーの行を展開して**「S3」認証情報 → 有効化**を選択します。ダイアログから**アクセスキーID**と**シークレットアクセスキー**をコピーしてください。`dos_…`トークンはAWS CLIのシークレットではありません。S3シークレットは生成時にのみ表示され、後から**有効・表示**で取得することはできません。紛失した場合はキーとペアを交換し、クライアントを移行してから古いキーを取り消してください。

ロールにはS3とファイルの一覧表示、アップロード、ダウンロードの権限が必要です。新しい入れ子のプレフィックスにはフォルダー作成権限も必要です。無料プランでも許容量内で利用できます。無料アカウントのAPIキーは3個まで、全体の上限は20個です。明示的なアクセスや使用の制限はすべてのコマンドに適用されます。

## 手順：非公開の専用プロファイルを設定する

1. **既存のものとは異なるプロファイルを選択します。** この手順では`dosya-help-check`を使います。まず`aws configure list-profiles`を確認してください。そのプロファイルが既存の接続に使われている場合は、別の名前を一貫して使ってください。
2. **ペアを対話形式で入力します。** 次を実行してください：

```sh
aws configure --profile dosya-help-check
```

プロンプトで生成したS3アクセスID、対応するS3シークレット、`us-east-1`、`json`を入力してください。認証情報をコマンドの引数に貼り付けたり、生成されたファイルをコミットしたりしないでください。プロンプトを使うとシークレットはシェルのコマンド履歴に埋め込まれませんが、録画中のターミナルでは実行しないでください。AWS CLIの設定ではプロンプトの入力が隠されるとは限りません。

AWS CLIは通常、ペアを`~/.aws/credentials`に、設定を`~/.aws/config`に保存します。Windowsでもユーザーのホーム内です。これらはローカルファイルであり、暗号化されたパスワード保管庫ではありません。非公開のUnixアカウントでは設定後にファイルのアクセスを制限してください：

```sh
chmod 600 ~/.aws/credentials ~/.aws/config
```

3. **このプロファイルにS3のパス形式アドレス指定を設定します。** このプロファイルの設定だけが変更されます：

```sh
aws configure set s3.addressing_style path --profile dosya-help-check
aws configure get region --profile dosya-help-check
aws configure get s3.addressing_style --profile dosya-help-check
```

`us-east-1`と`path`が表示されます。以下のリモートコマンドはすべて`--endpoint-url`を明示的に指定します。省略すると、dosyaではなくAWSにリクエストが送られることがあります。この認証情報の検証にSTSのID確認コマンドを実行しないでください。dosyaが提供するのはS3ゲートウェイであり、AWS STSではありません。

4. **選択された取得元を非公開で確認します。** `aws configure list --profile dosya-help-check`を実行してください。この名前付きプロファイルを明示する手順では、認証情報は共有認証情報ファイルから、リージョンはそのプロファイルの設定から取得されるはずです。`--profile`を省略したコマンドは別の解決経路を使い、代わりに環境変数の認証情報を選択することがあります。すべてのテストでプロファイルオプションを指定してください。一覧では認証情報の大部分が隠されますが、出力は非公開の診断情報として扱ってください。[AWSの認証情報の優先順位](https://docs.aws.amazon.com/cli/latest/userguide/cli-configure-files.html)を参照してください。

## 手順：サンプルの一覧表示、アップロード、ダウンロード

`ws_example`をすべてコピーしたワークスペースIDに、`aws-check-20261014-unique.txt`を未使用と確認した新しい名前に置き換えてください。使い捨てのローカル作業フォルダーから実行します。既存の重要なキーは選ばないでください。PUTにより現在の内容が新しいdosyaバージョンに置き換わることがあります。

```sh
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api list-objects-v2 --bucket ws_example --max-keys 10 --no-paginate
printf 'Dosya AWS CLI connection check\n' > ./aws-check-20261014-unique.txt
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api put-object --bucket ws_example --key aws-check-20261014-unique.txt --body ./aws-check-20261014-unique.txt
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api head-object --bucket ws_example --key aws-check-20261014-unique.txt
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api get-object --bucket ws_example --key aws-check-20261014-unique.txt ./aws-check-downloaded.txt
cmp ./aws-check-20261014-unique.txt ./aws-check-downloaded.txt
```

`--max-keys 10 --no-paginate`は小さな一覧ページを1ページ要求します。アクセスが許可された空のルートではContentsがなくても正常です。他のページが存在しないことの証明にはなりません。通常の大きな一覧取得ではページネーションをたどってください。ゲートウェイの1ページの上限は1,000件です。

PUTは通常、**ETag**を含むJSONを返します。HEADには**ContentLength**が含まれ、GETは出力先ファイルを書き込み、レスポンスのメタデータを表示します。上のサンプル行は改行を含め31バイトです。既存のローカル出力ファイルが上書きされることがあるため、ダウンロード用にも新しいファイル名を選んでください。`cmp`はファイルが同一なら何も表示せず終了コード0を返します。PowerShellでは`(Get-FileHash ./source.txt).Hash`と`(Get-FileHash ./download.txt).Hash`を比較し、各AWSネイティブコマンドの直後に`$LASTEXITCODE`を確認してください。POSIXシェルでは直後に`echo $?`を使ってください。後続のコマンドでそのステータスは置き換わります。

dosyaの**ファイル**で、選択したワークスペースまたはキーの起点に同じファイル名とサイズがあることを確認してください。CLIの終了コードが0で、ダウンロードしたバイトが一致すれば接続テストは成功です。マルチパートファイルのETagは通常のMD5ハッシュではありません。この手順で受信者に公開リンクが付与されることはありません。

## 期待される結果と後片付け

専用プロファイルからバケットの直接一覧表示が成功し、サンプルをダウンロードしてバイト単位で一致することを確認できました。プロファイルは使用する予定がある場合のみ保持し、認証情報ファイルは非公開にしてください。

**この確認済みサンプルだけ**を削除するには、バケットとキーを再確認してから次を実行してください：

```sh
aws --profile dosya-help-check --region us-east-1 --endpoint-url https://api.dosya.dev/s3 s3api delete-object --bucket ws_example --key aws-check-20261014-unique.txt
```

DeleteObjectは存在しないキーに対しても204を返すため、出力がないことをオブジェクトが以前存在した証拠としないでください。実際に削除されるとファイルはdosyaのゴミ箱に移動し、共有は取り消されます。ストレージはすぐには空きません。ゴミ箱の完全削除には、オーナーに適用される無料プランの7日または有料プランの30日の保持期間が適用されます。完全削除すると復元可能なバイトは失われます。

接続の使用を終了するには、専用APIキーで**招待を取り消す**を実行してください。これは元に戻せず、S3ペアも無効になりますが、クラウドデータは削除されません。対象のプロファイルを編集していることを確認し、ローカル認証情報ファイルから`[dosya-help-check]`ブロックだけを、設定ファイルから`[profile dosya-help-check]`ブロックだけを削除してください。共有のAWS設定ファイルは削除しないでください。ローカルサンプルは必要な確認を終えてから消去してください。

## トラブルシューティング

**一覧表示またはダウンロード時にAccessDeniedが表示される。** アップロード専用では不十分です。キーのスコープ、S3プロトコル、ワークスペースの固定、メンバーのロール、アドレスと利用時間の制限を確認してください。S3のルート一覧はWebDAVのコレクション名ではなく通常のファイルパスを使います。

**SignatureDoesNotMatch。** アクセスIDとシークレットが同じS3ダイアログから取得されたこと、およびクライアントが実際に送信されたエンドポイント、リージョン、パスに正確に署名していることを確認してください。プロキシによる書き換えやラッパーによる別プロファイルの選択によって、正しく保存されたプロファイルでも失敗することがあります。

**使用制限またはフロントドアのスロットリング。** 429 XMLの**SlowDown**はキーまたはロールの使用制限によるものです。Messageを読み、Retry-Afterがある場合は従ってください。同時実行数による拒否では並列転送を減らしてください。再試行してもバイトの許容量は補充されません。別のフロントドア制限では、ユーザーごとに毎分600件またはIPごとに毎分1,200件の上限に達すると、Retry-Afterとともに429 JSON **{"ok":false,"error":"Too many requests"}**が返されます。その時間が過ぎるまで待ち、リクエストの多いジョブの実行をずらしてください。ワークスペースのストレージとファイルのポリシー、日次の送信量は別の制限です。

**バックアップクライアントがバケットのバージョニングまたはObject Lockを要求する。** これらのAWS設定機能はサポートされていません。パス形式を設定しても利用できません。同名のアップロードにはAWS S3のバージョンIDではなくdosyaの履歴が使われます。既定は10バージョンで、超過分の削除と無料オーナーの古いバージョンに対する7日間の保持が適用されます。別に元ファイルを保管してください。

完全な認証情報、署名付きリクエストURL、伏せ字にしていない`--debug`の出力を公開のissueに載せないでください。時刻や事前署名に関する拒否については、署名時刻の専用ガイドを参照してください。

## 関連ガイド

- [S3の設定、対応操作、権限エラー](/integrations/s3-connect)
- [S3リクエストの署名と有効期限からの復旧](/integrations/s3-fix-signature-time-error)
- [AWS CLI設定リファレンス](https://docs.aws.amazon.com/cli/latest/topic/s3-config.html)