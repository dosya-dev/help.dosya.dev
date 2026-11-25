---
{
  "articleId": "hc-s3-connect",
  "locale": "ja",
  "revision": 3,
  "title": "S3互換クライアントを接続する",
  "summary": "ワークスペースのバケットと生成したS3認証情報を使ってパス形式のS3アクセスを設定し、転送を確認します。対応する操作と制限も説明します。",
  "category": "integrations",
  "articleSlug": "s3-connect",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にローカルリポジトリの実装とテストに照らして確認。ローカルの根拠： apps/web/src/pages/integrations/s3.tsx; apps/web/src/lib/integrations.ts; apps/web/src/components/api-keys/create-key-dialog.tsx; apps/web/src/components/api-keys/api-keys-section.tsx; apps/api/src/pages/api/me/api-keys/s3-credentials.ts; apps/api/src/pages/api/me/api-keys/s3-credentials.unit.test.ts; apps/api/src/lib/api-key-limits.ts; apps/api/src/lib/s3/auth.ts; apps/api/src/lib/s3/router.ts; apps/api/src/pages/s3/[...path].ts; apps/api/src/lib/s3/operations/list-buckets.ts; apps/api/src/lib/s3/operations/list-objects.ts; apps/api/src/lib/s3/operations/put-object.ts; apps/api/src/lib/s3/operations/get-object.ts; apps/api/src/lib/s3/operations/delete-object.ts; apps/api/src/lib/s3/operations/delete-objects.ts; apps/api/src/lib/s3/operations/upload-part.ts; apps/api/src/lib/s3/operations/create-multipart.ts; apps/api/src/lib/s3/operations/complete-multipart.ts; apps/api/src/lib/s3/operations/subresources.ts; apps/api/src/lib/usage/plan-limits.ts; apps/api/src/lib/versioned-write.ts; apps/api/src/pages/api/internal/files/trim-versions.ts; apps/api/src/pages/api/internal/files/purge-trash.ts; src/pages/developer/s3.astro. 外部コマンドはソースに基づき、記載のある場合は一時的なローカルフィクスチャで確認。本番認証情報やリモート書き込みは使用していません。 既存の画像は元の検証範囲を維持します。 表示範囲の根拠： apps/api/src/lib/hidden/decide.ts; apps/api/src/lib/hidden/visibility.ts. スロットリング応答の根拠： apps/api/src/lib/rate-limit.ts; apps/api/src/lib/usage/enforce.ts.",
  "related": [
    "hc-api-key-protocols",
    "hc-api-key-folder"
  ],
  "keywords": [
    "S3クライアントを互換ストレージに接続",
    "S3エンドポイント",
    "パス形式",
    "ワークスペースバケット",
    "S3認証情報"
  ],
  "sourceRevision": 6,
  "sourceHash": "3d080e171b3ef533380247f39cc349904036e883b0dc8b8dcd3e3363d40c2ac0"
}
---
**パス形式のアドレス指定**、リージョン`us-east-1`、dosya APIキーに紐付けたS3認証情報のペアを使って、S3クライアントを`https://api.dosya.dev/s3`に接続します。バケットには表示名ではなくワークスペースIDを使います。ゲートウェイから通常のワークスペースファイルにアクセスできます。AWSのバケット管理や不変性の機能はサポート対象外です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-connect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-connect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-connect-workflow-map-2026-10-14.webp" alt="「S3互換クライアントを接続する」の手順：S3を許可した制限付きキーを作成し、サンプルをダウンロードして比較した後、テストキーを取り消します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>「S3互換クライアントを接続する」の手順：S3を許可した制限付きキーを作成し、サンプルをダウンロードして比較した後、テストキーを取り消します。<a class="workflow-map-full" href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-connect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-connect-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

対象のワークスペースを選択し、**連携 → S3**を開いてください。**接続設定**に現在のワークスペースのEndpoint、Region、Bucketが表示されます。ページに**このロールではS3ゲートウェイを使用できません**と表示される場合は、クライアントを設定する前にオーナーまたは管理者にS3アクセスを依頼してください。一覧表示、アップロード、ダウンロード、削除のロール権限はそれぞれ別に適用されます。

無料プランでもストレージとダウンロードの許容量内でS3を使えます。APIキーの作成数は、無料プランが適用されるユーザーは3件、全体では20件が上限です。明示的なキーまたはロールの制限により、ファイルサイズ、日次のダウンロードバイト数、毎分リクエスト数、同時転送数がさらに制限されることがあります。このプロトコルはプランのリクエスト数と同時実行数の上限の対象外ですが、明示的な制限や送信量の制限は適用されます。

## 手順：適切な認証情報のペアを生成する

1. **プロフィール → API（APIキー） → API：APIキーを作成**を開き、**用途**にラベルを入力してください。この一覧表示、アップロード、ダウンロードのテストには**フルアクセス**を選択します。**読み取り専用**では閲覧とダウンロードはできますがアップロードは拒否され、**アップロードのみ**ではオブジェクトの一覧表示もダウンロードもできません。
2. **制限と有効期限**で、**プロトコル**に**選択したもののみ**を選択し、**「S3」ゲートウェイ**を選んで対象の**ワークスペース**を固定してください。短い有効期限を選び、このクライアントに適したアドレス、利用時間、使用量の制御を確認します。**フォルダーを選択…**で選択したフォルダーをクライアントのルートにできます。
3. **キーを生成**を選択してください。`dos_…` APIキーも必要な場合は全体を保存します。作成時にのみ表示されます。S3クライアントにはこの値ではなく別のペアが必要です。
4. 保存したキーの行を展開し、**S3認証情報**で**有効化**を選択してください。**S3認証情報**ダイアログで、**完了**前に**アクセスキーID**、**シークレットアクセスキー**、**エンドポイント**、**リージョン**をコピーします。アクセスIDは`DOSYA`で始まり、生成されたシークレットは40文字です。クライアントの保護された認証情報保存機能に保管してください。

<figure class="help-screenshot"><a href="/screenshots/api-key-restrictions-2026-10-10.webp"><img src="/screenshots/api-key-restrictions-2026-10-10.webp" alt="「S3互換クライアントを接続する」の参考画面：プロトコル、ワークスペース、有効期限の設定がある新規APIキーダイアログ。" width="582" height="867" loading="lazy" decoding="async" /></a><figcaption>「S3互換クライアントを接続する」の参考画面：プロトコル、ワークスペース、有効期限の設定がある新規APIキーダイアログ。<a href="/screenshots/api-key-restrictions-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

スクリーンショットはAPIキーの制限フォームであり、後に表示されるS3シークレットのダイアログではありません。S3の**有効・表示**ではアクセスIDを再表示できますが、シークレットは**（シークレットキーは取得できません。ローテーションするにはキーを無効化して再作成してください）**に置き換わります。同じキーを2回有効にしようとすると**S3 credentials already exist for this API key. Delete and recreate to regenerate.**と表示され拒否されます。シークレットを紛失した場合は新しいキーとペアが必要です。依存するクライアントを更新してから古いキーを取り消してください。取り消しは元に戻せず、そのキーとS3ペアの両方が拒否されます。保存済みファイルは削除されません。

## 手順：接続設定を入力する

| クライアントの項目 | dosyaの値 |
| --- | --- |
| S3互換エンドポイント / サービスURL | `https://api.dosya.dev/s3` |
| リージョン | `us-east-1` |
| 署名 / 認証 | AWS Signature Version 4 |
| アクセスキー | 生成された`DOSYA…`アクセスキーID |
| シークレットキー | 対応するS3シークレット。`dos_…` APIキーではありません |
| アドレス指定 | パス形式（AWS SDK for JavaScriptでは`forcePathStyle: true`） |
| バケット | 連携 → S3からコピーした正確なワークスペースID。例：`ws_example` |

ホスト名にバケットを含めないでください。キー`checks/sample.txt`のオブジェクトは`/s3/ws_example/checks/sample.txt`にあり、**ファイル**の`checks`内に`sample.txt`として表示されます。S3はWebDAVの`All`コレクションを追加しません。`All/sample.txt`は通常のフォルダーを指します。ワークスペースの名前が変更されていてもIDは正確にコピーしてください。

フォルダーに制限されたキーはワークスペースのバケットIDを保持しますが、すべてのオブジェクトキーは**起点からの相対パス**として解決されます。起点が`Projects`の場合、`checks/sample.txt`で`Projects/checks/sample.txt`にアクセスできます。`Projects`を再度先頭に付けないでください。ワークスペースのメンバーに対する制限とキーの制限の両方が適用されます。キーはメンバーより広いサブツリー、別の固定されたワークスペース、ゴミ箱内の起点にはアクセスできません。キーのオーナーまたはそのロールから非表示の項目は、非表示項目の閲覧を許可する**hide_files**をロールが持たない限り除外されます。キー自体が表示ルールを回避することはありません。

## 手順：サンプル転送を確認する

1. 選択したバケットを一覧表示してください。できればIDを直接指定します。バケットの検出結果は許可されたワークスペースに絞られることがあります。検出できただけではアップロード権限の証明にはなりません。
2. 許可された使い捨てのプレフィックス内に、`checks/s3-first-sample.txt`などの新しいサンプル名を選択してください。無害なデータをアップロードし、クライアントの操作結果を待ちます。ロールにフォルダー作成権限があれば、新しい入れ子のパスによって不足するフォルダーが作成されることがあります。
3. dosyaの**ファイル**を更新し、実際のワークスペースまたは起点のパス、名前、バイト数を確認してください。そのキーを別のローカルファイルにダウンロードし、内容またはローカルで計算したSHA-256を比較します。
4. `checks/s3-first-sample.txt`を確認用に残すか、クライアントからそのオブジェクトを指定して削除するか決めてください。このテスト接続の使用を終了するには、**プロフィール → API（APIキー）**の専用行で**無効化**を選択します。ローカルプロファイルだけを削除しても、クラウドのサンプルとキーは両方残ります。

PutObjectは書き込み後にETagとHTTP 200を返します。GETはオブジェクトのバイトまたは範囲レスポンスを返し、一覧はページあたり最大1,000件のXMLです。クライアントは継続トークンをたどる必要があります。ETagだけでは汎用的なファイルハッシュにはなりません。マルチパートオブジェクトはマルチパートETagを使います。これらの操作では公開共有URLは作成されません。認証情報を渡さずに受信者にアクセスを許可するにはdosyaの共有を使ってください。

## 対応する操作と影響

ルーターはバケットとオブジェクトの一覧表示、HEAD、アップロード、ダウンロード、コピー、削除、一括削除、ディレクトリマーカー、およびマルチパートの開始、パートのアップロード、パートのコピー、一覧表示、完了、中止を実装しています。一括削除は最大1,000キーを受け付け、キーごとのエラーを報告します。マルチパートのパート番号は1〜10,000で、各パートの上限は5 GiBです。実際のオブジェクトやストレージの上限はもっと小さい場合があります。マルチパート転送が失敗すると未完了のアップロードが残ることがあります。ローカルでキャンセルしただけでパートが削除されたと考えず、クライアントの中止操作を使ってください。

バケットは既存のワークスペースに対応します。アクセス可能な既存ワークスペースに対するCreateBucketリクエストは互換性確認として200を返すことがありますが、ワークスペースは作成できません。バケット削除、AWS IAM/ACL、ライフサイクルルール、設定可能なCORS、レプリケーション、AWS S3バージョニング、Object Lock/保持/リーガルホールドはこのゲートウェイでは利用できません。設定の書き込みは501 **NotImplemented**を返し、一部の読み取りは空の設定または対象がないことを示すエラーを返します。S3の不変性やリーガルホールドの保証を必要とするソフトウェアにはこのエンドポイントを選択しないでください。

同じファイルパスへのアップロードでは、AWSのバージョンIDではなく別の**dosyaファイルバージョン**が作成されます。ワークスペースの既定の履歴上限は10バージョンです。正の上限が設定されている場合は超過した履歴が削除され、無料オーナーの古いバージョンには7日間の保持処理が適用されます。復元用に元ファイルを保管してください。削除可能なオブジェクトの削除は、すでに存在しない場合も204を返します。存在するファイルはゴミ箱に移動し、共有リンクは取り消されます。ゴミ箱は完全削除までストレージを使用し、オーナーに適用される保持期間は無料で7日、それ以外は30日です。完全削除されたデータや取り消された認証情報はクライアントを再接続しても復元できません。

## トラブルシューティング

| 結果 | 確認または対処 |
| --- | --- |
| `InvalidAccessKeyId` / `The access key ID does not exist` | S3アクセスIDを確認してください。期限切れ、取り消し済み、無効なキーは拒否されます。 |
| `SignatureDoesNotMatch` / `The request signature does not match` | 対応するシークレットと署名された正確なエンドポイントおよびパスを確認し、古いリクエストを破棄してクライアントに再署名させてください。 |
| `AccessDenied` / `This API key is not permitted to use the S3 gateway` | 選択したプロトコルにS3を含むキーを作成してください。 |
| `This API key is pinned to a different workspace` | キーの固定先と一致するコピー済みバケットIDを使ってください。 |
| `This role is not permitted to use the S3 gateway` | ワークスペースのオーナーまたは管理者がロールのS3アクセスを確認する必要があります。 |
| `Upload not allowed`、`Creating folders is not allowed`、`Object is locked` | 要求した操作がロールの権限と出力先の状態に合っているか確認してください。 |
| `EntityTooLarge`または`QuotaExceeded` | 再試行前にファイルサイズ、ワークスペースのストレージ、明示的なキーやロールの制限を確認してください。 |
| 429 XML `SlowDown` | キーまたはロールの使用制限によりリクエストや転送が拒否されました。個別のMessageを読み、Retry-Afterがあれば従ってください。同時実行数による拒否では並列数を減らします。バイトの許容量がリセットされるのを待つか、権限のある人が制限を変更する必要があります。 |
| 429 JSON `{"ok":false,"error":"Too many requests"}` | 別のフロントドア制限に達しました。上限はユーザーごとに毎分600件、IPごとに毎分1,200件です。Retry-Afterまで待ち、リクエスト頻度を減らし、同じユーザーやIPを共有するジョブを時間差で実行してください。 |

認証はプロトコル、キーの条件、使用量、ワークスペースの固定、メンバーや起点、ロールの各制限より先に行われます。そのため、1つの拒否を解消すると別の拒否が現れることがあります。別の操作の失敗を隠すためだけに制限付きキーの範囲を広げないでください。

## 期待される結果

クライアントがSigV4のパス形式リクエストでコピーしたワークスペースのバケットに接続します。サンプルの保存先が**ファイル**に表示され、別途ダウンロードしたバイトが元のデータと一致します。接続名の保存や認証に成功しても、この確認が済むまでは設定は完了していません。

## 関連ガイド

- [独立したプロファイルでAWS CLIサンプルを実行する](/integrations/s3-aws-cli-connect)
- [署名とリクエスト時刻のエラーから復旧する](/integrations/s3-fix-signature-time-error)
- [キーのプロトコル制限を設定する](/developers/api-key-protocols)