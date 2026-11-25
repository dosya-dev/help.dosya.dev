---
{
  "articleId": "hc-two-factor-store-recovery-codes",
  "locale": "ja",
  "revision": 1,
  "title": "2段階認証のリカバリーコードを保管する",
  "summary": "dosyaのリカバリーコード10件すべてをオフラインで保管し、1回限りの使用について理解したうえで、コピーが漏えいまたは紛失した可能性がある場合は安全に再生成します。",
  "category": "account",
  "articleSlug": "two-factor-store-recovery-codes",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/profile/password.tsx、apps/api/src/lib/recovery.ts、apps/api/src/pages/api/me/2fa/recovery-codes.tsの実装をローカルで確認しました。本番環境で2FAの変更は行っていません。",
  "related": [
    "hc-two-factor",
    "hc-two-factor-recovery"
  ],
  "keywords": [
    "2段階認証 リカバリーコード 保管",
    "2段階認証の操作",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "ce4364fc5ed4891f6e14ff6129cac6ff1de4cadbad3b04e761a92132835916d3"
}
---
認証アプリの登録時にXXXX-XXXX形式のリカバリーコードが10件表示されます。dosyaはそのレスポンスで平文のセットを表示し、ハッシュを保存します。一致する各コードで完了できるサインインは1回だけです。

<figure class="help-screenshot"><a href="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp"><img src="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp" alt="10件のコードの画面からCopy allまたはDownload、1回限りの使用、Regenerate codesまでの保管の流れ。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>復旧の流れではコードを認証アプリの端末とは別に保管します。再生成すると以前の値はすべて無効になります。<a href="/screenshots/two-factor-store-recovery-codes-help-workflow-2026-10-14.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 手順

1. **リカバリーコード**画面で、信頼できるパスワードマネージャーに保存するには**すべてコピー**を、dosya-recovery-codes.txtというファイルに保存するには**ダウンロード**を選択します。
2. 認証アプリを実行する端末とは別の場所にセットを保管します。紛失した端末と同じ端末に復旧用のコピーがあっても役に立ちません。
3. サインイン時に**代わりにリカバリーコードを使用**を選択し、値を1件入力して**リカバリーコードを使用**を選択します。英字の大文字と小文字、スペース、ハイフンは正規化されます。
4. 使用後、サーバーはそのコードを使用済みとして記録します。設定画面の行には元の10件のうち残っている数が表示されます。
5. コピーが漏えいした場合や残数が少なくなった場合は、**コードを再生成**を選択します。現在のパスワードを入力して**再生成**を選択します。
6. 再生成では古いコードをすべて削除してから、代わりのコードを10件発行します。**既存のコードは無効になります。続行するには、パスワードを入力してください。**という警告のとおり、無効化は取り消せません。
7. アカウントにパスワードがない場合は先に設定してください。再生成にはパスワードの確認が必要なため、設定するまでは再生成ボタンが無効です。

<figure class="help-screenshot"><a href="/screenshots/two-factor-start-2026-10-10.webp"><img src="/screenshots/two-factor-start-2026-10-10.webp" alt="登録前のパスワードと2段階認証の画面。AuthenticatorにNot enabledと表示され、Enable authenticatorボタンがあります。" width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>画像にはPassword、Two-factor authentication、初期状態のAuthenticatorの行と緑色のEnable authenticatorボタンが表示されています。<a href="/screenshots/two-factor-start-2026-10-10.webp">スクリーンショットを拡大</a>。</figcaption></figure>

パスワードを入力しない場合は**パスワードが必要です**と**続行するには、現在のパスワードを入力してください。**と表示されます。パスワードが誤っている場合は**Incorrect password**と表示されます。リカバリーコードの再生成は認証アプリによる2FAでのみ使用できます。

## 期待される結果

現在の10件のコードを別の安全な場所に保管し、残数を確認できます。再生成後は古いリカバリーコードで認証できなくなり、必須のセキュリティ通知に置き換えが記録されます。

## 関連ガイド

- [2段階認証を設定する](/account/two-factor)
- [2段階認証の復旧を利用する](/account/two-factor-recovery)
