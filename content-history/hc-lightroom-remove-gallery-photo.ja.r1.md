---
{
  "articleId": "hc-lightroom-remove-gallery-photo",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomギャラリーから写真を外す",
  "summary": "公開済みの写真を外し、ファイルを残すか復元可能なゴミ箱に移すかを選びます。クライアントにその項目が表示されなくなったことを確認します。",
  "category": "integrations",
  "articleSlug": "lightroom-remove-gallery-photo",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua、apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua、apps/lightroom/tests/delete_sort_test.lua、apps/api/src/pages/api/galleries/[id]/items/remove.tsに照らしてローカルでコードを確認しました。Lightroomや本番ギャラリーは変更していません。2026-10-23の限定的なコード確認では、apps/web/src/components/files-sidebar.tsxが復元可能なクラウドファイルのフィルターにcommon.label.deletedを使用しています。引用したオーナー側の操作項目のみTrashからDeletedに修正しました。一般的なゴミ箱の動作と英語のLightroomプラグインの操作項目は変更していません。本番環境への変更は行っていません。",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "Lightroom ギャラリー 写真を外す",
    "Lightroomギャラリーのライフサイクル",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "5e8e8691c62324c69e90d43e9ea089c006d7941282d7e58b22ce54c8c707c2af"
}
---
公開コレクションから写真を外すと、まずクライアント向けギャラリーからその写真の登録が解除されます。公開サービスの**When a photo is removed:**設定により、保存されたdosyaファイルをギャラリーフォルダーに残すか、復元可能なゴミ箱に移すかが決まります。どちらを選んでも完全には削除されません。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" alt="公開コレクションを開き、写真を外し、サインアウトした状態でギャラリーを確認し、残されたファイルまたはゴミ箱に移したファイルを探す4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>公開コレクションを開き、写真を外し、サインアウトした状態でギャラリーを確認し、残されたファイルまたはゴミ箱に移したファイルを探す4段階の手順です。<a class="workflow-map-full" href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-remove-gallery-photo-help-workflow-2026-10-14-dark.webp">画像を原寸で開く</a>。</figcaption></figure>

## 手順

1. Lightroom Classicの**Library**モジュールを開き、**Publish Services → dosya.dev**の公開コレクションを選択してください。
2. コレクションを変更する前に、その公開サービスの設定を開いて**When a photo is removed:**を確認してください。既定は**Hide it from the gallery (keep the file)**です。**Hide it and move the file to dosya trash**を選ぶとゴミ箱への移動リクエストが追加されます。
3. 対象の公開済み写真を選び、このコレクションから外してください。Lightroomは削除操作を公開待ちの状態にします。
4. コレクションで**Publish**を選択してください。ギャラリー項目の削除が「見つからない」以外のエラーでできなかった場合、プラグインは成功とせず保留状態を維持します。
5. サインアウトしたブラウザでギャラリーリンクを開き、写真がないことを確認してください。サーバーが項目の登録を解除すると、その項目に対する既存の選択も削除されます。
6. 保存した設定に応じてdosyaの**ファイル**または**削除済み**を確認してください。ゴミ箱への移動ができなかった場合も写真はクライアントから見えなくなることがあり、ファイルがギャラリーフォルダーに残ったことを知らせる警告が表示されます。

ギャラリーからの削除リクエストは一度に最大1,000件のファイルIDを受け付けます。プラグインは必要に応じてゴミ箱への移動を試みる前に、Lightroomでの削除が成功したことをそれぞれ確定します。これにより、ゴミ箱への移動をリクエストできなくても次の公開時に写真が再登録されることを防ぎます。


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="「Lightroomギャラリーから写真を外す」の参考画像。カメラの絞りのイラストがあるLightroom Classic連携のタイトルカード。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「Lightroomギャラリーから写真を外す」の参考画像。カメラの絞りのイラストがあるLightroom Classic連携のタイトルカードです。<a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">画像を原寸で開く</a>。</figcaption></figure>

## 結果の確認

選択した写真が公開ギャラリーから消えます。既定のオプションではdosyaファイルはギャラリーフォルダーに残ります。ゴミ箱のオプションでは、移動できなかったとプラグインが報告しない限り、復元可能なゴミ箱に移動します。この手順で完全に削除されることはありません。

プラグインに**photos were removed from the gallery but their files could not be moved to the dosya trash**と表示された場合、繰り返し公開しないでください。クライアント側で写真が外れたことを確認し、示された権限、ロック、ストレージ、接続のエラーを解決してから、別途ファイルを移動してください。

## 関連ガイド

- [ギャラリーを公開する](/integrations/lightroom-publish-gallery)
- [ギャラリーのオプションを編集する](/integrations/lightroom-edit-gallery-options)
