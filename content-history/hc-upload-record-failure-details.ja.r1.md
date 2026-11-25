---
{
  "articleId": "hc-upload-record-failure-details",
  "locale": "ja",
  "revision": 1,
  "title": "アップロードの問題に役立つ情報を記録する",
  "summary": "キューを消去する前に、問題が起きた行の正確なエラー、ファイル名、サイズ、保存先、ワークスペース、時刻、ブラウザの状態、再試行の結果を記録します。",
  "category": "uploading",
  "articleSlug": "upload-record-failure-details",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にソースをローカルで確認。この改訂では本番環境の動作を検証していません。確認対象: apps/web/src/pages/uploads.tsx; apps/web/src/components/uploads/upload-dock.tsx; apps/web/src/lib/upload-runner.ts; apps/web/src/lib/upload-persistence.ts; apps/web/src/stores/uploads.ts。2026-10-23にapps/api/src/pages/api/upload/init.ts、apps/api/src/lib/upload/body-pipeline.ts、apps/web/src/lib/upload-types.ts、apps/web/src/lib/upload-runner.ts、apps/web/src/pages/uploads.tsxを対象に限定的なソース修正を確認。マルチパートの二進単位を修正し、該当する箇所で保持された行の元の保存先と新しい行の現在の選択肢を区別しました。既存の全記事レビュー日とキャプチャの対象範囲は変わりません。本番環境でのアップロードは行っていません。",
  "related": [
    "hc-failed-upload",
    "hc-cancel-upload"
  ],
  "keywords": [
    "アップロード 問題 詳細 記録",
    "アップロード復旧情報",
    "dosyaヘルプ",
    "ファイルアップロード"
  ],
  "sourceRevision": 6,
  "sourceHash": "8a2ddd65da2e84f5940109f4254e7792473e04ed87b136c514ef7b3e9d058cbe"
}
---
アップロードできなかった行には、元のファイル名、表示用に整形されたサイズ、**エラー**、問題の原因となったサーバーまたはネットワークのメッセージが表示されます。ウェブUIにはこれらの行のリクエストIDは表示されません。IDを作り出したり、セッションCookie、APIキー、アップロードURL、ファイルの内容をサポートへの連絡にコピーしたりしないでください。

**完了分をクリア**、**選択を解除**（終了・エラーなどのキュー項目を消去する操作）、**外す**を選択する前、またはサインアウトや再読み込みを行う前に情報を記録してください。キューには最近の行を最大50件保存できますが、ブラウザの`File`オブジェクトは保存されません。保存されたエラーは再読み込み後も**エラー**のままで、一括復旧操作によってデータのないエラーが**中断**に移るまで再試行操作は無効です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" alt="保持された問題のある行、正確な赤いメッセージ、情報を伏せたスクリーンショット、再読み込み後のRetry all failedとResumeの順序を示す4段階のアップロード証拠マップ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>問題が起きた行と正確なエラーを残してください。再読み込み後は<strong>Retry all failed</strong>で<strong>Interrupted</strong>にしてから、目的の行を再開してください。<a class="workflow-map-full" href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-record-failure-details-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **アップロードキュー**またはアップロードドックを展開し、問題の行を表示したままにします。**完了分をクリア**、**選択を解除**（終了・エラーなどのキュー項目を消去する操作）、**外す**はまだ押さないでください。
2. **ネットワークエラーが発生しました。**、ワークスペースによる拡張子の拒否、ストレージ上限の文など、赤いメッセージを数値や句読点も含めて正確にコピーします。
3. ファイル名、表示サイズ、その行に選んだ元のワークスペースと保存先、タイムゾーンを含むローカルの日時、進行開始前と開始後のどちらで問題が起きたかを記録します。現在の**フォルダー**は新しく追加する行に適用されるため、この行の保存先と一致しない場合があります。
4. 使用画面がdosyaウェブの**アップロード**ページであること、ブラウザとOSのバージョン、ファイル選択後に再読み込みやアカウント切り替えを行ったかを記録します。
5. 問題の行と保存先の情報に絞ったスクリーンショットを撮ります。サポートに不要なメールアドレスや隣のファイル名は伏せてください。
6. 行にまだデータが保持されている場合は、その行の**再試行**を1回押して結果を記録します。再読み込み後にRetryが無効な場合は、その状態を記録してから**アップロードできなかった項目をすべて再試行**を使います。この操作はデータのないすべての**エラー**行を**中断**に変更し、データが残る他のエラー行を再びキューに入れる場合があります。

<figure class="help-screenshot"><a href="/screenshots/upload-error-retry-2026-10-11.webp"><img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="dosyaのUpload filesページ。キューとドックにrecovery-example.txt、サイズ49 B、Network error、Errorステータス、Retry操作が表示されています。" width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>このエラー画面には、ファイル、サイズ、正確な<strong>Network error</strong>の文言、保存先、使用可能な<strong>Retry</strong>操作という役立つ情報が表示されます。<a href="/screenshots/upload-error-retry-2026-10-11.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 想定される結果

正確な行の文言、元ファイルの情報、保存先、ワークスペース、タイムゾーン、利用環境、条件を確認して行った再試行の結果がそろい、秘密情報を開示せずに1件の問題を特定できます。

**Add the file again to upload it - this tab no longer has its contents**と表示されRetryが無効な場合は、その状態を記録します。**アップロードできなかった項目をすべて再試行**を選ぶと、データのないすべてのError行が**中断**に移ります。その行の**再開**を使い、同じ名前とサイズのファイルを再選択してください。ErrorからInterruptedへの変更は行ごとにはできません。**That file does not match (name or size differs)**の場合は、元の行を残し、以前使用した正確な元ファイルを探してください。行を削除してもローカルのキュー記録だけが削除され、dosyaに保存済みのファイルは削除されません。

## 関連ガイド

- [アップロードの問題を解決する](/troubleshooting/failed-upload)
- [アップロードを安全にキャンセルする](/uploading/cancel-upload)
