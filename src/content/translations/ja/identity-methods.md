---
{
  "articleId": "hc-identity-methods",
  "locale": "ja",
  "revision": 2,
  "title": "アカウント情報とサインイン方法を確認する",
  "summary": "アカウントのメールアドレスとパスワードの有無を確認し、OAuthで作成したアカウントにアクセスできなくなることのないよう、メールアドレスとパスワードによるサインインを追加する方法を説明します。",
  "category": "account",
  "articleSlug": "identity-and-sign-in",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "apps/web/src/pages/profile/identity.tsx、apps/web/src/pages/profile/password.tsx、apps/api/src/pages/api/me.ts、apps/api/src/pages/api/me/password.ts、apps/web/src/pages/login.tsxをローカルで確認しました。コードのみの確認で、実際のサインインやプロバイダーへのリクエストは行っていません。",
  "related": [
    "hc-profile-settings",
    "hc-password-reset",
    "hc-two-factor"
  ],
  "keywords": [
    "dosyaサインイン方法",
    "アカウントのパスワード設定",
    "Google GitHub Appleサインイン",
    "アカウント情報"
  ],
  "sourceRevision": 7,
  "sourceHash": "ba74d1fc537808c74ef5dc1d32ed0b80732c28862248c42d0b6959bc96a07f4a"
}
---
dosyaのサインイン画面では、メールアドレスとパスワードのほか、**Googleで続ける**、**GitHubで続ける**、**Appleで続ける**を使用できます。プロフィールには、連携済みプロバイダーの一覧や連携を解除するボタンはありません。表示されるのは、アカウントの確認済みメールアドレスと、使用できるパスワードがあるかどうかです。

Google、GitHub、Appleで作成したアカウントには**パスワード — 未設定**と表示される場合があります。この状態で**パスワードを設定**を使うと、同じアカウントにメールとパスワードによるサインインが追加されます。プロバイダーによるサインインは削除されません。パスワードは**8〜256文字**にする必要があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" alt="確認済みメールアドレス、パスワードの状態、プライベートウィンドウでの安全なサインインテストを結ぶアカウント確認図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption><strong>基本情報</strong>のメールアドレスを確認し、<strong>パスワードと2FA</strong>を確認して、追加したパスワードをプライベートウィンドウで試してください。<a class="workflow-map-full" href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **プロフィール → 基本情報**を開き、**メールアドレス**を確認してください。**確認済み**バッジは保存されているアドレスが確認済みであること、**未確認**はまだ確認されていないことを示します。
2. **プロフィール → パスワードと2FA**を開いてください。
3. **パスワード**の行に**パスワードを変更**が表示される場合、すでにメールアドレスとパスワードでサインインできます。
4. **未設定**と表示される場合は**パスワードを設定**を選択してください。**新しいパスワード**と**新しいパスワードの確認**に、8文字以上256文字以下のパスワードを入力してください。
5. ダイアログで**パスワードを設定**を選択してください。成功すると、**パスワードを設定しました — メールアドレスとパスワードでもサインインできるようになりました。**と表示されます。
6. 現在のセッションを開いたまま、プライベートブラウザウィンドウで**基本情報**のメールアドレスと新しいパスワードを使ってサインインしてください。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="サインインテストに使用するアカウントと一致させる必要があるメールアドレスを示すプロフィールの基本情報画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>パスワードのテストには、ここに表示されている<strong>メールアドレス</strong>を正確に使用してください。表示名を変更しても、このアカウントの識別情報は変わりません。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 仕様と影響

OAuthで作成したアカウントでは、最初のパスワードを設定するときに現在のパスワードは不要です。すでにパスワードがあるアカウントでは、**パスワードを変更**を使用し、**現在のパスワード**を入力する必要があります。パスワードを更新すると、操作に使ったセッションはそのまま維持され、ほかのブラウザやモバイルアプリのセッションは無効になります。それらのデバイスでもう一度サインインできるよう準備しておいてください。

Webのプロフィールでは、パスワードが未設定の状態で2段階認証を有効にできません。後で無効にする際にパスワードの確認が必要なためです。先にパスワードを設定してから、メールまたは認証アプリによる2FAを設定してください。

サインイン画面に表示される、前回使用した方法を示すバッジは、そのブラウザに保存される目印にすぎません。アカウントに連携されたIDプロバイダーを正確に示すものではありません。

## トラブルシューティング

**パスワードが一致しません**は、入力した2つの新しいパスワードが一致しない場合に表示されます。**パスワードが短すぎます**は8文字未満の場合に表示されます。プライベートウィンドウでのテストがうまくいかない場合は、元のセッションを開いたままメールアドレスを再確認し、何度も試さずに[パスワードをリセット](/account/reset-password)してください。

## 結果

アカウントの確認済みメールアドレスとパスワードの状態が分かります。新しいパスワードで同じアカウントにサインインでき、Google、GitHub、Appleによるアクセスも維持されます。

パスワードの代わりにパスキーでサインインすることもできます。[パスキーを追加してサインインする](/account/passkeys)を参照してください。

## 関連ガイド

- [プロフィール設定の更新](/account/profile-settings)
- [パスワードのリセット](/account/reset-password)
- [2段階認証の使用](/account/two-factor)