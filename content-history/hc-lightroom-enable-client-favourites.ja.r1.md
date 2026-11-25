---
{
  "articleId": "hc-lightroom-enable-client-favourites",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomギャラリーでクライアントのお気に入りを有効にする",
  "summary": "Lightroomギャラリー1つでクライアントのお気に入りを有効にし、訪問者向けの操作を確認して、後で選択をインポートするためのカタログ設定を準備します。",
  "category": "integrations",
  "articleSlug": "lightroom-enable-client-favourites",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/lightroom/dosya.lrdevplugin/DosyaSelections.luaに照らして2026-10-14に確認しました。本番環境の動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "Lightroom クライアント お気に入り 有効",
    "Lightroom ギャラリー オプション",
    "dosya ヘルプ",
    "クラウドストレージ 連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "cc7011f50d61fea20bf0e4bcfc61924dd2ac1f41d34748d2d901a7c93be8150b"
}
---
お気に入りはギャラリーごとに**Let clients pick favourites**で設定します。有効にするとクライアントページが変わりますが、選択をLightroomに自動インポートしたり、Pickフラグやカラーラベルを付けたりすることはありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" alt="Lightroomギャラリーのお気に入りを有効にする4段階の手順図。対象コレクションのEdit Galleryを開いてタイトルを確認し、お気に入り設定を保存して更新の拒否を確認します。同期時に任意のPickフラグやカラーラベルを付ける設定を選び、Sync client selectionsを実行してクライアントごとのコレクションを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この手順図は「対象コレクションのEdit Galleryを開き、タイトルを確認する」から始まり、「Sync client selectionsを実行し、クライアントごとのコレクションを確認する」で終わります。<a class="workflow-map-full" href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-enable-client-favourites-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. Publish Servicesで対象のdosyaコレクションを右クリックし、**Edit Gallery**を選択してください。別のクライアントのギャラリーを誤って変更しないよう、タイトルを確認してください。
2. **Let clients pick favourites**を有効にしてください。未公開のコレクションでは初回公開時に適用されます。既存のギャラリーでは保存するとすぐに更新されます。
3. ダイアログを保存してください。サーバーが変更を拒否した場合、Lightroomに`Gallery settings were not updated: <error>`と表示され、オンラインの動作は変更前のままになります。
4. プライベートブラウザでギャラリーを開き、テストクライアントとして本人を識別してください。写真を1枚以上選択し、作業中のままにするか提出して、両方の状態をテストしてください。
5. Lightroomに戻り、必要に応じて公開サービスの**Client selections**オプションを編集してください。**Set the Pick flag**と**Set color label**で、同期時にカタログに付けるマークを設定できます。
6. コレクションを選択し、**Library → Plug-in Extras → Sync client selections from dosya**を実行してください。結果と新しいクライアントごとのコレクションを確認してください。

**既存のクライアント。** このオプションを無効にすると選択画面はなくなりますが、カタログが整理されるわけではありません。意図した状態を確認できるうちに同期を正常に完了させ、不要になったローカルのPickフラグやカラーラベルは手動で外してください。

**提出状態の意味。** Lightroomは選択を送信していないクライアントに`in progress`、`submitted_at`が存在する場合は`submitted`を書き込みます。どちらの状態でも、選んだ写真はクライアントごとのコレクションに含まれます。

## 期待される結果

本人を識別した訪問者がクライアントページで写真をお気に入りにでき、後のLightroom同期でテストの選択が正しいクライアント名と提出状態とともに取得されます。

## 関連ガイド

- [Lightroomギャラリーを公開する](/integrations/lightroom-publish-gallery)
- [共有をパスワードで保護する](/sharing/password-link)
