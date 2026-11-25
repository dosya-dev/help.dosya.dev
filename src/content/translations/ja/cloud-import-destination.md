---
{
  "articleId": "hc-cloud-import-destination",
  "locale": "ja",
  "revision": 1,
  "title": "クラウドインポート先を選ぶ",
  "summary": "現在のリリースでサービスからのインポートが保存される場所を確認します。先にワークスペースを選択し、転送前にルートのインポート先を確認します。",
  "category": "integrations",
  "articleSlug": "import-destination",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/integrations/google.tsx、apps/web/src/pages/integrations/onedrive.tsx、apps/web/src/pages/integrations/dropbox.tsx、apps/web/src/components/cloud-import/provider-picker-dialog.tsx、apps/api/src/pages/api/cloud/imports/index.tsを照合し、ローカルでコードを確認しました。「クラウドインポート先を選ぶ」の本番環境での動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress",
    "hc-import-google-drive",
    "hc-organize-files"
  ],
  "keywords": [
    "インポート先",
    "クラウドインポートフォルダー",
    "インポートファイル選択",
    "Google Driveインポート先",
    "OneDriveインポート先",
    "Dropboxインポート先",
    "クラウドストレージ連携",
    "dosyaヘルプ"
  ],
  "sourceRevision": 5,
  "sourceHash": "3305fdca181d23a54c24fccf72e766fbba780d7310bd44a8d5bb77591525d79d"
}
---
公開済みのGoogle Drive、OneDrive、Dropboxの設定ページは現在`destFolderId=null`を渡すため、選択画面から現在のワークスペースルートにインポートされます。インポート先を示す正式な表示はフッターの**ワークスペースの最上位にインポート中**です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/import-destination-help-workflow-2026-10-14.webp" alt="クラウドインポート先を選ぶ4段階の手順図。クラウドインポートを開く前に受け取り先のdosyaワークスペースに切り替え、メンバーであることとアップロード権限を確認し、選択画面のフッターがワークスペースルートへのインポートを示すことを確認して、完了後に現在のワークスペースでインポートしたルート項目を探します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は「クラウドインポートを開く前に受け取り先のdosyaワークスペースに切り替える」から始まり、「完了後に現在のワークスペースでインポートしたルート項目を探す」で終わります。<a class="workflow-map-full" href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-light-href="/screenshots/import-destination-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/import-destination-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. サービスの連携ページを開く前に、ファイルの受け取り先となるワークスペースにdosyaを切り替えてください。
2. そのワークスペースでアップロードできるロールを持っていることを確認してください。APIはメンバーでない場合に**Not a member of this workspace**、権限が制限されたロールの場合に**No upload permission**を返します。
3. アカウントの**インポート**を選び、確認済みのファイルまたはフォルダーを1件選択して、送信前にフッターを読んでください。
4. フッターに意図した件数と**ワークスペースの最上位にインポート中**が続けて表示されることを確認してください。下層フォルダーの選択画面を想定していた場合は操作を止めてください。
5. **インポート**を選び、**インポートを開始しました。**を待ってください。これによりジョブのワークスペースとnullで指定されたルートのインポート先が確定します。
6. 完了後、現在のワークスペースルートを開き、インポートした最上位のファイルまたは選択したフォルダーを探してください。

ダイアログコンポーネントはフォルダーIDを受け取ることができ、APIはそのインポート先が有効か検証しますが、現在公開済みのサービスページでIDを渡すものはありません。テスト専用のコンポーネント対応を根拠に下層フォルダーを指定できると判断しないでください。リモートフォルダーを選択すると、そのフォルダーがワークスペースルートに作成または再利用され、配下の項目はその下に配置されます。

## 確認できること

インポートした項目が現在のワークスペースルートに表示されます。選択したリモートファイルはルートに直接置かれ、選択したリモートフォルダーは最上位フォルダーとして表示されます。その配下の階層はバックグラウンドで検出されます。

## 関連ガイド

- [クラウドアカウントを接続する](/integrations/connect-cloud-account)
- [クラウドインポートの進捗を監視する](/integrations/import-progress)
- [Google Driveからインポートする](/integrations/google-drive)
- [インポート後にファイルを整理する](/files/organize-files)
