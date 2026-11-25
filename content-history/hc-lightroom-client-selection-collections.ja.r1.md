---
{
  "articleId": "hc-lightroom-client-selection-collections",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomでクライアントごとの選択コレクションを確認",
  "summary": "dosyaの同期で作成されたクライアントごとのコレクションの内容とメタデータを確認し、後の同期で古い選択が削除される仕組みを説明します。",
  "category": "integrations",
  "articleSlug": "lightroom-client-selection-collections",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/lightroom/dosya.lrdevplugin/DosyaSelections.lua, apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua, apps/lightroom/dosya.lrdevplugin/DosyaMenu.luaに照らして2026-10-14に確認しました。本番環境の動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom クライアント 選択 コレクション",
    "Lightroom クライアントの選択",
    "dosya ヘルプ",
    "クラウドストレージ 連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "d3287a52e3232aa8f5571fc1d63da1175d1aa1bbef1eaa7bb4fbecabd881e248"
}
---
選択を同期すると、**dosya client selections**というコレクションセットが作成されます。その中に、ギャラリーとクライアントの組み合わせごとに通常のLightroomコレクションが1つ作られ、ギャラリーのタイトルとクライアント名に基づいて名前が付けられます。各コレクションは同期時点の状態を正確に反映します。後の同期では新しいお気に入りが追加され、クライアントが選択を解除した写真はコレクションから外されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" alt="クライアントごとのLightroomコレクションを確認する4段階の手順図。dosyaのギャラリーを1つ選び、同期件数を照合し、クライアントのコレクションを比較して、写真ごとの集計メタデータを読み取ります。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この手順図は同期対象を公開済みのdosyaコレクション1つに絞るところから始まり、クライアントごとのコレクションとは別に集計メタデータを確認するところで終わります。<a class="workflow-map-full" href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-client-selection-collections-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. Publish Servicesパネルで、確認するクライアントの公開済みdosyaコレクションを選択してください。同期はそのギャラリーに限られます。dosyaコレクションが選択されていない場合、カタログ内のすべてのdosya公開コレクションが対象になります。
2. **Library → Plug-in Extras → Sync client selections from dosya**を選択してください。Lightroomに`Connect your dosya account in File > Plug-in Manager.`と表示された場合は、再接続してからやり直してください。
3. **Client selections synced**が表示されるまで待ってください。ギャラリー数、クライアント数、マークされた写真数、解除された写真数を確認してください。ギャラリーの読み取り失敗やクライアントのメモも表示されます。
4. Collectionsで**dosya client selections**を展開し、`<gallery title> - <client name>`を開いてください。同じ実行中に重複した名前が作成された場合、`(2)`、`(3)`以降の接尾辞が付きます。
5. 写真をそのクライアントの現在のギャラリーでの選択と比較してください。プラグインは公開済みのリモートファイルIDを優先して照合し、利用可能な場合は元のLightroom写真のUUIDを代わりに使用します。
6. **Selected by (dosya)**、**Selection status (dosya)**、**dosya gallery**を確認してください。これらは写真ごとの集計値です。その写真を選んだクライアントの誰かが提出済みならステータスは`submitted`、誰も提出していない場合に限り`in progress`になります。複数のクライアントを個別に確認するには、それぞれのコレクションを使用してください。

**カタログの動作。** プラグインはメタデータとコレクションを1回のカタログ書き込みで更新し、タイムアウトは10秒です。`Lightroom's catalog is busy, so the client selections were not written. Try again in a moment.`と表示された場合は、カタログに書き込む他の作業を終了し、コマンドを再実行してください。部分的に更新されたコレクションは信頼しないでください。

**任意のマーク。** **Set the Pick flag**と**Set color label**は公開サービスのオプションです。同期時にPickフラグとRed、Yellow、Green、Blue、Purpleのいずれかのカラーラベルを付けられます。後で無効にしても、書き込み済みのマークは元に戻りません。

## 期待される結果

選択したクライアントのコレクションには、そのギャラリーとクライアントの組み合わせについて現在の同期で返された写真だけが含まれ、古いお気に入りは含まれません。選択された各写真には、選択したクライアントとギャラリー、集計された提出状態が表示されます。

## 関連ガイド

- [クライアントのお気に入りを有効にする](/integrations/lightroom-enable-client-favourites)
- [Lightroomギャラリーを公開する](/integrations/lightroom-publish-gallery)
