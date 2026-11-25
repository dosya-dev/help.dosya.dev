---
{
  "articleId": "hc-lightroom-sync-client-selections",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaでのクライアントの選択をLightroomに同期する",
  "summary": "クライアントのお気に入りを読み取り専用メタデータとクライアント別コレクションに取り込み、必要に応じてPickフラグやカラーラベルを追加して、同期の集計を正確に確認します。",
  "category": "integrations",
  "articleSlug": "lightroom-sync-client-selections",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaSelections.lua、apps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua、apps/lightroom/dosya.lrdevplugin/DosyaMetadata.lua、apps/lightroom/tests/selections_test.lua、apps/api/src/lib/galleries/limits.tsを用いてローカルでコードを確認しました。「dosyaのクライアントの選択をLightroomに同期する」の本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-lightroom-enable-client-favourites",
    "hc-lightroom-publish-gallery"
  ],
  "keywords": [
    "Lightroom クライアント 選択 同期",
    "Lightroom クライアントの選択",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "5bb0924ceef3857ef87fe7350cda33c193b303ad9598df780c82ec739b3bb351"
}
---
同期コマンドはdosyaからお気に入りを読み取り、Lightroomカタログへの書き込みを1回行います。プラグインのメタデータと、クライアントごとのコレクションを更新します。必要に応じてPickフラグや選択したカラーラベルも設定できます。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" alt="マークの設定を選び、Sync client selections from dosyaを実行し、件数とクライアント別コレクションを確認する4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>マークの設定を選び、Sync client selections from dosyaを実行し、件数とクライアント別コレクションを確認する4段階の手順図。 <a class="workflow-map-full" href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-sync-client-selections-help-workflow-2026-10-14-dark.webp">原寸のスクリーンショットを開く</a>。</figcaption></figure>

## 手順

1. 公開サービスの設定を開き、次の選択の同期時に**Set the Pick flag**または**Set color label**でメタデータを変更するかどうかを選択してください。
2. 1つのギャラリーを同期するには、そのdosyaの公開コレクションを選択してください。dosyaのコレクションを選択していない場合、このコマンドはプラグインに属するすべての公開コレクションを巡回します。
3. **Library → Plug-in Extras → Sync client selections from dosya**を選択してください。
4. プラグインが各ギャラリーのクライアントとファイルIDを読み取るまで待ってください。バッチを停止する認証エラーが発生した場合、何も書き込まれません。致命的でないギャラリーの失敗は最終集計で報告されます。
5. **Client selections synced**とギャラリー、クライアント、選択済み、解除済みの件数を確認してください。クライアントのメモは1回だけ追加され、500 UTF-16コード単位が上限です。
6. **dosya client selections**とその`_gallery_ - _client_`子コレクションを調べ、代表的な写真の**Selected by (dosya)**と**Selection status (dosya)**を確認してください。

サーバーでは、ギャラリーごとに名前付きクライアントを最大200人まで利用できます。プラグインはクライアントが入力した名前を保存し、検証済みのアカウントIDは保存しません。写真の**Selection status (dosya)**は集計値です。その写真を選択したクライアントのいずれかが提出済みなら`submitted`、誰も提出していない場合に限り`in progress`と表示されます。誰が選択したかは、写真が含まれるクライアント別コレクションで確認してください。集計フィールドでは提出を特定のクライアントに紐付けられません。選択を解除して同期すると、古いメタデータとコレクションへの所属が削除されます。


<figure class="help-screenshot"><a href="/screenshots/lightroom-integration-overview-2026-10-13.webp"><img src="/screenshots/lightroom-integration-overview-2026-10-13.webp" alt="「dosyaのクライアントの選択をLightroomに同期する」の参照画像。カメラの絞りのイラストがあるLightroom Classic連携のタイトルカード。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「dosyaのクライアントの選択をLightroomに同期する」の参照画像。カメラの絞りのイラストがあるLightroom Classic連携のタイトルカード。 <a href="/screenshots/lightroom-integration-overview-2026-10-13.webp">原寸のスクリーンショットを開く</a>。</figcaption></figure>

## 結果

各クライアントのコレクションには、そのクライアントが現在選択している写真だけが含まれます。対象の写真には正確な読み取り専用のdosyaメタデータが表示され、Pickフラグやカラーを変更する場合は、保存済みのサービス設定に従います。集計には解除された選択と一部ギャラリーの読み取り失敗が反映されます。

**Lightroom’s catalog is busy, so the client selections were not written. Try again in a moment.**と表示された場合は、他のカタログ書き込みを終了して再試行してください。401の後に再接続を求めるメッセージが表示された場合は、Lightroomで再度承認する必要があります。同期を繰り返しても無効化されたキーは復活しません。

## 関連ガイド

- [クライアントのお気に入りを有効にする](/integrations/lightroom-enable-client-favourites)
- [Lightroomギャラリーを公開する](/integrations/lightroom-publish-gallery)
