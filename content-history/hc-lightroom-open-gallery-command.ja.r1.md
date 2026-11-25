---
{
  "articleId": "hc-lightroom-open-gallery-command",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomからdosyaギャラリーを開く",
  "summary": "公開コレクションを選び、LightroomのOpen dosya galleryコマンドを実行します。ギャラリーを変更せずにURLがない原因を確認します。",
  "category": "integrations",
  "articleSlug": "lightroom-open-gallery-command",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にコードを確認しました。本番ギャラリーではコマンドを実行していません。apps/lightroom/dosya.lrdevplugin/Info.lua、apps/lightroom/dosya.lrdevplugin/DosyaMenu.lua、apps/lightroom/dosya.lrdevplugin/DosyaMenuOpenGallery.lua、apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua、apps/lightroom/dosya.lrdevplugin/DosyaHttp.lua、apps/lightroom/README.mdに照らして内容を確認しました。手順図と概要画像は説明用です。",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "Lightroom ギャラリーを開くコマンド",
    "Lightroomギャラリーのライフサイクル",
    "dosyaギャラリーを開く",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "bcfa44098563ba93d8f68e3932b103ca425834ab3556c91876c464916f5cb665"
}
---
dosyaの公開コレクションに保存された公開ギャラリーのURLを、コピー＆ペーストせずに開きます。このコマンドはシステムのブラウザを起動し、ギャラリー、ファイル、カタログを変更しません。

<figure class="help-screenshot"><a href="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp"><img src="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp" alt="選択したdosya公開コレクションからPlug-in Extrasを経由してブラウザでギャラリーを開くLightroom Classicの経路。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>公開コレクション自体を選び、**Open dosya gallery**を実行してください。Lightroomはそのコレクションに保存されたリモートURLを使います。<a href="/screenshots/lightroom-open-gallery-command-help-workflow-2026-10-14.webp">画像を原寸で開く</a>。</figcaption></figure>

## 始める前に

- Lightroom Classic 10以降に`dosya.dev`プラグインをインストールして使用してください。現在のプラグインはSDK 14、バージョン0.1.0を宣言しています。
- コレクションは**dosya.dev**公開サービスに属し、少なくとも1回公開済みである必要があります。通常のコレクション、別のサービスのコレクション、未公開のdosyaコレクションには使用可能なギャラリーURLがありません。
- 保存済みリンクを開く時点ではLightroomのAPIキーが有効である必要はありません。ブラウザでのアクセスには、ギャラリーの現在のパスワード、有効期限、取り消し状態が引き続き適用されます。

リポジトリではLuaテストでこのコマンドの選択とURLの処理を検証していますが、Lightroom内で完了したテストは記録されていません。納品チェックリストに組み込む前に、重要度の低い公開コレクションで試してください。

## 手順

1. Lightroom Classicの**Library**モジュールで、**Publish Services → dosya.dev**を探してください。
2. 開きたいギャラリーに対応する公開コレクション自体を選択してください。写真だけや親のコレクションセットを選んでも、プラグインはコレクションを確認できません。
3. **Library → Plug-in Extras → Open dosya gallery**を選択してください。
4. 既定のブラウザがそのコレクションに保存されたリモートURLを読み込んだ場合にのみ、**Open dosya gallery**が成功したと判断してください。
5. ブラウザのURLを共有する前に、ギャラリーのタイトルと表示された写真を選択したLightroomコレクションと照合してください。

dosya公開コレクションを右クリックし、**Open gallery in browser**を使うこともできます。個々の公開済み写真には**Show in dosya gallery**があります。どちらもLightroomが公開済み項目に対して提供するURLを使います。

<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="ギャラリーを開くコマンドで使うdosya公開サービスを示すLightroom Classic連携の概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>このコマンドはLightroom Classicの公開連携の一部で、dosyaウェブアプリのナビゲーションではなくLightroomのメニューから使用できます。<a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">画像を原寸で開く</a>。</figcaption></figure>

## 結果の確認

Lightroomは選択したコレクションに保存されたリモートURLをOSに渡し、既定のブラウザがそのギャラリーを開きます。新しいリンクを取得するAPIリクエストは不要で、このコマンドは保留中の写真を公開しません。

## ギャラリーが開かない場合

- プラグインに**Select a dosya.dev published collection in the Publish Services panel first, then publish it at least once.**と表示された場合は、コレクションの行を選び、最初の**Publish**を完了してください。
- ブラウザウィンドウが表示されない場合は、LightroomまたはOSから別の通常のウェブリンクを試してください。このコマンドはLightroomのブラウザAPIに起動を委ねます。
- リンクを使用できないとページに表示された場合は、コレクションの設定に戻ってください。取り消し済みまたは期限切れのギャラリーリンクは、この保存済みURLを再び使えるようにする前に再公開または再リンクする必要があります。
- 未公開の変更が保留中の場合、リンクには現在公開中のギャラリーが表示されます。編集内容をアップロードするには別途**Publish**をクリックしてください。

## 関連ガイド

- [ギャラリーを公開する](/integrations/lightroom-publish-gallery)
- [ギャラリーのオプションを編集する](/integrations/lightroom-edit-gallery-options)
