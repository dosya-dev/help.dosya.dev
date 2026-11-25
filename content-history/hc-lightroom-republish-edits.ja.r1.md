---
{
  "articleId": "hc-lightroom-republish-edits",
  "locale": "ja",
  "revision": 1,
  "title": "ギャラリー項目を重複させずにLightroomの編集内容を再公開する",
  "summary": "編集したLightroom写真を既存のdosyaファイルの新しいバージョンとして再公開します。ギャラリー内の位置を維持し、項目が重複していないことを確認します。",
  "category": "integrations",
  "articleSlug": "lightroom-republish-edits",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaGallery.lua、apps/lightroom/dosya.lrdevplugin/DosyaUploader.lua、apps/lightroom/tests/publish_test.luaに照らしてローカルでコードを確認しました。再公開の動作はリポジトリのテストで検証し、本番環境での公開は行っていません。",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "Lightroom 編集内容を再公開",
    "Lightroomギャラリーの公開",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "373b43e4e0cc2d760d49df796b2cc519d01d5b182dddb97628fdd6dcd5cc62ae"
}
---
Lightroomで再公開すると、レンダリングした編集内容が既存のdosyaの`file_id`に送られます。dosyaはそのファイルの新しいバージョンを記録し、サーバー側の名前を維持します。ギャラリー項目は重複して追加されず、そのまま残ります。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" alt="コレクションを開き、編集した写真を公開し、ギャラリー項目が1件であることを確認して公開結果の概要を読む4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>コレクションを開き、編集した写真を公開し、ギャラリー項目が1件であることを確認して公開結果の概要を読む4段階の手順です。<a class="workflow-map-full" href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-republish-edits-help-workflow-2026-10-14-dark.webp">画像を原寸で開く</a>。</figcaption></figure>

## 手順

1. Lightroom Classicで公開コレクションを開き、編集した写真が**Modified Photos to Re-Publish**に表示されていることを確認してください。
2. コレクションにリモートギャラリーIDが残り、写真が公開済みのリモートファイルを参照していることを確認してください。リモートファイルがない場合や移動された場合は、新規アップロードによる復旧処理になります。
3. 編集した写真を選び、**Publish**を選択してください。**Publishing … photos to dosya**にレンダリングや処理の進行状況が表示されている間はLightroomを開いたままにしてください。
4. 写真が**Modified Photos to Re-Publish**から消えるまで待ってください。3件の写真が連続してネットワークの再試行を使い切ると、後続の写真の処理が停止し、残りは未試行として報告されます。
5. ギャラリーを開き、写真が以前と同じ位置に1件だけあることを確認してください。dosyaで同じファイルIDの**バージョン**を調べ、最新のバイトに編集内容が含まれることを確認してください。
6. **dosya**の概要が表示されたら確認してください。失敗した写真や未試行の写真は**Modified Photos to Re-Publish**または**New Photos to Publish**に残り、再度**Publish**を選んで再試行できます。

再公開は履歴を残さない上書きではありません。書き出しの命名テンプレートが別の名前を提示する場合でも、既存ファイルには新しいバージョンが追加され、保存済みの名前が維持されます。元のdosyaファイルが削除されたかギャラリーフォルダーの外に移動された場合、プラグインは新しいファイルをギャラリーにアップロードし、古い項目の参照を置き換えます。


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="「ギャラリー項目を重複させずにLightroomの編集内容を再公開する」の参考画像。カメラの絞りのイラストがあるLightroom Classic連携のタイトルカード。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「ギャラリー項目を重複させずにLightroomの編集内容を再公開する」の参考画像。カメラの絞りのイラストがあるLightroom Classic連携のタイトルカードです。<a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">画像を原寸で開く</a>。</figcaption></figure>

## 結果の確認

Lightroom写真に対応するギャラリー項目は1件で、dosyaファイルが利用可能な場合は同じIDを維持し、現在のバージョンには新しいレンダリング結果が含まれます。保持されている以前のバージョンには引き続きワークスペースの履歴ポリシーが適用され、ストレージを消費します。

**A file with this name already exists in this folder**が表示された場合は、表示中または非表示の別のファイルがその名前を使用していないか調べてください。プラグインは新しい写真が無関係なファイルのバージョンにならないようにし、実際に新規アップロードする場合に限り名前に接尾辞を付けることがあります。

## 関連ガイド

- [Lightroomカタログを接続する](/integrations/lightroom-connect-catalog)
- [共有リンクを作成する](/sharing/create-link)
