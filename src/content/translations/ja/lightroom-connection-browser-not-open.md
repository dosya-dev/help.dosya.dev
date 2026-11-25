---
{
  "articleId": "hc-lightroom-connection-browser-not-open",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomの接続ページが開かない場合",
  "summary": "Lightroomから承認用ブラウザを開けない場合に、コードを含む公式URLを作成し、確認ダイアログを開いたまま承認を完了します。",
  "category": "integrations",
  "articleSlug": "lightroom-connection-browser-not-open",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaUI.lua、apps/lightroom/dosya.lrdevplugin/DosyaAccount.lua、apps/lightroom/dosya.lrdevplugin/DosyaHttp.lua、apps/api/src/lib/lightroom/connect.ts、apps/web/src/pages/connect/lightroom.tsxをもとにコードを確認しました。本番環境での動作は確認していません。このリビジョンは公開待ちです。",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroomの接続ページが開かない場合",
    "Lightroom 接続 公開 トラブルシューティング",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "96c1700a94fcbed6450973fe3cd5ccc67410a57633f5a3f6363029773ba5e5ca"
}
---
Lightroomは承認URLを開くようOSに要求しますが、起動できなかった場合、プラグインにはURLやコピーボタンが表示されません。ダイアログにはユーザーコードが表示されるため、進行中のリクエストをキャンセルせずに公式URLを組み立てることができます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" alt="Lightroomの接続ページが開かない場合の4段階の手順図。接続ダイアログを開いたままXXXX-XXXXを書き留めます。公式ページでサインインし、コードのクエリ値を保持します。確認ダイアログに戻り、Connected to dosyaと表示されるのを待ちます。10分で期限切れになったら新しく開始し、古いコードは再使用しません。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は接続ダイアログを開いたままコードを書き留めるところから始まり、リクエストが10分で期限切れになったら新しく作成し、古いコードを再使用しないところで終わります。 <a class="workflow-map-full" href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-connection-browser-not-open-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **Connect to dosya**を開いたままにして、表示された`XXXX-XXXX`のコードを手で書き留めてください。キャンセルすると、サーバー上のリクエストが保留されたままでも、ローカルでの確認は終了します。
2. 最新のブラウザを自分で開き、`https://app.dosya.dev/connect/lightroom?code=XXXX-XXXX`を入力してください。`XXXX-XXXX`はLightroomに表示された正確なコードに置き換えます。
3. アカウント名義人として通常どおりサインインしてください。リクエストが不完全だと表示された場合は、`code=`の値を確認し、ハイフンを含めるか、同じ8文字を入力してください。
4. ブラウザに大きく表示されたコードをLightroomのコードと比較し、必要なワークスペースを選択してください。デバイス名が自分のLightroom Classicを使うコンピューターである場合にのみ、**許可**を選択してください。
5. 進行状況ダイアログを閉じずにLightroomに戻ってください。3秒ごとに確認が行われ、ワンタイムキーを受け取ると**Connected to dosya**と表示されます。
6. リクエストから10分が経過した場合は、新しく**Connect...**を開始してください。期限切れのURLは再利用できず、そのコードも再使用しないでください。

**ブラウザが開かない理由。** プラグインはLightroomの`LrHttp.openUrlInBrowser`に直接処理を委ねます。プラグイン内のブラウザやLightroomへのコールバックはありません。既定のブラウザやOSのURLハンドラーの問題は、承認サービスの対象外です。

**URLを共有しないでください。** リンクを受け取った人は**拒否**を選ぶようページに表示されます。両方の画面でコードを照合することで、手元で意図して開始した操作とブラウザの承認を結び付けます。

## 完了後の状態

手動で開いた承認ページが有効なコードを受け付け、期限内にLightroomが承認を受け取ります。アカウント欄には選択したワークスペースが表示されます。

## 関連ガイド

- [Lightroomを接続する](/integrations/lightroom-connect-catalog)
- [Lightroomのギャラリーを公開する](/integrations/lightroom-publish-gallery)
