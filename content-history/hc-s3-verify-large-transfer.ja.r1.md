---
{
  "articleId": "hc-s3-verify-large-transfer",
  "locale": "ja",
  "revision": 1,
  "title": "大きなS3転送を安全に検証する",
  "summary": "大きなオブジェクトにマルチパートアップロードを使用し、パートと認証情報の制限を守ってアップロードを完了または中止した後、保存サイズとETagを検証します。",
  "category": "integrations",
  "articleSlug": "s3-verify-large-transfer",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にリリース済みの実装と照合し、「大きなS3転送を安全に検証する」をローカルで確認しました：`apps/api/src/lib/s3/operations/create-multipart.ts`、`apps/api/src/lib/s3/operations/upload-part.ts`、`apps/api/src/lib/s3/operations/complete-multipart.ts`、`packages/prod-smoke/src/rclone-config.ts`。本番環境は引き続き`apps/web/src/router.tsx`と対応するAPIハンドラーで処理されます。未リリースの動作は記載していません。しきい値の単位に関する限定的な修正を2026-10-22にapps/api/src/lib/s3/operations/upload-part.tsで確認しました。MAX_BUFFERED_PART_BYTESは50 * 1024 * 1024バイトのため、バッファリングのしきい値は50 MiBです。既存の記事全体の確認日とキャプチャーの対象範囲は変わりません。リモート転送は実行していません。",
  "related": [
    "hc-s3-connect",
    "hc-s3-troubleshoot"
  ],
  "keywords": [
    "S3 大きな転送の検証",
    "S3互換接続の信頼性",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 6,
  "sourceHash": "663890d6711cc8e34f60ab9dc88369275ba9f5ed16db97a3a78a3fd465722d8c"
}
---
大きなS3オブジェクトにはマルチパートアップロードを使用してください。dosyaでテスト済みのrclone設定は`64Mi`で切り替わります。ゲートウェイは1〜10,000のパート番号を受け付け、各パートを5 GiB以下に制限します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" alt="大きなS3転送を安全に検証する4段階の手順図。rcloneプロファイルのマルチパート切り替え値を64Miに設定し、テスト済みのマルチパート経路を使用します。パート番号を1〜10,000、各パートを5 GiB以下に保ちます。すべてのパートのETagが揃ってから完了し、揃わなければ中止します。完了したオブジェクトにHEADを発行し、長さを元のバイト数と比較し、ETagを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>このS3の図は、rcloneプロファイルのマルチパート切り替え値を64Miに設定してテスト済みの経路を使用する手順から始まります。パート番号を1〜10,000、各パートを5 GiB以下に保ち、すべてのETagが揃ってから完了し、揃わなければ中止します。最後に完了したオブジェクトにHEADを発行し、長さを元のバイト数と比較し、ETagを確認します。<a class="workflow-map-full" href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-light-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/s3-verify-large-transfer-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

転送元のバイトサイズ、保存先のバケットとキー、クライアントのマルチパート設定を記録してください。完了まで十分なストレージの空きを確保します。認証情報とロールのファイルサイズ制限は、ゲートウェイがマルチパートの合計サイズを確認できる時点で評価されます。

50 MiB以下のパートはバッファリングされ、ストレージへの書き込み時に再試行されます。それより大きなパートは直接ストリーミングされ、読み取り済みの本文を同じリクエスト内で再送できません。クライアントは失敗したパート番号を再試行する必要があります。未完了のマルチパートアップロードは明示的に中止し、保存されたパートと同時実行スロットを解放してください。

## 手順

1. クライアントのマルチパートしきい値を、単一リクエストの転送上限より小さく設定します。rcloneではリリース済みの`upload_cutoff = 64Mi`の値を使用します。
2. 正確なワークスペースバケットとアンカーからの相対キーにアップロードを開始し、認証情報を公開せずに返されたアップロードIDを記録します。
3. 成功したパートの応答とETagを監視します。パート番号は1〜10,000、各パートの申告サイズは5 GiB以下に保ちます。
4. パートが失敗したら同じ番号を再試行します。転送を断念する場合は未完了のままにせず、AbortMultipartUploadを送信します。
5. アップロードを完了し、CompleteMultipartUploadの成功応答を確認します。完了時にスコープ、ロール、容量制限、バックアップロック、合計サイズの制限が再確認されます。
6. `HEAD`を使用して保存された`Content-Length`を転送元のバイト数と比較し、マルチパートETagを記録します。より厳密な検証が必要な場合は、内容をダウンロードするかサンプルを確認します。

<figure class="help-screenshot"><a href="/screenshots/developer-s3-overview-2026-10-13.webp"><img src="/screenshots/developer-s3-overview-2026-10-13.webp" alt="「大きなS3転送を安全に検証する」の参照画面：dosyaのS3互換アクセスの概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「大きなS3転送を安全に検証する」の参照画面：dosyaのS3互換アクセスの概要ページ。<a href="/screenshots/developer-s3-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

指定したキーに、転送元と同じバイト数の完全なdosyaファイルが1件表示されます。マルチパートETagは想定されたマルチパート形式で組み立てられたことを示す記録であり、ファイル全体のMD5チェックサムではありません。

完了時に**QuotaExceeded**、**EntityTooLarge**、ロックによる拒否、または**NoSuchUpload**が返された場合、ファイルが保存されたと決めつけないでください。原因を解消し、まだ有効なアップロードを中止して、新しいマルチパートセッションを開始します。現在のマルチパート完了処理では認証情報とロールのファイルサイズ制限および容量制限が適用されますが、ワークスペースの`max_file_size_gb`設定は適用されません。

## 関連ガイド

- [S3互換ツールで接続する](/integrations/s3-connect)
- [S3アクセスの問題を解決する](/troubleshooting/s3)
