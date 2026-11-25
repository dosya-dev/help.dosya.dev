---
{
  "articleId": "hc-s3-correct-endpoint-region",
  "locale": "ja",
  "revision": 1,
  "title": "S3のエンドポイントまたはリージョンの不一致を修正する",
  "summary": "dosya S3のベースパス、パス形式、ワークスペースのバケット、署名の入力値を修正します。公開されテスト済みのクライアントの既定値はus-east-1です。",
  "category": "integrations",
  "articleSlug": "s3-correct-endpoint-region",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "「S3のエンドポイントまたはリージョンの不一致を修正する」について、2026-10-14に公開済みの実装と照合： `apps/web/src/lib/integrations.ts`, `apps/api/src/pages/s3/[...path].ts`, `apps/api/src/lib/s3/auth.ts`, `packages/prod-smoke/src/lanes/s3.ts`. 本番環境は引き続き次のルートと対応するAPIハンドラーを使用： `apps/web/src/router.tsx` 。未公開の動作は記載していません。",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "S3エンドポイント リージョン 修正",
    "S3互換接続の信頼性",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "909e6bdd86b59a7acf99eb0ca92ae73b7fc47305d0ddbbecd73c307b9fc8ab5f"
}
---
dosyaのS3ゲートウェイはAPIホストの配下にあります。公開済みのクライアント設定では、エンドポイント`https://api.dosya.dev/s3`、公開リージョン値`us-east-1`、パス形式のアドレス指定、`wks_…`のようなワークスペースIDと同じバケット名を使います。リージョンは必須のクライアント項目に入力する値です。ゲートウェイは特定の署名リージョンを強制しません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" alt="S3のエンドポイントまたはリージョンの不一致を修正する4段階の手順図。エンドポイントをhttps://api.dosya.dev/s3に設定し、/s3ベースパスを維持します。公開値us-east-1を使います。一貫して署名されていれば別のリージョンも受け入れられます。パス形式のバケットアドレス指定を有効にし、/s3/{workspace-id}/{key}を送信します。修正後に許可されたプレフィックスを1つ一覧表示し、返されたオブジェクトキーを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この図は、エンドポイントをhttps://api.dosya.dev/s3,に設定して/s3ベースパスを維持し、公開値us-east-1を使う手順を示します。一貫して署名されていれば別のリージョンも受け入れられます。パス形式のバケットアドレス指定を有効にして/s3/{workspace-id}/{key}を送信し、修正後に許可されたプレフィックスを1つ一覧表示して返されたオブジェクトキーを確認します。<a class="workflow-map-full" href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-correct-endpoint-region-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

親APIキーで**「S3」ゲートウェイ**を許可したS3認証情報を使ってください。ユーザーは引き続きバケットのワークスペースに所属し、ロールにS3アクセス権限が必要です。オブジェクトの一覧表示にはファイルアクセス権限も必要です。

署名リージョンはプロトコルの設定であり、アップロードしたデータの物理的な保存場所ではありません。dosyaは新しいオブジェクトをワークスペースに設定されたリージョンに保存します。クライアント向けの手順と互換性レスポンスでは`us-east-1`を公開しています。一方、署名検証では各リクエストの認証情報スコープに記載されたリージョンとサービスから署名キーを導出します。

## 手順

1. シークレットを公開しないようにクライアントのプロファイルを開き、エンドポイントを`https://api.dosya.dev/s3`と1文字ずつ比較してください。
2. 公開され本番環境でテスト済みのクライアント設定には`us-east-1`を使ってください。認証情報スコープと署名キーに同じ値を一貫して使っていれば、別のリージョン自体は不一致ではありません。
3. パス形式のアドレス指定を有効にし、ワークスペースのサブドメインではなく`/s3/{workspace-id}/{key}`の形式でリクエストを送信します。
4. バケットには表示名、スラッグ、フォルダー名ではなく、dosyaから取得した正確なワークスペースIDを設定してください。
5. 範囲を絞ったルート一覧または`HEAD`リクエストで再テストしてください。**SignatureDoesNotMatch**の場合は、シークレット、正規パス、クエリ、署名対象ヘッダー、本文ハッシュ、日付、リージョン、サービスをまとめて確認します。リージョンだけを変更しても別の署名の問題は修正されません。
6. リクエストが成功したら、許可されたテスト用プレフィックスを1つ一覧表示し、返されたキー名を確認してからクライアントの通常の処理を再開してください。

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="「S3のエンドポイントまたはリージョンの不一致を修正する」の参考画面：dosya S3互換アクセスの概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「S3のエンドポイントまたはリージョンの不一致を修正する」の参考画面：dosya S3互換アクセスの概要ページ。<a href="/screenshots/developer-s3-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

クライアントは実際の`/s3`リクエストパスに署名し、対象のワークスペースのバケットに接続します。有効な一覧にはAPIキー、メンバーのロール、任意のフォルダー起点で許可されたワークスペースとオブジェクトだけが返されます。

**InvalidAccessKeyId**は不明または取り消し済みのS3アクセスIDを示します。**SignatureDoesNotMatch**はクライアントとゲートウェイが異なる正規リクエストまたは署名キーを計算したことを示し、`us-east-1`以外のリージョンが原因であることの証明にはなりません。**NoSuchBucket**はワークスペースIDが誤っているか、このユーザーが利用できないことを示します。

## 関連ガイド

- [S3互換ツールで接続する](/integrations/s3-connect)
- [S3アクセスの問題を解決する](/troubleshooting/s3)