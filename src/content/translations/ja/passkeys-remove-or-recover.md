---
{
  "articleId": "hc-passkeys-remove-or-recover",
  "locale": "ja",
  "revision": 2,
  "title": "パスキーを削除する、またはデバイスを紛失した後に復旧する",
  "summary": "dosyaのパスキーの名前を変更または削除する方法と、パスキーを保存したスマートフォンやノートパソコンを紛失したとき、盗まれたとき、買い替えたときの対処法を説明します。パスワードのリセットが役立つ場面も紹介します。",
  "category": "account",
  "articleSlug": "passkeys-remove-or-recover",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-11-27にapps/web/src/pages/profile/passkeys.tsx、apps/web/src/i18n/messages/en.json、apps/api/src/pages/api/me/passkeys/[id].ts、apps/api/src/lib/passkeys/assertion.ts、apps/api/src/lib/passkeys/reset.ts、apps/api/src/pages/api/auth/reset-password.ts、apps/api/src/pages/api/auth/reset-password-code.ts、apps/api/src/lib/notifications/catalog.ts、apps/mobile/src/profile/PasskeysSection.tsx、apps/mobile/src/i18n/messages/en.jsonと照合してローカルで確認しました。本番環境でパスキーの名前の変更、削除、リセットは行っておらず、モバイルアプリはデバイスで実行していません。",
  "related": [
    "hc-passkeys",
    "hc-sessions-lost-device-response",
    "hc-password-reset"
  ],
  "keywords": [
    "パスキーを削除",
    "パスキーの名前を変更",
    "スマートフォンを紛失 パスキー",
    "デバイスの盗難",
    "リセット後にパスキーが削除された"
  ],
  "sourceRevision": 2,
  "sourceHash": "22126ca967ca5ed4b5520e1f83a8c8be307777ef22469063f6c47f32d2435b70"
}
---
パスキーは**プロフィール → パスワードと2FA**の**パスキー**セクションに一覧表示されます。ここから、分かりやすい名前に変更したり、アカウントから削除したりできます。パスキーを削除しても、そのパスキーでサインインできなくなるだけです。パスワード、Google、GitHub、Appleでのサインイン、2段階認証の設定はそのまま残ります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp" type="image/webp" /><img src="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" alt="Password &amp; 2FAでパスキーを見つける、名前を変更する、紛失したデバイスのパスキーを削除する、新しいデバイスでパスキーを追加する、の4つのパネルで構成された手順図です。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>まず紛失したデバイスのパスキーを削除し、そのデバイスのセッションからサインアウトしてから、新しいデバイスでパスキーを追加してください。<a class="workflow-map-full" href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-light-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27.webp" data-dark-href="/screenshots/passkeys-remove-or-recover-help-workflow-2026-11-27-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順：パスキーの名前を変更する

1. Webで[パスワードと2FA](https://app.dosya.dev/profile/password)を開きます。
2. **パスキー**の一覧で対象のパスキーを見つけ、**名前を変更**を選択します。
3. **パスキーの名前を変更**に新しい名前を入力します。名前は最大60文字です。
4. **保存**を選択し、**パスキーの名前を変更しました。**と表示されることを確認します。

名前の変更はWebでのみ行えます。モバイルアプリでは一覧は表示されますが、名前を変更するボタンはありません。

## 手順：パスキーを削除する

1. **パスワードと2FA**を開き、**パスキー**で対象のパスキーを見つけます。
2. **外す**を選択します。スマートフォンでは、パスキーの行にある**外す**をタップします。
3. **よろしいですか？**ダイアログに、パスキーの名前と、そのパスキーではサインインできなくなることが表示されます。**外す**を選択して確定します。
4. **パスキーを削除しました。**と表示されることを確認します。パスキーは一覧から消えます。

**A passkey was removed from your account**（アカウントからパスキーが削除されました）という件名の通知をお送りします。ご自身で削除していない場合は、すぐにパスワードを変更してください。

dosyaから削除しても、デバイスやパスワードマネージャーからは削除されません。残ったパスキーは、デバイスやパスワードマネージャー側でご自身で削除できます。いずれにしても、そのパスキーでdosyaにサインインすることはできなくなります。

## デバイスを紛失した場合や買い替えた場合

まずパスキーの行を確認してください。**同期済み**バッジは、パスワードマネージャーがそのパスキーをバックアップしていることを示します。通常は、同じパスワードマネージャーを使うほかのデバイスから、引き続きそのパスキーでサインインできます。このバッジがないパスキーは、紛失したデバイスにしか保存されていませんでした。

1. **別の方法でサインインします。**メールアドレスとパスワード、**Googleで続ける**、**GitHubで続ける**、**Appleで続ける**、またはほかのデバイスにある同期済みのパスキーを使います。2段階認証を有効にしている場合は、これらの方法でも認証コードまたはリカバリーコードが必要です。
2. **紛失したデバイスのパスキーを削除します。****パスワードと2FA**を開き、見つからないデバイスの名前が付いたパスキーを削除します。**前回使用**の日付も見分ける手がかりになります。
3. **古いセッションを終了します。**紛失したデバイスがまだサインインしたままになっている可能性があります。[サインイン中のデバイスを紛失した後にdosyaを保護する](/account/sessions-lost-device-response)の手順に従って、そのデバイスをサインアウトさせてください。
4. **新しいデバイスでパスキーを追加します。**[パスキーを追加してサインインする](/account/passkeys)を参照してください。

## まったくサインインできない場合

紛失したデバイスが唯一のサインイン手段だった場合は、サインインページからパスワードをリセットしてください。手順は[サインインと、忘れたパスワードのリセット](/account/reset-password)で説明しています。

パスワードをリセットすると、紛失したパスキーだけでなく、アカウントのすべてのパスキーが削除されます。これは、ほかの誰かが追加したパスキーがリセット後も使える状態で残らないようにするためです。**Your passkeys were removed**（パスキーが削除されました）という件名の通知をお送りします。再びサインインできたら、手元に残っているデバイスで新しいパスキーを追加してください。

## 結果

紛失したパスキーや不要なパスキーは**パスキー**に表示されなくなり、そのパスキーではサインインできなくなります。パスワードをリセットしない限り、ほかのパスキーは引き続き使えます。

## トラブルシューティング

- **パスキーを削除できませんでした。**または**パスキーの名前を変更できませんでした。**：ページを再読み込みして、もう一度お試しください。
- **Passkey not found**と表示される場合、そのパスキーはすでに削除されています。ほかのデバイスから削除された可能性があります。一覧を再読み込みしてください。
- 削除したパスキーがデバイスのサインイン画面にまだ表示される場合、それはパスワードマネージャーに残っているコピーです。そのパスキーを選ぶと、**We couldn't sign you in with that passkey. Try again or use another sign-in method.**と表示されます。パスワードマネージャーから削除してください。

## 関連ガイド

- [パスキーを追加してサインインする](/account/passkeys)
- [サインイン中のデバイスを紛失した後にdosyaを保護する](/account/sessions-lost-device-response)
- [2段階認証の手段が使えないときにアクセスを回復する](/account/two-factor-recovery)