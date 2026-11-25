---
{
  "articleId": "hc-lightroom-export-create-gallery",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomの書き出し時にクライアント向けギャラリーを作成する",
  "summary": "Lightroomの書き出し時にクライアント向けギャラリーを作成します。日付付きフォルダーと名前の競合のルールを確認し、アップロード完了時に表示されるリンクを検証します。",
  "category": "integrations",
  "articleSlug": "lightroom-export-create-gallery",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua、apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua、apps/lightroom/README.mdと照合しました。本番環境の動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-lightroom-configure-publish-service",
    "hc-upload-states"
  ],
  "keywords": [
    "Lightroom書き出しギャラリー作成",
    "Lightroom書き出しとアーカイブ",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "672776fbe7ff20b4d83b33838baf3746dfd2789bfd0cc1391a287c6f8055aa95"
}
---
通常の**dosya.dev**書き出しサービスでは、公開コレクションを作らずに一回限りのクライアント向けギャラリーを作成できます。初期設定では`Lightroom Exports/<date>/<title>`にアップロードし、最後に公開リンクを返します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" alt="Lightroomの書き出し時にクライアント向けギャラリーを作成する4段階の手順図。dosya.dev書き出しサービスを選び、対象のワークスペースを確認します。Create a client galleryを有効にし、区別しやすいタイトルを入力します。レンダリングした写真を書き出し、フォルダー名が競合した場合は自動で接尾辞が付いたまま進めます。Your dosya linkを開き、タイトルと写真の総数を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は「dosya.dev書き出しサービスを選び、対象のワークスペースを確認します」から始まり、「Your dosya linkを開き、タイトルと写真の総数を確認します」で終わります。<a class="workflow-map-full" href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-export-create-gallery-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. Lightroomの書き出しダイアログを開き、**dosya.dev**サービスを選択します。アカウント欄に目的のワークスペースが表示されていることを確認してください。
2. **Upload to folder**を`Lightroom Exports/<date>`のままにするか、別のパスを入力します。`<date>`トークンは現在の日付`YYYY-MM-DD`に置き換えられます。
3. **Create a client gallery from this export, titled:**を有効にし、クライアントに表示するタイトルを入力します。空欄の場合は`Gallery YYYY-MM-DD`になります。
4. JPEGのレンダリング設定を確認し、**Uploads at once**を1〜4から選びます。ギャラリーの作成時には、クライアントの選択と原寸でのダウンロードが初期状態で有効になります。
5. **Export**を選択し、レンダリングとアップロードが終わるまでLightroomを起動したままにします。初期タイトルのフォルダーが別のギャラリーに使われている場合、dosyaは`(2)`から`(5)`までの接尾辞を試します。
6. **Your dosya link**を確認し、プライベートに開いてタイトル、写真の数、順序、ダウンロードの動作を確認してからクライアントに渡してください。

**競合の上限。** ギャラリーの書き出しでは、最大5件の候補フォルダーを試します。それでも`folder_in_use`の競合が続く場合、ギャラリーの作成は停止します。区別しやすいタイトルまたは出力先を選び、もう一度書き出してください。

**結果の確認。** 問題が発生した場合は`Uploaded N, failed N, not attempted N.`と報告されます。ネットワークエラーが3回連続すると残りの処理は停止します。選択した写真がすべて届いたと判断する前に、表示されたリンクとクラウドのフォルダーを確認してください。

## 完了後の状態

dosyaが書き出し先として決まったフォルダーにギャラリーを作成し、Lightroomがレンダリングした写真をアップロードします。完了ダイアログには、そのギャラリーを開くクライアント用リンクが表示されます。

## 関連ガイド

- [Lightroomの公開を設定する](/integrations/lightroom-configure-publish-service)
- [中断したアップロードを再開する](/uploading/progress-and-states)
