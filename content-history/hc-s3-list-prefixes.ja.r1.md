---
{
  "articleId": "hc-s3-list-prefixes",
  "locale": "ja",
  "revision": 1,
  "title": "S3でフォルダーとプレフィックスを一覧表示する",
  "summary": "プレフィックスとスラッシュ区切りでdosyaのワークスペースを一覧表示し、各ページ最大1,000キーの全ページをたどって、ファイルオブジェクトとフォルダーの共通プレフィックスを区別します。",
  "category": "integrations",
  "articleSlug": "s3-list-prefixes",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に「S3でフォルダーとプレフィックスを一覧表示する」をリリース済みの実装と照合しました: `apps/api/src/lib/s3/operations/list-buckets.ts`、`apps/api/src/lib/s3/operations/list-objects.ts`、`apps/api/src/pages/s3/[...path].ts`。本番環境では引き続き`apps/web/src/router.tsx`と対応するAPIハンドラーでルーティングされます。未リリースの動作は記載していません。",
  "related": [
    "hc-s3-connect",
    "hc-s3-permissions"
  ],
  "keywords": [
    "S3 プレフィックス 一覧",
    "S3互換クライアントの操作",
    "dosya ヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "15d9bc46f354a22e3e8cea0fa790f6b8600c7f3b6884266d307bdefec36a46b4"
}
---
dosyaは各ワークスペースを、ワークスペースIDを名前とするS3バケットに対応付けます。ファイル名とフォルダー名はキーになり、スラッシュを区切り文字に指定すると、直下のファイルはオブジェクトとして、直下のフォルダーは`CommonPrefixes`として返されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" alt="S3でフォルダーとプレフィックスを一覧表示する4段階の手順図。バケットには表示名ではなく正確なワークスペースIDを使用します。スラッシュ区切りとページ制限を指定し、最大1,000キーを要求します。大文字と小文字を区別し、末尾のスラッシュを残して子プレフィックスに絞ります。継続トークンでページをたどり、IsTruncatedがfalseになったら終了します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>このS3の手順図は、正確なワークスペースIDをバケットに使い、スラッシュ区切りで最大1,000キーを要求し、末尾のスラッシュと大文字・小文字を維持して子プレフィックスに絞り、継続トークンでページをたどってIsTruncatedがfalseになったら終了するまでの流れを示します。<a class="workflow-map-full" href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-list-prefixes-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

S3が許可された読み取り可能またはフルアクセスのAPIキーを使用してください。アップロード専用キーでもクライアントの接続処理でバケットを一覧表示できますが、オブジェクトの一覧取得では**AccessDenied: API key scope 'upload' cannot list files**が返されます。メンバーロールでもS3とファイルへのアクセスを両方許可する必要があります。

フォルダーに固定されたキーでは、そのフォルダーが論理ルートになります。プレフィックスは固定先からの相対パスなので、表示されない親パスを先頭に追加しないでください。

## 手順

1. バケットを一覧表示し、ワークスペースの正確な`wks_…`値を選択してください。表示名で代用しないでください。
2. `delimiter=/`と、`1000`以下の`max-keys`を指定してルートを要求してください。
3. 返された`Contents`と`CommonPrefixes`を分けてください。共通プレフィックスは`/`で終わり、dosyaのフォルダーを表します。
4. `photos/`などの子プレフィックスを1つ選び、大文字・小文字と末尾のスラッシュをそのままにして次の一覧を要求してください。
5. `IsTruncated`がtrueの場合、次のV2リクエストに`NextContinuationToken`を渡してください。V1クライアントでは`NextMarker`で続行してください。
6. 最終ページで切り詰めがないことを確認してから終了し、全結果をdosyaで許可されたフォルダーと比較してください。

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="「S3でフォルダーとプレフィックスを一覧表示する」の参考画面: dosyaのS3互換アクセスの概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「S3でフォルダーとプレフィックスを一覧表示する」の参考画面: dosyaのS3互換アクセスの概要ページ。<a href="/screenshots/developer-s3-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

クライアントは最初の1,000件以降の項目も飛ばさずに、アクセス可能なdosyaの階層をたどります。ファイル名に完全一致するプレフィックスではそのファイルだけが返り、名前の一部を指定すると同じ階層の項目が絞り込まれます。存在しないプレフィックスでは、バケットのルートに範囲を広げず空の結果が返ります。

バケットは表示されるのに内容が表示されない場合は、APIキーのスコープ、メンバーロールのファイル権限、隠しファイルのルール、フォルダーの固定先を確認してください。ワークスペースを固定したキーでは、そのワークスペースだけが一覧表示されます。

## 関連ガイド

- [S3クライアントを接続する](/integrations/s3-connect)
- [S3の権限を制限する](/developers/s3-permissions)
