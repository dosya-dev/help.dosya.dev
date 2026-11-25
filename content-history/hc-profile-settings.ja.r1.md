---
{
  "articleId": "hc-profile-settings",
  "locale": "ja",
  "revision": 1,
  "title": "プロフィールとアカウント設定を変更する",
  "summary": "dosyaのプロフィール設定を開き、個人情報を更新します。OAuthのみのアカウントや、他のデバイスをサインアウトさせるセキュリティ変更についても説明します。",
  "category": "account",
  "articleSlug": "profile-settings",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/profile/index.tsx、apps/web/src/pages/profile/identity.tsx、apps/web/src/pages/profile/password.tsx、apps/api/src/pages/api/me/name.ts、apps/api/src/pages/api/me/avatar.ts、apps/api/src/lib/access/rest-scope.ts、apps/api/src/lib/auth-guards.tsをローカルで照合しました。本番環境でプロフィールの書き込みは行っていません。表示言語の段落は2026-10-22にapps/web/src/pages/profile/appearance.tsx、apps/web/src/components/language-field.tsx、apps/web/src/components/language-menu.tsxを照合しました。",
  "related": [
    "hc-two-factor",
    "hc-sessions",
    "hc-api-key"
  ],
  "keywords": [
    "プロフィール",
    "名前を変更",
    "メールアドレスを変更",
    "アバター",
    "アカウント設定",
    "通知",
    "安全なクラウドストレージ",
    "dosyaヘルプ"
  ],
  "sourceRevision": 6,
  "sourceHash": "b68351af4c99698942c81002dd6e377b92bedd4a8acfb63d4dcb415019e91aee"
}
---
dosyaのアカウント設定は専用のプロフィールページに分かれています。デスクトップでは左側のナビゲーションに**基本情報**、**外観**、**パスワードと2FA**、**API（APIキー）**、**セッション**、**通知**、**連携**、**連携済みのAIアプリ**、ワークスペースのメンバーシップ、プライバシー、アカウント削除がまとめられています。スマートフォン幅のブラウザでは、/profileに同じ移動先が一覧表示されます。ウェブの設定画面はサインイン中のセッションを使用します。APIでは現在、全権限のキーで`PUT /api/me/name`による表示名の更新と`POST /api/me/avatar`によるアバターのアップロードが可能です。制限付きキーではこれらの書き込みはできません。メールアドレス、パスワード、2FA、セッション、プライバシー、削除の各操作には、それぞれセッション専用の保護が適用されます。

<figure class="help-screenshot"><a href="/screenshots/profile-settings-help-workflow-2026-10-14.webp"><img src="/screenshots/profile-settings-help-workflow-2026-10-14.webp" alt="Profileメニュー、2 MB未満のアバター画像、Change emailの操作、現在のパスワードの入力を示す4段階のプロフィール案内。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>図のカードは、Profileを開いて小さいアバターを選び、メールアドレスを変更し、現在のパスワードを入力するまでの流れを示しています。<a href="/screenshots/profile-settings-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **プロフィール → 基本情報**を開き、サインイン中の名前、メールアドレス、アバター、登録月、ワークスペース数を確認してください。
2. 名前を編集して**保存**を選択してください。前後の空白を除いて空になる名前は送信されません。変更に成功すると**Saved — Your name has been updated.**と表示されます。
3. アバターを変更するには、写真を選択してください。ブラウザのファイル選択画面ではPNG、JPEG、WebP、GIFを選べます。2 MBを超えるファイルは拒否され、**File too large — Image must be under 2 MB**と表示されます。
4. メールアドレスの変更はセキュリティ操作として扱ってください。新しいアドレスを入力し、現在のパスワードを確認してから、新しい受信トレイに届く6桁のコードを入力してください。コードの有効期限は10分で、試行は5回までです。コードのリクエストには30秒の待機時間があります。確認が完了するまで、以前のアドレスがサインインに使用されます。OAuthのみのアカウントでは、メールアドレスの変更前にパスワードを設定する必要があります。
5. パスワードと2段階認証には**パスワードと2FA**を使用してください。Google、GitHub、Appleのみで作成したアカウントには**未設定**と**パスワードを設定**が表示されます。パスワードを設定するとメールアドレスとパスワードでのサインインが追加されます。
6. パスワードを変更した後は**セッション**を確認してください。パスワードの更新時は操作元の認証情報が保持され、他のブラウザとモバイルの認証情報は直ちに失効します。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="Full name欄、Saveボタン、確認済みメールアドレス、登録日、ワークスペース数を表示するdosyaのIdentityページ。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>表示されているIdentityカードでは、保存されたアカウント名の下に、読み取り専用の確認済みメールアドレスと登録情報が表示されます。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**プロフィール → 外観 → 言語**で表示言語を選択してください。選択内容はこのブラウザに保存されます。アカウントの削除は専用の危険な操作ページで行い、通常のプロフィール編集には含まれません。

## 確認できる結果

変更を保存するたびにプロフィールが更新され、成功を知らせる通知が表示されます。Identityの編集はすべてのワークスペースのアカウントに反映されます。セキュリティ操作ではアカウントのオーナーにメールが送られたり、他のデバイスの認証が失効したりする場合があります。アバターや表示名の変更では、保存されたファイルやワークスペースのロールは変わりません。

## 関連ガイド

- [2段階認証を設定する](/account/two-factor)
- [有効なセッションを確認する](/account/sessions)
- [APIキーを作成する](/developers/api-key)
