---
{
  "articleId": "hc-cloud-import-cancel-before-transfer",
  "locale": "ja",
  "revision": 1,
  "title": "転送前にクラウドインポートをキャンセルする",
  "summary": "ジョブが作成される前にサービスの選択画面を閉じ、キャンセルで消去される内容を確認し、クラウドの検出やファイル転送が始まっていないことを確認します。",
  "category": "integrations",
  "articleSlug": "cloud-import-cancel-before-transfer",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/cloud-import/provider-picker-dialog.tsx、apps/web/src/components/cloud-import/use-cloud-browser.ts、apps/web/src/stores/cloud-imports.ts、apps/api/src/pages/api/cloud/imports/index.tsを照合してローカルでコードを確認しました。「転送前にクラウドインポートをキャンセルする」の本番動作は実行しておらず、この改訂は公開待ちです。2026-10-22にapps/web/src/components/cloud-import/provider-picker-dialog.tsx、apps/web/src/stores/cloud-imports.ts、apps/api/src/pages/api/cloud/imports/index.tsを照合し、送信時の境界に関する修正を限定的に確認しました。サーバーは成功を返す前にジョブを挿入し、ブラウザは作成のPromiseが解決した後にのみ開始通知を表示します。送信後に通知がないことは、ジョブが存在しない証拠にはなりません。3つのサービス連携ページでサービス固有のインポートボタンのラベルも確認しました。記事全体のlastReviewed日は変更していません。",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-browse-provider"
  ],
  "keywords": [
    "クラウドインポート 転送前 キャンセル",
    "クラウドインポートのサービス操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "01c9b53253776c9319cec852b07e60555246f323cdc44b548ec2f576381c8d45"
}
---
この手順は、**…からインポート**の選択画面で選択内容をまだ送信していない場合にのみ使用してください。**インポート**を送信する前は、チェックした行はブラウザの状態にのみ存在します。ブラウザに**インポートを開始しました。**の通知が表示される前にサーバーがジョブを作成することがあるため、通知がないことだけではジョブが存在しない証拠になりません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" alt="転送前にクラウドインポートをキャンセルする4段階の手順図。Import startedの通知がないことを確認し、作成リクエストを送信しないままにします。選択画面でCancelを選び、閉じる間はImportを押しません。サービスの選択画面を開き直し、Homeと0 selectedを確認します。Import startedが表示された場合は進行中ジョブのキャンセル手順を使います。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この図は「開始通知がないことを確認し、作成リクエストを送信しないままにする」から始まり、「開始通知が表示された場合は進行中ジョブのキャンセル手順を使う」で終わります。<a class="workflow-map-full" href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-cancel-before-transfer-help-workflow-2026-10-14-dark.webp">スクリーンショットを拡大表示</a>。</figcaption></figure>

## 手順

1. 操作する前に、この選択内容を**インポート**で送信しておらず、開始リクエストも処理中でないことを確認してください。ボタンが有効であることや開始通知がないことだけでは、以前のリクエストでジョブが作成されなかった証拠になりません。
2. クラウドインポートの選択画面を閉じるとパンくずリストとチェックした行が消えるため、後で必要になる可能性のあるサービス側の名前を記録してください。
3. フッターの**キャンセル**ボタンを選択するかダイアログを閉じ、閉じる間は**インポート**を押さないでください。
4. 同じサービスページのサービス固有のインポートボタンで選択画面を再び開き、パンくずリストが**ホーム**から始まり、選択件数がないことを示す**件を選択：…**の表示（英語表示では`0 selected`）が表示されることを確認してください。
5. サービスページと連携のサイドバーを確認してください。破棄した選択によるクラウドインポートの検出中または実行中の表示は、どちらにも表示されないはずです。
6. **インポート**を送信した場合、**インポートを開始しました。**が表示された場合、またはリクエストが受け付けられたか不明な場合は、再試行する前にサービスページを更新し、進行中のジョブとインポート先を確認してください。進行中のジョブが存在する場合は、そのキャンセルガイドを使ってください。選択画面を閉じてもジョブはキャンセルされません。

選択内容を送信せずに選択画面を閉じた場合、`/api/cloud/imports`へのAPI呼び出しは行われず、フォルダー、ファイル、ジョブの受領情報、ストレージ料金は発生しません。リセットされた未送信の選択状態は元に戻せません。サービス側の項目をもう一度参照し、チェックする必要があります。フッターの**キャンセル**は、サーバー側のジョブを停止する進行状況カードの**キャンセル**とは別です。

## 結果

選択画面を再び開くと**ホーム**が表示され、チェックボックスは未選択で、選択件数がないことを示す**件を選択：…**の表示（英語表示では`0 selected`）が表示されます。新しい進行状況カードやクラウドインポートの完了通知は表示されません。下書きのキャンセルではOAuth接続は解除されないため、サービスのアカウントへの接続は維持されます。

## 関連ガイド

- [クラウドアカウントを接続する](/integrations/connect-cloud-account)
- [サービスのファイルを参照する](/integrations/cloud-import-browse-provider)
