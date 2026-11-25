---
{
  "articleId": "hc-api-errors-pagination",
  "locale": "ja",
  "revision": 1,
  "title": "REST APIのエラーとページ分割に対処する",
  "summary": "ファイルを飛ばさずにページ番号ごとの結果を処理し、dosya APIの失敗をステータスと本文で分類して、安全に繰り返せる操作だけを再試行します。",
  "category": "developers",
  "articleSlug": "api-errors-pagination",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/api/src/middleware.ts、apps/api/src/lib/rate-limit.ts、apps/api/src/lib/paging.ts、src/pages/developer/api.astroと照らし合わせてローカルで確認しました。本番環境の状態：書き直したエラーとページ分割の手順は、まだ実際の応答と比較していません。",
  "related": [
    "hc-rest-api-connect",
    "hc-api-key-scopes"
  ],
  "keywords": [
    "APIエラー ページ分割",
    "REST APIファイル操作",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "1fb18880cb47b46482b7657bc5d8b4260b6a916e90af7443f899ea4d2edab84b"
}
---
信頼できるクライアントは、ページの状態、認証の失敗、権限による拒否、競合、一時的な制限を別々の結果として扱います。dosyaのファイル一覧では継続トークンを使用しません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" alt="1ページ目のリクエスト、total_pagesに従うページ送り、ヘッダーを使ったエラーの分類、安全な再試行後の一意のファイルIDの照合を示す4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>1ページ目のリクエスト、total_pagesに従うページ送り、ヘッダーを使ったエラーの分類、安全な再試行後の一意のファイルIDの照合を示す4つのパネル。 <a class="workflow-map-full" href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-light-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/api-errors-pagination-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 応答の形式

成功時のJSONには通常`ok:true`が含まれます。失敗時は通常`{ "ok":false, "error":"…" }`を使用します。`folder_locked`などの構造化エラーにはフィールドが追加されることがあります。機密情報を除いたログにHTTPステータスとエラー本文全体を保存してください。

`GET /api/files`は`page`と`per_page`を使用します。応答の`pagination`オブジェクトには`page`、`per_page`、`total_files`、`total_pages`が含まれます。

## 手順

1. ワークスペース、フォルダー、フィルター、並べ替え、`per_page`を固定して1ページ目をリクエストし、処理中はそれらのクエリ値を変えないでください。
2. 各ファイルを`id`で処理し、現在のページ番号を保存して、同じ応答から`pagination.total_pages`を読み取ってください。
3. 処理したページが`total_pages`と等しくなるまで`page`を増やしてください。カーソル、継続情報、`next_page`フィールドは探さないでください。
4. 成功以外の応答では、Bearerキーを保存せず、ステータス、`error`、`Retry-After`、レート制限ヘッダーを記録してください。
5. 429と再試行可能な503は`Retry-After`の後に再試行してください。GET、HEAD、または文書化されたマルチパートのパート再試行は繰り返せますが、変更操作を再実行する前に状態を確認してください。
6. 最後に処理済みファイルIDを照合し、未解決の失敗を残したままページ全体を完了としないでください。

## ステータスと待機時間の規則

401 `Invalid or expired API key`では認証情報や有効期限を確認してください。一時的な認証情報の照会エラーでは、代わりに`Retry-After: 5`を伴う503 `Service temporarily unavailable`が返ります。403はスコープ、利用先、ワークスペースの固定先、ロール、ロック、その他のアクセス規則によって発生します。404は非表示または範囲制限されたリソースを意図的に隠す場合があります。409は状態の競合を示します。429の本文には`Too many requests`が含まれます。

ほとんどのAPI応答には`X-RateLimit-Limit`、`X-RateLimit-Remaining`、`X-RateLimit-Reset`が含まれます。認証済みファイル一覧のポーリングにはユーザーあたり1分間に600回の枠が適用され、60秒間に600回のIP制限も通過する必要があります。一般的なREST通信とアップロードの初期化はユーザーあたり1分間に300回です。プランまたはキーごとの上限がそれより低い場合は、そちらが先に適用されます。

ファイルのページ分割はオフセット方式のため、走査中の追加や削除によって後続ページの行がずれることがあります。安定したエクスポートには並行する変更を停止し、それができない場合はファイルIDで重複を除いてください。

## 期待される結果

処理中の各ページ番号は最大1回処理され、すべてのファイルIDが照合されます。再試行可能な応答ではサーバーが指定した時間だけ待機し、恒久的な拒否は対処できる状態で残ります。

<figure class="help-screenshot"><a href="/screenshots/api-key-permission-2026-10-10.webp"><img src="/screenshots/api-key-permission-2026-10-10.webp" alt="「REST APIのエラーとページ分割に対処する」の参考画面：連携に付与するアクセスを示すdosyaのAPIキー権限選択画面。" width="582" height="666" loading="lazy" decoding="async" /></a><figcaption>「REST APIのエラーとページ分割に対処する」の参考画面：連携に付与するアクセスを示すdosyaのAPIキー権限選択画面。 <a href="/screenshots/api-key-permission-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 関連ガイド

- [REST APIクイックスタート](/developers/rest-api-quickstart)
- [APIキーのスコープ](/developers/api-key-scopes)
