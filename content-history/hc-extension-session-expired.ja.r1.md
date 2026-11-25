---
{
  "articleId": "hc-extension-session-expired",
  "locale": "ja",
  "revision": 1,
  "title": "Save to dosyaのブラウザセッションが切れた場合",
  "summary": "トークンを更新できない場合は再度サインインし、目的の保存先に戻して、ローカルのキャプチャーを残したまま既存の行を再試行します。",
  "category": "extension",
  "articleSlug": "extension-session-expired",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/extension/src/lib/api/client.ts、apps/extension/src/lib/auth/refresh.ts、apps/extension/src/lib/auth/sign-in.ts、apps/extension/src/lib/store/prefs.ts、apps/extension/src/entrypoints/popup/components/SignedOut.tsx、apps/web/src/pages/connect/extension.tsxのローカルコードを確認しました。本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-extension-reconnect",
    "hc-extension-permissions"
  ],
  "keywords": [
    "拡張機能 セッション 期限切れ",
    "拡張機能 ブラウザ",
    "dosyaヘルプ",
    "ブラウザ アップロード"
  ],
  "sourceRevision": 6,
  "sourceHash": "9788e478399dbeb2c2bbe328ab6ea4a7b6b86c6c1a35b547f11ecec974c56477"
}
---
拡張機能は、有効期限が切れたアクセストークンを更新した後、リクエストを1回再試行します。更新自体が拒否されると、保存されたトークンが消去され、ポップアップは**Sign in with dosya**の画面に戻ります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" alt="Signed outを確認し、Sign in with dosyaを選択してアカウントと保存先を復元し、元の行を再試行する4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>失敗したキャプチャーを残して認証を復元し、既存のキューの行でRetry nowを使います。<a class="workflow-map-full" href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-light-href="/screenshots/extension-session-expired-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/extension-session-expired-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. ポップアップを開き、サインアウト画面や**Signed out**と表示された行を、**Waiting for network**などの一時的な状態と区別します。
2. **Sign in with dosya**を選択します。ブラウザで通常のdosya認証画面が開きます。パスワード、パスキー、2段階認証の確認はdosyaのページで行われます。
3. **`<browser>`の「dosyaに保存」に接続**の画面で、表示された保存、フォルダー作成、単一ファイルの共有に関する権限を確認し、**許可**を選択します。
4. ポップアップに戻り、アカウントのメールアドレスと**Saving to**の保存先を確認します。拡張機能はファイルの削除、名前の変更、移動や、アカウント、チーム、請求設定の管理はできません。
5. 失敗した元の行を探し、**Retry now**を選択します。**Signed out**になった項目は、認証が完了しただけでは自動的に再開されません。
6. 完了した行を開き、他のローカルデータを消去する前に、目的の保存先にある1件のファイルが開くことを確認します。

<figure class="help-screenshot"><a href="/screenshots/extension-consent-2026-10-10.webp"><img src="/screenshots/extension-consent-2026-10-10.webp" alt="Save to dosyaの拡張機能の限定された権限とAllow、Cancelが表示された認可ページ。" width="448" height="554" loading="lazy" decoding="async" /></a><figcaption>ブラウザ拡張機能への限定された権限を許可する前に、通常のdosya認証を完了します。<a href="/screenshots/extension-consent-2026-10-10.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 完了後の状態

ポップアップに目的のアカウントと保存先が表示され、**Retry now**の操作後に元の失敗した行が完了します。セッションの有効期間を推測したり、存在しない**Reconnect**コントロールを探したりする必要はありません。

問題を調べるために明示的にサインアウトすることは避けてください。トークン、保存先の設定、キャッシュ、進行中のサインインデータ、キューの行、キャプチャーしたデータが消去されます。アップロード済みのファイルはdosyaに残ります。

## 関連ガイド

- [ブラウザ拡張機能を再接続する](/extension/extension-reconnect)
- [拡張機能の権限を確認する](/extension/extension-permissions)