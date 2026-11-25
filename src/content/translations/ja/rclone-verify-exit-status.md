---
{
  "articleId": "hc-rclone-verify-exit-status",
  "locale": "ja",
  "revision": 1,
  "title": "rcloneの自動処理の終了ステータスを確認する",
  "summary": "自動処理で転送を成功として記録する前に、rcloneの実行直後のステータスを取得し、最後のエラーを保持して、転送先のバイトデータを比較します。",
  "category": "integrations",
  "articleSlug": "rclone-verify-exit-status",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/help/src/content/articles/rclone-copy.md、apps/help/src/content/articles/rclone-download.md、apps/api/src/lib/webdav/methods/get.ts、apps/api/src/lib/webdav/methods/put.tsのコードをローカルで確認しました。終了時の処理を文書化しましたが、本番環境で転送は行っていません。",
  "related": [
    "hc-rclone-copy",
    "hc-rclone-sync-dry-run"
  ],
  "keywords": [
    "rclone 終了ステータス 確認",
    "rclone 自動処理の詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "5e762cef8cc557fe63084afede6f878882108761d5fe2c829e4b9833f052818a"
}
---
rcloneのステータスはコマンドの直後、別のシェルコマンドで上書きされる前に取得してください。終了コード`0`は、その実行で未解決のエラーがないことを示します。転送が不要だった場合も含まれるため、内容が一致している証拠にはなりません。


<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" alt="ログを残してコピーを実行し、直後のステータスを取得し、別途バイトデータを比較して、両方のステータスの成功を確認する4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ログを残してコピーを実行し、直後のステータスを取得し、別途バイトデータを比較して、両方のステータスが成功することを確認する4段階の手順。<a class="workflow-map-full" href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-light-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/rclone-verify-exit-status-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. 転送元と転送先を明示し、保存されるログと統計情報を指定して、スケジュールされたコピーまたは手動コピーを実行してください。
2. POSIXシェルでは次の行で`status=$?`を代入してください。PowerShellでは一覧表示やほかの確認をする前に`$status = $LASTEXITCODE`を代入してください。
3. 最終的な転送概要と、それまでのすべてのエラーを保持してください。複数ファイルの処理が失敗しても、先に処理したファイルは正常に保存されている場合があります。
4. `status`がゼロ以外の場合はジョブを失敗として記録し、再試行前に転送先を確認してください。ログを消去したり、バッチ全体を自動で再実行したりしないでください。
5. コピーのステータスがゼロの場合は、`rclone check SOURCE DESTINATION --download`などで別途読み取り専用の比較を実行してください。そのコマンドのステータスは独立して取得します。
6. 両方のステータスがゼロで、転送先の代表的なバイトデータが一致する場合にのみ成功を報告してください。実行時刻、パス、rcloneのバージョン、件数を受領情報とともに保存してください。

dosyaのWebDAVでは、同名のファイルに対するPUTが成功すると新しいファイルバージョンが作成されます。後でエラーが発生しても、そのバージョンはロールバックされません。同様に`copy`では転送先だけにあるファイルが残ります。その存在は、この実行で転送元を処理した証拠にはなりません。


<figure class="help-screenshot"><a href="/screenshots/developer-rclone-overview-2026-10-13.webp"><img src="/screenshots/developer-rclone-overview-2026-10-13.webp" alt="「rcloneの自動処理の終了ステータスを確認する」の参考画面：dosyaのrclone概要ページ。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>「rcloneの自動処理の終了ステータスを確認する」の参考画面：dosyaのrclone概要ページ。<a href="/screenshots/developer-rclone-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 確認できる結果

自動処理は、転送プロセスと独立した比較が両方とも正常終了した後にのみ成功を記録し、どの実行か特定できるログを残します。ステータスがゼロ以外の場合は証拠を保持し、後続の成功時の処理を実行しません。

シェルのパイプラインでは、ステータスを正しく取得しないと、別のプロセスの終了コードに隠れてrcloneのコードが分からなくなる場合があります。通知を信頼する前に、意図的に存在しない転送元を指定してラッパーをテストし、その後テスト用のパスを削除してください。

## 関連ガイド

- [dosyaでrcloneを使う](/integrations/rclone)
- [rcloneのsyncをドライランで確認する](/integrations/rclone-sync-dry-run)
