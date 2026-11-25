---
{
  "articleId": "hc-cloud-import-troubleshoot",
  "locale": "ja",
  "revision": 2,
  "title": "クラウドインポートの問題を解決する",
  "summary": "対応する項目を1件使い、正確なインポート先とジョブの結果を確認して問題が起きた段階を特定し、再接続、容量制限、一部完了に安全に対処します。",
  "category": "troubleshooting",
  "articleSlug": "cloud-imports",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/cloud-import/provider-picker-dialog.tsx、apps/web/src/components/cloud-import/use-cloud-browser.ts、apps/web/src/components/cloud-import/import-progress-card.tsx、apps/web/src/stores/cloud-imports.ts、apps/web/src/lib/cloud-import-toasts.ts、apps/api/src/pages/api/cloud/imports/index.ts、apps/api/src/pages/api/cloud/imports/[id]/index.ts、apps/api/src/pages/api/cloud/imports/[id]/cancel.ts、apps/api/src/lib/cloud-import/transfer.ts、apps/api/src/lib/cloud-import/sweep.tsを参照してコードをローカルで確認しました。「クラウドインポートの問題を解決する」の本番環境での動作は検証しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-cloud-import-connect",
    "hc-cloud-import-destination",
    "hc-cloud-import-progress",
    "hc-storage-usage"
  ],
  "keywords": [
    "クラウドインポート 失敗",
    "Google Drive インポートエラー",
    "OneDrive インポートエラー",
    "Dropbox インポートエラー",
    "一部インポート",
    "インポート 問題解決",
    "クラウドストレージ 問題解決",
    "dosyaヘルプ"
  ],
  "sourceRevision": 5,
  "sourceHash": "e325398a238fc93f2916c83952976a3a4b4b8f583d551acba0678995763cb5da"
}
---
クラウドインポートは、プロバイダーの参照、インポート先の認可、検出、転送を別々の段階として扱います。対応する項目を1件テストして、どの段階で問題が起きたか特定してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" alt="4つのパネルに、プロバイダーアカウントの確認、インポート先の確認、実行中ジョブの件数の追跡、インポート元の範囲を絞った再試行が表示されています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>範囲を絞ったインポートを1回行い、実行中の件数と最後の通知を使って、アカウント、インポート先、容量制限、転送のどこに問題があるか特定してください。<a class="workflow-map-full" href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-light-href="/screenshots/cloud-imports-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/cloud-imports-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. Google Drive、OneDrive、Dropboxのいずれかのインポートを開き、接続済みのメールアドレスを確認してください。**アカウントはまだ接続されていません。**と表示された場合は**アカウントを接続**を使い、既存の接続に**再接続**が表示された場合は再接続してください。
2. **ホーム**で通常の対応ファイルを1件選択してください。**インポートできません。**と表示された行は選択できません。プロバイダー固有のドキュメントには代わりに**`.ext`としてインポートします**と表示される場合があります。プロバイダーの参照が回数制限を受けた場合、選択画面には再試行までのカウントダウンが表示され、自動的に再試行されます。
3. **インポート**を選択する前にフッターの**選択済み：N件／インポート先：インポート先**を確認してください。インポート先はプロバイダーの参照画面の外で選択し、ワークスペースのメンバーであり、`upload_files`権限を持っている必要があります。
4. テストを開始してください。**Select at least one file or folder**の条件と、選択できるルートが最大500件であることを守ってください。ジョブが作成されない場合は、**インポートを開始できませんでした。**とAPIのメッセージを正確に保存してください。
5. 5秒ごとに更新される実行中のカードを、**インポートを準備しています。これまでにN件のファイルが見つかりました。**から**Y件中X件のファイルをインポート中**まで確認してください。終了状態になるとカードは消えます。**インポート完了**は完了、スキップ、失敗の件数を報告し、**インポートできませんでした。**はジョブのエラーを表示し、**インポートのキャンセル**はプロバイダーまたはアカウントのインポート元を示します。プロバイダーが有効な待機時間を返さない場合、選択画面の回数制限のカウントダウンは既定で30秒です。
6. プロバイダーの元ファイルを削除する前に、dosyaにインポート済みのファイルを確認してください。完了通知に失敗またはスキップした項目がある場合は、手元のインポート元の一覧から範囲を絞って新たに選択してください。Web UIではジョブ詳細のレスポンスに含まれる項目名は表示されません。

<figure class="help-screenshot"><a href="/screenshots/import-google-picker-selected-2026-10-11.webp"><img src="/screenshots/import-google-picker-selected-2026-10-11.webp" alt="選択範囲を絞り、フッターにdosyaのインポート先を表示したGoogle Driveの選択画面。" width="1429" height="799" loading="lazy" decoding="async" /></a><figcaption>フッターでは、インポートジョブの作成前に選択件数とインポート先の両方を確認できます。<a href="/screenshots/import-google-picker-selected-2026-10-11.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

テストしたファイルが指定したインポート先に届くか、ジョブに再接続、非対応の種類、メンバー資格、**No upload permission**、**Destination folder not found**、容量制限、転送に関する具体的な結果が表示されます。

インポートは10 MiB単位でストリーミングされ、バッファーされた1つのストリームは最大32 MiB、各項目の試行は3回までです。プロバイダーの回数制限は試行回数に含まれません。完了したジョブでも、失敗またはスキップされた項目が報告される場合があります。

キャンセルすると待機中または処理中の作業はスキップされ、進行中のマルチパート処理は中止されますが、完了済みファイルは残ります。終了済みのジョブでは**Job is already `<status>`**と表示され、キャンセルは受け付けられません。キャンセルしてもインポート済みファイルは元に戻りません。

## 関連ガイド

- [クラウドアカウントを接続する](/integrations/connect-cloud-account)
- [インポート先を選択する](/integrations/import-destination)
- [インポートを監視して確認する](/integrations/import-progress)
- [ストレージ使用量を理解する](/uploading/storage-usage)
