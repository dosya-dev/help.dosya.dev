---
{
  "articleId": "hc-rclone-retry-timeout",
  "locale": "ja",
  "revision": 1,
  "title": "rcloneの再試行とタイムアウトの問題を解決する",
  "summary": "rcloneのWebDAVで発生した認証、ロック、レート、タイムアウトの問題を切り分けます。再試行回数を制限し、処理が一部完了した可能性を確認してから再実行します。",
  "category": "integrations",
  "articleSlug": "rclone-retry-timeout",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/api/src/pages/webdav/[...path].ts、apps/api/src/lib/webdav/auth.ts、apps/api/src/lib/webdav/methods/put.ts、apps/api/src/lib/webdav/methods/backup-lock.unit.test.ts、apps/help/src/content/articles/rclone-copy.mdのコードをローカルで確認しました。失敗時のローカルの仕様のみを確認し、本番環境での再試行や転送は行っていません。",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-download"
  ],
  "keywords": [
    "rclone 再試行 タイムアウト",
    "rcloneの高度なワークフロー",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "ed14436df1533ad63b451387b46b1451e0defc74a8012c16b6a4a1ee3cd611b6"
}
---
まずWebDAVの恒久的な拒否と一時的な問題を切り分けてください。認証、スコープ、権限、パス、ロックは修正が必要です。`429`と一部のサービスエラーでは、待機後に回数を制限して再試行することが適切な場合があります。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" alt="詳細な失敗情報の記録、恒久的な拒否の原因修正、Retry-Afterの遵守、再実行前の移動先の確認という4つの手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>詳細な失敗情報を記録し、恒久的な拒否の原因を修正してRetry-Afterに従い、再実行前に移動先を確認する4つの手順。<a class="workflow-map-full" href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-retry-timeout-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 失敗したコマンドを`-vv --log-file /protected/path/rclone.log`付きで1回再実行し、認証情報を公開せずに最初のHTTPステータスとメッセージを記録してください。
2. `401 Unauthorized`、`403`、`404 Resource not found`、`423 Locked`の再試行を止めてください。まずキーまたはメールアドレス、プロトコルまたはロールの権限、パス、dosyaのロックを修正してください。
3. `429`では`Retry-After`に従い、別のスケジューラーが同時に実行されていないことを確認してください。並行リクエストによって制限に達した場合は`--transfers`と`--checkers`を減らしてください。
4. 通信のタイムアウトや一時的なサーバーエラーでは、`--retries 3 --low-level-retries 3 --timeout 1m`のように上限のある設定を選択してください。ログと最終終了ステータスは保存してください。
5. 書き込みを再実行する前に移動先の一覧を確認してください。クライアントが応答を受け取れなかった場合でも、WebDAVによる置換で新しいファイルバージョンがすでに作成されている可能性があります。
6. 失敗した最小限の範囲を再試行し、名前、容量、代表的なバイトデータを比較してください。後の項目が成功しただけでジョブを完了と判断しないでください。

WebDAVの変更操作がリポジトリのビジー状態に対する再試行の上限に達すると、dosyaは`Retry-After: 5`を伴う`503`を返します。`429`はリクエスト、転送、送信データのポリシーを表す場合があります。クライアントのタイムアウトを延ばしても、期限切れのキー、ロックされた項目、使い切った日ごとの利用枠は修復できません。


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="「rcloneの再試行とタイムアウトの問題を解決する」の参考画面：dosyaのrclone概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「rcloneの再試行とタイムアウトの問題を解決する」の参考画面：dosyaのrclone概要ページ。<a href="/screenshots/developer-rclone-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 確認できる結果

修正後の実行では再試行回数に上限を設け、サーバーが指定する時間に従い、短い間隔で並行処理を繰り返さずに、移動先の内容を確認して終了します。恒久的な拒否については、根本の制限が変わるまで再試行を止めたままにします。

複数ファイルの操作はトランザクションではないため、終了コードが非ゼロでも、先に処理したファイルやバージョンが保存済みの場合があります。特にPUTでタイムアウトした後は、ログを保持して移動先を確認してから再試行してください。

## 関連ガイド

- [rcloneでコピーする](/integrations/rclone)
- [rcloneでダウンロードする](/integrations/rclone-download)
