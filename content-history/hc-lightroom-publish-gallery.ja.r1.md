---
{
  "articleId": "hc-lightroom-publish-gallery",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomコレクションをdosyaギャラリーとして公開する",
  "summary": "Lightroomコレクションをdosyaフォルダーとクライアント向けギャラリーとして公開し、進行状況を確認して、最終結果を再試行キューと照合します。",
  "category": "integrations",
  "articleSlug": "lightroom-publish-gallery",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaGallery.lua、apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua、apps/lightroom/dosya.lrdevplugin/DosyaUploader.luaと照合しました。本番環境の動作は確認していません。この改訂は公開待ちです。",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "Lightroomギャラリー公開",
    "Lightroomギャラリー公開",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "02bca18885d48a4ae9b753943861ae4ad24a83447e99847677596b10bdce4cb7"
}
---
公開するとJPEGがレンダリングされ、ギャラリーフォルダーと共有リンクが確保されます。新しいデータのアップロードまたは既存ファイルのバージョン更新が行われ、ギャラリー項目が登録されます。記録されたリモートファイルがギャラリーフォルダーに残っている場合、編集が成功すると重複ファイルではなくdosyaファイルの新しいバージョンになります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" alt="Lightroomコレクションをdosyaギャラリーとして公開する4段階の手順図。Lightroomの両方の公開キューとワークスペースを確認します。Publishをクリックして進行状況を確認し、1～4件の同時アップロードを許可します。公開数と再試行数を照合し、失敗した写真をキューに残します。ギャラリーをプライベートに開き、順序、カバー、アクセスを比較します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は「Lightroomの両方の公開キューとワークスペースを確認します」から始まり、「ギャラリーをプライベートに開き、順序、カバー、アクセスを比較します」で終わります。<a class="workflow-map-full" href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-publish-gallery-help-workflow-2026-10-14-dark.webp">スクリーンショットを実物大で開く</a>。</figcaption></figure>

## 手順

1. dosyaの公開コレクションを選び、**New Photos to Publish**と**Modified Photos to Re-Publish**を確認してください。有効なサービスが目的のワークスペースを指していることを確認してください。
2. **Edit Gallery**を開き、タイトル、お気に入り、ダウンロード、有効期限、メタデータの除去、パスワードを確認してください。初回公開時にリンクを作成し、これらの設定を適用します。
3. **Publish**をクリックしてください。Lightroomに**Publishing N photos to dosya**が表示され、設定に応じて最大1～4件のアップロードが実行される間、`Uploading X of N (Y in flight)`が更新されます。
4. レンダリング、アップロード、ギャラリー登録が終わるまでLightroomとカタログを開いたままにしてください。キャンセルすると、アップロード済みファイルがオンラインに残り、後続のレンダリング済みファイルは処理されない場合があります。
5. `Published N, failed N, not attempted N.`の概要が表示されたら、分類された理由とともに確認してください。失敗した写真や未処理の写真は、後で**Publish**を実行できるようLightroomの公開キューに残ります。
6. プライベートブラウザでギャラリーを開き、タイトル、順序、カバー、写真数、アクセス、ダウンロードの動作を比較してください。カバーを設定していない場合、最初の公開中の項目がカバーになります。

**一部の登録が未完了の場合。**アップロード済みファイルをギャラリー項目にまだ追加できなかった場合、Lightroomはアップロード済みと報告し、次回の公開時に追加します。カタログへの書き込みが成功すると、その写真は**Modified Photos to Re-Publish**に表示されます。

**削除からの復旧。**記録されたクラウドファイルが削除されたかギャラリーフォルダーの外に移動された場合、公開時にそのファイルのバージョンを更新せず、正しいフォルダーに新しいファイルをアップロードします。

## 期待される結果

正常に処理された写真が公開済みとして表示され、dosyaフォルダーとギャラリーに意図した公開中の項目が入ります。失敗または未処理の写真はすべて、再試行用のキューに表示されたままになります。

## 関連ガイド

- [Lightroomカタログを接続する](/integrations/lightroom-connect-catalog)
- [共有リンクを作成する](/sharing/create-link)
