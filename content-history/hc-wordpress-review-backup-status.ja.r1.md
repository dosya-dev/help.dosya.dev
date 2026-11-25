---
{
  "articleId": "hc-wordpress-review-backup-status",
  "locale": "ja",
  "revision": 1,
  "title": "WordPressバックアップの状態を確認する",
  "summary": "接続された各サイトの最新バックアップ、保存バイト数、警告状態、保護期限を確認し、アップロードと検証完了を取り違えないようにします。",
  "category": "integrations",
  "articleSlug": "wordpress-review-backup-status",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14に実装を確認し、本番環境のバックアップは開始・変更していません。apps/web/src/pages/integrations/wordpress.tsx、apps/web/src/pages/integrations/wordpress.test.tsx、apps/api/src/pages/api/wp/sites/index.ts、apps/api/src/pages/api/wp/sites/[id]/backups.ts、apps/api/src/lib/wp/types.ts、apps/api/src/lib/plans.tsを参照して記述を確認しました。図は説明用の画像であり、実際のアカウントのスクリーンショットではありません。",
  "related": [
    "hc-wordpress-connect",
    "hc-wordpress-backups"
  ],
  "keywords": [
    "WordPress バックアップ 状態 確認",
    "WordPressバックアップの操作",
    "WordPress バックアップ 状態",
    "クラウドストレージ連携"
  ],
  "sourceRevision": 5,
  "sourceHash": "576a8656618e9be311ec194b3883f5de457837aaa12a7e71d35a06d4c40e1a06"
}
---
dosyaのWordPress連携ページでは、サイトを接続したアカウントが複数サイトの状態を確認できます。復旧作業でwp-adminを開く前に、古い、失敗した、未検証の、または保護されたバックアップを探すために使用してください。

<figure class="help-screenshot"><a href="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp"><img src="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp" alt="dosyaのWordPress連携ページでSite、Last backup、Stored、Statusの各列を確認する手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>サイトの行全体を確認してください。新しさ、バイト数、保護状態はそれぞれ異なる情報を示すため、合わせて確認します。<a href="/screenshots/wordpress-review-backup-status-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. WordPress接続を承認したアカウントでdosyaにサインインし、**連携 → WordPress**を開いてください。
2. **接続済みの「WordPress」サイト**で**サイト**の名前とホストから行を特定します。このページは最大20サイトを読み込み、それ以上ある場合は**全_total_件中20件のサイトを表示しています。**と表示します。
3. **前回のバックアップ**を確認してください。**まだありません**は返されたバックアップがないこと、**アップロード中…**は最新ジョブの実行中、**失敗**は発生時刻を含みます。成功した行には相対時刻と「フル、容量」または「差分、新規容量」が表示されます（`full, <size>`、`incremental, <size> new`に相当）。
4. **保存済み**を比較してください。dosyaは返された履歴の中で最初にアップロード済みまたは検証済みとなったバックアップの合計バイト数を表示します。**なし**はそのコピーが見つからなかったこと、**不明なユーザー**はサイトのバックアップ履歴のリクエストが失敗したことを意味します。
5. 容量とは別に**状態**を確認してください。表示されるラベルには**バックアップはまだありません**、**前回のバックアップはできませんでした。**、**コピーが検出されました。サイトを確認してください。**、**_日時_まで保護**、**接続済み**、**不明なユーザー**があります。
6. テーブル上部のプラン行**プランの上限_limit_件中_count_件・保持期間_days_日・保護期間_hours_時間**を確認してください。保存容量は2進のバイト形式、保護期限は正確なローカル日時で表示されます。
7. 行を詳しく調べる必要がある場合は、そのサイトのwp-adminの**dosya Backup → Backups**画面を開いてください。Webの概要画面は意図的にバックアップの開始、復元、ダウンロード、削除を行いません。

<figure class="help-screenshot"><a href="/screenshots/wordpress-integration-overview-2026-10-13.webp"><img src="/screenshots/wordpress-integration-overview-2026-10-13.webp" alt="接続されたサイトの状態テーブルを探すためのdosya WordPress連携の概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>連携の概要からアカウント単位のサイトテーブルに進めます。バックアップ操作自体は各サイトのWordPress管理画面内で行います。<a href="/screenshots/wordpress-integration-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

サイトの最新バックアップの状態、保存済みコピーとして報告されたバイト数、保持されたバックアップのいずれかがまだ保護されているかを説明できます。緑の**接続済み**ステータスだけでは、最新のアップロードが検証済みであるとは限りません。

## 通常と異なる状態の意味

- **前回のバックアップ**の下の**不明**、または**保存済み**や**状態**の下の**不明なユーザー**は、dosyaがサイトを一覧表示できても、そのサイトのバックアップを読み込めなかったことを意味します。1回更新し、続く場合はwp-adminとプラグインのログを確認してください。
- **コピーが検出されました。サイトを確認してください。**はバックアップの状態より優先されます。コピーされたインストールが元の識別情報でアップロードできるようにする前に、クローンの警告を確認してください。
- **_日時_まで保護**は返されたバックアップ内で見つかった最も遅いロック終了時刻を使用します。この期間、サイトの制限付きキーは保護されたリモートコピーを変更または削除できません。
- **前回のバックアップはできませんでした。**が表示されても以前に完了したバックアップは消えません。WordPressのログで失敗を調べ、古い行を確認してから再試行してください。

## 関連ガイド

- [WordPressを接続する](/integrations/wordpress-connect)
- [WordPressバックアップを管理する](/integrations/wordpress-backups)
