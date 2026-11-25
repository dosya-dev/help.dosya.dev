---
{
  "articleId": "hc-upload-retry-one-item",
  "locale": "ja",
  "revision": 1,
  "title": "失敗したアップロードを1件再試行する",
  "summary": "タブにデータが残っている間に失敗した行を再試行するか、再読み込み後に同じ名前とサイズのファイルを再選択し、完了済みの項目をそのままにします。",
  "category": "uploading",
  "articleSlug": "upload-retry-one-item",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にローカルでソースを確認しました。この改訂では本番環境の動作を試していません。確認対象：apps/web/src/pages/uploads.tsx；apps/web/src/components/uploads/upload-dock.tsx；apps/web/src/lib/upload-runner.ts；apps/web/src/stores/uploads.ts；apps/api/src/pages/api/upload/init.ts。",
  "related": [
    "hc-failed-upload",
    "hc-cancel-upload"
  ],
  "keywords": [
    "アップロード 1件 再試行",
    "アップロード復旧の詳細",
    "dosyaヘルプ",
    "ファイルアップロード"
  ],
  "sourceRevision": 5,
  "sourceHash": "ccbe6972e79352dc91a464f40d7d929b7235b0d2f6f1b10b98b976ab048cac17"
}
---
現在のタブにファイルのデータが残っている間は、**エラー**の項目の行にある**再試行**を使用してください。その行だけがキューに戻り、完了済みの行は変わらず、新しい試行中は以前のエラーが消去されます。**アップロードできなかった項目をすべて再試行**は別の一括操作です。

再読み込み後、既存の**エラー**行はその状態を保ちますが、ファイルのデータがなくなるため行の再試行は無効になります。**アップロードできなかった項目をすべて再試行**はすべてのError行を処理します。データのない行は**中断**になり、データが残る失敗行はキューに戻ります。その後に初めて中断された各行に**再開**が表示されます。マルチパートセッションではサーバーが管理するパートが保持され、単一PUTのアップロードは最初からやり直します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-retry-one-item-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" alt="エラーの確認、原因の修正、再読み込み後のRetry all failedによるデータのない行のInterruptedへの変更、1行のResumeの確認を示す4段階の図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>まず原因を修正してください。再読み込み後は<strong>Retry all failed</strong>でErrorからInterruptedに変更し、対象の行だけで<strong>Resume</strong>を使用してください。<a class="workflow-map-full" href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-retry-one-item-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **アップロードキュー**を展開し、再試行できるか判断する前に失敗した行のメッセージ全体を読んでください。
2. 表示された原因に対処してください。接続の復旧、ストレージの空き容量の確保、許可された拡張子への変更、保存先のロック解除、必要な権限の取得などを行います。
3. 行に**再試行**がまだ表示されている場合は、その行で1回選択してください。再読み込み前にErrorの行を1件だけ処理できる唯一の方法です。
4. 再読み込み後に再試行が無効な場合は、すべてのError行に影響することを踏まえて**アップロードできなかった項目をすべて再試行**を選択してください。データのない行は**中断**になります。その後、対象の行で**再開**を選び、同じ名前とバイト単位のサイズのローカルファイルを選択してください。
5. 似たファイルを選び、**ファイルが一致しません。名前またはサイズが異なります。**と表示された場合は、元のファイルを選び直してください。完了済みの行が**完了**のまま、再開した行が**待機中**を経て進捗率を表示することを確認してください。
6. 行が**完了**になったら**ファイルを表示**または**保存場所を開く**を選び、保存先の名前と表示サイズを元のファイルと比較してください。

<figure class="help-screenshot"><a href="/screenshots/upload-error-retry-2026-10-11.webp"><img src="/screenshots/upload-error-retry-2026-10-11.webp" alt="dosyaのアップロードキューで、recovery-example.txtがNetwork error後にErrorとなり、その行の横にRetryが表示されています。" width="1160" height="800" loading="lazy" decoding="async" /></a><figcaption>失敗したファイルの横にある行単位の<strong>Retry</strong>を使うと、1件だけ再試行できます。<a href="/screenshots/upload-error-retry-2026-10-11.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

行単位の再試行では選んだ失敗行だけがキューに戻ります。再読み込み後の一括復旧操作では、データが残る失敗行をすべてキューに戻し、データのない失敗行をすべてInterruptedにする場合があります。その後Resumeは選んだ1行に作用します。再試行が成功すると、以前に完了した転送をやり直さずに**完了**になります。

ワークスペースの同時実行数による拒否に対しては、クライアントが自動的に3秒待って最大5回再試行してからエラーを表示します。その待機中に再試行を繰り返し押さないでください。行のキャンセルと削除は異なります。キャンセルは進行中のリクエストを停止して行を**キャンセル済み**にし、削除はキューの項目だけを消去します。保存先に同名の有効な項目が現在存在する場合、同名の再試行が新しいバージョンになることもあります。

## 関連ガイド

- [アップロードの失敗を解決する](/troubleshooting/failed-upload)
- [アップロードを安全にキャンセルする](/uploading/cancel-upload)
