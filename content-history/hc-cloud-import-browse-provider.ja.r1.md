---
{
  "articleId": "hc-cloud-import-browse-provider",
  "locale": "ja",
  "revision": 1,
  "title": "インポート前に接続済みクラウドアカウントを参照する",
  "summary": "接続済みサービスを安全に参照し、選択画面やページ送りの動作を確認し、リモートフォルダー間を移動しながら選択内容を維持します。",
  "category": "integrations",
  "articleSlug": "cloud-import-browse-provider",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/cloud-import/provider-picker-dialog.tsx、apps/web/src/components/cloud-import/use-cloud-browser.ts、apps/api/src/pages/api/cloud/browse.ts、apps/api/src/lib/cloud-import/types.tsを照合し、ローカルでコードを確認しました。「インポート前に接続済みクラウドアカウントを参照する」の本番環境での動作は確認していません。この改訂版は公開待ちです。2026-10-22にapps/web/src/pages/integrations/google.tsx、apps/web/src/pages/integrations/onedrive.tsx、apps/web/src/pages/integrations/dropbox.tsx、apps/web/src/components/cloud-import/connected-accounts-card.tsxを照合し、インポート操作のラベルのみ再確認しました。サービスのページではサービス固有のインポートラベル、アカウント行ではImportを使用します。記事全体のlastReviewed日は変更していません。",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-progress"
  ],
  "keywords": [
    "クラウドインポート サービス参照",
    "クラウドインポート操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "c224d19c7a289553024a6f70dc1033ec71c10009b31a661dab929b3f409bb048"
}
---
サービスの選択画面では、Google Drive、OneDrive、Dropboxを読み取り専用で参照できます。フォルダーを開くと表示内容が変わります。フォルダーにチェックを入れると、子項目をすべて開かなくても配下の階層全体がインポート対象になります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" alt="接続済みクラウドアカウントをインポート前に参照する4段階の手順図。対象サービスのImport filesを開いて選択画面のタイトルを確認し、アカウントのメールアドレスを照合して切り替え後はHomeに戻り、インポート可能な行だけを選んでドキュメントの変換表示を確認し、選択数とワークスペースルートのインポート先を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は「対象サービスのImport filesを開き、選択画面のタイトルを確認する」から始まり、「選択数を照合し、インポート先がワークスペースルートであることを確認する」で終わります。<a class="workflow-map-full" href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-import-browse-provider-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. サービスの連携ページを開き、そのサービス固有のインポートボタンを選択して、ダイアログのタイトルが意図した**Google Driveからインポート**、**OneDrive**、または**Dropbox**であることを確認してください。
2. アカウント選択画面が表示されたら、参照する前にメールアドレスを確認してください。アカウントを切り替えるとパンくずリストは**ホーム**に戻り、以前の選択は解除されます。
3. フォルダー名を選んで開き、パンくずリストで**ホーム**に戻ってください。同じアカウント内では選択が維持されます。
4. 必要な行だけにチェックを入れてください。**インポートできません。**の項目は無効のままにし、**…としてインポートします**と表示されたドキュメントの拡張子を正確に確認してください。
5. 現在の一覧はサービス側の1ページ分なので、**さらに読み込む**が表示されるたびに選択してください。読み込みが完了した空のページには**このフォルダーは空です。**と表示されます。
6. フッターの選択数をチェックリストと照合し、**ワークスペースの最上位にインポート中**と表示されていることを確認してください。確認が終わるまでダイアログを開いたままにしてください。

サービスから429が返ると現在の画面は維持され、「N秒後に自動で再試行します。」と表示されます。再接続せずにカウントダウンを待ってください。**そのフォルダーの内容を一覧表示できませんでした。**には手動の**再試行**操作があります。**インポートするには、このアカウントを再接続する必要があります。**は保存済みのサービストークンが拒否されたことを示し、別途**再接続**の手順が必要です。

## 確認できること

パンくずリストに参照中のリモートパスが表示され、チェックしたすべての行が選択したサービスのアカウントに属し、すべての結果ページが読み込まれ、フッターの数がインポート対象のルート数と一致します。フォルダー1件の選択は、後で配下の項目が検出されてもルート1件として数えられます。

## 関連ガイド

- [クラウドアカウントを接続する](/integrations/connect-cloud-account)
- [インポートを監視する](/integrations/import-progress)
