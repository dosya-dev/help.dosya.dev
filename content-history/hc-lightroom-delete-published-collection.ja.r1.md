---
{
  "articleId": "hc-lightroom-delete-published-collection",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomの公開コレクション削除について",
  "summary": "オンラインに残るものを記録してからLightroomの公開コレクションを削除し、必要に応じてDosyaの対象項目を別途取り消すか削除します。",
  "category": "integrations",
  "articleSlug": "lightroom-delete-published-collection",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaGallery.lua、apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua、apps/lightroom/README.md、apps/web/src/pages/shared.tsx、apps/api/src/pages/api/shares/[id]/revoke.tsを参照して確認しました。本番環境の動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-lightroom-edit-gallery-options"
  ],
  "keywords": [
    "Lightroom 公開コレクション 削除",
    "Lightroom ギャラリー ライフサイクル",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "96485e37cac7e9f6b8f6ad472e2c313c089afa9207d70a14e39e7231f3458bc4"
}
---
公開コレクションを削除すると、Lightroomに保存された公開の関連付けのみが削除されます。カタログ上の誤操作でクライアントへの納品が失われないよう、プラグインはDosyaのギャラリー、そのフォルダーとファイル、共有リンクを意図的にオンラインに残します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" alt="Lightroomの公開コレクションを削除する4段階の手順図。ギャラリーのリンクを記録し、ギャラリーがオンラインに残ることを確認します。Shared by meから保存したリンクを取り消し、必要に応じて残ったファイルを別途削除します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図では、Lightroomのコレクションの削除と、<strong>共有 → 自分が作成</strong>で保存済みのリンクを取り消す操作、残ったクラウドファイルを削除する操作を区別しています。<a class="workflow-map-full" href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-delete-published-collection-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 削除前にコレクションを選択し、**Library → Plug-in Extras → Copy gallery link**を使用してください。残る対象項目を特定できるよう、URL、コレクション名、Dosyaフォルダーを記録してください。
2. Lightroomのコレクションだけを削除するか確認してください。この操作では受信者のアクセスは取り消されず、クラウドストレージの容量も回復しません。
3. Lightroomで公開コレクションを削除してください。ギャラリー、写真、リンクが変わらないことを示す**The dosya gallery stays online**を確認してください。
4. 保存したURLをプライベートブラウザで開いてください。既存のパスワード、有効期限、受信者制限に従い、引き続きアクセスできるのが正常です。
5. アクセスを終了する必要がある場合は、Dosyaの**共有 → 自分が作成**を開き、保存したギャラリーのURLまたは名前に一致する項目を探し、**招待を取り消す**（リンクを無効化する操作）を選択して、元に戻せないリンクの取り消しを確定してください。Lightroom連携ページにはギャラリーの状態のみが表示され、この取り消し操作はありません。
6. ストレージ容量も回復する必要がある場合は、Dosyaで残ったファイルを確認し、別途削除するかゴミ箱に移動してください。リンクを取り消すだけでは、フォルダーのデータはクラウドストレージに残ります。

**元に戻せない操作。** Lightroomでの削除により、カタログに保存されたリモートコレクションとの関係が切れます。似た名前のコレクションを再作成しても別のローカルオブジェクトとなり、古いギャラリーを引き継ぐとは限りません。

**写真の削除は異なります。** 公開中のコレクションから写真を外すと、ギャラリーに表示されなくなります。クラウドファイルを残すか、復元可能なDosyaのゴミ箱に移動するかはサービス設定によって決まります。プラグインがファイルを完全に削除することはありません。

## 操作後の状態

Lightroomのコレクションは削除されますが、記録したDosyaのURLとファイルは、Dosyaでリンクを明示的に取り消すかクラウドのコンテンツを削除するまで利用できます。

## 関連ガイド

- [ギャラリーを公開する](/integrations/lightroom-publish-gallery)
- [ギャラリーのオプションを編集する](/integrations/lightroom-edit-gallery-options)
