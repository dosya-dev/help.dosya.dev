---
{
  "articleId": "hc-webdav-transfer-files",
  "locale": "ja",
  "revision": 2,
  "title": "WebDAVでファイルをアップロード・ダウンロードする",
  "summary": "dosyaのWebDAVでファイルをアップロード・ダウンロードし、サイズとチェックサムで中身を確かめる方法を説明します。スコープ、マルチパート処理、バージョン、転送エラーについても扱います。",
  "category": "integrations",
  "articleSlug": "webdav-transfer-files",
  "status": "published",
  "lastReviewed": "2026-11-27",
  "verification": "2026-10-14にapps/api/src/lib/webdav/methods/put.ts、apps/api/src/lib/webdav/methods/get.ts、apps/api/src/lib/webdav/utils.ts、apps/api/src/lib/usage/enforce.ts、apps/api/src/lib/versioned-write.ts、apps/api/src/pages/webdav/[...path].tsを参照してローカルで実装を確認しました。本番環境でのファイル転送は行っていません。",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "WebDAVファイル転送",
    "WebDAVマウントドライブの操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "6171c039e859d361fba4c8e3a7357382847ada99bf9485096bc69758d0f66d41"
}
---
WebDAVのPUTでは、**All**の下の実際のツリーかアンカー付きルートにアップロードします。GETでは、実際のパスからも、階層のないスマートビューからもダウンロードできます。**Read only**ではダウンロードできますがアップロードはできません。**アップロードのみ**ではアップロードできますがダウンロードはできません。アップロードとダウンロードの両方を試すには、クライアントに**フルアクセス**と、それに見合うワークスペースの権限が必要です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" alt="実際のフォルダーツリーで書き込み可能なフォルダーを選び、PUTを1回で完了させ、名前・サイズ・チェックサムを照合してから、中身がわかっているファイルを新しいローカル名でダウンロードする4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>実際のフォルダーツリーで書き込み可能なフォルダーを選び、PUTを1回で完了させ、名前・サイズ・チェックサムを照合してから、中身がわかっているファイルを新しいローカル名でダウンロードする4段階の手順。<a class="workflow-map-full" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

WebDAVのアップロードは、ファイル全体を1回のリクエストで送信します。1回のリクエストで送れるのは約100 MBまでです。これより大きいファイルは、ワークスペースに届く前に413で拒否されます。大きなファイルには、ウェブアプリ、マルチパートアップロードに対応した[S3エンドポイント](/integrations/s3-connect)、または[S3経由のrclone](/integrations/rclone)を使ってください。dosyaはアップロードに`Content-Length`を必須とし、確定前に実際のバイト数を確認します。ワークスペースの拡張子やファイルサイズのポリシー、ストレージ容量枠、キーやロールのファイルサイズ制限、同時実行制限により、転送前または転送中に拒否される場合があります。

## 手順

1. キーのオーナーのメールアドレスとAPIキーでラベル付きワークスペースエンドポイントをマウントし、**All**またはアンカー付きルートを開きます。書き込み可能な転送先と、ほかと重ならない名前のローカルサンプルを選んでください。
2. キーとロールでアップロードできることを確認し、ストレージの残り容量とファイルサイズの上限を確認してください。サンプルをアップロードし、クライアントが最終PUTレスポンスを受け取るまで待ちます。
3. 転送先の一覧を更新し、dosyaのファイル画面で名前とサイズを比較してください。クライアントがSHA-256/MD5付きの`OC-Checksum`または`Content-MD5`を送信した場合、値が一致しないとdosyaは**Checksum mismatch: the bytes received do not match the digest the client declared**を返して拒否します。
4. ロールでダウンロードが許可されていて中身がわかっているリモートファイルを選び、新しいローカル名で保存し、完了を待ってください。dosyaが一度に扱えるバイト範囲は1つで、有効な範囲指定のダウンロードには206を返します。
5. ダウンロードしたファイルのサイズを比較し、ローカルのチェックサムを計算して、信頼できる転送元またはアップロードしたサンプルと照合してください。表示された更新日だけで内容が同じだと判断しないでください。
6. 一度再接続するか一覧を再表示して、ファイルが保存されたままであることを確認します。WebDAVでの削除が許可されている場合、削除するとクラウドのコンテンツはゴミ箱に移動し共有リンクも無効になるため、テスト用のファイルはアップロードとダウンロードの両方を確認してから削除してください。

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="Browseカードに「Open, edit, save files」と書かれ、マウントしたドライブでの転送を説明するdosyaのWebDAV概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>Browseカードに「Open, edit, save files」と書かれ、マウントしたドライブでの転送を説明するdosyaのWebDAV概要ページ。<a href="/screenshots/developer-webdav-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

長さのないPUTには411、無効な長さには400、ポリシーやスコープの拒否には403、大きすぎるファイルには413、容量枠の不足には507、保護されたコンテンツには423、使用量や同時実行の拒否には`Retry-After`付きの429が返されます。アップロード本文が指定された長さより短い場合も長い場合も、誤ったサイズのまま保存されることはなく、拒否されます。

既存のファイルと同じ名前でアップロードすると、ETagの事前条件を満たした場合に次のバージョンが作成され、現在の内容が置き換わります。別のクライアントが対象を変更または作成した場合、`If-Match`と`If-None-Match`は412を返すことがあります。結果が不明な書き込みを再実行する前に状態を確認してください。

## 期待される結果

アップロードしたファイルが指定したサイズで目的のdosyaフォルダーに表示され、ダウンロードしたコピーには期待どおりの内容が含まれ、チェックサムの比較が一致します。スコープ、ポリシー、ロック、容量枠、事前条件、使用量の問題は、正確なステータスとメッセージで区別できます。

## 関連ガイド

- [WebDAVで接続する](/integrations/webdav)
- [dosyaをCyberduckに接続する](/integrations/webdav-cyberduck)