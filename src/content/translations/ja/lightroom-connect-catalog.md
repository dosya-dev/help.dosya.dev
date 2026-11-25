---
{
  "articleId": "hc-lightroom-connect-catalog",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomカタログをdosyaに接続する",
  "summary": "10分間有効なブラウザ承認でLightroom Classicを接続し、8文字のコード、ワークスペース、保存されたアカウントを確認します。",
  "category": "integrations",
  "articleSlug": "lightroom-connect-catalog",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaUI.lua、apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua、apps/api/src/lib/lightroom/connect.ts、apps/web/src/pages/connect/lightroom.tsx、apps/api/src/pages/api/lightroom/connect/decide.tsと照合しました。本番環境の動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-api-key",
    "hc-choose-app"
  ],
  "keywords": [
    "Lightroomカタログ接続",
    "Lightroom Classic設定",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "72158d6b91ddce90cdd97338383e5c21bf679d00ca98be42aaaee5e340d15b9e"
}
---
Lightroom Classicはブラウザからのリダイレクトを受け取れないため、プラグインはデバイスコード方式を使います。リクエストは600秒間有効で、プラグインは3秒ごとに確認します。Webで承認すると、選択したワークスペース用に別のフルアクセスAPIキーが作成されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" alt="Lightroomカタログをdosyaに接続する4段階の手順図。Plug-in ManagerでConnectを選び、10分間有効なリクエストを開始します。アカウント保有者としてサインインし、代理セッションやキーによるセッションを使いません。Lightroomを開いたまま承認を待ちます。確認間隔は3秒です。Connected asとワークスペースを確認し、Check connectionを1回実行します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は「Plug-in ManagerでConnectを選び、10分間有効なリクエストを開始します」から始まり、「Connected asとワークスペースを確認し、Check connectionを1回実行します」で終わります。<a class="workflow-map-full" href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connect-catalog-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. Lightroom Classicで**File > Plug-in Manager**を開き、**dosya.dev**を選択します。**dosya account**で**Connect...**を選択してください。
2. 進行状況を示す**Connect to dosya**ダイアログを開いたままにします。dosyaがリクエストを作成すると`Waiting for approval in your browser, code XXXX-XXXX`に変わります。
3. 開いたブラウザでアカウント保有者としてサインインします。代理セッション、APIキー認証、フォルダーに制限されたメンバーシップでは、この接続を承認できません。
4. ブラウザの8文字のコードがLightroomのコードと完全に一致することを確認し、**ギャラリーをワークスペースに公開**を選んで**許可**を選択します。自分のリクエストでない場合は**拒否**を選択してください。
5. Lightroomが確認を繰り返す間は待ちます。一時的なネットワークまたはサーバーのエラーは10分の期限まで再試行されます。レート制限の応答を受けると確認間隔が2秒ずつ増え、最大30秒になります。
6. **Connected to dosya**を確認し、`Connected as <user>, workspace <name>`を読みます。最新のサーバーとストレージの状態を確認する必要があれば、**Check connection**を1回実行してください。

**必要な権限。** 承認には、制限のないワークスペースのメンバーシップと`upload_files`、`create_folders`、`create_share_links`が必要です。アカウントがAPIキーの上限に達している場合も承認は拒否され、**設定 → APIキー**に案内されます。

**認証情報の受け取り。** 承認後の最初の確認で平文のキーを一度だけ受け取ってLightroomのパスワードストアに保存し、リクエストを使用済みにします。dosyaはAPIキーの作成を記録し、他の新しいキーと同じ必須の連携通知を送信します。

## 完了後の状態

Lightroomに目的のユーザーとワークスペースが接続済みと表示され、**Check connection**が成功します。ブラウザにはLightroom Classicに戻ってタブを閉じるよう表示されます。

## 関連ガイド

- [APIキーを作成・管理する](/developers/api-key)
- [dosyaアプリを選ぶ](/account/choose-app)
