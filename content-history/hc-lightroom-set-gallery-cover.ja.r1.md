---
{
  "articleId": "hc-lightroom-set-gallery-cover",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomギャラリーのカバーを設定する",
  "summary": "公開済みの写真を1枚選び、Set as gallery coverを実行して完了ダイアログを確認し、公開ギャラリーがそのカバーで開くことを確かめます。",
  "category": "integrations",
  "articleSlug": "lightroom-set-gallery-cover",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaMenu.lua、apps/lightroom/dosya.lrdevplugin/Info.lua、apps/api/src/pages/api/galleries/[id].ts、apps/api/src/lib/galleries/store.tsの内容をローカルで確認しました。「Lightroomギャラリーのカバーを設定する」の本番環境での動作は試していません。この改訂は公開待ちです。",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "Lightroom ギャラリー カバー 設定",
    "Lightroom ギャラリー ライフサイクル",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "aa99c762c3b3bba43ca17177af073e68e450f46ae8e35cb96f5c99a5787c4480"
}
---
カバーのコマンドは、Lightroomで現在選択されている写真が、選択したdosyaコレクションに公開済みの場合にのみ使えます。未公開の写真や別のギャラリーに公開された写真は使えません。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" alt="公開コレクションと写真を選び、Set as gallery coverを選択して、成功と未公開写真のエラーを区別する4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>公開コレクションと写真を選び、Set as gallery coverを選択して、成功と未公開写真のエラーを区別する4段階の手順図です。<a class="workflow-map-full" href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-set-gallery-cover-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **Library**モジュールの**Publish Services**パネルで、対象のdosya公開コレクションを選択してください。
2. コレクションを少なくとも1回公開してください。リモートギャラリーIDがない場合、プラグインに**Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.**と表示されます。
3. 公開済みの写真を1枚、対象の写真に指定してください。未公開のローカル画像を選択するだけでは不十分です。
4. **Library → Plug-in Extras → Set as gallery cover**を選択してください。
5. **Gallery cover updated**が表示されるまで待ってください。**This photo is not published in this gallery yet. Publish first.**は、そのコレクションに公開済み写真のレコードが見つからなかったことを意味します。
6. サインアウトしたブラウザでギャラリーリンクを開き、ギャラリー内の項目の順序を変えずに、目的の画像がカバーに使われていることを確認してください。

APIは、そのファイルが同じギャラリーに登録されている場合にのみ`cover_file_id`を受け付けます。カバーの変更で更新されるのはギャラリーのメタデータです。写真のコピー、再レンダリング、バージョン作成、削除は行われません。


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="「Lightroomギャラリーのカバーを設定する」の参考画像。カメラの絞りのイラストがあるLightroom Classic連携のタイトルカード。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「Lightroomギャラリーのカバーを設定する」の参考画像。カメラの絞りのイラストがあるLightroom Classic連携のタイトルカードです。<a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 想定される結果

完了ダイアログが表示され、公開ギャラリーのカバーに選択した公開済み写真が使われます。ファイルは同じdosyaフォルダーに残り、ギャラリーに新たな項目は作成されません。

接続に関する警告は、プラグインに使用可能なアカウント認証情報がないことを意味します。APIによる拒否は、ギャラリーがキーのワークスペース外にあること、ギャラリーが別のメンバーの所有で閲覧者が`view_all_shares`を持っていないこと、または写真がギャラリーに存在しなくなったことを示す場合もあります。

## 関連ガイド

- [ギャラリーを公開する](/integrations/lightroom-publish-gallery)
- [ギャラリーのオプションを編集する](/integrations/lightroom-edit-gallery-options)
