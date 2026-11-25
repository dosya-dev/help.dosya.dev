---
{
  "articleId": "hc-s3-path-style-troubleshoot",
  "locale": "ja",
  "revision": 1,
  "title": "S3エンドポイントとパス形式のエラーを解決する",
  "summary": "/s3エンドポイントのリクエストパスにワークスペースIDを維持し、仮想ホスト形式のデフォルト設定を修正して、許可されたS3認証情報で安全に再テストします。",
  "category": "integrations",
  "articleSlug": "s3-path-style-troubleshoot",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に「S3エンドポイントとパス形式のエラーを解決する」をリリース済みの実装と照合しました: `apps/web/src/lib/integrations.ts`、`apps/api/src/pages/s3/[...path].ts`、`packages/prod-smoke/src/rclone-config.ts`、`packages/prod-smoke/src/lanes/s3.ts`。本番環境では引き続き`apps/web/src/router.tsx`と対応するAPIハンドラーでルーティングされます。未リリースの動作は記載していません。",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "S3 パス形式 トラブルシューティング",
    "S3互換クライアントの操作",
    "dosya ヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "0f5fc57a45d5cb7fdece13aacdc83a241fd2eb9fbcc8fba8587c5df5cf605164"
}
---
dosyaは`https://api.dosya.dev/s3`にマウントされるため、クライアントはワークスペースのバケットをURLパスに含める必要があります。仮想ホスト形式ではホストが変わり、ゲートウェイのルートが期待するバケットのパス部分が省かれます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" alt="S3エンドポイントとパス形式のエラーを解決する4段階の手順図。リクエストパスで/s3とワークスペースIDを確認し、両方のパス部分を保持します。AWSまたはパスのないAPIエンドポイントをhttps://api.dosya.dev/s3に置き換えます。クライアントでパス形式のアドレス指定を有効にし、バケットをリクエストパスに含めます。浅い階層の一覧リクエストを再試行し、正確なS3ステータスとエラーコードを記録します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この手順図は、/s3とワークスペースIDを確認して両方のパス部分を保持し、AWSまたはパスのないAPIエンドポイントをhttps://api.dosya.dev/s3に置き換え、パス形式のアドレス指定を有効にしてバケットをリクエストパスに含め、浅い階層の一覧リクエストを再試行し、正確なS3ステータスとエラーコードを記録する流れを示します。<a class="workflow-map-full" href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-path-style-troubleshoot-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

S3シークレットをスクリーンショットやログに含めないでください。ネットワーク設定を変更する前に、元のAPIキーでS3が許可され、有効期限が切れていないことを確認してください。

rcloneのS3バックエンドでは、リリース済みの動作する設定に`provider = Other`、`endpoint = https://api.dosya.dev/s3`、`force_path_style = true`、`region = us-east-1`を使用します。テスト済みの大容量アップロードのしきい値は`64Mi`です。

## 手順

1. 失敗したリクエストURLを調べ、ホスト`api.dosya.dev`上の`/s3/{workspace-id}/{object-key}`になるべきことを確認してください。
2. AWSのデフォルトエンドポイントやパスのない`https://api.dosya.dev`を`https://api.dosya.dev/s3`に置き換えてください。
3. クライアントのパス形式オプションを有効にしてください。名前はツールにより`forcePathStyle`、`s3ForcePathStyle`、`force_path_style`のいずれかです。
4. リージョンを`us-east-1`、バケットをdosyaのワークスペースIDそのものに設定してください。
5. `HEAD`バケットまたは浅い階層の一覧を再試行してください。rcloneだけで**SignatureDoesNotMatch**が返る場合は、上流で書き換えられるヘッダーが署名対象にならないよう`sign_accept_encoding = false`を設定してください。
6. 成功したリクエストが目的のバケットに届くことを確認し、範囲を限定したオブジェクト操作を1つ実行して正確なキーを確認してください。

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="「S3エンドポイントとパス形式のエラーを解決する」の参考画面: dosyaのS3互換アクセスの概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「S3エンドポイントとパス形式のエラーを解決する」の参考画面: dosyaのS3互換アクセスの概要ページ。<a href="/screenshots/developer-s3-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

クライアントがゲートウェイの実際のパスを送信して署名し、dosyaがワークスペースをバケットとして解釈します。リクエストは無関係なAPIルートや仮想ホストではなくS3のルートに届きます。

認証がまだできない場合は、**InvalidAccessKeyId**と**SignatureDoesNotMatch**を区別してください。前者は有効なアクセスIDが必要です。後者はシークレット、ベースパス、署名済みヘッダー、時計、クライアントの正規化を確認する必要があります。

## 関連ガイド

- [S3クライアントを接続する](/integrations/s3-connect)
- [S3の権限を制限する](/developers/s3-permissions)
