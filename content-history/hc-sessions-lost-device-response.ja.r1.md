---
{
  "articleId": "hc-sessions-lost-device-response",
  "locale": "ja",
  "revision": 1,
  "title": "サインイン中のデバイスを紛失した後にdosyaを保護する",
  "summary": "スマートフォンやパソコンを紛失したら、信頼できるデバイスからすぐにパスワードを変更し、認証情報を無効化して2FAを確認します。",
  "category": "account",
  "articleSlug": "sessions-lost-device-response",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/api/src/pages/api/me/password.ts、apps/api/src/pages/api/me/sessions/index.ts、apps/api/src/pages/api/me/sessions/[id].tsの原文コードをローカルで検証しました。本番環境でセッションの動作は試していません。限定的な原文コード修正を2026-10-23にapps/api/src/pages/api/me/sessions/index.ts、apps/api/src/pages/api/me/sessions/[id].ts、apps/api/src/pages/api/me/password.ts、apps/api/src/lib/auth/credential-revocation.ts、apps/api/src/lib/kv-cache.tsで確認しました。パスワード変更による無効化について、キャッシュへの反映とリクエスト元に連携する認証情報の保持を条件として追記しました。既存の全文レビュー日とキャプチャーは元の対象範囲のままです。本番アカウントの操作は行っていません。限定的な原文コード修正を2026-10-23にapps/api/src/pages/api/me/sessions/index.tsとapps/api/src/pages/api/me/password.tsで確認しました。検証には信頼できるデバイスで更新したセッション一覧を使い、拒否のテストは操作可能な別のデバイスがある場合にのみ行います。紛失した機器へのアクセスは不要です。既存の全文レビュー日とキャプチャーは元の対象範囲のままです。本番環境の操作は行っていません。",
  "related": [
    "hc-sessions",
    "hc-revoke-other-sessions"
  ],
  "keywords": [
    "セッション デバイス 紛失 対応",
    "アクティブなセッションの管理",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 7,
  "sourceHash": "6aa2bbde5c71c38f9dbd2effb69f02d909e909d81c1dfdabc4df1ad611b557a7"
}
---
引き続き操作できるデバイスを使ってください。パスワードを変更すると、リクエスト元の認証情報と同じデバイスに直接連携された認証情報は保持され、他のブラウザとモバイルの認証情報が無効化され、キャッシュの無効化が始まります。別のワーカーアイソレートやエッジキャッシュには、キャッシュされた認可情報が短時間残ることがあります。信頼できるデバイスから**プロフィール → セッション**を更新し、紛失したデバイスの認証情報がないことを確認してください。引き続き操作できる別のデバイスも無効化された場合は、キャッシュの無効化が反映された後、そのデバイスで新たな認証済みリクエストを試してください。紛失した機器にアクセスしてテストできるとは限りません。

<figure class="help-screenshot"><a href="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp"><img src="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp" alt="信頼できるブラウザでのパスワード変更からセッションの無効化、2FAの再設定、リモート消去までを示す紛失時の対応図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>この対応順序では、信頼できるリクエスト元を保持し、他のdosya認証情報を終了し、紛失した認証要素を再設定して、デバイス上のコピーには別途対処します。<a href="/screenshots/sessions-lost-device-response-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 信頼できるブラウザでサインインしてください。紛失したデバイスに認証アプリがあった場合は、未使用のリカバリーコードを1つ使ってください。
2. **プロフィール → パスワードと2FA → パスワードを変更**を開いてください。現在のパスワードと8文字以上の新しいパスワードを入力してください。新しいパスワードは現在のものと異なる必要があります。
3. **パスワードを変更しました — パスワードを更新しました。**と表示されたことを確認してください。dosyaは他のWebセッションを削除し、他のモバイル認証情報を無効化して、それらのキャッシュの無効化を開始します。リクエスト元とそれに連携するローカル認証情報は保持されます。
4. **プロフィール → セッション**を開いてください。認証情報が複数残っている場合は**他のすべてのセッションを無効化**を選び、**セッションを無効化しました — 他のすべての場所からサインアウトしました。**と表示されるまで待ってください。
5. 認証アプリのあるスマートフォンを紛失した場合は、代わりのデバイスで再登録し、アクセスを確認してからリカバリーコードを再生成してください。
6. パスワード、セッション、サインイン、メールの変更に関するセキュリティ通知を確認してください。個人情報に心当たりのない変更があればサポートに連絡してください。
7. ローカルファイルにはデバイスメーカーのリモートロックと消去のツールを使ってください。dosyaは機器を消去できません。

<figure class="help-screenshot"><a href="/screenshots/sessions-review-2026-10-10.webp"><img src="/screenshots/sessions-review-2026-10-10.webp" alt="Unknown deviceの行が2件あり、Firefox、Brisbane、Currentバッジ、Revoke all other sessionsが表示されたセッションページ。" width="1160" height="730" loading="lazy" decoding="async" /></a><figcaption>ページには2件のブラウザ認証情報の上に一括無効化ボタンがあり、下の行にCurrentが表示されています。<a href="/screenshots/sessions-review-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

無効化しても、紛失したデバイスにすでにダウンロードされたファイルは取り戻せません。キャッシュの無効化が反映された後は、削除されたCookieや無効化されたトークンで新たな認証済みリクエストを認可することはできません。

## 確認できる結果

信頼できるリクエスト元と、それに直接連携するローカル認証情報はサインインしたままです。他のブラウザとモバイルの認証情報は無効化され、信頼できるデバイスで更新したセッション一覧から消えます。キャッシュの無効化が反映された後は、古い認証情報で新たなリクエストを認可できません。紛失した機器でのテストは不要です。代わりの2FAが使え、リカバリーコードを再生成すると古いコードではアクセスできなくなります。

## 関連ガイド

- [アクティブなセッションを確認する](/account/sessions)
- [他のセッションを無効化する](/account/revoke-other-sessions)
