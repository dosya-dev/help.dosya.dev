---
{
  "articleId": "hc-rclone-limit-transfer-concurrency",
  "locale": "ja",
  "revision": 1,
  "title": "rcloneの転送並行数を制限する",
  "summary": "rcloneの並列ファイル数とダウンロードストリーム数を減らし、WebDAVコピーを試してRetry-Afterから安定する並行数を判断します。",
  "category": "integrations",
  "articleSlug": "rclone-limit-transfer-concurrency",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/help/src/content/articles/rclone-copy.md、apps/help/src/content/articles/rclone-download.md、apps/api/src/pages/webdav/[...path].usage-placement.unit.test.ts、apps/api/src/lib/webdav/methods/get.tsを基にローカルで実装を確認しました。本番環境への負荷テストは行っていません。",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone 転送 並行数 制限",
    "rclone 自動化 詳細",
    "dosya ヘルプ",
    "クラウドストレージ 連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "ba34c926bdcf33183eb78cce71acb8ee83328a6ada195b44e7efb8131ca8a6d4"
}
---
rcloneは通常、4件のファイルを並列に転送します。リモートからローカルへ転送する大きなファイルでは、256 MiBのしきい値を超えると、さらに4本の範囲ストリームを開く場合があります。そのため、`--transfers 1`だけでは、同時に実行されるdosyaからのダウンロードが1つになるとは限りません。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" alt="ドライランで方向を確認し、転送とチェッカーを制限し、マルチスレッドストリームを無効にしてRetry-Afterを記録する4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ドライランで方向を確認し、転送とチェッカーを制限し、マルチスレッドストリームを無効にしてRetry-Afterを記録する4段階の手順。<a class="workflow-map-full" href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-limit-transfer-concurrency-help-workflow-2026-10-14-dark.webp">スクリーンショットを実物大で開く</a>。</figcaption></figure>

## 手順

1. 機密情報を含まないフォルダー1件から始め、現在のコマンド、rcloneのバージョン、転送方向、APIキーまたはロールの転送制限を記録してください。
2. 同じパスを`--dry-run`でプレビューしてください。並行数を変えても、コピー元とコピー先の逆転は修正されません。
3. アップロードや通常のコピーでは、`--transfers 1 --checkers 2`から始めてください。測定した実行が問題なく完了してから、値を1つずつ増やしてください。
4. dosyaからローカルへのダウンロードで、1件のファイルに1本の範囲ストリームを使う必要がある場合は、`--multi-thread-streams 0`を追加してください：`rclone copy dosya-webdav:All/sample ./sample-download --transfers 1 --multi-thread-streams 0 --progress`。
5. HTTP `429`に注意し、`Retry-After`の値を記録してください。並行数を減らしても、1日の送信量、ストレージ、リクエスト頻度、ファイルごとの容量の制限は回避できません。
6. 経過時間、最終的なエラー、終了ステータスを記録してください。繰り返し制限されずにジョブの期限を満たす最小の設定を使ってください。

範囲リクエストを含む各ストリーミングWebDAV GETは、それぞれ使用枠を取得します。プロトコルの通信にはプランによる呼び出し数と並行数の上限は適用されませんが、キーとロールに明示された制限は引き続き適用されます。アップロードにはストレージとファイルポリシーの制限も適用されます。


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="「rcloneの転送並行数を制限する」の参考画面：dosyaのrclone概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「rcloneの転送並行数を制限する」の参考画面：dosyaのrclone概要ページ。<a href="/screenshots/developer-rclone-overview-2026-10-13.webp">スクリーンショットを実物大で開く</a>。</figcaption></figure>

## 期待される結果

制限した転送が、原因不明の`429`、タイムアウト、使用枠の拒否なしに完了します。記録したフラグにより、並列ファイル数と、ダウンロード時の大きなファイル内のストリーム数の両方が制限されます。

サーバーが再試行までの待機時間を返した場合は、実行を重ねずにその時間だけ待ってください。低い並行数で問題なく完了し、値を上げると失敗する場合は、再試行を無制限に増やさず、最後に安定した設定に戻してください。

## 関連ガイド

- [dosyaでrcloneを使う](/integrations/rclone)
- [rclone syncのドライランを実行する](/integrations/rclone-sync-dry-run)
