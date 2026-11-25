---
{
  "articleId": "hc-lightroom-archive-xmp-sidecars",
  "locale": "ja",
  "revision": 1,
  "title": "LightroomのXMPサイドカーファイルをオリジナルと一緒にアーカイブ",
  "summary": "写真のオリジナルデータと最新のXMPサイドカーファイルをアーカイブし、スキップの判定方法を確認して、dosyaに再現されたLightroomフォルダーを検証します。",
  "category": "integrations",
  "articleSlug": "lightroom-archive-xmp-sidecars",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaArchive.lua、apps/lightroom/dosya.lrdevplugin/DosyaArchiveServiceProvider.lua、apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua、apps/lightroom/dosya.lrdevplugin/DosyaErrors.luaをもとにコードを確認しました。Lightroom連携の本番環境での動作は確認していません。このリビジョンは公開待ちです。",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "LightroomのXMPサイドカーファイルをオリジナルと一緒にアーカイブ",
    "Lightroom 書き出し アーカイブ",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "151bd87f51595f634878b3c85d7a13679282d1545f2363f074e0b7bb06881e5d"
}
---
**dosya Archive (originals)**書き出しサービスはレンダリングせず、各マスターの元ファイルのパスから読み取ります。**Include XMP sidecar files**を有効にすると、隣接する`.xmp`ファイルが存在する場合は、そのファイルもアップロードします。仮想コピーはマスターのオリジナルを共有するため、スキップされます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" alt="LightroomのXMPサイドカーファイルをアーカイブする4段階の手順図。dosya Archive originalsと目的のワークスペースを選び、Folder in dosyaとInclude XMP sidecar filesを設定します。既存のXMPをスキップする条件として内容の一致を選び、再現されたdosyaフォルダーのオリジナルと最新のXMPを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図はdosya Archive originalsとワークスペースの選択から始まり、再現されたフォルダー内のオリジナルと最新のXMPの確認で終わります。 <a class="workflow-map-full" href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-archive-xmp-sidecars-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. Lightroom Classicの書き出しダイアログで**dosya Archive (originals)**を選択し、接続先が目的のワークスペースであることを確認してください。
2. **Folder in dosya**を設定し、**Include XMP sidecar files**を選択したままにしてください。フォルダーの初期値は**Lightroom Originals**です。
3. 既存ファイルをスキップする設定を選択してください。オリジナルは名前とファイル容量で判定されます。XMPサイドカーファイルはコンテンツのハッシュが一致する必要があります。
4. 既存の`.xmp`を更新するときは、まず比較してから、dosyaにある古いサイドカーファイルの名前を変更するか、取り除いてください。アーカイブでは元のファイル名が使われ、上書きはできません。
5. 最後に表示される**dosya archive**の概要で、アーカイブ済み、既存、失敗、仮想コピー、未試行の件数と、分類されたエラーを確認してください。
6. dosyaに再現されたフォルダーを開き、対象のオリジナルと最新の`.xmp`をそれぞれ確認してください。古いファイルの名前を変更または削除して更新したサイドカーファイルも確認してください。

ローカルファイルが移動または削除されることはありません。サイドカーファイルがない場合、2件目のアップロードは行われません。元のファイル名は保持されます。変更されたサイドカーファイルと同じ名前のファイルがすでにある場合、内容が一致しないためスキップされず、処理は失敗し、名前を変更したコピーは作成されなかったことを示すメッセージが表示されます。ネットワークエラーが3回連続すると、残りの写真は未試行として報告され、再度書き出すことができます。

## 完了後の状態

正常に処理された仮想コピー以外の各マスターについて、バイト単位で一致するオリジナルが再現されたパスに保存されます。サイドカーファイルは、存在しなかった場合、一致した場合、または名前が空いていた場合のいずれも結果に反映されます。概要の最後に**Your local files were not changed.**と表示されます。

## 関連ガイド

- [Lightroomの公開を設定する](/integrations/lightroom-configure-publish-service)
- [中断したアップロードを再開する](/uploading/progress-and-states)
