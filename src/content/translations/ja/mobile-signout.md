---
{
  "articleId": "hc-mobile-signout",
  "locale": "ja",
  "revision": 1,
  "title": "サインアウトしてモバイルのアカウントデータを消去",
  "summary": "dosyaモバイルからサインアウトし、最大4秒のサーバー側の取り消し処理とローカルデータの消去を確認してから、次のアカウントが初期状態で開始することを確認します。",
  "category": "account",
  "articleSlug": "mobile-signout",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/(tabs)/settings.tsx、apps/mobile/src/auth/authStore.ts、apps/mobile/src/auth/api.ts、apps/mobile/src/auth/purge.ts、apps/mobile/app/_layout.tsx、サインアウトと消去のテストをローカルの原文コードで確認しました。本番セッションは取り消していません。",
  "related": [
    "hc-mobile-signin",
    "hc-sessions"
  ],
  "keywords": [
    "モバイル サインアウト",
    "モバイル アカウントセキュリティ",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "a8b3b45a543ccea4b226d9bb104eb82c8ee7a6be9b4308ca0e2f82b76e9476b0"
}
---
**サインアウト**を選ぶと、時間制限付きのサインアウト処理が始まり、サインアウト画面が表示されます。その後、別のアカウントがキャッシュデータを引き継がないよう、広範なローカルデータの消去が予定されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" alt="プッシュ通知の登録解除、時間制限付きのサーバー側取り消し、トークンの削除、アカウントに紐付くローカルデータの消去を示すモバイルのサインアウト手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ネットワーク経由でサーバー側の取り消しを確認できなくても、ローカルではサインアウトが完了します。<a class="workflow-map-full" href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-signout-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-signout-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 実行中のアップロードを完了するか意図的に停止し、後で必要になるバックアップ設定を控えます。サインアウトすると、この端末のキューにある転送と保存された転送状態が消去されます。
2. **設定**を開き、アカウントカードのメールアドレスを確認します。
3. **サインアウト**までスクロールしてタップします。現在のモバイルUIには確認ダイアログがありません。
4. dosyaはまず、アクセストークンが有効な間にプッシュ通知の登録を解除するため、登録済みのサインアウト前フックに最大**3秒**を与えます。
5. 次に、保存されている最新のリフレッシュトークンを`/api/auth/mobile/logout`に渡し、サーバー側の取り消しを最大**4秒**待ちます。オフライン、タイムアウト、サーバー障害の場合も、端末のサインアウトは継続します。
6. アプリが**おかえりなさい**に戻ることを確認します。新規インストールでは、端末ごとに一度だけ表示されるウェルカム画面に戻ります。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="モバイルセッションを終了する前にアカウントを確認するためのdosyaプロフィール画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>サインアウトによる元に戻せないローカルデータの消去が始まる前に、アカウントのメールアドレスを確認してください。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

サインアウト後の画面が表示される前に、ローカルトークンとキャッシュされたAPI応答が消去されます。その後、可能な範囲で音声再生とバックアップの停止、バックグラウンドアップロードのキャンセル、アップロードキュー、使用中のワークスペース、バックアップの台帳・履歴・設定、連絡先の状態、CarPlayの履歴、Vaultのセッションと復号済みキャッシュ、ファイルのバイトデータ、画像キャッシュ、アカウントの初期設定、紐付いたiOSの「ファイル」の場所が消去されます。端末のテーマ、生体認証の設定、リーダーの表示設定、**前回使用**のサインイン方法のヒントは残ります。

サーバーに接続できる場合、サーバー側のサインアウトにより、このモバイルセッションと紐付いた「ファイル」プロバイダーの子セッションが取り消されます。dosyaアカウント、ワークスペース、クラウドファイル、共有、他の端末の独立したセッションは削除されません。

## 期待される結果

アカウント画面がサインアウト後の認証画面に切り替わり、この端末には使用可能なローカルのアカウントトークンが残りません。後で別のアカウントを使う際、以前のアカウントのキャッシュされたワークスペースの状態は引き継がれません。

## トラブルシューティング

**端末がオフラインだった場合。** ローカルのサインアウトは完了します。サーバー側の取り消しが失敗した可能性があるため、セッションを一括で取り消す必要がある場合は、オンライン時にWebのセッション管理ページを使ってください。

**再サインイン後にバックアップ設定が消えた場合。** これは記載されているローカルデータの消去によるものです。必要に応じてバックアップ先、フォルダー、ネットワークポリシー、写真の権限を選び直してください。アップロード済みのクラウドバックアップは保存されたままです。

**キーチェーンがロックされた状態で起動後、サインアウト済みに見える場合。** バックグラウンド起動時に安全なストレージを一時的に読み取れないことがあります。この場合、明示的なサインアウトは記録されず、アカウントデータも消去されません。セッションが取り消されたと判断する前に、ロックを解除して再起動してください。

## 関連ガイド

- [ローカルデータ消去後に再サインインする](/account/mobile-sign-in)
- [有効なセッションを確認する](/account/sessions)
