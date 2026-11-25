---
{
  "articleId": "hc-lightroom-gallery-downloads",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomギャラリーのフル解像度ダウンロードを制御する",
  "summary": "Lightroomギャラリーを原寸でのダウンロードと閲覧専用アクセスを切り替え、メタデータの扱いと受信者の操作を確認します。",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-downloads",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua, apps/api/src/lib/share/update.ts, apps/api/src/lib/share/visibility.tsに照らして2026-10-14に確認しました。本番環境の動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-lightroom-publish-gallery",
    "hc-password-link"
  ],
  "keywords": [
    "Lightroom ギャラリー ダウンロード",
    "Lightroom ギャラリー オプション",
    "dosya ヘルプ",
    "クラウドストレージ 連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "5353921e2e10ee33043933ab792a5684c70927d568512eeda8a957a3d7195a01"
}
---
**ダウンロード**メニューでギャラリーの共有リンクのロックモードを制御します。**Clients can download full size**は`none`を使用します。**閲覧のみ、ダウンロード不可**は`view_only`を使用し、公開プレビューを許可しながらダウンロード操作をブロックします。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" alt="Lightroomギャラリーのダウンロードを制御する4段階の手順図。対象コレクションでEdit Galleryを開き、クライアントリンクを控えます。メタデータの削除を選び、対象のダウンロードにのみ適用します。プライベートブラウザでプレビューとダウンロードを区別してテストし、設定更新エラーがあれば原因を解消してから再試行します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この手順図は「対象コレクションのEdit Galleryを開き、クライアントリンクを控える」から始まり、「設定更新エラーを確認し、原因を解消してから再試行する」で終わります。<a class="workflow-map-full" href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-downloads-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 対象の公開コレクションを右クリックして**Edit Gallery**を選択し、ギャラリーのタイトルと既存のクライアントリンクを確認してください。
2. **ダウンロード**で、受信者にオリジナルを保存させる場合は**Clients can download full size**を、プレビューのみの場合は**閲覧のみ、ダウンロード不可**を選択してください。
3. ダウンロードを有効にする場合は、**Remove photo metadata from downloads**を選択するか決めてください。このオプションは、サーバーが安全に形式を書き換えられるダウンロードファイルに適用されます。
4. ギャラリー設定を保存してください。既存のギャラリーはすぐに更新され、未公開のコレクションでは初回公開時に設定が適用されます。
5. プライベートブラウザでリンクを開き、表示される受信者向けの操作を試してください。閲覧専用ではプレビューは表示されますが、ファイルのダウンロードは許可されません。
6. 動作が変わらない場合はLightroomで`Gallery settings were not updated: <error>`を確認し、ワークスペースまたは接続の拒否を解消してから再度保存してください。

**原寸の意味。** ダウンロードされるのはギャラリー用に保存されたファイル全体です。公開サービスの初期設定では、カメラのオリジナルではなく、品質85、長辺最大2560ピクセルで生成されたJPEGです。

**完全ロックは設定されません。** Lightroomのこの2択メニューでは`full_lock`は設定されません。ギャラリーのパスワード保護は**Set password...**で別途設定します。既存の完全ロックリンクは、通常のダウンロードモードの比較によってロックが緩和されることはありません。

**メタデータの適用範囲。** メタデータの削除はダウンロードに適用され、Lightroomのカタログや生成済みのクラウド上の記録には適用されません。サービスが安全に書き換えられない形式は、プライバシーが守られると誤解させる形で配信せず、ダウンロードを拒否する場合があります。

## 期待される結果

公開中のギャラリーで引き続き写真をプレビューでき、原寸のダウンロードが提供されるか、閲覧専用アクセスが適用されます。対象のダウンロードには選択したメタデータのルールが適用されます。

## 関連ガイド

- [Lightroomギャラリーを公開する](/integrations/lightroom-publish-gallery)
- [共有をパスワードで保護する](/sharing/password-link)
