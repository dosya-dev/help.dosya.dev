---
{
  "articleId": "hc-wordpress-backup-retention",
  "locale": "ja",
  "revision": 1,
  "title": "WordPressバックアップの保持について",
  "summary": "ローカルバックアップの保持数とリモートの有効期限を比較し、差分バックアップの依存関係を維持して、使用可能なWordPressのコピーを確認します。",
  "category": "integrations",
  "articleSlug": "wordpress-backup-retention",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/wordpress/src/Wp/SettingsSchema.php、apps/wordpress/src/Wp/Admin/templates/schedule.php、apps/wordpress/src/Jobs/LocalStore.php、apps/wordpress/src/Jobs/BackupJob.php、apps/wordpress/src/Remote/RemoteStore.php、apps/api/src/lib/wp/repo.ts、apps/api/src/pages/api/wp/backups/[id]/complete.ts、apps/api/src/pages/api/wp/connect/exchange.tsを参照してローカルで実装を確認しました。このWordPressの手順の本番環境での動作は試しておらず、この改訂版は公開待ちです。",
  "related": [
    "hc-wordpress-backups",
    "hc-wordpress-review-backup-status"
  ],
  "keywords": [
    "WordPress バックアップ 保持期間",
    "WordPressバックアップの詳細",
    "dosyaヘルプ",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "d714f9bd0ac27c0c5a5b69c33bc3c3b78e3e5955016798009a163bfec143b5fb"
}
---
WordPressはローカルバックアップを件数で、リモートバックアップを有効期限の時刻で保持します。これらは独立したポリシーです。ローカルの整理はdosyaのコピーの期限切れを証明せず、リモートの期限切れはプラグインのローカル保持数を変更しません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" alt="ローカルの保持数、接続されたサイトのリモート保持期間、バックアップ成功後の整理、フルバックアップの連鎖を自動で開始し直す条件を示す4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ローカルの保持数、接続されたサイトのリモート保持期間、バックアップ成功後の整理、フルバックアップの連鎖を自動で開始し直す条件を示す4つのパネル。<a class="workflow-map-full" href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-light-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/wordpress-backup-retention-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **dosya Backup → Schedule**を開き、**Keep on this server**を確認してください。ローカルで設定できる件数は1〜30で、新規インストールの標準は3です。
2. **dosya**タブを開き、接続サイトの**Retention**を確認してください。現在のリリースでは、アカウントプランにより高い保持上限があっても、新しい接続は7日で初期化されます。
3. **Backups**に戻り、各作成時刻を2つのポリシーと比較します。リモートの完了時に、サイトに保存された保持日数に基づいて`expires_at`が設定されます。
4. ローカルの整理が行われる前にバックアップを成功させてください。ローカルストアは成功後に整理し、保持される差分バックアップが参照する古いバックアップは残します。
5. 古いフルバックアップは、単純な保持数を超える日付だからといって削除しないでください。新しいバックアップが1件以上依存している場合、UIは削除を拒否し、依存する件数を示します。
6. 後の行がフルバックアップの場合は、連鎖が自動で開始し直されたものとして扱ってください。使用可能な以前のリモートマニフェストがない、基礎となる連鎖が30日以上経過、以前の一覧を取得できない、必要なローカルボリュームがない、または参照上限を超えた場合にプラグインはフルを選択します。wp-adminにフルバックアップを強制する操作はありません。

ローカル設定は成功した実行の後にのみ古い完了済みバックアップを削除します。実装の確認では`expires_at`へのAPIによる設定を確認しましたが、その瞬間に物理的な削除が行われることを保証するローカルの本番クリーンアップ仕様は見つかっていません。

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="WordPressバックアップの保持に関する参考画面。dosya WordPressプラグインの概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>WordPressバックアップの保持に関する参考画面。dosya WordPressプラグインの概要。<a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

ローカルの保持数に従うコピーと、リモートの有効期限が付いたコピーを区別できます。必要な差分バックアップの基礎は参照されている間ローカルに残り、リモートのレコードには物理削除の正確な時刻を保証せずに有効期限が表示されます。

## 関連ガイド

- [WordPressバックアップを管理する](/integrations/wordpress-backups)
- [バックアップの状態を確認する](/integrations/wordpress-review-backup-status)
