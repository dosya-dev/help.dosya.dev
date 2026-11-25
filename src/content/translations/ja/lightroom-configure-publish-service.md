---
{
  "articleId": "hc-lightroom-configure-publish-service",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaのLightroom公開サービスを設定する",
  "summary": "ギャラリーを公開する前に、dosya公開サービスのレンダリング、出力先、削除時の処理、選択、並行数を設定します。",
  "category": "integrations",
  "articleSlug": "lightroom-configure-publish-service",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua、apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua、apps/lightroom/README.mdと照合しました。本番環境の動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "Lightroom公開サービス設定",
    "Lightroomギャラリー公開",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "6e55173f9fc61a5aca3dc6a95acbe1c849176548c2cf79b18f21442506b086be"
}
---
Lightroom Classicの**dosya.dev**サービスでは、レンダリングしたJPEGと、コレクションとdosyaの対応付けを管理します。初期設定はWebギャラリー向けですが、削除時の処理とクライアントの選択に関する設定は公開後にも影響するため、初回公開前に確認してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" alt="dosyaのLightroom公開サービスを設定する4段階の手順図。dosya.dev公開サービスを開き、ユーザーとワークスペースを確認します。削除時にファイルを残すかdosyaのゴミ箱に移動するか選びます。Uploads at onceを1〜4に設定します。初期値は3です。JPEG出力設定を保存し、品質85、長辺2560を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は「dosya.dev公開サービスを開き、ユーザーとワークスペースを確認します」から始まり、「JPEG出力設定を保存し、品質85、長辺2560を確認します」で終わります。<a class="workflow-map-full" href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-configure-publish-service-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. Lightroom Classicの公開マネージャーを開き、**dosya.dev**公開サービスを追加または編集します。アカウント欄に目的のユーザーとワークスペースが表示されていることを確認してください。
2. **dosya options**で**Folder in dosya**を設定します。初期のルートは`Lightroom`です。公開コレクションはそれぞれサブフォルダーになり、コレクションセットはパスに親フォルダーを追加します。
3. **When a photo is removed**で、**Hide it from the gallery (keep the file)**または**Hide it and move the file to dosya trash**を選択します。どちらもファイルを完全には削除しません。
4. 同期時に**Set the Pick flag**または**Set color label**を設定するかどうかを決めます。カラーラベルはRed、Yellow、Green、Blue、Purpleから選べます。
5. **Uploads at once**を1〜4に設定します。初期値は3です。接続が遅い、または不安定な場合は、転送エラーを調べるために画質を変えずにこの数を減らしてください。
6. Lightroomの出力設定を確認して保存します。初回の初期値はJPEG品質85、sRGB、長辺2560ピクセル、拡大なし、著作権情報のみ、位置情報を削除です。

**対応する出力。** この公開サービスはsRGBのJPEGに対応し、動画は公開しません。Lightroom Classic 10以降が必要です。Lightroomのクラウドアプリではこのプラグインを読み込めません。

**認証情報の範囲。** 接続すると、選択したワークスペースに固定されたフルアクセスのAPIキーが作成されます。承認するメンバーにはフォルダーの制限がなく、ファイルのアップロード、フォルダーの作成、共有リンクの作成が許可されている必要があります。

## 完了後の状態

公開サービスは一覧に残り、選択したdosyaのルート、削除時の処理、選択マーク、並行数、レンダリング設定を使って新規または変更済みの写真を公開できる状態になります。

## 関連ガイド

- [Lightroomカタログを接続する](/integrations/lightroom-connect-catalog)
- [共有リンクを作成する](/sharing/create-link)
