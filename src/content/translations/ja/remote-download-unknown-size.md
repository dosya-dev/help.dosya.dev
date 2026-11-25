---
{
  "articleId": "hc-remote-download-unknown-size",
  "locale": "ja",
  "revision": 1,
  "title": "サイズ不明のリモートダウンロードを解決する",
  "summary": "dosyaがサイズが不明なファイルの容量を確保できない場合は、正のContent-LengthまたはContent-Rangeの合計を返すダウンロード元を選ぶか、ローカルにダウンロードします。",
  "category": "integrations",
  "articleSlug": "remote-download-unknown-size",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に「サイズ不明のリモートダウンロードを解決する」をリリース済みの実装とローカルで照合しました：`apps/web/src/pages/integrations/remote-download.tsx`、`apps/api/src/lib/remote-download/probe.ts`、`apps/api/src/lib/remote-download/chunks.ts`、`apps/api/src/lib/remote-download/types.ts`。本番環境の画面は引き続き`apps/web/src/router.tsx`と対応するAPIハンドラーでルーティングされます。未リリースの動作は記載していません。",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "リモートダウンロード サイズ不明",
    "リモートダウンロード失敗の詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "20a21c43d191fdb75d3431cf213eb070d545124c0008f7991d469fbceb987628"
}
---
dosyaは転送方式の選択と容量上限の確認に先立ち、合計バイト数を把握する必要があります。事前確認では`bytes=0-0`を要求します。`206`応答には`Content-Range`の数値の合計が必要で、範囲指定のない応答には数値の`Content-Length`が必要です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" alt="サイズ不明のリモートダウンロードに対処する4段階の手順図。リダイレクト後の最終応答でステータスとサイズのヘッダーを確認します。206ではContent-Rangeの正の合計値が必要で、合計がアスタリスクなら不明です。200では正のContent-Lengthが必要で、ゼロまたは欠落したサイズは拒否されます。1回送信して待機中の行を調べ、実際の合計バイト数を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>サイズ不明のリモートダウンロードを解決する手順図です。リダイレクト後の最終応答でステータスとサイズのヘッダーを確認します。206ではContent-Rangeの正の合計値が必要で、アスタリスクの合計は不明を意味します。200では正のContent-Lengthが必要で、ゼロまたはサイズがない場合は拒否されます。最後に1回送信し、待機中の行に実際の合計バイト数が表示されることを確認します。<a class="workflow-map-full" href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-unknown-size-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

開始時には**The server didn't report a file size, so this link can't be fetched**という通知が表示されます。事前確認はジョブの挿入前に失敗するため、失敗したジョブの行は作成されず、日次のジョブ枠も消費されません。

ゼロ、負数、欠落、不正な形式、JavaScriptで安全に扱えない合計値は拒否されます。`Transfer-Encoding: chunked`だけでは、dosyaが容量を確保するために必要なサイズを得られません。

## 手順

1. サインイン中のブラウザセッションの外で直接HTTPSリンクをテストし、リダイレクト後の最終応答を特定してください。
2. 範囲指定の事前確認に対する応答を調べてください。`206`を受け入れられるのは、`Content-Range`の末尾に`/1048576`のような正の合計値がある場合だけです。
3. サーバーが`200`を返す場合は、正の十進数の`Content-Length`が必要です。ページ本文に記載された推定サイズは該当しません。
4. これらの正確なヘッダーのいずれかを返し、HTMLではなくファイルのバイトデータを返す別のプロバイダーのエクスポートまたはダウンロード用エンドポイントを生成してください。
5. 代わりのURLをリモートダウンロードに貼り付け、対象フォルダーを選択して**ファイルを取得**を1回選んでください。
6. **ダウンロードを開始しました。**を確認し、この転送を頼りにする前に、待機中の行が`-`ではなく実際の合計を示すことを確認してください。

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="「サイズ不明のリモートダウンロードを解決する」の参考画面：dosyaのリモートダウンロードの概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「サイズ不明のリモートダウンロードを解決する」の参考画面：dosyaのリモートダウンロードの概要ページ。<a href="/screenshots/remote-downloads-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 確認できる結果

事前確認で正の既知のサイズが返され、dosyaがポリシーと容量上限を確認して、待機中のジョブが作成されます。範囲指定モードでは強いETagも存在する場合は最大1 TBまで受け入れられます。代替のストリーム方式は10 GiBに制限されます。

ダウンロード元が安定した長さを公開できない場合は、ファイルをローカルにダウンロードして通常のdosyaのアップロードを使ってください。リリース済みのリモートダウンロードAPIには長さ不明のストリーミングモードはありません。

## 関連ガイド

- [リモートダウンロードの問題を解決する](/integrations/remote-download-errors)
- [リモートダウンロードを開始する](/integrations/remote-download-start)
