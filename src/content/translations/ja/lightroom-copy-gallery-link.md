---
{
  "articleId": "hc-lightroom-copy-gallery-link",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomギャラリーのリンクをコピーして共有する",
  "summary": "公開コレクションのリモートURLをコピーし、Lightroomでクリップボードを使えない場合に対処して、共有前に対象のクライアント向けギャラリーを確認します。",
  "category": "integrations",
  "articleSlug": "lightroom-copy-gallery-link",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaMenu.lua、apps/lightroom/dosya.lrdevplugin/DosyaUI.lua、apps/lightroom/dosya.lrdevplugin/Info.luaを参照して確認しました。本番環境の動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom ギャラリーリンク コピー",
    "Lightroom クライアント選択",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "344ae3d92359902a001755c6014716f6906350c9feef9d76f9a4ea7e84d5ef17"
}
---
**Copy gallery link**は、選択中のDosya公開コレクションに保存済みのリモートURLを取得します。リンクは作成しません。コレクションの初回公開が完了し、Publish Servicesパネルで正しいコレクションが選択されている必要があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" alt="Lightroomギャラリーのリンクを共有する4段階の手順図。通常のコレクションではなくDosyaの公開コレクションを1つ選択します。Gallery link copiedを読み、表示されたHTTPS URLを確認します。プライベートブラウザでURLを開いて対象のギャラリーか確認します。確認済みのアドレスを送り、再リンクの通知があれば差し替えます。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は「通常のコレクションではなくDosyaの公開コレクションを1つ選択」から始まり、「確認済みのアドレスを送り、再リンクの通知があれば差し替え」で終わります。<a class="workflow-map-full" href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-copy-gallery-link-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. Publish Servicesで、共有するDosya公開コレクションを選択してください。通常のコレクションや他のプラグインの公開コレクションは使用できません。
2. **Library → Plug-in Extras → Copy gallery link**を選択してください。リモートURLがない場合、Lightroomに`Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.`と表示されます。
3. macOSまたはWindowsでは、**Gallery link copied**とURLが表示されるまで待ってください。このコマンドは安全と確認できるHTTPS URLのみを、各OSのクリップボードコマンドでコピーします。
4. クリップボードへのコピーが利用できない場合や失敗した場合は、URLを選択できる**Gallery link**が開きます。フィールドのURLを手動で選択してコピーしてください。
5. 送信前にプライベートブラウザにURLを貼り付けてください。タイトル、カバー、写真、パスワード入力画面、有効期限、お気に入り、ダウンロードの動作が対象のクライアント向けか確認してください。
6. 確認済みのURLを任意の手段で送信してください。その後の公開で古いリンクが取り消されたか期限切れになったと表示され、新しいURLが示された場合は、保存済みのメッセージやテンプレートを差し替えてください。

**アクセス制限は引き続き適用されます。** コピーしてもパスワード、受信者のルール、閲覧のみのモード、有効期限は回避できません。受信者は**Open dosya gallery**と同じ公開ギャラリーのURLにアクセスします。

**クリップボードの詳細。** プラグインはURLの検証後、macOSでは`pbcopy`、Windowsでは`clip`を使用します。それ以外の環境では、コピー成功と誤って通知する代わりに、選択可能なフィールドが表示されます。

## 操作後の状態

コピーまたは手動で選択したHTTPS URLで、選択した公開中のギャラリーが現在のアクセス設定に従って開きます。共有メッセージには同じ確認済みのアドレスが含まれます。

## 関連ガイド

- [クライアントのお気に入りを有効にする](/integrations/lightroom-enable-client-favourites)
- [Lightroomギャラリーを公開する](/integrations/lightroom-publish-gallery)
