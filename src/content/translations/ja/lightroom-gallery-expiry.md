---
{
  "articleId": "hc-lightroom-gallery-expiry",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomギャラリーのリンクに有効期限を設定する",
  "summary": "Lightroomギャラリーのリンクに0〜365日の有効期限を設定し、ワークスペースの上限を考慮して、保存後にサーバーの実際の期限を確認します。",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-expiry",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua、apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua、apps/api/src/lib/share/expiry.ts、apps/api/src/lib/share/settings.tsと照合しました。本番環境の動作は確認していません。この改訂は公開待ちです。",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "Lightroom ギャラリー 有効期限",
    "Lightroom ギャラリー オプション",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "70a5102f6c214d8c2fbe38e18575ab3d83ed67bc80d2610d05e1268618e9a70c"
}
---
**Link expires after**には0〜365の整数を入力できます。0は期限なしのリンクを要求しますが、ワークスペースまたはプランの上限によってサーバー上の期限が早まる場合があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" alt="Lightroomギャラリーのリンクに有効期限を設定する4段階の手順図。コレクションのEdit Galleryダイアログを開き、変更前の共有URLを控えます。Lightroomで期限を保存し、設定が変わった場合のみ更新します。ポリシーで短縮された日付を実際の期限として控えます。dosyaで実際の期限を確認し、再リンクされたURLを置き換えます。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は「コレクションのEdit Galleryダイアログを開き、変更前の共有URLを控える」から始まり、「dosyaで実際の期限を確認し、再リンクされたURLを置き換える」で終わります。<a class="workflow-map-full" href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-expiry-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 対象のdosyaコレクションで**Edit Gallery**を開き、期限を変更する前に現在のリンクを控えてください。
2. 日数として1〜365の整数を入力するか、期限なし（**never**）を要求するには0を入力してください。Lightroomはコレクションの値をこの範囲内に制限します。
3. ダイアログを保存してください。既存のギャラリーでは、前回適用された設定と異なる場合にのみ、プラグインが新しい相対日数を送信します。
4. 警告が表示されたら確認してください。`dosya set the link to expire on YYYY-MM-DD instead of never (your plan's limit).`は、サーバーが0日の要求を上書きしたことを意味します。
5. 指定した期限が短縮された場合は、`sooner than the N days asked for (your plan's limit)`に表示された`YYYY-MM-DD`を実際の期限として控えてください。
6. dosyaでリンクを開くか設定を確認し、実際の期限を確かめてください。期限後は古いURLが使えなくなります。後で公開すると、新しいリンクが作成されて報告される場合があります。

**期限の計算。** サーバーは更新を受け付けた時点から相対的な有効期限を計算します。すでに適用された数値を再び保存しても、無関係なコレクションの編集のたびにリンクの期限が延長されることはありません。

**再リンクによるアドレスの変更。** 共有が存在しない、無効化された、または期限切れの場合、公開時に代わりのリンクが作成され、`The gallery's old link was revoked or had expired, so it has a new link: <url>`と表示されることがあります。受信者へのメッセージも更新してください。

## 想定される結果

ギャラリーにポリシーで許可された実際の有効期限が表示され、現在のリンクはその期限まで使えます。サーバーが期限を短縮した場合は、Lightroomの警告に表示された日付を控えています。

## 関連ガイド

- [Lightroomギャラリーを公開する](/integrations/lightroom-publish-gallery)
- [共有をパスワードで保護する](/sharing/password-link)
