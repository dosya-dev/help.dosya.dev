---
{
  "articleId": "hc-s3-endpoint-region",
  "locale": "ja",
  "revision": 1,
  "title": "S3クライアントのエンドポイントとリージョンを設定する",
  "summary": "dosyaの正確なエンドポイント、署名用リージョンus-east-1、パス形式のアドレス指定、ワークスペースのバケット、1回だけ表示される認証情報をS3クライアントに設定します。",
  "category": "integrations",
  "articleSlug": "s3-endpoint-region",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に「S3クライアントのエンドポイントとリージョンを設定する」をリリース済みの実装とローカルで照合しました：`apps/web/src/components/api-keys/api-keys-section.tsx`、`apps/api/src/pages/api/me/api-keys/s3-credentials.ts`、`apps/web/src/lib/integrations.ts`、`packages/prod-smoke/src/lanes/s3.ts`。本番環境の画面は引き続き`apps/web/src/router.tsx`と対応するAPIハンドラーでルーティングされます。未リリースの動作は記載していません。",
  "related": [
    "hc-webdav-connect",
    "hc-api-key-protocols"
  ],
  "keywords": [
    "S3 エンドポイント リージョン",
    "プロトコルクライアントの手順",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "f1f555a6fd12f833865536ea57845157e74b37346d92811015404c374c095045"
}
---
既存のdosya APIキーからS3認証情報を作成し、リリース済みのダイアログに表示されるゲートウェイの値を正確に設定します。S3シークレットはダイアログを閉じた後に再取得できません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" alt="S3クライアントのエンドポイントとリージョンを設定する4段階の手順図。APIキーの設定でS3を有効にし、S3ゲートウェイの制限を必須にします。アクセスIDと1回だけ表示されるシークレットをコピーし、ダイアログを閉じる前に両方を保存します。エンドポイント/s3とus-east-1を設定し、パス形式のアドレス指定を選択します。APIのスコープとメンバーロールの両方を満たす、許可されたキープレフィックスを一覧表示します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>S3クライアントを設定する手順図です。APIキーの設定でS3を有効にし、S3ゲートウェイの制限を必須にします。アクセスIDと1回だけ表示されるシークレットをコピーし、ダイアログを閉じる前に両方を保存します。エンドポイント/s3とus-east-1を設定してパス形式のアドレス指定を選び、APIスコープとメンバーロールの両方で許可されたキープレフィックスを一覧表示します。<a class="workflow-map-full" href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-light-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/s3-endpoint-region-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

**プロフィール → API（APIキー）**で、プロトコルが制限されていないか、**「S3」ゲートウェイ**を明示的に含むキーを使ってください。ワークスペースに固定されたキーには、現在のメンバーシップとS3を利用できるロールも必要です。期限切れのキーは有効にできません。

用途に合わせて**読み取り専用**、**アップロードのみ**、**フルアクセス**を選び、可能な場合はワークスペースまたはフォルダーを絞ってください。フォルダーアンカーは、その認証情報から見えるS3のルートになります。

## 手順

1. 対象のAPIキーの行を展開し、S3セクションで**有効化**を選択してください。キーがない場合は作成し、プロトコルの制限に**「S3」ゲートウェイ**を含めてください。
2. **S3認証情報**で**アクセスキーID**と**シークレットアクセスキー**をコピーし、ダイアログを閉じる前に保護されたクライアントプロファイルに保存してください。
3. 表示どおりに**エンドポイント**を`https://api.dosya.dev/s3`、**リージョン**を`us-east-1`に正確に設定してください。
4. パス形式のアドレス指定を有効にし、正確なワークスペースIDをバケット名に使ってください。
5. キーのスコープとロールが許可する範囲で、破壊的な変更を行わないバケットまたはプレフィックスの一覧表示を実行してください。アップロード専用キーでは既存ファイルを一覧表示できません。
6. 目的のワークスペースが表示され、許可されている既知のキーが返されることを確認してください。その後、端末の履歴や一時ファイルから認証情報を削除してください。

## 確認できる結果

クライアントはAWS Signature V4を使って`/s3/{workspace-id}/…`からdosyaに接続します。アクセスキーはAPIキーの行で引き続き表示されますが、**S3認証情報**を開き直してもシークレットは再取得できません。ローテーションには新しいAPIキーが必要です。

**有効化**がない場合は、キーのプロトコル制限と有効期限を調べてください。サーバーは、S3を除外したキー、期限切れのキー、ワークスペースのメンバーシップを失ったキー、S3へのアクセス権がないロールについて、S3認証情報の作成を拒否します。

## 関連ガイド

- [WebDAVで接続する](/integrations/webdav)
- [プロトコルのアクセスを制限する](/developers/api-key-protocols)
