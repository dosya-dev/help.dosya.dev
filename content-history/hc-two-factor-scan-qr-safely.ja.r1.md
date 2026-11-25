---
{
  "articleId": "hc-two-factor-scan-qr-safely",
  "locale": "ja",
  "revision": 1,
  "title": "認証アプリのQRコードを安全にスキャンする",
  "summary": "dosyaの認証アプリ用QRコードを手元でスキャンし、埋め込まれた共有シークレットを守りながら、認証情報を公開せずに6桁の設定コードを確認します。",
  "category": "account",
  "articleSlug": "two-factor-scan-qr-safely",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/profile/password.tsxとapps/api/src/lib/totp.tsをもとにローカルでコードを検証しました。本番環境の2FA設定は変更していません。",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "2段階認証のQRコードを安全にスキャン",
    "2段階認証の操作",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "835ec83b5f986ff9e276672a69f87ebb3f6e2fd13d184c51f5a0585d4ea4e166"
}
---
認証アプリ用のQRコードには、その下に表示される共有シークレットと同じ値が含まれています。どちらかをコピーした人は今後のコードを生成できるため、設定画面はパスワードと同様に扱ってください。

<figure class="help-screenshot"><a href="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp" alt="安全なQR設定の図。Enable authenticator、端末内でのQR表示、管理下のスキャン、Verify and enable、コードの別途保存を示します。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>この設定手順では、繰り返し使えるQRのシークレットを管理下のデバイスに留め、有効化の前に新しい6桁のコードを必要とします。<a href="/screenshots/two-factor-scan-qr-safely-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 自分だけが使えるデバイスで**プロフィール → パスワードと2FA → 認証アプリを有効化**を開きます。
2. dosyaはotpauth URIからブラウザ内でQRコードを描画します。外部のQR画像サービスには送信されません。
3. 自分が管理する認証アプリでスキャンします。スキャンできない場合は、表示されたシークレットを手動で入力してください。
4. 認証アプリの項目に**dosya.dev**とアカウントのメールアドレスが表示されていることを確認します。URIにはSHA-1、6桁、30秒の周期が指定されています。
5. QRコードやシークレットをチャット、メール、チケット、スクリーンショットで送らないでください。QR画像は繰り返し使える認証情報であり、使い捨てのサインインコードではありません。
6. **6桁のコード**に新しいコードを入力し、**確認して有効化**を選択します。dosyaは時刻のずれに対応するため、前後それぞれ1つの30秒の時間枠を受け付けます。
7. リカバリーコードが表示されたら別の場所に保存し、**完了**でダイアログを閉じます。

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="QR設定前の英語版2段階認証設定画面。AuthenticatorにNot enabledと表示され、Enable authenticatorが緑色で強調されています。" width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>選択中のPassword and 2FA画面では、緑色の登録ボタンの上にあるAuthenticatorにNot enabledと表示されています。<a href="/screenshots/two-factor-start-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

確認前にQRコードが漏えいした場合は、キャンセルして設定を開き直し、別のシークレットを生成してください。有効化後に漏えいした場合は、管理された環境で無効化してから再度有効化し、認証方法を交換してください。

## 完了後の状態

認証アプリが生成するコードをdosyaが確認でき、QRコードは管理下の設定用デバイスから外へ出ず、設定画面に**認証アプリ**バッジが表示されます。**確認して有効化**を使わずにスキャンするだけでは2FAは有効になりません。

## 関連ガイド

- [2段階認証を設定する](/account/two-factor)
- [2段階認証の復旧を使う](/account/two-factor-recovery)
