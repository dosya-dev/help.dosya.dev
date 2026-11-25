---
{
  "articleId": "hc-extension-reconnect",
  "locale": "ja",
  "revision": 1,
  "title": "拡張機能がサインアウトした後にSave to dosyaを再接続する",
  "summary": "ブラウザで新しい認可を開始し、dosyaの同意ページで許可してから、再びキャプチャーする前にアカウントと保存先フォルダーを確認します。",
  "category": "extension",
  "articleSlug": "extension-reconnect",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/extension/src/lib/auth/sign-in.ts、auth/refresh.ts、popup/components/SignedOut.tsx、apps/web/src/pages/connect/extension.tsxを基に、新しいPKCE引き継ぎ、5分の保留期間、同意画面のラベル、アクセス範囲、復帰後の本人確認を検証しました。ローカルリポジトリの証拠のみで、本番環境へのリクエストは行っていません。",
  "related": [
    "hc-extension-connect",
    "hc-extension-save-folder",
    "hc-sessions"
  ],
  "keywords": [
    "Save to dosya 再接続",
    "ブラウザ拡張機能 サインアウト",
    "拡張機能 セッション期限切れ",
    "Sign in with dosya サインイン",
    "拡張機能 認可"
  ],
  "sourceRevision": 6,
  "sourceHash": "e23cbd3090c20b6014cd224a6cdac57751343d191b8aa17b9bb527f5fa0c94ba"
}
---
拡張機能はウェブサイトとは別のdosyaセッションを保持します。ポップアップがサインアウト画面に戻った場合、または対応ブラウザの通知に**Signed out of dosya**と**Sign in again from the popup**が表示された場合は、再接続してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" alt="サインアウトした拡張機能のポップアップからdosyaアカウントの同意を経て、Saving toの保存先を復元する手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>サインアウトしたポップアップから開始し、新しく開いたdosyaのリクエストを許可してください。戻ったらアカウントのメールアドレスと<strong>Saving to</strong>の行を確認します。<a class="workflow-map-full" href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/extension-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/extension-reconnect-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 再接続する前に

- ブラウザのキャプチャーを保存するdosyaアカウントへのサインインを、パスキーや2段階認証の手順も含めて完了してください。
- 拡張機能をインストールしたブラウザのプロファイルを開いてください。別のプロファイルでは、拡張機能のストレージとセッションが別になります。
- 失敗した項目はアカウントの接続が復元されるまで操作しないでください。それ以前に再試行すると**Signed out**になります。

## 手順：アカウントを再接続する

1. ブラウザのツールバーから**Save to dosya**を開き、**Sign in with dosya**を選択します。
2. 拡張機能による`api.dosya.dev`と`app.dosya.dev`へのアクセスをブラウザから求められた場合は、この2つのdosyaオリジンを許可します。拒否するとポップアップはサインアウト状態のままとなり、**dosya needs permission to reach api.dosya.dev to save files**と表示されます。
3. 開いたウィンドウまたはタブで、通常どおりdosyaにサインインします。拡張機能が受け取るのは承認結果で、アカウントページに入力したパスワードは受け取りません。
4. **[browser]の「dosyaに保存」に接続**でアクセスの一覧を確認し、**許可**を選択します。この接続では、ファイルの保存、フォルダーの作成、保存したファイルの共有リンクの作成ができます。コンテンツの削除、名前変更、移動、アカウントの変更、チームや請求の管理はできません。
5. ポップアップに戻ります。Safariではタブへの引き継ぎ時にまず**Save to dosya is connected**と**You can close this tab**が表示されます。そのタブを閉じ、ツールバーのポップアップを開き直してください。

<figure class="help-screenshot"><a href="/screenshots/extension-save-controls-2026-10-10-r2.webp"><img src="/screenshots/extension-save-controls-2026-10-10-r2.webp" alt="アカウントのメールアドレス、Saving toの保存先、2つのキャプチャーボタンを表示する接続済みSave to dosyaポップアップ。" width="360" height="560" loading="lazy" decoding="async" /></a><figcaption>正常に戻ると、サインイン画面に代わってアカウントのメールアドレス、保存先の選択欄、保存操作が表示されます。<a href="/screenshots/extension-save-controls-2026-10-10-r2.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 復元したセッションを確認する

ポップアップ上部のメールアドレスを確認し、**Saving to**に表示されるワークスペースとフォルダーを確認してください。トークンの期限が切れても通常は以前の保存先の設定がこのブラウザに残りますが、切断中にフォルダーの名前が変更されたり、削除されたり、アクセスできなくなったりしている場合があります。

差し支えのない内容で画面の表示範囲のスクリーンショットを1件作成し、**Recent saves**の行を確認してください。緑のチェックはクラウドへのアップロード完了を示します。完了した行を選択するとdosyaでファイルが開きます。失敗した項目には**Retry now**が残るため、新しいアカウントと保存先が正しいことを確認してから再試行してください。

## 完了時の状態

ツールバーのポップアップに目的のメールアドレス、アクセス可能な**Saving to**の場所、有効なキャプチャー操作が表示されます。小さなテストはそのフォルダーに1回保存され、Recent savesの完了した行から開けます。

## 再接続が完了しない場合

**ポップアップにサインインページが表示されたままの場合。** 古い同意画面のブックマークやコールバックタブではなく、現在のポップアップの**Sign in with dosya**ボタンから開始してください。保留中の試行は5分間有効とみなされます。試行を中断した場合は、その時間が過ぎてからポップアップで再開してください。

**同意ページにこのリンクは不完全ですと表示される場合。** ページを閉じてください。必要な状態とコールバックの値は拡張機能から渡されるため、コピーしたアドレスを手動で修正することはできません。

**ページにToo many requestsと表示される場合。** 認可の試行は1つのウェブセッションにつき15分間で10回までです。ボタンを繰り返し押すのをやめ、時間が経過してから再試行してください。

**戻った後に別のアカウントが表示される場合。** ポップアップの**Settings**メニューを開いて**Sign out**を選択し、目的のアカウントを認可してください。明示的にサインアウトすると、その拡張機能のインストールから保存先、最近のフォルダー、保留中のキャプチャー、キャッシュされたフォルダーデータが消去されます。必要な保留中の作業を先に処理してください。

**セッションが取り消され、繰り返しサインアウト状態になる場合。** ウェブアプリの**プロフィール → セッション**でブラウザ拡張機能のセッションを確認してください。古いセッションが意図的に取り消されたことを確認してから、新しい認可を開始してください。

## 関連ガイド

- [Save to dosyaをインストールして接続する](/extension/install-and-connect)
- [ブラウザ拡張機能の保存先を選ぶ](/extension/extension-save-folder)
- [有効なセッションを確認する](/account/sessions)