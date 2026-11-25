---
{
  "articleId": "hc-api-stream-download",
  "locale": "ja",
  "revision": 1,
  "title": "APIのダウンロードをディスクにストリーミングする",
  "summary": "dosyaの保護されたダウンロードリダイレクトをAPIキーを転送せずにたどり、ストレージのバイトをディスクにストリーミングして、保存したファイルをメタデータと照合します。",
  "category": "developers",
  "articleSlug": "api-stream-download",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/api/src/pages/api/files/[id]/index.ts、apps/api/src/pages/api/files/[id]/download.ts、apps/api/src/pages/api/files/[id]/download-url.ts、apps/api/src/pages/api/files/[id]/raw.ts、apps/api/src/lib/download-ttl.tsと照らし合わせてローカルで確認しました。本番環境からのダウンロードは行っていません。",
  "related": [
    "hc-api-list-files",
    "hc-api-errors-pagination"
  ],
  "keywords": [
    "APIストリーミング ダウンロード",
    "REST API読み取りの手順",
    "dosyaヘルプ",
    "クラウドストレージAPI"
  ],
  "sourceRevision": 5,
  "sourceHash": "95d99f815c9dac9ded90c7251be6e135ec444f65be10a3e511bcd0ce67e8d2af"
}
---
標準のダウンロードルートはリクエストを認可した後、5分間有効な署名済みストレージURLへのHTTP 302を返します。rawルートはdosya上に留まり、バイト範囲に対応します。これらは異なる仕様です。302応答自体はファイルストリームではありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-stream-download-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/api-stream-download-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" alt="ファイルのメタデータの記録、保護された302のURLの取得、dosyaの認証情報を使わないストリーミング、バイト数の検証を示す4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ファイルのメタデータの記録、保護された302のURLの取得、dosyaの認証情報を使わないストリーミング、バイト数の検証を示す図。 <a class="workflow-map-full" href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-light-href="/screenshots/api-stream-download-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/api-stream-download-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- 読み取りスコープのAPIキーで十分ですが、ワークスペースのロールにはファイルページへのアクセスと`download_files`が必要です。
- ファイルIDを確認してください。以前のバージョンには`version=N`を追加し、ロック解除トークンを受け取った場合に限り`ut=token`を追加してください。
- 中断された応答で正常なファイルを上書きしないよう、一時的なローカルパスに書き込んでください。

## 手順

1. 先にメタデータを取得し、想定する名前とサイズを記録してください。選択したバージョンやロック解除の条件が呼び出し元の意図と異なる場合は処理を拒否してください。
2. 自動リダイレクトを無効にして`GET /api/files/file_id/download`をリクエストしてください。302を確認し、`Location`を読み取ってください。署名済みURLは通常300秒後に期限切れになります。
3. `Authorization`やdosyaのAPIキーを付けず、別のリクエストで`Location`を開いてください。オブジェクト全体をバッファーに保存せず、応答のチャンクを一時ファイルにストリーミングしてください。
4. または`GET /api/files/file_id/download-url`を呼び出してください。JSONには`url`、`size`、`name`、`region`が含まれます。リクエストするTTLの初期値は300秒、上限は3600秒です。
5. バイト転送を再開するには`GET /api/files/file_id/raw`と`Range: bytes=start-`を使用してください。206と`Accept-Ranges`が返ります。オブジェクトの範囲外には416が返ります。
6. ストリームが閉じたら、書き込んだバイト数をメタデータまたはdownload-urlの`size`と比較してください。検証後にのみ一時ファイルの名前を変更して所定の場所に配置してください。

<figure class="help-screenshot"><a href="/screenshots/developer-api-overview-2026-10-13.webp"><img src="/screenshots/developer-api-overview-2026-10-13.webp" alt="APIダウンロードをディスクにストリーミングするためのAPIとSDKの入口があるdosyaの開発者向け概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>開発者向け概要には「APIのダウンロードをディスクにストリーミングする」で参照するAPIとSDKの入口があります。 <a href="/screenshots/developer-api-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

クライアントはストレージホストにAPI認証情報を渡さず、オブジェクト全体を保存します。完全なダウンロードは想定バイト数と一致し、再開したrawリクエストは正しい残りの範囲を返します。

## トラブルシューティング

**最初の応答が302です。** これは標準ルートの成功時の仕様です。認証情報を付けないリクエストで`Location`をたどってください。

**署名済みURLの有効期限が切れました。** 再認可後に新しいURLをリクエストしてください。クエリ文字列を編集しないでください。

**rawリクエストが416を返します。** ローカルの部分ファイルのサイズを現在のリモートサイズと比較してください。部分ファイルが大きすぎる場合や別のバージョンに属する場合は、最初からやり直してください。

## 関連ガイド

- [APIでファイルを一覧表示する](/developers/api-list-files)
- [APIエラーに対処する](/developers/api-errors-pagination)
