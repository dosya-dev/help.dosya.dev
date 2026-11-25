---
{
  "articleId": "hc-lightroom-export-to-dosya",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomからdosyaに写真を直接書き出す",
  "summary": "Lightroomでレンダリングした写真を選択したdosyaフォルダーに書き出し、並行数と共有を設定して、最終的なアップロード結果とクラウド上のファイルを確認します。",
  "category": "integrations",
  "articleSlug": "lightroom-export-to-dosya",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua、apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua、apps/lightroom/dosya.lrdevplugin/DosyaUploader.luaと照合しました。本番環境の動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "Lightroom dosyaに書き出し",
    "Lightroom書き出しとアーカイブ",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "864e01bcd51401e93bc35a26cb7fcd6632ed9ef1581db760a6fe6a96bd16b6ca"
}
---
**dosya.dev**書き出しサービスは、永続的なLightroom公開コレクションを作成せず、レンダリングしたJPEGをクラウドのフォルダーにアップロードします。クライアント向けギャラリーの作成がオフの場合、必要に応じてフォルダーの共有リンクを作成できます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" alt="Lightroomからdosyaに写真を直接書き出す4段階の手順図。dosya.devでExportを開き、接続先のワークスペースを確認します。通常のフォルダーへのアップロードを選び、必要な場合だけ共有リンクをリクエストします。進行中のUploading X of Nの件数を確認し、完了までLightroomを開いたままにします。アップロード結果を照合し、クラウド上のファイル名と大きさを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は「dosya.devでExportを開き、接続先のワークスペースを確認します」から始まり、「アップロード結果を照合し、クラウド上のファイル名と大きさを確認します」で終わります。<a class="workflow-map-full" href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-to-dosya-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. Lightroomで写真を選び、**dosya.dev**サービスで書き出しを開きます。ファイルをレンダリングする前に接続済みのアカウントとワークスペースを確認してください。
2. **dosya options**で**Upload to folder**を設定します。初期値の`Lightroom Exports/<date>`では、書き出し開始時に日付トークンが置き換えられます。
3. 通常のフォルダーへのアップロードでは、**Create a client gallery from this export**をオフのままにします。受信者にリンクが必要な場合のみ、**Otherwise, create a share link for the folder**を有効にしてください。
4. JPEG、sRGB、大きさ、メタデータの出力を確認し、**Uploads at once**を1〜4に設定します。サービスの初期値は3です。
5. **Export**を選び、`Uploading X of N (Y in flight)`を確認します。無関係な同名ファイルが無通知で新しいバージョンにならないよう、出力先に存在する名前が確認されます。
6. `Uploaded N, failed N, not attempted N.`の結果が表示された場合は確認し、dosyaで対象フォルダーを開いて、ファイル名、大きさ、項目数を書き出し対象と照合してください。

**名前の確認。** 出力先の一覧を取得できず、エラーが処理全体を停止するものではない場合、Lightroomは現在のバッチと把握済みのギャラリー写真に対してのみ名前を確認できたと警告します。クラウド上の同名ファイルに新しいバージョンが追加された可能性があります。

**再試行の動作。** 通常の書き出しには**New Photos to Publish**キューがありません。失敗した項目や未処理の項目は原因を解消してから、そのオリジナルをもう一度書き出してください。重複を避けるため、先にクラウドのフォルダーを確認してください。

## 完了後の状態

書き出しに成功した各ファイルが書き出し先として決まったdosyaフォルダーに表示されます。共有を選んだ場合はリンクが作成され、完了時の件数から個別に再試行が必要な項目を確認できます。

## 関連ガイド

- [Lightroomの公開を設定する](/integrations/lightroom-configure-publish-service)
- [中断したアップロードを再開する](/uploading/progress-and-states)
