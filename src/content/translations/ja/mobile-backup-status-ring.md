---
{
  "articleId": "hc-mobile-backup-status-ring",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルバックアップの状態リングを確認する",
  "summary": "保護済み、保留中、失敗、スキップ、一時停止、フィルター適用時の状態と、リングが3秒ごとに更新される仕組みを確認します。",
  "category": "files",
  "articleSlug": "mobile-backup-status-ring",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/(tabs)/backup.tsx、apps/mobile/src/backup/coverage.ts、apps/mobile/src/backup/ui/CoverageRing.tsx、apps/mobile/src/backup/ui/CoverageFigures.tsx、apps/mobile/src/backup/ui/coverageScope.ts、apps/mobile/src/backup/ui/engineStatus.tsのローカルコードを確認しました。本番環境の動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "モバイルバックアップの状態リング",
    "モバイルバックアップの状態とウィジェット",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "e65e5cb86aca471fde934751d522110aed4e80959a465dcf1ef0eb64833686fd"
}
---
バックアップリングは現在のフィルター範囲内にある対象の写真と動画の状態を示します。ストレージの使用量を示すものではなく、台帳にスキャン済みの行だけから算出されるものでもありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" alt="保護済みの割合、Backed upとPendingの件数、Failedとサイズ超過の件数、対象範囲、リングの操作状態を示すモバイルバックアップ画面。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>まず保護済みの割合と対象範囲を読み、3つの件数を比較します。失敗またはサイズ超過の項目を開き、リングの操作と一時停止の状態を確認してください。<a class="workflow-map-full" href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-status-ring-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

写真ライブラリの権限によって件数を取得できる場合、見出しに**_uploaded_/_total_件を保護済み**と表示されます。円弧はその割合を示します。実行中、台帳の件数は3秒ごとに、経過時間は毎秒更新されます。

## 手順

1. **バックアップ**を開き、円弧を見る前にリング内の見出しを確認します。
2. **写真のみ**、**3件のフォルダー**、**17 Sep 2025以降**などの対象範囲を確認します。タップすると範囲を限定する設定を変更できます。
3. リングの下にある**バックアップ済み**、**保留中**、**失敗**を比較します。Failedの下には別に**_N_件はサイズ超過**と表示されることもあります。
4. エラーやサイズ超過でスキップした項目がある場合はFailed列をタップし、**失敗した項目**を開いてファイル名とメッセージを確認します。
5. リングの中央と説明文に表示される**バックアップを開始**、**バックアップを続行**、**タップして停止**、**タップして再試行**、**バックアップ先のワークスペースを選択**を確認します。
6. リングに**保護済み**と表示されたら、クラウドの**ファイル**で完了を確認します。リングはライブラリの対象範囲を示し、個々のクラウドファイルを開けるかどうかは示しません。

### 件数の計算方法

**バックアップ済み**は台帳のアップロード済み件数で、現在対象となるライブラリの件数が上限です。**保留中**は対象ライブラリの件数からアップロード済み、サイズ超過でスキップ、エラーの各行を引いて算出されます。そのため、転送待ちの項目は保留中のままです。また、大きなライブラリの一部だけがスキャン対象として登録されていても、ほぼ完了したようには見えません。

ライブラリの総数を読み取れない場合、dosyaは台帳の件数を使用します。アップロード済みは完了件数のままで、`pending`と`queued`の両方がPendingに含まれます。写真へのアクセスが制限されていると、分母を取得できないか、端末のライブラリ全体より小さくなることがあります。

### リングの状態

- **スキャン中…**は対象のメディアを探している状態です。
- **バックアップ中**では中央が緑色になり、説明文に速度、残り時間の推定値、経過時間が表示されることがあります。
- **Wi-Fiを待機中のため一時停止**、**充電器を待機中のため一時停止**、**オフラインのため一時停止**は、条件が解消すると自動的に再開します。
- **冷却中…**は端末の温度に応じて処理速度を調整している状態で、こちらも自動的に再開します。
- 警告色の**一時停止中**に**タップして再試行**が表示される場合は、条件待ちではなく処理を妨げる失敗です。
- **保護済み**は自動バックアップが有効で処理を妨げる作業がないとき、**準備完了**は自動バックアップがオフのときに表示されます。

## 確認できる結果

保護済みの割合は選択したメディアの種類、フォルダー、開始日に対応します。対象項目の処理が進むとPendingが減り、失敗した項目とサイズ超過の項目にはそれぞれ対応できます。リングの説明文で、タップすると開始、停止、続行、再試行のどれが行われるかを確認できます。

## 関連ガイド

- [モバイルバックアップを確認する](/files/mobile-backup-progress)
- [一時停止したバックグラウンドバックアップを修復する](/troubleshooting/mobile-background-backup)
