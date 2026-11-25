---
{
  "articleId": "hc-lightroom-catalog-busy",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomのカタログが使用中の場合に再試行する",
  "summary": "Lightroomのカタログ書き込みが競合したときに、完了したアップロードを繰り返したりプラグインによる保留中のローカルカタログ更新を失ったりせずに復旧します。",
  "category": "integrations",
  "articleSlug": "lightroom-catalog-busy",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaSelections.lua、apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua、apps/lightroom/dosya.lrdevplugin/DosyaMenu.luaと照合してローカルでソースを確認しました。「Lightroomのカタログ使用中に再試行する」の本番環境での動作は試していません。このリビジョンは公開待ちです。",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom カタログ 使用中",
    "Lightroom 接続 公開 トラブルシューティング",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "e81253f8bc85dde325561b6272e54ae8e21c4b7007ee938a58dd54491d61020c"
}
---
「Catalog busy」は、Lightroom Classicのカタログが時間制限付きの書き込みアクセスを拒否したことを示します。クライアントの選択の同期や、アップロード済みの写真を再公開対象に指定する処理に影響する場合があります。ネットワーク経由のアップロード自体が失敗したとは限りません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" alt="Lightroomのカタログ使用中に再試行する4段階の手順図。カタログ使用中のメッセージ全文を読み、保留された操作を特定します。カタログへの書き込み権限を保持しているLightroomの処理を完了します。選択の同期を再試行し、現在のギャラリー選択を再取得します。フラグまたはギャラリーへの登録を確認し、キューが空になったことを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は「カタログ使用中のメッセージ全文を読み、保留された操作を特定する」から始まり、「フラグまたはギャラリーへの登録を確認し、キューが空になったことを確認する」で終わります。<a class="workflow-map-full" href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-catalog-busy-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. Lightroomのカタログ使用中のダイアログを全文読み、クライアントの選択が書き込まれなかったのか、アップロード済みの写真が再公開対象に指定されなかったのかを確認してください。
2. メタデータの保存、インポート、公開、別のプラグインの処理など、カタログへの書き込みアクセスを保持している可能性がある別のLightroomの操作を完了してください。
3. カタログを閉じずに少し待ち、失敗した操作で使用したものと同じdosyaコレクションまたはコマンドの場所を選択してください。
4. 選択の同期の場合は、**Sync client selections from dosya**をもう一度実行します。プラグインはカタログに新たに1回書き込む前に、ギャラリーの選択を再取得します。
5. 公開時の警告の場合は、**Modified Photos to Re-Publish**と**New Photos to Publish**を確認し、メッセージの指示どおりに**Publish**をもう一度選択してください。
6. 保留されていたLightroomのカタログ更新を確認してください。クライアントのフラグが表示されるか、アップロード済みの写真がギャラリーに登録され、再公開のキューから消えることを確認します。

カタログ使用中のクライアント選択の同期で表示される正確なエラーは**Lightroom's catalog is busy, so the client selections were not written. Try again in a moment.**です。公開時には、代わりにアップロード済みファイルが再公開対象に指定されなかったという警告が出る場合があります。データはすでにdosyaに存在する可能性があるため、削除したり手動で再アップロードしたりすると混乱を招くことがあります。指定されたLightroomのコマンドを再試行してください。

## 確認できる結果

競合が解消されると、保留されていたカタログへの書き込みが完了します。同期されたクライアントの選択フィールドとコレクションにサーバーの内容が反映されるか、次の公開でアップロード済みの写真が登録され、再公開の状態が解除されます。

## 関連ガイド

- [Lightroomを接続する](/integrations/lightroom-connect-catalog)
- [Lightroomギャラリーを公開する](/integrations/lightroom-publish-gallery)
