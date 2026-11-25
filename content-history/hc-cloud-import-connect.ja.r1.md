---
{
  "articleId": "hc-cloud-import-connect",
  "locale": "ja",
  "revision": 1,
  "title": "インポート用にクラウドアカウントを接続する",
  "summary": "公開済みのOAuthフローでGoogle Drive、OneDrive、Dropboxを接続し、返されたアカウントを確認して、コールバックのエラーに対応します。",
  "category": "integrations",
  "articleSlug": "connect-cloud-account",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/profile/integrations.tsx、apps/web/src/components/cloud-import/cloud-connect-notice.tsx、apps/api/src/pages/api/cloud/connect/[provider].ts、apps/api/src/pages/api/cloud/callback/[provider].ts、apps/api/src/pages/api/cloud/providers.tsを照合し、ローカルでコードを確認しました。「インポート用にクラウドアカウントを接続する」の本番環境での動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-import-google-drive",
    "hc-import-onedrive",
    "hc-import-dropbox",
    "hc-cloud-import-disconnect"
  ],
  "keywords": [
    "クラウドアカウント接続",
    "Google Drive接続",
    "OneDrive接続",
    "Dropbox接続",
    "OAuthインポート",
    "接続済みアカウント",
    "ファイル転送"
  ],
  "sourceRevision": 6,
  "sourceHash": "e79c134b45df8f4ccaa4195a007bda1f9bdb028a93b89367ea66e6dc0eff2a19"
}
---
サーバーが署名付きでセッションに紐付いたOAuthリクエストを作成できるように、dosyaの連携ページから接続してください。サービスはインポート用の読み取り権限を付与します。dosyaがサービスのパスワードやアクセストークンを貼り付けるよう求めることはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" alt="クラウドアカウントをインポート用に接続する4段階の手順図。対象サービスのConnect accountを選び、承認前にメールアドレスと要求された読み取り権限を確認し、Connected accountsで同じアドレスが保存されたことを確認して、そのアカウントのImportを開き、既知の項目が選択画面に表示されることを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は「対象のクラウドサービスのConnect accountを選ぶ」から始まり、「そのアカウントのImportを開き、既知の項目が選択画面に表示されることを確認する」で終わります。<a class="workflow-map-full" href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-light-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/connect-cloud-account-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. ブラウザでdosyaにサインインし、**連携**を開いて、設定済みサービスの**アカウントを接続**を選択してください。
2. Google Drive、OneDrive、Dropboxの同意画面で、dosyaを承認する前にサインイン中のメールアドレスと要求された読み取り権限を確認してください。
3. サービスの設定ページに戻り、**接続済みのアカウント**にそのメールアドレスがあることを確認してください。アカウントの行が接続成功の記録です。
4. ページに**Connection cancelled**、**sign-in attempt expired**、**provider did not accept the sign-in**、または**failed while saving**と表示された場合は、dosyaから新たに接続を開始してください。
5. 新しいアカウントの横にある**インポート**を選択し、安全なファイルまたはフォルダーを参照して、選択画面に表示されることを確認してください。
6. 接続テストだけの場合はインポートせずに選択画面を閉じてください。インポートする場合は確認済みの内容を選び、インポートガイドに進んでください。

デプロイされたAPIで設定済みのサービスだけが一覧に表示されます。登録されているサービスはGoogle Drive、OneDrive、Dropboxです。OAuthのstateは1回限り使用でき、サインイン中のセッションに紐付いています。接続はdosyaのユーザーに属するため、そのユーザーが`upload_files`権限を持つワークスペースへのインポートに後から使用できます。

## 確認できること

サービスのページに、承認したメールアドレスと接続からの経過時間を含む**接続済みのアカウント**の行が表示され、**インポート**を選択するとリモートのルートが開きます。コールバックのクエリパラメーターはページで処理された後に削除されるため、更新しても古い通知は再表示されません。

## 関連ガイド

- [Google Driveからインポートする](/integrations/google-drive)
- [OneDriveからインポートする](/integrations/onedrive)
- [Dropboxからインポートする](/integrations/dropbox)
- [クラウドインポートアカウントの接続を解除する](/integrations/disconnect-cloud-account)
