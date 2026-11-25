---
{
  "articleId": "hc-mobile-backup-battery-restrictions",
  "locale": "ja",
  "revision": 1,
  "title": "バックアップを一時停止するバッテリー制限を確認する",
  "summary": "dosyaの開始条件とOSのスケジュール、実行中の保留、手動での一時的な解除を区別し、バッテリーが制限されている場合のモバイルバックアップを確認します。",
  "category": "files",
  "articleSlug": "mobile-backup-battery-restrictions",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/backup/policy.ts、apps/mobile/src/backup/background.ts、apps/mobile/app/(tabs)/backup.tsx、apps/mobile/app/backup-settings.tsxのコードをローカルで確認しました。本番環境での動作は検証しておらず、この改訂版は公開待ちです。2026-10-23の限定的なラベル確認：apps/mobile/src/backup/ui/CoverageRing.tsxは手動開始操作にcommon.action.startBackup（Start backup）を使用します。動作に変更はありません。",
  "related": [
    "hc-mobile-backup-retry-failed",
    "hc-mobile-background"
  ],
  "keywords": [
    "モバイルバックアップ バッテリー制限",
    "モバイルバックアップ 復旧の詳細",
    "dosya ヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "3234a32dda9b4011bc477ae54bea863dd1f537f2e58eb4c1c5230f5c1baac20c"
}
---
dosyaは独自の電源ポリシーを確認し、iOSとAndroidはそれぞれバックグラウンド処理の実行時刻を決めます。バッテリー設定を1つ変更すればすぐにバックアップが始まるとは限らないため、それぞれを確認してください。

<figure class="help-screenshot"><a href="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp" alt="バックアップ設定、バックグラウンド権限、アプリを開いて充電しながら行うテスト、キューの確認を示す暗い背景の4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>図の手順では、バックアップ設定を開き、バックグラウンド動作を許可し、アプリを開いたまま充電して、キュー内の処理が再開することを確認します。<a href="/screenshots/mobile-backup-battery-restrictions-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**dosyaの電源に関する開始条件**

電源に接続しておらず、バッテリー残量が組み込みの下限である20%を下回っている間は、自動実行は始まりません。このしきい値は設定で変更できません。**充電中のみ**は、これとは別に充電を必須とします。実行開始後に残量が20%を下回っても一時停止しません。実行中の保留判定では、接続状態、Wi-Fiのみ、充電中のみの設定を確認します。

## 手順

1. **バックアップ**タブを開き、システム設定を変更する前に現在の状態を確認します。使用中のワークスペースと、充電、Wi-Fi、ネットワーク接続のいずれを待っているかを確認します。
2. モバイルの**バックアップ設定**で、**自動バックアップ**、**Wi-Fiのみ**、**充電中のみ**、**ロック中もアップロード**を確認し、元の設定値を記録します。
3. dosyaのOSのバックグラウンド設定とバッテリー設定を確認します。項目名はOSや端末メーカーによって異なるため、共通のメニュー経路を前提にせず、端末の設定画面に表示される名前を使ってください。
4. 条件を揃えたテストとして、dosyaを開いたまま電源に接続し、機密情報を含まない項目を1件バックアップします。**バックアップを開始**は手動実行です。この実行では充電中のみの条件が適用されません。また、モバイルデータ通信の確認によって、保存した設定を変更せずにWi-Fiのみの条件を一時的に解除できます。
5. 端末から何かを削除する前に、**ファイル**でクラウドのコピーを確認します。テスト後は、必要な制限を再び有効にしてください。


**バックグラウンドの制限**

dosyaはバックグラウンド処理を最短15分間隔で実行するよう要求しますが、実際の時刻はOSが決めます。iOSでは、スケジュールされたタスクに準備用として約120秒が与えられます。**ロック中もアップロード**は、対応環境で端末のロック中にOSの転送機能を有効にします。Expo Goでは利用できません。Androidでは処理の実行中にフォアグラウンドサービスを使用します。

バッテリー設定を変更してもすぐに再開するとは限りません。実行が許可されるタイミング、ネットワーク、写真ライブラリへのアクセス、ワークスペースへのアクセス、ストレージも必要です。

## 期待される結果

アプリを開いて電源に接続した状態でテスト項目の処理が進み、その後はdosyaに保存されたポリシーとOSのスケジューラーの両方が許可した時点で自動処理が再開します。

## 関連ガイド

- [失敗したバックアップ項目を再試行する](/files/mobile-backup-retry-failed)
- [バックグラウンドバックアップの問題を解決する](/troubleshooting/mobile-background-backup)
