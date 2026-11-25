---
{
  "articleId": "hc-share-recipient-report-problem",
  "locale": "ja",
  "revision": 1,
  "title": "共有リンクのアクセス問題を報告する",
  "summary": "共有ページの正確な状態と安全な情報を記録し、送信者またはdosyaに連絡します。パスワードやコードを明かさず、URLが入力済みの不正利用報告フォームも使用できます。",
  "category": "sharing",
  "articleSlug": "share-recipient-report-problem",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14に現在の実装の動作をローカルで確認しました。本番環境へのデプロイは確認していません。確認先：src/components/share/ShareShell.astro、src/pages/report-abuse.astro、apps/api/src/pages/api/share/[token].ts、apps/api/src/pages/api/share/[token]/download.ts。2026-10-23にsrc/components/share/ShareShell.astro、apps/api/src/pages/api/share/[token]/download-all.ts、apps/api/src/pages/api/share/[token]/unlock.ts、apps/api/src/lib/share/apply-update.tsを限定的に確認しました。現在のバンドルZIPの提供とネットワークエラーからの復旧に合わせて修正しました。レスポンスがないことはリクエストが処理されなかった証拠にはならず、パスワード変更は独立したトークン・IP単位の制限をリセットしません。記事全体の既存のレビュー日と画像の対象範囲は維持しています。本番環境で受信者側の操作は行っていません。",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "共有 受信者 問題を報告",
    "共有リンクの受信者アクセス",
    "dosyaヘルプ",
    "ファイル共有"
  ],
  "sourceRevision": 6,
  "sourceHash": "289b7c3886bfa66b3dd9044a90bb3441f811a4ae682795e8df846f9766010427"
}
---
表示されたタイトル、時刻、ブラウザ、共有URLを記録し、シークレットを除いて報告してください。公開ページには**Contact**と、現在のリンクが入力済みの**Report abuse**フォームがあります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" alt="安全なエラー情報を記録し、一時的な障害を1回再試行し、Contactを選び、有害なコンテンツにはReport abuseを使用する4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>パスワード、メールコード、公開URLを公開せず、シークレット以外の正確な情報を適切な経路で送ってください。<a class="workflow-map-full" href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-report-problem-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 正確なエラーのタイトルと説明、タイムゾーンを含む現在時刻、デバイス、ブラウザのバージョン、メールまたはパスワードの確認前後のどちらで問題が発生したかを記録してください。
2. 送信者またはdosyaサポートに伝えるため、完全な共有URLを非公開で記録してください。公開リンクのURLを持つ人はコンテンツを開ける場合があるため、公の場に投稿しないでください。
3. 接続を確認した後、**Could not reach the server. Try again.**、**Could not load that folder.**、**Could not load this link**の場合は1回再試行してください。レスポンスがないことはサーバーがリクエストを処理していない証拠にはなりません。パスワードやコードを繰り返し送信しないでください。**Link expired**、**Link turned off**、**No longer available**、**Not available in your region**などの利用できない状態は繰り返さずに記録してください。
4. 期限切れまたは無効化されたリンク、誤った招待先アドレス、パスワード、閲覧のみのポリシー、使い切ったダウンロード上限、削除された対象については、まず送信者に連絡してください。これらを変更できるのはオーナーだけです。
5. dosyaのサービスの問題は共有ページのフッターで**Contact**を選択してください。手順1の安全な情報を含め、パスワードや6桁のメールコードは含めないでください。
6. 有害または権限のないコンテンツには**Report abuse**を選択してください。現在の共有URLが入力済みのフォームが開きます。内容を確認し、求められた説明を追加して、そのページから送信してください。

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="送信者に連絡する前に、正確なパスワードまたは確認のエラーを記録できる受信者向け認証画面。" width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>認証画面に表示されたタイトルとメッセージを記録し、入力したパスワードや6桁のコードは含めないでください。<a href="/screenshots/password-recipient-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できること

送信者またはdosyaが調査に必要なシークレット以外の正確な状態を受け取り、パスワードとワンタイムコードは報告に含まれません。

公開ページの**Copy link**でURLをコピーして非公開の報告に使用できますが、公開リンクでは転送によってアクセスできる人が増える場合があります。
**スクリーンショットにはファイル名、送信者のブランド、受信者のメールアドレスが写る場合があります。不要な場合は隠してください。**

## 関連ガイド

- [利用できないリンクを開く](/sharing/unavailable-link)
- [受信者確認を使用する](/sharing/share-recipient-verification)
