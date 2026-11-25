---
{
  "articleId": "hc-identity-methods",
  "locale": "ja",
  "revision": 1,
  "title": "アカウントのアイデンティティとサインイン方法を確認する",
  "summary": "アカウントのメールアドレスとパスワードの有無を確認し、OAuthで作成したアカウントにアクセスできなくならないように、メールとパスワードによるサインインを安全に追加します。",
  "category": "account",
  "articleSlug": "identity-and-sign-in",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/profile/identity.tsx、apps/web/src/pages/profile/password.tsx、apps/api/src/pages/api/me.ts、apps/api/src/pages/api/me/password.ts、apps/web/src/pages/login.tsxをローカルで確認しました。原典のみの確認で、実際のサインインやプロバイダーへのリクエストは行っていません。",
  "related": [
    "hc-profile-settings",
    "hc-password-reset",
    "hc-two-factor"
  ],
  "keywords": [
    "dosyaサインイン方法",
    "アカウントのパスワード設定",
    "Google GitHub Appleサインイン",
    "アカウントのアイデンティティ"
  ],
  "sourceRevision": 6,
  "sourceHash": "66735c4313bad699f6e05a4832995311f683919741e479d488dd760f46bf0c5f"
}
---
dosyaのサインイン画面では、メールアドレスとパスワードのほか、**Googleで続ける**、**GitHubで続ける**、**Appleで続ける**を使用できます。プロフィールには連携済みプロバイダーの一覧や接続解除ボタンはありません。確認済みのアカウントのメールアドレスと、現在使用可能なパスワードの有無が表示されます。

Google、GitHub、Appleで作成したアカウントには**パスワード — 未設定**と表示される場合があります。この状態で**パスワードを設定**を使うと、同じアカウントにメールとパスワードによるサインインが追加されます。プロバイダーによるサインインは削除されません。パスワードは**8〜256文字**にする必要があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" alt="確認済みメールアドレス、パスワードの状態、プライベートウィンドウでの安全なサインインテストを結ぶアカウント確認図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption><strong>基本情報</strong>のメールアドレスを確認し、<strong>パスワードと2FA</strong>を確認して、追加したパスワードをプライベートウィンドウで試してください。<a class="workflow-map-full" href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-light-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/identity-and-sign-in-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **プロフィール → 基本情報**を開き、**メールアドレス**を確認してください。**確認済み**バッジは保存されたアドレスの確認が完了していることを、**未確認**は未確認であることを示します。
2. **プロフィール → パスワードと2FA**を開いてください。
3. **パスワード**の行に**パスワードを変更**が表示される場合、アカウントはすでにメールとパスワードによるサインインに対応しています。
4. **未設定**と表示される場合は**パスワードを設定**を選択してください。8文字以上256文字以下で**新しいパスワード**と**新しいパスワードの確認**を入力してください。
5. ダイアログで**パスワードを設定**を選択してください。成功メッセージには**パスワードを設定しました — メールアドレスとパスワードでもサインインできるようになりました。**と表示されます。
6. 現在のセッションを開いたまま、プライベートブラウザウィンドウで**基本情報**のメールアドレスと新しいパスワードを使ってサインインしてください。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="サインインテストに使用するアカウントと一致させる必要があるメールアドレスを示すプロフィールのIdentity画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>パスワードのテストには、ここに表示されている<strong>メールアドレス</strong>を正確に使用してください。表示名を変更してもこのアイデンティティは変わりません。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## ルールと影響

OAuthで作成したアカウントでは、最初のパスワードを設定するときに現在のパスワードは不要です。すでにパスワードがあるアカウントでは、**パスワードを変更**を使用し、**現在のパスワード**を入力する必要があります。パスワードの更新が成功すると、リクエストに使用した認証情報は維持され、他のブラウザとモバイルのセッションは取り消されます。それらのデバイスで再度サインインできるようにしてください。

Webのプロフィールでは、パスワードが未設定の状態で2段階認証を有効にできません。後で無効にする際にパスワードの確認が必要なためです。先にパスワードを設定してから、メールまたは認証アプリによる2FAを設定してください。

サインイン画面に表示される、前回使用した方法のバッジは、そのブラウザに保存される便宜上の目印です。アカウントに紐付いたアイデンティティプロバイダーの正確な一覧ではありません。

## トラブルシューティング

**パスワードが一致しません**は新しい値が2つ一致しないことを意味します。**パスワードが短すぎます**は8文字未満の場合に表示されます。プライベートウィンドウでのテストがうまくいかない場合は、元のセッションを開いたままメールアドレスを再確認し、何度も推測せずに[パスワードをリセット](/account/reset-password)してください。

## 期待される結果

アカウントの確認済みメールアドレスとパスワードの状態が分かります。新しいパスワードで同じアカウントにサインインでき、Google、GitHub、Appleによるアクセスも維持されます。

## 関連ガイド

- [プロフィール設定の更新](/account/profile-settings)
- [パスワードのリセット](/account/reset-password)
- [2段階認証の使用](/account/two-factor)
