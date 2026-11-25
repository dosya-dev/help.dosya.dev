---
{
  "articleId": "hc-lightroom-create-published-collection",
  "locale": "ja",
  "revision": 1,
  "title": "Lightroomの公開コレクションを作成する",
  "summary": "ギャラリー設定を選んでDosya公開コレクションを作成し、対象の写真を追加して、Lightroomで初回公開を待つ状態になっていることを確認します。",
  "category": "integrations",
  "articleSlug": "lightroom-create-published-collection",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/lightroom/dosya.lrdevplugin/DosyaPublishServiceProvider.lua、apps/lightroom/dosya.lrdevplugin/DosyaGallery.lua、apps/lightroom/README.mdを参照して確認しました。本番環境の動作は確認していません。この改訂版は公開待ちです。",
  "related": [
    "hc-lightroom-connect-catalog",
    "hc-create-link"
  ],
  "keywords": [
    "Lightroom 公開コレクション 作成",
    "Lightroom ギャラリー 公開",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "d0e1454dc3c64e106ffee8e0aa1569e2d44dcae9c8341343db1b796fc87bb487"
}
---
Dosya公開コレクションは、初回公開時に1つのクラウドフォルダー、1つのクライアント向けギャラリー、1つの共有リンクになります。Lightroomでのコレクション作成はローカルでの準備です。**Publish**が正常に完了するまでオンラインギャラリーは作成されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" alt="Lightroomの公開コレクションを作成する4段階の手順図。標準のClient galleryから新しい公開Galleryを作成します。公開前にアクセス設定を選び、有効期限を0〜365日に設定します。New Photos to Publishで順序とカバーにする写真を確認します。Publishの前にフォルダーパスとクライアントのアクセスを再確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図は「標準のClient galleryから新しい公開Galleryを作成」から始まり、「Publishの前にフォルダーパスとクライアントのアクセスを再確認」で終わります。<a class="workflow-map-full" href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-light-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/lightroom-create-published-collection-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. Publish Servicesで設定済みの**dosya.dev**サービスの下に新しい**Gallery**を作成してください。Lightroomの標準のコレクション名は**Client gallery**です。
2. 管理しやすいコレクション名を付けてください。クライアント向けのタイトルを別にしたい場合のみ**Gallery title**を設定します。空欄の場合はコレクション名が使われます。
3. 初回公開前に、**Let clients pick favourites**、**Downloads**のモード、**Link expires after**の0〜365日の有効期限、メタデータの削除を設定し、必要に応じてパスワードも設定してください。
4. 対象のカタログ写真を追加してください。このサービスはJPEGのみを書き出し、sRGBを使用します。動画は公開できず、対応していない項目はギャラリー用の有効な画像になりません。
5. **New Photos to Publish**で順序を確認してください。カスタムの並べ替え順に対応しており、カバーがない場合は公開中の最初の項目がカバーになります。
6. フォルダーパスやアクセス設定が正しくない場合は、**Publish**をクリックする前に止めてください。コレクションの作成はローカルで元に戻せますが、次の操作でリモートファイルと共有リンクが作成されます。

**フォルダーの対応関係。** 格納先は、標準で`Lightroom`となる**Folder in dosya**から始まり、その後にコレクションセット名とコレクション名が続きます。パスに使えない文字は安全な文字に置き換えられます。対象のフォルダーが既に別のギャラリーに使用されている場合、プラグインは識別子に基づく接尾辞を試します。

**削除の違い。** 初回公開前にこの新しいコレクションを削除しても、影響はローカルのみです。公開後にLightroomのコレクションを削除しても、Dosyaのギャラリー、ファイル、リンクは意図的にオンラインに残されます。

## 操作後の状態

新しいGalleryがDosya公開サービスの下に表示され、選択した設定が保存されます。追加した対象写真はすべて**New Photos to Publish**で待機し、オンラインリンクはまだ作成されていません。

## 関連ガイド

- [Lightroomカタログを接続する](/integrations/lightroom-connect-catalog)
- [共有リンクを作成する](/sharing/create-link)
