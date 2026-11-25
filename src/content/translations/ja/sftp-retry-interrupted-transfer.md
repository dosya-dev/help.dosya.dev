---
{
  "articleId": "hc-sftp-retry-interrupted-transfer",
  "locale": "ja",
  "revision": 1,
  "title": "中断したSFTP転送を再試行する",
  "summary": "中断したSFTP転送では、変更されていないダウンロードのみを再開し、アップロードは先頭からやり直して、バイト数が完全であることを確認します。",
  "category": "integrations",
  "articleSlug": "sftp-retry-interrupted-transfer",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/ftp-server/src/sftp.ts、apps/ftp-server/src/api.ts、apps/ftp-server/src/streaming-writer.ts、apps/ftp-server/src/sftp.stale-read.unit.test.ts、packages/test-harness/tests/sftp.int.test.ts、apps/help/src/content/articles/sftp-resume-transfer.mdをローカルで確認しました。本番環境で転送を中断していません。2026-10-23にapps/ftp-server/src/api.ts、apps/ftp-server/src/access.ts、apps/ftp-server/src/config.ts、apps/api/src/lib/api-key-auth.ts、apps/api/src/lib/kv-cache.tsに対して限定的な確認を行いました。SFTPキャッシュのTTLと別のAPI認可キャッシュの反映を区別し、設定可能な一覧表示の遅延と該当する場合のバージョン置換の条件を明確にしました。記事全体の既存のレビュー日とキャプチャの対象範囲は変更していません。本番環境での操作は行っていません。",
  "related": [
    "hc-sftp-connect",
    "hc-sftp-troubleshoot"
  ],
  "keywords": [
    "SFTP 中断 転送 再試行",
    "SFTP接続の信頼性の詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "9b8945d5dc1d53631311e990ef3fb5d4ddca142854a50b49b1551f83b99a97ec"
}
---
現在のSFTPゲートウェイでは、ダウンロードとアップロードの復旧方法が異なります。読み取りはオフセットを受け付けるため、変更されていないリモートファイルのダウンロードは再開できます。書き込みハンドルは空の状態で開始され、CLOSE時にのみ確定します。サーバーは既存の先頭部分を再読み込みしないため、アップロードのResume、Append、`reput`、`put -a`を使うと先頭のバイトが欠ける可能性があります。これらは使用しないでください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" alt="中断した転送を分類し、変更されていないダウンロードのみを再開し、未完了のアップロードを最初からやり直して、CLOSEの結果とバイト数を確認する4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>中断した転送を分類し、変更されていないダウンロードのみを再開し、未完了のアップロードを最初からやり直して、CLOSEの結果とバイト数を確認する4段階の手順。<a class="workflow-map-full" href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/sftp-retry-interrupted-transfer-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

CLOSEが成功する前に中断したアップロードは、通常、確定済みのリモートファイルを残しません。確定後にクライアントがレスポンスを受け取れなかった場合、完全なファイルや新しいバージョンがすでに存在することがあります。不要な置換を避けるため、再実行する前にdosyaで確認してください。

## 手順

1. 失敗した操作がアップロードかダウンロードか、転送元と転送先のパス、最後のクライアントメッセージ、両側に現在表示されている容量を記録します。汎用の**再開**ボタンはまだ押さないでください。
2. ダウンロードの場合、ローカルへの部分的なコピーを開始してからリモートの名前、バイト数、バージョンが変わっていないことを確認します。いずれかが変わっていたら、ローカルの部分ファイルを削除または隔離して先頭からやり直してください。
3. 変更されていないダウンロードはクライアントのオフセット読み取り機能で再開し、最終容量とローカルのチェックサムを信頼できる転送元と比較します。dosyaは64 MiB以上のファイルに対する大きな読み取りを、範囲が制限されたキャッシュから提供します。
4. アップロードの場合、dosyaの**ファイル**で対象フォルダーを確認し、SFTPでも一覧を更新します。転送先に完全なファイルがすでにあれば残してください。そうでなければ、一意の一時的な名前でローカルファイル全体をオフセット0からアップロードし直します。
5. やり直したアップロードの最終CLOSEレスポンスを待ち、リモートの一覧で名前と容量を比較して、ダウンロードし直してチェックサムを確認します。別のコピーの置換や削除は検証後にのみ行ってください。
6. 再試行でAPI 429が返された場合は、指定された待機時間に従ってください。ネットワークエラーや5xxエラーの後にCLOSEの結果が不明な場合は、再び書き込む前に転送先を確認します。内容が異なる場合は両方のファイルを保持してください。

<figure class="help-screenshot"><a href="/screenshots/developer-sftp-overview-2026-10-13.webp"><img src="/screenshots/developer-sftp-overview-2026-10-13.webp" alt="復旧前に分類する2つの転送方向、putとgetをTransferカードに示すdosyaのSFTP概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>復旧前に分類する2つの転送方向、putとgetをTransferカードに示すdosyaのSFTP概要。<a href="/screenshots/developer-sftp-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

既存の名前への完全なアップロードは、dosyaのバージョン管理された書き込み処理に従い、保持ルールに基づいて以前のバージョンを残しながら現在のバイトを置き換えることがあります。新しい名前でやり直すと、検証が完了するまで既存ファイルの現在のバイトを変更せずに済みます。現在のゲートウェイでは空のアップロードは確定されません。

現在のアップロード上限は352 MiBです。ワークスペースのポリシー、残りのストレージ、ロールや認証情報の制限により、より小さなファイルも拒否される場合があります。適用中の上限を超えて失敗する場合は、オフセットを使った回避策ではなく、対応している別のアップロード方法を使用してください。

## 期待される結果

変更されていないダウンロードが再開され、検証済みの完全なローカルファイルになります。またはアップロードが先頭からやり直され、検証済みのリモートコピーが1件だけ確定されます。不完全な先頭部分が有効なdosyaのアップロードとして扱われることはありません。

## 関連ガイド

- [SFTPクライアントを接続する](/integrations/sftp-connect)
- [SFTPのトラブルシューティング](/troubleshooting/sftp)
