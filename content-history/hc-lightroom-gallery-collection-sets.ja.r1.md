---
{
  "articleId": "hc-lightroom-gallery-collection-sets",
  "locale": "ja",
  "revision": 1,
  "title": "コレクションセットでLightroomギャラリーを整理する",
  "summary": "Lightroomのコレクションセットをdosyaの分かりやすいフォルダー階層に対応させ、4階層の制限を守り、公開したギャラリーのパスを確認します。",
  "category": "integrations",
  "articleSlug": "lightroom-gallery-collection-sets",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua、apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua、apps/lightroom/dosya.lrdevplugin/DosyaUtil.luaと照合しました。本番環境の動作は確認していません。この改訂は公開待ちです。",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "Lightroomギャラリー コレクションセット",
    "Lightroomギャラリー公開",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "8fbcbfb67660b1657e5ad91575e57f079cc11eb697a149c2dd354ad755417e04"
}
---
コレクションセットは、公開サービスの**Folder in dosya**ルートの下にある親フォルダーになります。最後の公開コレクションがギャラリーフォルダーになります。Lightroomでは、このプラグインでセットを最大4階層まで入れ子にできます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" alt="コレクションセットによるLightroomギャラリー整理の4段階の手順図。サービスのFolder in dosyaを確認し、既定のルートLightroomを使用します。セットの入れ子は4階層までにします。子のGalleryを公開し、安全でないパスの各部分をdosyaが調整します。フォルダー階層全体を確認し、競合時の接尾辞を記録します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は「サービスのFolder in dosyaを確認し、既定のルートLightroomを使用します」から始まり、「フォルダー階層全体を確認し、競合時の接尾辞を記録します」で終わります。<a class="workflow-map-full" href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-gallery-collection-sets-help-workflow-2026-10-14-dark.webp">スクリーンショットを実物大で開く</a>。</figcaption></figure>

## 手順

1. dosyaの公開サービスを編集し、既定値が`Lightroom`の**Folder in dosya**を確認してください。これは各コレクションのパスの先頭になります。
2. **Gallery folder**コレクションセットを作成し、長く使えるプロジェクト名またはクライアント名を付けてください。各階層が受信者や運用者のコンテンツ探しに役立つ場合に限り、セットを入れ子にしてください。
3. コレクションセットの入れ子は4階層以内にしてください。プロバイダーは`maxCollectionSetDepth = 4`を宣言しているため、それより深い階層には対応していません。
4. 子の**ギャラリー**を作成し、コレクション名と、必要に応じてクライアントに表示する**Gallery title**を設定してください。タイトルはフォルダーパスの各部分に置き換わりません。
5. 対象の写真を追加して**Publish**を選択してください。dosyaはフォルダー階層を確保する前に、クライアント間で安全に使えないパス文字を調整します。
6. dosyaを開き、`<root>/<set>/<nested set>/<collection>`とギャラリーリンクを確認してください。別のギャラリーがそのフォルダーを所有している場合は、既存フォルダーを引き継がず、識別子の接尾辞が付きます。

**名前変更時の動作。**公開コレクションの名前を変更すると、カスタムタイトルが設定されていない場合はギャラリータイトルが更新されることがあります。ただし、既存のdosyaフォルダーは移動しません。クラウドのパスが重要な場合は、初回公開前に階層を計画してください。

**識別情報の保護。**カタログ、サービス、コレクションごとの参照元により、別のカタログがフォルダーと名前の一致だけを理由にギャラリーを気付かれずに引き継ぐことを防ぎます。

## 期待される結果

子コレクションが設定済みルートの下の調整されたフォルダーパスに公開され、コレクションセットの階層が順に表示されます。クライアント向けギャラリーは独立して開きます。

## 関連ガイド

- [Lightroomカタログを接続する](/integrations/lightroom-connect-catalog)
- [共有リンクを作成する](/sharing/create-link)
