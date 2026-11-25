---
{
  "articleId": "hc-remote-download-direct-url",
  "locale": "ja",
  "revision": 1,
  "title": "ファイルへの直接URLと共有ページを見分ける",
  "summary": "HTTPS URLがHTMLの共有ページ、サインイン画面、またはブロックされるリダイレクト経路ではなく、信頼できるサイズ情報とともにファイルデータを返すか安全に確認します。",
  "category": "integrations",
  "articleSlug": "remote-download-direct-url",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "「ファイルへの直接URLと共有ページを見分ける」について、2026-10-14にリリース済みの実装と照合してローカルで確認しました：`apps/web/src/pages/integrations/remote-download.tsx`、`apps/api/src/lib/remote-download/probe.ts`、`apps/api/src/lib/ssrf-guard.ts`。本番画面は引き続き`apps/web/src/router.tsx`と対応するAPIハンドラーでルーティングされています。未リリースの動作は記載していません。",
  "related": [
    "hc-remote-download-errors",
    "hc-remote-download-start"
  ],
  "keywords": [
    "リモートダウンロード 直接URL",
    "リモートダウンロードの失敗の詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "1150e8134b1169e54fdcb73030e26cce571049899607e0416e456b8648279960"
}
---
Remote downloadフォームにはファイルデータを直接返すURLが必要です。dosyaは`GET`と`Range: bytes=0-0`でURLを調べます。ブラウザにダウンロードボタンが表示されても、HTMLとXHTMLの応答は共有ページとして扱われます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" alt="直接ファイルURLと共有ページを見分ける4段階のフロー図。プロバイダーのCookieなしで候補URLを開き、ファイルデータが返ることを確認します。リダイレクトを一つずつ調べ、公開HTTPSとポート443を確認します。最終応答のサイズヘッダーでContent-Rangeの合計またはContent-Lengthを確認します。キューに入ったファイル名とサイズをプロバイダーのファイルと照合します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この図は、プロバイダーのCookieなしで候補URLを開き、ファイルデータが返ることを確認する流れを示します。リダイレクトを一つずつ調べて公開HTTPSとポート443を確認し、最終応答のサイズヘッダーにContent-Rangeの合計またはContent-Lengthがあることを確認します。キューに入ったファイル名とサイズをプロバイダーのファイルと照合します。<a class="workflow-map-full" href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-light-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/remote-download-direct-url-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

許可された公開HTTPS URLをポート443で使用してください。dosyaはCookie、対話的なサインイン状態、カスタムリクエストヘッダーを転送しないため、ブラウザのセッションなしで動作するソースが必要です。

使用可能な応答は、`206`応答の場合は`Content-Range`で、それ以外の場合は数値の`Content-Length`で正の合計サイズを返します。dosyaは最大5回のリダイレクトをたどり、各段階で公開アドレスのチェックを行います。

## 手順

1. プロバイダーからサインアウトしたブラウザのプライベートウィンドウで候補のリンクを開きます。
2. サインインを求めるページ、共有操作を表示するページ、または実際のファイル応答を開始せずHTMLを返すページは使用しないでください。
3. リダイレクト後の最終HTTPSアドレスを調べ、ローカルホスト名、プライベートIP、443以外のポートを使用していないことを確認します。
4. 応答が正のバイト長を示すことを確認します。合計サイズのないチャンク転送ストリームはリモートダウンロード用に予約できません。
5. 最終的な直接URLを**連携 → リモートダウンロード**に貼り付け、保存先を選んで**ファイルを取得**を選択します。
6. **ダウンロードを開始しました。**を確認し、ページを離れる前にキューに入ったファイル名と合計バイト数をプロバイダーのファイルと照合します。

<figure class="help-screenshot"><a href="/screenshots/remote-downloads-overview-2026-10-13.webp"><img src="/screenshots/remote-downloads-overview-2026-10-13.webp" alt="直接ファイルURLの確認に関する参考画面：dosyaのRemote Downloads概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>直接ファイルURLの確認に関する参考画面：dosyaのRemote Downloads概要ページ。<a href="/screenshots/remote-downloads-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

チェックで応答が受け付けられると、`Content-Disposition`または最終URLからファイル名が決定され、合計バイト数が判明したジョブが作成されます。保存される名前は安全な形式に変換され、200文字以内に制限されます。

**ファイルへの直接リンクではありません**はソースがHTMLを返したことを示します。**Source returned HTTP N**は最終応答がHTTPエラーステータスを返したことを示します。共有ページを再利用せず、プロバイダーのダウンロードURLを生成してください。

## 関連ガイド

- [リモートダウンロードのトラブルシューティング](/integrations/remote-download-errors)
- [リモートダウンロードを開始する](/integrations/remote-download-start)
