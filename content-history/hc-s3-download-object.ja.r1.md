---
{
  "articleId": "hc-s3-download-object",
  "locale": "ja",
  "revision": 1,
  "title": "S3クライアントでオブジェクトをダウンロードする",
  "summary": "AWS CLIでS3ゲートウェイを通じてdosyaのオブジェクトを1つダウンロードします。記載されたエンドポイント、リージョン、ワークスペースのバケット、読み取り権限を使います。",
  "category": "integrations",
  "articleSlug": "s3-download-object",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に次のソースとローカルで照合： apps/web/src/pages/integrations/s3.tsx, apps/web/src/lib/integrations.ts, apps/api/src/pages/s3/[...path].ts, apps/api/src/lib/s3/auth.ts, apps/api/src/lib/s3/operations/get-object.ts, apps/api/src/lib/s3/operations/head-object.ts, およびS3パスと起点のテスト。本番オブジェクトはダウンロードしていません。 限定的なソース修正を2026-10-22にAWS CLI configureリファレンス (https://docs.aws.amazon.com/cli/latest/reference/configure/), AWS S3設定リファレンス (https://docs.aws.amazon.com/cli/latest/topic/s3-config.html), および次の専用プロファイル手順と照合： apps/help/src/content/articles/s3-aws-cli-connect.md: シークレットを含むコマンド引数と既定プロファイルへの書き込みを、対話形式の名前付きプロファイル設定、プロファイル単位のパス形式アドレス指定、各リモートコマンドでの明示的なプロファイル選択に変更しました。 記事全体の既存のレビュー日と画像は元の範囲を維持します。認証情報の入力やリモートリクエストの実行は行っていません。",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "S3オブジェクト ダウンロード",
    "AWS CLI クラウドストレージ ダウンロード",
    "dosya S3エンドポイント",
    "S3読み取り専用認証情報"
  ],
  "sourceRevision": 6,
  "sourceHash": "321e5d15247163ff15fb636625c038fa5e4b1a1b788a83f6a724261da0f34c0a"
}
---
dosyaは各ワークスペースをS3互換バケットとして公開します。エンドポイントは`https://api.dosya.dev/s3`、署名リージョンは`us-east-1`、バケット名は**連携 → S3**に表示されるワークスペースIDです。

<figure class="help-screenshot"><a href="/screenshots/s3-download-object-help-workflow-2026-10-14.webp"><img src="/screenshots/s3-download-object-help-workflow-2026-10-14.webp" alt="dosya S3エンドポイント、us-east-1リージョン、ワークスペースIDのバケット、オブジェクトキー、ローカル出力パスを使ったAWS CLIのオブジェクトダウンロード手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>ワークスペースのバケットと相対オブジェクトキーを特定し、長さを確認してから、意図したローカルパスにバイトをコピーします。<a href="/screenshots/s3-download-object-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 認証情報と権限を用意する

ワークスペースのロールには**「S3」ゲートウェイ**、ファイルアクセス、ダウンロードの権限が必要です。S3自体が拒否されている場合、設定ページに**このロールではS3ゲートウェイを使用できません**と表示されます。オーナーまたは管理者がロールを変更する必要があります。

ダウンロードだけに使う認証情報の場合、**プロフィール → API（APIキー）**で**読み取り専用**キーを作成し、プロトコルを**「S3」ゲートウェイ**に制限してください。そのAPIキーにS3認証情報を紐付けます。dosyaはシークレットアクセスキーを1回だけ表示するため、作成時に安全な認証情報ストアにコピーしてください。

ワークスペースの固定により、認証情報を対象のバケットに制限できます。フォルダーアンカーも指定できます。そのフォルダーがS3上の`/`となり、オブジェクトキーは起点からの相対パスになるため、その上位や隣のパスにはアクセスできません。

このダウンロード用に新しい専用AWS CLIプロファイルを選んでください。まず`aws configure list-profiles`を確認し、`dosya-download-test`がすでに存在する場合は、以下のすべてのコマンドで別の未使用の名前を一貫して使ってください。

表示されたS3アクセスIDとシークレットを対話形式で入力してください：

```sh
aws configure --profile dosya-download-test
```

プロンプトでS3アクセスID、対応するシークレット、`us-east-1`、`json`を入力してください。シークレットをコマンドの引数に含めたり、録画中のターミナルを使ったりしないでください。プロンプトではシェルのコマンド履歴に残りませんが、入力した認証情報が隠されるとは限りません。AWS CLIは通常、認証情報を`~/.aws/credentials`、設定を`~/.aws/config`に保存します。これらはローカルファイルであり、暗号化されたパスワード保管庫ではありません。非公開にし、共有の記録やリポジトリに含めないでください。

このプロファイルだけにパス形式のアドレス指定を設定してください：

```sh
aws configure set s3.addressing_style path --profile dosya-download-test
```

この手順で既定のプロファイルを使用または変更しないよう、すべてのリモートコマンドに`--profile dosya-download-test`を指定してください。

## 手順

1. **連携 → S3**からワークスペースIDをコピーし、範囲を絞ったプレフィックスを一覧表示して正確なオブジェクトキーを特定してください：

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3api list-objects-v2 --bucket WORKSPACE_ID --prefix 'path/to/'
   ```

2. 内容をダウンロードせずにS3オブジェクトの`ContentLength`を確認してください：

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3api head-object --bucket WORKSPACE_ID --key 'path/to/object.bin'
   ```

3. 新しいローカルファイル名を選ぶか、現在のパスをバックアップしてください。`aws s3 cp`はコマンドに指定したローカル出力先を置き換えることがあります。
4. オブジェクトをダウンロードしてください：

   ```sh
   aws --profile dosya-download-test --endpoint-url https://api.dosya.dev/s3 --region us-east-1 \
     s3 cp 's3://WORKSPACE_ID/path/to/object.bin' './object.bin'
   ```

5. ローカルのバイト数を`head-object`の`ContentLength`と比較してください。元のデータに別途信頼できるチェックサムがある場合は、ローカルで同じアルゴリズムを使って計算し、比較します。すべてのS3 ETagが移植可能なコンテンツハッシュであるとは限りません。

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="認証情報の作成、ゲートウェイのエンドポイント、us-east-1リージョン、現在のワークスペースのバケットIDを表示するdosya S3連携ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>S3連携にはAWS CLIに必要な3つの接続定数、エンドポイント、署名リージョン、ワークスペースIDのバケットが表示されます。<a href="/screenshots/developer-s3-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## トラブルシューティング

- `AccessDenied: API key scope 'upload' cannot download files`はキーがアップロード専用であることを示します。代わりに読み取り専用またはフルアクセスのキーを発行してください。
- `AccessDenied: Access denied`はロールに一般的なファイルアクセス権限がないことを示します。`AccessDenied: Download not allowed`は別のダウンロード権限に関するものです。
- `NoSuchBucket`は通常、ワークスペースIDが誤っている、キーが別の場所に固定されている、またはユーザーがそのワークスペースに所属していないことを示します。
- `NoSuchKey`は相対パスが表示可能な有効なファイルに解決されないことを示します。非表示のコンテンツも存在しないものとして扱われます。フォルダーを起点とするキーでは、起点より上のパス部分をすべて省く必要があります。
- `AccessDenied: Object is locked`はファイルまたはその上位フォルダーが完全にロックされていることを示します。Webアプリで個人がロックを解除しても、S3リクエストによるダウンロードは許可されません。
- `SignatureDoesNotMatch`の場合はアクセスキーのペア、エンドポイント、署名リージョン`us-east-1`を確認してください。シークレットは1回しか表示されないため、それだけを再生成することはできません。紛失した場合は新しいS3認証情報のペアを紐付けてください。
- 満たせないバイト範囲にはHTTP `416`と`Content-Range: bytes */SIZE`が返されます。現在のオブジェクトサイズを確認し、古い範囲を指定せずに再試行してください。

dosyaに対するダウンロードは読み取り専用です。クラウド上のオブジェクトは削除、移動、変更されません。既存のローカル出力パスの置き換えはローカルでの変更であり、別のローカルコピーがなければdosyaから復元できません。

## 期待される結果

AWS CLIが正常終了し、ローカルファイルのサイズがS3の`ContentLength`と一致します。別途わかっているチェックサムがあれば、それも一致します。元のオブジェクトは同じdosyaワークスペースのパスに残り、クラウド側では変更されません。

## 関連ガイド

- [S3クライアントを接続する](/integrations/s3-connect)
- [S3の権限を制限する](/developers/s3-permissions)