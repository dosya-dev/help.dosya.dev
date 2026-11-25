---
{
  "articleId": "hc-wordpress-backup-failed",
  "locale": "ja",
  "revision": 1,
  "title": "WordPressバックアップの問題を解決する",
  "summary": "WordPressバックアップの正確なエラーを確認し、ローカルバックアップとクラウドアップロードの失敗を区別して、原因を修正してから同じ範囲で安全に再試行します。",
  "category": "integrations",
  "articleSlug": "wordpress-backup-failed",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/wordpress/src/Wp/Admin/ViewModel/StatusCard.php、apps/wordpress/src/Wp/Admin/ListPayload.php、apps/wordpress/src/Wp/Admin/ViewModel/BackupRow.php、apps/wordpress/src/Remote/RemoteStage.php、apps/wordpress/assets/js/api.jsを参照してローカルで実装を確認しました。このWordPressの手順の本番環境での動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress バックアップ 失敗",
    "WordPressバックアップのトラブルシューティング",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "287526476d58e2169d2470738b745374ea65f59f6553c4c044a582651834684d"
}
---
失敗した実行は使用可能なバックアップが作られる前に停止する場合と、ローカルアーカイブの作成は完了し、dosyaへの送信だけが失敗する場合があります。Backupsの状態カードと行のバッジで区別できるため、再試行前にエラーテキストを保存してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" alt="失敗した実行の見出し、View logでの分類、正常な最新バックアップを保持したままの原因修正、同じ範囲での1回の再試行と完了バッジを示す4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>失敗した実行の見出し、View logでの分類、正常な最新バックアップを保持したままの原因修正、同じ範囲での1回の再試行と完了バッジを示す4つのパネル。<a class="workflow-map-full" href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-failed-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. WordPressのwp-adminで**dosya Backup → Backups**を開いてください。単一サイトでは管理者、マルチサイトではネットワーク管理者が必要です。他のロールはジョブを実行または確認できません。
2. 状態の見出しを読み、**View log**を選択します。バックアップ時刻、指定した範囲、正確なエラーを記録してください。**Failed · …**の行には復元可能なアーカイブがありません。**dosya · upload failed**はローカルアーカイブは存在し、外部コピーの送信だけが失敗したことを意味します。
3. 再実行前に示された原因を修正します。アーカイブのエラーではディスクの空き容量、dosyaのエラーでは外部へのHTTPS接続を回復してください。dosyaタブに**Connection to dosya lost**または**This site was disconnected from dosya.dev**と表示される場合は再接続します。
4. ストレージの空きが少ない場合は、まず除外設定または容量を確認してください。プラグインは使用量90%で警告し、いっぱいになると次のアップロードはスキップされ、バックアップはこのサーバーにのみ残ります。
5. **Retry now**を1回選択してください。状態カードは失敗した実行の`full`、`db`、`files`の範囲を繰り返します。指定した内容を黙って変更することはありません。
6. ジョブが進む間はページを開いたままにしてください。リクエストは約300 msごとに状態を確認し、処理中は3秒間隔になります。接続が切れた場合は1秒、3秒、10秒後に再試行してから失敗を表示します。

問題を調べている間、正常な最新バックアップを削除しないでください。24時間を超える未完了の作業フォルダーはクリーンアップの対象ですが、完了したローカルバックアップには別の**Keep on this server**設定が適用されます。

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="WordPressバックアップの問題解決に関する参考画面。dosya WordPressプラグインの概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>WordPressバックアップの問題解決に関する参考画面。dosya WordPressプラグインの概要。<a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

新しい行には失敗バッジではなく**local**、**dosya · not verified**、**dosya · verified**のいずれかが表示されます。アップロードだけの失敗ではローカルの行を引き続きダウンロード・復元できます。接続が回復してから再試行してください。その後のバックアップが成功すると、継続して表示されていたバックアップ失敗状態はクリアされます。

## 関連ガイド

- [WordPressを接続する](/integrations/wordpress-connect)
- [バックアップを管理する](/integrations/wordpress-backups)
