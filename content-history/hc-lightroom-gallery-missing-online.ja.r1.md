---
{
  "articleId": "hc-lightroom-gallery-missing-online",
  "locale": "ja",
  "revision": 1,
  "title": "オンラインに表示されないLightroomギャラリーを修復する",
  "summary": "開かなくなったLightroomギャラリーのURLを調べ、ギャラリーデータの欠落と使えない共有を区別して、1回公開してリンクを修復します。",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-missing-online",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaMenu.lua、apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua、apps/lightroom/dosya.lrdevplugin/DosyaAccount.luaと照合しました。本番環境の動作は確認していません。この改訂は公開待ちです。",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom ギャラリー オンライン 表示されない",
    "Lightroom 接続 公開 トラブルシューティング",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "608b486ee3d4398ae5271b20990c062b8c41b52b4cd8316ca93bfbb354b271ba"
}
---
LightroomにはリモートギャラリーのIDと公開URLの両方が保存されています。公開すると、欠落したギャラリーのレコードを復旧したり、存在しない、無効化された、または期限切れの共有を置き換えたりできますが、現在のアドレスの表示方法はそれぞれ異なります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" alt="表示されないLightroomギャラリーを修復する4段階の手順図。開けなかったことを記録し、ギャラリーデータの欠落と使えない共有を区別します。1回公開し、現在のリンクをコピーまたは開いてプライベートブラウザで試します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図では、欠落したギャラリーの再作成と使えない共有の再リンクを区別し、<strong>Copy gallery link</strong>または<strong>Open dosya gallery</strong>で現在のアドレスを取得します。<a class="workflow-map-full" href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-missing-online-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. dosyaの公開コレクションを選び、**Library → Plug-in Extras → Open dosya gallery**を選択してください。先に公開するようLightroomから求められた場合、コレクションにリモートURLが保存されていません。
2. **File → Plug-in Manager → dosya.dev**で**Check connection**を実行してください。`dosya connection expired or was revoked. Reconnect in File > Plug-in Manager.`と表示された場合は再接続してください。
3. dosyaでギャラリーまたはそのフォルダーを確認してください。ギャラリーのレコードがないのか、共有だけが無効化、期限切れ、または欠落しているのかを判断してください。
4. Lightroomに戻り、**Publish**を1回クリックしてください。リモートギャラリーIDが見つからない場合、プラグインは安定した参照元と名前の競合を避けるフォルダー候補を使ってギャラリーを作成または復旧し、返されたギャラリーIDとURLをLightroomに記録します。
5. 実際に発生した状況に応じて対応してください。共有が存在しない、無効化された、または期限切れの既存ギャラリーでは、`The gallery's old link was revoked or had expired, so it has a new link: <url>`を確認してください。ギャラリーのレコードがない場合は、その再リンクのメッセージを待たず、公開後に**Library → Plug-in Extras → Copy gallery link**または**Open dosya gallery**で記録されたアドレスを取得してください。
6. 現在のリンクをプライベートブラウザで開き、項目とアクセス設定を確認してください。クライアントへのメッセージや保存先に古いURLが残っている場合は、すべて更新してください。

**公開で修復できること。** クラウド上のファイルが欠落または移動されている場合、新たにギャラリーフォルダーにアップロードされます。登録できなかった写真は再公開の対象になります。ギャラリー設定の拒否は別に報告されるため、それだけでは写真のアップロードが失敗したとは限りません。

**名前だけで判断しない。** 参照元によってコレクションとギャラリーが結び付けられます。別のカタログにある同名のフォルダーが自動的に採用されることはなく、競合時には末尾に文字が付いたフォルダーが作成される場合があります。

## 想定される結果

コレクションが再び有効なギャラリーに結び付きます。使えない共有には再リンクの通知が表示されます。再作成または復旧されたギャラリーの記録済みアドレスは**Copy gallery link**または**Open dosya gallery**で取得できます。クライアントに送る前にプライベートブラウザで確認します。

## 関連ガイド

- [Lightroomを接続する](/integrations/lightroom-connect-catalog)
- [Lightroomギャラリーを公開する](/integrations/lightroom-publish-gallery)
