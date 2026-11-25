---
{
  "articleId": "hc-share-recipient-email-verification",
  "locale": "ja",
  "revision": 1,
  "title": "指定受信者の確認を完了する",
  "summary": "招待されたアドレスで6桁のコードを受け取り、15分以内・5回の試行以内に入力します。受信者リストの有無を明かさずに再試行する方法も確認します。",
  "category": "sharing",
  "articleSlug": "share-recipient-email-verification",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14に現在の実装の動作をローカルで確認しました。本番環境へのデプロイは確認していません。確認先：src/components/share/ShareShell.astro、apps/api/src/pages/api/share/[token]/request-code.ts、apps/api/src/pages/api/share/[token]/verify-code.ts、apps/api/src/lib/share/recipients.ts、apps/api/src/lib/auth.ts。",
  "related": [
    "hc-unavailable-link",
    "hc-share-recipient-verification"
  ],
  "keywords": [
    "共有 受信者 メール確認",
    "共有リンクの受信者アクセス",
    "dosyaヘルプ",
    "ファイル共有"
  ],
  "sourceRevision": 5,
  "sourceHash": "7e6fb91b394e963b827416aa80191b8e30214574a71901a977905d0bab3434f8"
}
---
非公開の共有には、招待された受信箱にアクセスできることの確認が必要です。コード送信の応答は常に同じため、そのアドレスが受信者リストにあるかページからは分かりません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" alt="招待先アドレスを入力し、共通のコード送信応答を読み、15分以内・5回の試行以内に確認して、30分間のアクセス許可を得る4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>招待先の受信箱と最新の6桁のメッセージを使い、確認操作の後、一時的なブラウザのアクセス許可で制限付き共有が再読み込みされるのを待ってください。<a class="workflow-map-full" href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-light-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/share-recipient-email-verification-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **This file was shared privately**で招待を受けた正確なメールアドレスを入力し、**Send code**を選択してください。
2. **If [入力したアドレス] was invited, a 6-digit code is on its way. It expires in 15 minutes.**という、アドレスに関係なく表示される確認を読んでください。招待されていないアドレスでも同じ画面が表示されますが、メールは届きません。
3. 最新の**Your dosya.dev access code**メールを開き、想定した送信者または共有項目について記載されていることを確認してください。別のコードをリクエストすると、未使用の以前のコードは置き換えられます。
4. 15分以内に6桁を入力し、**Verify**を選択してください。コードは5回まで誤入力でき、それ以降は新しいコードが必要です。
5. **That code has expired. Request a new one.**の場合は**Use a different email**を選んでアドレスを再入力し、再度リクエストしてください。**That code is not correct**の場合は入力欄を消し、最新のメールのコードだけを使ってください。
6. 成功したら共有が再読み込みされるのを待ってください。ブラウザに30分間の受信者アクセス許可が与えられます。送信者はそのアドレスが確認されたことを確認できますが、個々の閲覧・ダウンロード行は匿名のままです。

<figure class="help-screenshot"><a href="/screenshots/password-recipient-2026-10-10.webp"><img src="/screenshots/password-recipient-2026-10-10.webp" alt="保護された共有を開く前に表示される受信者向けの認証画面。" width="660" height="600" loading="lazy" decoding="async" /></a><figcaption>非公開リンクでは最初に**This file was shared privately**が表示されます。パスワードを求められる前に招待先の受信箱と最新の6桁のコードを使用してください。<a href="/screenshots/password-recipient-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できること

招待先アドレスで共有コンテンツに到達し、ブラウザに30分間のアクセス許可が与えられます。リクエストの応答やアクセスログから受信者リストに含まれているかは分かりません。

**コードのリクエストはリンクとIPごとに15分間で5回、コードの確認は同じ期間にリンクとIPごとに10リクエストまでです。**
**コードはこの確認専用です。共有者やサポートに送らないでください。**

## 関連ガイド

- [利用できないリンクを開く](/sharing/unavailable-link)
- [受信者確認を使用する](/sharing/share-recipient-verification)
