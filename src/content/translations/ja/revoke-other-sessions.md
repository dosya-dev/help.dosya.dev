---
{
  "articleId": "hc-revoke-other-sessions",
  "locale": "ja",
  "revision": 1,
  "title": "他のすべてのサインイン済みセッションを無効化",
  "summary": "他のすべてのセッションを無効化する操作で、現在のデバイスの認証情報を保持し、他のすべてのデバイスのブラウザとモバイルからのアクセスを終了します。",
  "category": "account",
  "articleSlug": "revoke-other-sessions",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/profile/sessions.tsx、apps/api/src/pages/api/me/sessions/index.ts、apps/api/src/lib/auth/credential-revocation.ts、packages/test-harness/tests/me-sessions.int.test.tsを追跡して確認しました。本番アカウント、通知チャネル、外部プロバイダーにはアクセスしていません。無効化キャッシュに関する限定的な修正を2026-10-23にapps/api/src/pages/api/me/sessions/index.tsとapps/api/src/lib/kv-cache.tsで確認しました。無効化は現在のアイソレートをクリアし、KVの削除を要求しますが、別の稼働中のアイソレートやエッジキャッシュにはキャッシュされた認可が短時間残ることがあります。無効化が落ち着いた後、管理下のデバイスから新しいリクエストを送り、拒否を確認してください。記事全体の既存のレビュー日と画像の対象範囲は変わりません。本番セッションは無効化していません。",
  "related": [
    "hc-profile-settings",
    "hc-sessions"
  ],
  "keywords": [
    "他のセッションを無効化",
    "他のデバイスをサインアウト",
    "dosyaアカウントのセキュリティ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 7,
  "sourceHash": "9f8a58ed07def494ace5ca2aee90ef93c8cb161c740bb8e37b380855998d7c67"
}
---
**他のすべてのセッションを無効化**は、アカウントの他のすべての有効なブラウザセッションとモバイルアプリのトークンをサインアウトします。リクエストに使用した認証情報は有効なままなので、信頼できるデバイスで実行してください。これはアカウントのセキュリティ操作であり、選択中のワークスペースやワークスペースのロールには依存しません。

**有効なセッション**の一覧にはブラウザとモバイルのアクセスがまとめて表示されます。ブラウザの行には、デバイスの種類、ブラウザ、保存された場所またはIPアドレス、サインイン時刻が表示されることがあります。モバイルの行には**dosya.dev app**と最新のアクティビティが表示されます。Webアプリでは現在の行に**現在のセッション**バッジが付きます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" alt="Currentと表示された行を特定し、他のデバイスに属するすべてのブラウザとモバイルの認証情報を無効化する有効なセッションの手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>他のすべてのブラウザとアプリのサインインを終了する前に、信頼できるデバイスで<strong>Current</strong>セッションを確認してください。<a class="workflow-map-full" href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-light-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/revoke-other-sessions-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 保持する信頼できるデバイスで**プロフィール → セッション**を開いてください。
2. **現在のセッション**と表示された行を探し、デバイス、ブラウザ、場所またはIP、アクティビティの表示を手元のデバイスと照合してください。
3. 他の行を確認してください。セッションが複数ある場合、Webページの一覧の下に**他のすべてのセッションを無効化**が表示されます。
4. **他のすべてのセッションを無効化**を選択してください。Webでの操作は直ちに実行され、確認ダイアログは開きません。
5. **セッションを無効化しました — 他のすべての場所からサインアウトしました。**が表示されるまで待ってください。
6. ページが再読み込みされたら、現在のデバイスが残っていることを確認してください。キャッシュの無効化が行き渡った後、管理下にある別のデバイスのブラウザまたはアプリから新たに認証が必要なリクエストを送ると、サインインを求められるはずです。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="アカウント単位のActive sessionsセキュリティページに移動するためのProfileナビゲーション。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>セッションの無効化はプロフィールに表示されるサインイン中のアカウントに適用されます。ワークスペースを切り替えても終了するデバイスは変わりません。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 無効化されるもの

この操作は他のブラウザセッションを削除し、他のモバイルトークンを無効化済みとしてマークしてから、それらの認証キャッシュの無効化を開始します。別のワーカーアイソレートやエッジキャッシュにはキャッシュされた認可が短時間残ることがあります。無効化が落ち着いた後、無効化対象の管理下にあるデバイスから新たに認証が必要なリクエストを送り、拒否されることを確認してください。無効化されたデバイスが作成したLinked Files拡張機能の認証情報は、そのデバイスとともに無効化されます。現在のブラウザまたはモバイルセッションに属する紐付いた認証情報は、保持することを選んだ端末のものなので維持されます。

他のセッションが残っていない場合も操作は成功します。Web画面では一覧が1件だけの場合、ボタンは表示されません。

この操作では、パスワードの変更、APIキーの無効化、公開共有リンクの無効化、ワークスペースのメンバーシップの削除は行われません。不審なアクセスがある場合は、デバイス一覧を確認した後にパスワードを変更してください。パスワードを変更すると他のアカウントセッションも終了します。

## トラブルシューティング

**無効化できませんでした。**は、サーバーが操作を完了しなかったことを示します。元のリクエストに使用可能なCookieまたはモバイルトークンがなくなった場合、APIは**No active session**を返すことがあります。信頼できるデバイスで再度サインインし、確認をやり直してください。

現在のデバイスが一覧から消えた場合やサインアウトされた場合は、再度サインインし、想定とは異なるブラウザプロファイルやアプリのインストールから操作したかどうかを確認してください。

## 期待される結果

キャッシュの無効化が行き渡ると、リクエストを送ったデバイスとそれに直接紐付いたローカル認証情報のみが引き続き使用できます。一覧にある他のすべてのブラウザまたはモバイルデバイスは再認証が必要です。

## 関連ガイド

- [プロフィール設定の更新](/account/profile-settings)
- [有効なセッションの確認](/account/sessions)
