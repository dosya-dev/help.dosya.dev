---
{
  "articleId": "hc-share-recipient-password",
  "locale": "ja",
  "revision": 1,
  "title": "共有リンクのパスワードを安全に入力する",
  "summary": "送信者から受け取ったパスワードを入力し、ネットワークやロックアウトの問題に対処します。ブラウザへの30分間のアクセス許可と完全ロック時のプライバシー動作を確認します。",
  "category": "sharing",
  "articleSlug": "share-recipient-password",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に現在のソースの動作と照合してローカルで確認しました。本番環境へのデプロイは未確認です。参照：src/components/share/ShareShell.astro、apps/api/src/pages/api/share/[token]/unlock.ts、apps/api/src/lib/unlock-throttle.ts、apps/api/src/lib/auth.ts、apps/api/src/lib/share/apply-update.ts。2026-10-23にsrc/components/share/ShareShell.astro、apps/api/src/pages/api/share/[token]/download-all.ts、apps/api/src/pages/api/share/[token]/unlock.ts、apps/api/src/lib/share/apply-update.tsと照合して限定的な修正を確認しました。現在のバンドルZIP配信とネットワークエラーからの復旧に合わせています。応答がないことはリクエストが処理されなかった証拠にはならず、パスワード変更は独立したトークンとIPの制限をリセットしません。記事全体の既存の確認日とキャプチャーは元の範囲を維持しています。本番環境で受信者として操作していません。",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "共有 受信者 パスワード",
    "共有リンク 受信者 アクセス",
    "dosyaヘルプ",
    "ファイル共有"
  ],
  "sourceRevision": 6,
  "sourceHash": "763f66b10734627a22a5f10f4ac22999261f79c29fb50a3e906e7a6fd663b77e"
}
---
パスワードによるアクセスはdosyaアカウントとは別です。ページは入力されたパスワードの前後の空白を取り除き、推測による試行を制限します。正しいパスワードでロックを解除すると、現在のブラウザに30分間アクセスを許可します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" alt="パスワード画面を確認し、別の経路で秘密情報を受け取り、5回の試行によるロックアウトを避け、30分間のロック解除セッションを確認する4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>別途受け取ったパスワードを繰り返し推測せずに入力し、署名付きのブラウザアクセス許可が有効な間に目的の内容を確認してください。<a class="workflow-map-full" href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-password-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-password-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **This file is password protected**または**This file is fully locked**の画面で、ブランドが送信者と一致することを確認してください。完全ロックモードではロック解除までファイルの詳細を意図的に表示しません。
2. 送信者と決めた別の経路でパスワードを受け取ってください。**Password**に貼り付けます。ページは先頭と末尾の空白を取り除きます。
3. **Unlock**を1回選択してください。パスワードが違う場合は**Incorrect password**または代替の**That password is not correct.**が表示されます。**Could not reach the server. Try again.**は、応答を完了または読み取れなかったことを意味し、サーバーが試行を処理しなかった証拠にはなりません。接続を確認してから、後でもう一度だけ試してください。
4. 推測しないでください。dosyaは共有トークンとIPごとに15分間で5回のパスワード試行を許可し、連続して5回間違えるとリンク自体が15分間ロックされます。
5. **Too many attempts, try again later.**と表示された場合は、ロックアウトが終わるまで待つか、送信者にモバイルでパスワードを更新してもらってください。パスワードの変更はリンクに保存されたロック解除の試行制限を消去しますが、独立したトークンとIPごとの試行制限はリセットしません。
6. 成功したら目的の内容を確認してください。dosyaは署名付きの30分間有効なブラウザCookieを保存するため、期限まで再読み込みしても入力画面は表示されません。新しいプライベートウィンドウでは再びロック解除が必要です。

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="保護された共有が表示される前の、受信者向けパスワード画面。" width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>この画面で別途受け取ったパスワードを入力してください。完全ロックのリンクでは、それ以前にファイルのメタデータを意図的に表示しません。<a href="/screenshots/password-recipient-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できる結果

正しいパスワードを入力すると共有された内容が表示され、そのブラウザだけに一時的なアクセスが許可されます。失敗が続くと15分間のロックアウトが明示され、試行が止まります。

**受信者が制限され、パスワードでも保護されたリンクでは、このパスワード画面の前にメール認証が必要です。**
**問題報告にパスワードを含めたり、共有URLと同じメッセージで送ったりしないでください。**

## 関連ガイド

- [利用できないリンクを開く](/sharing/unavailable-link)
- [受信者の認証を使う](/sharing/share-recipient-verification)
