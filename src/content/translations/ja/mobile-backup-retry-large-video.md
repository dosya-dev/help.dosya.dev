---
{
  "articleId": "hc-mobile-backup-retry-large-video",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルバックアップで大きな動画を再試行する",
  "summary": "大きな動画がスキップされた理由とモバイルバックアップの容量上限の変更方法、再試行に関する現在の制限を確認します。",
  "category": "files",
  "articleSlug": "mobile-backup-retry-large-video",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/backup-failed.tsx、apps/mobile/app/backup-settings.tsx、apps/mobile/src/backup/orchestrator.ts、apps/mobile/src/backup/ledger.tsを基にローカルでコードを確認しました。本番環境での動作は検証しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "モバイルバックアップ 大きな動画 再試行",
    "モバイルバックアップの復旧の詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "25d7c37545a93236697cefb989221e5a2c021ca14d28ceb960e1d7449ed9920f"
}
---
設定された上限を超える動画は、アップロードエラーではなく`skipped_large`として記録されます。モバイルクライアントではスキップされた行と容量設定を確認できますが、現在の台帳の処理では、設定を変更しても既存のスキップ行はキューに戻りません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" alt="大きな動画のバックアップ手順。失敗項目の容量に関するセクションを確認し、大きなファイルのスキップ設定を変更して再実行します。現在は既存のスキップ行が再試行されないことも示します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>大きな動画のバックアップ手順：**Skipped by your size limit**を確認し、適切な**Skip large files**の値を選んで再度バックアップします。現在のクライアントでは、すでにスキップされた行はリセットされません。<a class="workflow-map-full" href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-retry-large-video-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**大きいファイルをスキップ**では**制限なし**、**200 MB（超）**、**1 GB（超）**、**5 GB（超）**を選択できます。上限を引き上げると新しく検出された動画を対象にできますが、**_N_をすべて再試行**は状態が`error`の行にのみ適用されます。

## 手順

1. **バックアップ**を開き、**失敗**の件数をタップして、**サイズ上限によりスキップ**で動画を探します。
2. バックアップのルールを変更する前に、表示されたファイル名、バイト数、保存されたメッセージを確認します。
3. **バックアップ設定**に戻り、**大きいファイルをスキップ**を開いて、動画の容量を超える上限または**制限なし**を選択します。
4. 動画とそれを含むデバイスフォルダーを選択したままにし、次の実行を始める前に目的の保存先ワークスペースを確認します。
5. 再度バックアップを開始し、新たに対象となった動画について**保留中**、リング、アクティビティフィードを確認します。
6. この動画が引き続きスキップ件数に含まれる場合は、**これらの問題を報告**またはサポートを利用してください。リリース済みのクライアントには`skipped_large`の台帳行をリセットする操作がありません。

### 再試行が表示されない理由

失敗画面では、スキップされた行に対して**_N_をすべて再試行**ではなく**サイズ上限を変更**が表示されます。一括再試行機能がリセットするのは`error`行だけです。後のスキャンでも、オーケストレーターはすでに`skipped_large`と記録されたアセットを無視するため、上限の変更だけでは過去の行はキューに戻りません。

確認中はデバイスの元ファイルを削除しないでください。スキップされた動画はdosyaにコピーされておらず、保存を確認できる成功通知や完了行もありません。

### 大きな転送を一時停止するその他の条件

容量上限はネットワークや電源の設定とは別です。**Wi-Fiのみ**が有効な場合は**Wi-Fiを待機中のため一時停止**と表示されることがあり、**充電中のみ**が有効な場合は充電器への接続を待つことがあります。手動実行は開始条件にかかわらず始められますが、実行中にネットワークや充電器の状態が変わると、条件が戻るまでアップロードが待機することがあります。

## 実行結果

変更後の上限を下回る新しい動画はバックアップキューに入ることがあります。以前にスキップされた動画は、現在のクライアントではその行がリセットされないため、容量超過として表示されたままになることがあります。クラウドの**ファイル**に表示され、正しく開けるまでは、バックアップされていないものとして扱ってください。

## 関連ガイド

- [失敗したバックアップ項目を再試行する](/files/mobile-backup-retry-failed)
- [バックグラウンドバックアップの問題を解決する](/troubleshooting/mobile-background-backup)
