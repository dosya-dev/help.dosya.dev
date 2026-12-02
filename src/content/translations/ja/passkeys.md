---
{
  "articleId": "hc-passkeys",
  "locale": "ja",
  "revision": 2,
  "title": "パスキーを追加してサインインする",
  "summary": "「パスワードと2FA」でパスキーを作成して名前を付け、顔、指紋、デバイスのPINを使ってWeb、デスクトップ、スマートフォンのdosyaにサインインする方法を説明します。",
  "category": "account",
  "articleSlug": "passkeys",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/web/src/pages/profile/passkeys.tsx、apps/web/src/pages/profile/password.tsx、apps/web/src/components/passkey-prompt.tsx、apps/web/src/pages/login.tsx、apps/web/src/lib/passkey-sign-in.ts、apps/web/src/pages/connect/desktop-passkey.tsx、apps/web/src/i18n/messages/en.json、apps/api/src/pages/api/me/passkeys/options.ts、apps/api/src/pages/api/me/passkeys/index.ts、apps/api/src/pages/api/me/passkeys/prompt.ts、apps/api/src/lib/passkeys/proof.ts、apps/api/src/lib/passkeys/routes.ts、apps/api/src/lib/notifications/catalog.ts、apps/desktop/src/renderer/pages/LoginPage.tsx、apps/mobile/src/profile/PasskeysSection.tsx、apps/mobile/src/ui/PasskeySignIn.tsx、apps/mobile/src/i18n/messages/en.jsonと照合してローカルで確認しました。このガイドのために本番環境でパスキーを作成または使用しておらず、モバイルとデスクトップの手順はデバイスで実行していません。",
  "related": [
    "hc-two-factor",
    "hc-identity-methods",
    "hc-sessions"
  ],
  "keywords": [
    "パスキー",
    "パスキーを追加",
    "パスキーでサインイン",
    "Face IDでサインイン",
    "指紋認証",
    "パスワードなしでサインイン"
  ],
  "sourceRevision": 2,
  "sourceHash": "8ea2be3d7746913c07ac73eb95e3fa6751015d8307c8c0193605a646afc06be7"
}
---
パスキーを使うと、顔、指紋、デバイスのPINでdosyaにサインインできます。パスワードを入力する必要はなく、2段階認証のコードも求められません。パスキーはお使いのデバイスまたはパスワードマネージャーに保管されます。dosyaが保存するのは公開鍵だけで、公開鍵だけではサインインできません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/passkeys-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/passkeys-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/passkeys-help-workflow-2026-11-27.webp" alt="Password &amp; 2FAでパスキーの項目を開く、本人確認をする、パスキーに名前を付けて作成する、そのパスキーでサインインする、の4つのパネルで構成された手順図です。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption><strong>パスワードと2FA</strong>でパスキーを追加し、次回からは<strong>パスキーでサインイン</strong>を使ってください。<a class="workflow-map-full" href="/screenshots/passkeys-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-help-workflow-2026-11-27-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- パスキーに対応したブラウザでdosyaにサインインしてください。対応していない場合は、ページに**このブラウザはパスキーに対応していません。**と表示され、追加ボタンはグレー表示のままになります。
- 本人確認に使う情報を用意しておいてください。アカウントにパスワードがある場合は、そのパスワードを入力します。Google、GitHub、Appleで登録し、パスワードを一度も設定していない場合は、代わりに6桁のコードをメールでお送りします。
- パスキーは、アカウントごとに最大20件まで登録できます。
- パスキーではVaultのロックを解除できません。Vaultでは引き続き専用のパスフレーズが必要です。

## 手順：Webでパスキーを追加する

1. プロフィール画像のメニューを開き、**プロフィール**を選択してから**パスワードと2FA**を選択します。[パスワードと2FA](https://app.dosya.dev/profile/password)から直接開くこともできます。
2. **パスキー**セクションまでスクロールし、**新しいパスキー**を選択します。**新しいパスキー**ダイアログが開きます。
3. 本人確認を行います。
   - パスワードがある場合：**現在のパスワード**に入力し、**続行**を選択します。
   - パスワードがない場合：ダイアログを開くとコードをメールでお送りします。**6桁のコード**に入力し、**続行**を選択します。届かない場合は**コードを再送信**を選択してください。
4. パスキーに名前を付けます。**iPhone**、**Mac**、**Windows**など、お使いのデバイスに基づく名前が提案されます。名前は変更でき、最大60文字まで入力できます。
5. **パスキーを作成**を選択します。ブラウザまたはデバイスから、顔、指紋、PIN、セキュリティキーでの確認を求められます。
6. **パスキーを追加しました。**と、**このパスキーでサインインできるようになりました。**というメッセージが表示されるまで待ちます。

サインイン後に、**Sign in faster with your face or fingerprint.**（顔や指紋ですばやくサインイン）というバーが表示されることもあります。**パスキーを追加**を選択すると同じ手順が始まり、**後で**を選択するとバーが非表示になります。非表示にすると、30日後にもう一度表示されます。2回目に**後で**を選択すると、それ以降は表示されません。

## 手順：モバイルアプリでパスキーを追加する

1. プロフィールを開き、**パスワードと2FA**をタップします。
2. **パスキー**セクションの**パスキーを追加**をタップします。
3. **パスワードの確認**にパスワードを入力するか、**メールで届いたコードを入力**にメールで届いたコードを入力し、**続行**をタップします。
4. システムの確認画面で承認します。パスキーにはスマートフォンの機種名が付きます。

モバイルアプリにはパスキーの名前を変更する機能がありません。分かりやすい名前にしたい場合は、Webから名前を変更してください。

## 結果

新しいパスキーが**パスキー**の一覧に表示されます。名前のほか、**追加日**に続く日付と**Not used yet**（未使用）が1行で表示されます。このパスキーで初めてサインインすると、**前回使用**の日時が表示されるようになります。**同期済み**バッジは、パスワードマネージャーがパスキーをバックアップしていることを示します。この場合、ほかのデバイスでも同じパスキーを使えます。

**A passkey was added to your account**（アカウントにパスキーが追加されました）という件名の通知もお送りします。ご自身で追加していない場合は、すぐにそのパスキーを削除し、パスワードを変更してください。

## 手順：パスキーでサインインする

- **Webの場合：**サインインページで**パスキーでサインイン**を選択し、確認画面で承認します。先にメールアドレスを入力する必要はありません。
- **デスクトップアプリの場合：****パスキーでサインイン**を選択します。ブラウザで**Sign in to the dosya desktop app**というタイトルのページが開きます。そのページで**パスキーでサインイン**を選択します。確認が終わると、ページに**You can return to the desktop app**と表示され、アプリでサインインが完了します。
- **モバイルアプリの場合：**サインイン画面で**パスキーでサインイン**をタップし、確認画面で承認します。

パスキーでサインインすると、通常のセッションが始まります。このセッションは、ほかのデバイスのセッションと同じように[有効なセッション](/account/sessions)に表示されます。

## トラブルシューティング

- **このデバイスには、このアカウントのパスキーがすでにあります。** すでに登録済みのパスキーを使うか、先に古いパスキーを削除してください。
- **Password is incorrect**または**That code is not correct.**：入力した値を確認し、もう一度お試しください。5回間違えた場合は、数分待ってからお試しください。
- **That code has expired. Request a new one.**：コードの有効期間は10分です。**コードを再送信**を選択してください。
- **You have reached the limit of 20 passkeys. Remove one to add another.**：古いパスキーを削除してから、もう一度お試しください。
- **We couldn't sign you in with that passkey. Try again or use another sign-in method.**：パスキーがアカウントから削除されたか、別のアカウントのパスキーである可能性があります。代わりにパスワードまたはプロバイダーでサインインしてください。
- **このデバイスでパスキーを使用できませんでした。もう一度お試しいただくか、別の方法でサインインしてください。** デバイスで確認を完了できませんでした。別のデバイスまたは別のサインイン方法をお試しください。
- デスクトップ用ページに**このリンクは不完全です**と表示される場合は、ブラウザがサインイン情報なしでページを開いています。デスクトップアプリからやり直してください。
- スマートフォンで**パスキーを保存するには、このデバイスのパスワードマネージャーを有効にしてください。**と表示される場合は、パスキーを保存できるパスワードマネージャーがまだありません。スマートフォンの設定でパスワードマネージャーを有効にしてください。

デバイスの確認画面を承認せずに閉じた場合、何も変更されず、エラーも表示されません。準備ができたら、もう一度お試しください。

## 関連ガイド

- [2段階認証を有効にする](/account/two-factor)
- [アカウント情報とサインイン方法を確認する](/account/identity-and-sign-in)
- [パスキーを削除する、またはデバイスを紛失した後に復旧する](/account/passkeys-remove-or-recover)