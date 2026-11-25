---
{
  "articleId": "hc-webdav-transfer-files",
  "locale": "ja",
  "revision": 1,
  "title": "WebDAVでファイルをアップロード・ダウンロードする",
  "summary": "dosya WebDAVでファイルをアップロード・ダウンロードし、容量やチェックサムを確認します。スコープ、マルチパート処理、バージョン、転送エラーについても説明します。",
  "category": "integrations",
  "articleSlug": "webdav-transfer-files",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/api/src/lib/webdav/methods/put.ts、apps/api/src/lib/webdav/methods/get.ts、apps/api/src/lib/webdav/utils.ts、apps/api/src/lib/usage/enforce.ts、apps/api/src/lib/versioned-write.ts、apps/api/src/pages/webdav/[...path].tsを参照してローカルで実装を確認しました。本番環境でのファイル転送は行っていません。",
  "related": [
    "hc-webdav-connect",
    "hc-webdav-cyberduck"
  ],
  "keywords": [
    "WebDAV ファイル 転送",
    "WebDAVマウントドライブの操作",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "954afe84540094f40c711afd305aad60236c2654cdff7051747750e1fcc8f869"
}
---
WebDAV PUTは**All**の下の実際のツリーまたはアンカー付きルートにアップロードし、GETは実際のパスと階層のないスマートビューからダウンロードします。**Read only**ではダウンロードできますがアップロードはできません。**アップロードのみ**ではアップロードできますがダウンロードはできません。双方向で確認する必要があるクライアントには**フルアクセス**と対応するワークスペース権限が必要です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" alt="書き込み可能な実際のツリーのフォルダーを選び、PUTを1回完了し、名前、容量、チェックサムを比較して、内容がわかっているバイトデータを新しいローカル名でダウンロードする4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>書き込み可能な実際のツリーのフォルダーを選び、PUTを1回完了し、名前、容量、チェックサムを比較して、内容がわかっているバイトデータを新しいローカル名でダウンロードする4段階の手順。<a class="workflow-map-full" href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-light-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/webdav-transfer-files-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

dosyaはアップロードに`Content-Length`を必須とし、50 MiBを超えるファイルを10 MiBのマルチパートのパートとしてストリーミングし、確定前に実際のバイト数を確認します。ワークスペースの拡張子や容量のポリシー、ストレージ容量枠、キーやロールのファイル容量制限、同時実行制限により、転送前または転送中に拒否される場合があります。

## 手順

1. キーのオーナーのメールアドレスとAPIキーでラベル付きワークスペースエンドポイントをマウントし、**All**またはアンカー付きルートを開きます。書き込み可能な移動先と一意の名前のローカルサンプルを選んでください。
2. キーとロールでアップロードできることを確認し、残りのストレージとファイル容量の上限を確認してください。サンプルをアップロードし、クライアントが最終PUTレスポンスを受け取るまで待ちます。
3. 移動先を更新し、dosyaのファイル画面で名前と容量を比較してください。クライアントがSHA-256/MD5付きの`OC-Checksum`または`Content-MD5`を送信した場合、dosyaは不一致を**Checksum mismatch: the bytes received do not match the digest the client declared**として拒否します。
4. ロールでダウンロードが許可された内容のわかっているリモートファイルを選び、新しいローカル名で保存し、完了を待ってください。dosyaは一度に1つのバイト範囲に対応し、有効な範囲ダウンロードには206を返します。
5. ダウンロードした容量を比較し、ローカルのチェックサムを計算して、信頼できる転送元またはアップロードしたサンプルと照合してください。表示された更新日だけで内容が同じだと判断しないでください。
6. 再接続または一覧の再表示を1回行い、保存されていることを確認します。許可されたWebDAV削除はクラウドのコンテンツをゴミ箱に移動し共有リンクを無効化するため、使い捨てファイルの削除は双方向の確認後にのみ行ってください。

<figure class="help-screenshot"><a href="/screenshots/developer-webdav-overview-2026-10-13.webp"><img src="/screenshots/developer-webdav-overview-2026-10-13.webp" alt="マウントドライブの転送について、BrowseカードにOpen, edit, save filesと明記されたdosyaのWebDAV概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>マウントドライブの転送について、BrowseカードにOpen, edit, save filesと明記されたdosyaのWebDAV概要。<a href="/screenshots/developer-webdav-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

長さのないPUTには411、無効な長さには400、ポリシーやスコープの拒否には403、大きすぎるファイルには413、容量枠の不足には507、保護されたコンテンツには423、使用量や同時実行の拒否には`Retry-After`付きの429が返されます。アップロード本文が指定された長さより短い場合も長い場合も、誤った容量で記録されず拒否されます。

既存の名前へのアップロードはETagの事前条件を満たした後、次のバージョンを作成し、現在のバイトデータを変更します。別のクライアントが対象を変更または作成した場合、`If-Match`と`If-None-Match`は412を返すことがあります。結果が不明な書き込みを再実行する前に状態を確認してください。

## 期待される結果

アップロードしたファイルが指定された容量で目的のdosyaフォルダーに表示され、ダウンロードしたコピーには期待どおりのバイトデータが含まれ、チェックサムの比較が一致します。スコープ、ポリシー、ロック、容量枠、事前条件、使用量の問題は、正確なステータスとメッセージで区別できます。

## 関連ガイド

- [WebDAVで接続する](/integrations/webdav)
- [dosyaをCyberduckに接続する](/integrations/webdav-cyberduck)
