---
{
  "articleId": "hc-s3-resolve-prefix-denied",
  "locale": "ja",
  "revision": 1,
  "title": "S3プレフィックスへのアクセス拒否を解決する",
  "summary": "アクセス範囲を安全に広げる前に、バケットと相対プレフィックスをAPIキーのワークスペースまたはフォルダーアンカー、ロールの権限、読み取りスコープと照合します。",
  "category": "integrations",
  "articleSlug": "s3-resolve-prefix-denied",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に「S3プレフィックスへのアクセス拒否を解決する」をリリース済みの実装とローカルで照合しました：`apps/web/src/components/api-keys/create-key-dialog.tsx`、`apps/api/src/pages/s3/[...path].ts`、`apps/api/src/lib/s3/operations/list-objects.ts`、`apps/api/src/lib/s3/operations/put-object.ts`。本番環境の画面は引き続き`apps/web/src/router.tsx`と対応するAPIハンドラーでルーティングされます。未リリースの動作は記載していません。",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "S3 プレフィックス アクセス拒否",
    "S3互換接続の安定性",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "ac84db25ed4e4d886d07b3c3a16e0b189cfbc17c667201f3f4a6f15e2b76c103"
}
---
S3のアクセス範囲は、APIキーのアクセス経路、スコープ、ワークスペース、フォルダーアンカー、ユーザーのメンバーロール、IPと利用可能時間の条件、利用制限の共通範囲です。既存のキーを編集してこの共通範囲を広げることはできません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" alt="S3プレフィックスへのアクセス拒否を解決する4段階の手順図。バケットをキーに固定されたワークスペースと照合し、正確なwks_…ワークスペースIDを使います。要求するキーをフォルダーアンカーの下で解決し、アンカーからの相対パスにします。一覧表示には読み取りまたはフルアクセスのスコープを使い、メンバーロールにも読み取り権限が必要です。より広いアクセスが必要な場合のみ設定を複製し、古いキー自体の範囲は広げません。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>S3プレフィックスへのアクセス拒否を解決する手順図です。バケットをキーに固定されたワークスペースと照合し、正確なwks_…ワークスペースIDを使います。要求するキーをフォルダーアンカーの下で解決し、アンカーからの相対パスにします。一覧表示には読み取りまたはフルアクセスのスコープを使い、メンバーロールにも読み取り権限が必要です。より広いアクセスが必要な場合のみ設定を複製し、古いキー自体の範囲は広げません。<a class="workflow-map-full" href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-resolve-prefix-denied-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

**プロフィール → API（APIキー）**でキーを展開し、**プロトコル**、**ワークスペース**、設定されている場合は**フォルダー**の値を確認してください。フォルダーアンカーはS3のルートとして表示されるため、オブジェクトキーはそこからの相対パスになります。

よくある拒否には**This API key is pinned to a different workspace**、**This API key’s anchor folder is no longer available**、**This role cannot list files**、**API key scope 'upload' cannot list files**があります。

## 手順

1. 設定されたバケットをキーに固定されたワークスペースIDと比較してください。別のワークスペースや表示名を指定している場合はクライアントを修正します。
2. 要求するプレフィックスからアンカーの親パスを取り除いてください。`Projects`に固定されたキーでは、`Projects/2026/report.pdf`ではなく`2026/report.pdf`を要求します。
3. アンカーフォルダーが存在し、ゴミ箱にないことと、現在のメンバーの制限範囲に認証情報のアンカーが引き続き含まれることを確認してください。
4. 操作をキーのスコープに合わせてください。一覧表示には読み取りまたはフルアクセス、新しいオブジェクトにはアップロードまたはフルアクセスを使います。
5. メンバーロールのS3アクセス権、一覧表示時のファイルアクセス権、書き込み時のアップロード権限、存在しないプレフィックス部分を作成するためのフォルダー作成権限を確認してください。
6. より広いアクセス範囲が本当に必要な場合は**重複した設定を作成**を使い、新しいワークスペースまたはフォルダーの境界を必要最小限に選びます。S3認証情報を生成して有効にし、古いキーを無効化する前に再テストしてください。

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="「S3プレフィックスへのアクセス拒否を解決する」の参考画面：dosyaのS3互換アクセスの概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「S3プレフィックスへのアクセス拒否を解決する」の参考画面：dosyaのS3互換アクセスの概要ページ。<a href="/screenshots/developer-s3-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 確認できる結果

クライアントは許可されたワークスペースのフォルダー階層内で動作し、その上位にはアクセスできません。dosyaのキーはアクセス範囲を編集する方式ではなく作成と無効化で管理されるため、別のアンカーには代替キーが必要です。

書き込みだけが必要な場合は、一覧表示が拒否されてもアップロード専用キーが適切な場合があります。確認だけのためにその認証情報の範囲を広げず、dosyaのWebアプリまたは読み取りを許可された別の認証情報で作成したオブジェクトを確認してください。

## 関連ガイド

- [S3互換ツールで接続する](/integrations/s3-connect)
- [S3アクセスの問題を解決する](/troubleshooting/s3)
