---
{
  "articleId": "hc-mobile-backup-widget-android",
  "locale": "ja",
  "revision": 1,
  "title": "Androidにdosyaのバックアップウィジェットを追加する",
  "summary": "Androidのホーム画面にバックアップウィジェットを追加し、小・中サイズの表示、更新タイミング、古いデータ、ストレージの警告、タップ時の動作を確認します。",
  "category": "files",
  "articleSlug": "mobile-backup-widget-android",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/modules/dosya-backup-status/android/src/main/AndroidManifest.xml、apps/mobile/modules/dosya-backup-status/android/src/main/res/xml/backup_widget_info.xml、apps/mobile/modules/dosya-backup-status/android/src/main/java/dev/dosya/backupstatus/BackupWidgetProvider.kt、apps/mobile/modules/dosya-backup-status/android/src/main/java/dev/dosya/backupstatus/WidgetRenderer.kt、apps/mobile/src/backup/statusBridge.tsのコードをローカルで確認しました。本番環境の動作は確認していません。この改訂は公開待ちです。",
  "related": [
    "hc-mobile-backup-progress",
    "hc-mobile-background"
  ],
  "keywords": [
    "Android バックアップウィジェット",
    "モバイルのバックアップ状況とウィジェット",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "44764af822b2b9e05f5ea6dbf08a6ddc227db2724a17ed26d526a48af9f586c4"
}
---
Androidのホーム画面ウィジェットは**dosya（バックアップ）**として登録され、横にも縦にも大きさを変更できます。報告される最小幅が180 dp以上の場合は中サイズ、それより狭い場合は小サイズで表示されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" alt="dosyaのバックアップウィジェットを選び、小または中サイズで配置し、バックアップを開始してワークスペース名を設定する流れ。表示された名前とストレージの対象が異なる可能性があるため、アプリ内で確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>Androidウィジェットの手順：**dosya backup**を配置し、バックアップを開始してワークスペース名を設定します。小・中サイズの表示を比較し、現在のワークスペースをアプリ内で確認します。<a class="workflow-map-full" href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-widget-android-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

これはAndroidのネイティブウィジェットです。`dosya-backup-status`モジュールを含む本番ビルドまたは開発クライアントビルドでのみ利用できます。Expo Goではこのネイティブモジュールを読み込めません。

## 手順

1. Androidのホーム画面の空いている場所を長押しし、ランチャーの**Widgets**選択画面を開きます。
2. Dosyaの下にある**dosya（バックアップ）**を探し、ホーム画面にドラッグします。
3. 小さいカードにするか、幅を180 dp以上にして中サイズの情報を表示します。
4. dosyaを開いてサインインします。アプリはすぐにスナップショットを公開できますが、バックアップのスキャンが始まるまでワークスペース名は空欄です。
5. 少量のバックアップを開始し、**バックアップ中**、進捗、現在の速度をバックアップ画面と比較します。
6. ウィジェットをタップしてdosyaを開き、アクティブなワークスペースと転送を確認します。保存するワークスペースの確認にウィジェットの名前だけを使わないでください。

### 大きさごとの表示

小さいカードには**dosya.dev**、ストレージのリング、**バックアップ中**または**保護済み**、前回の実行時刻があればその時刻が表示されます。中サイズにはワークスペース名、**空き**、**使用済み**に加え、実行中は**進捗**と**現在の速度**、待機中は**前回のバックアップ**と**前回の速度**が表示されます。

ストレージの使用率が90%になるとリングが警告色に変わります。ストレージデータがない場合は推測した割合ではなくダッシュが表示されます。スナップショットがない場合、ウィジェットには**「dosya」を開いてバックアップを確認します。**と表示されます。

### 更新と古いデータ

フェーズ、アクティブなワークスペース、テーマの変更時と実行完了時には直ちに更新が送られます。通常の進捗スナップショットは15秒に1回までに制限されます。ワークスペースを切り替えるとストレージの参照先は変わりますが、`workspaceName`は設定されません。この名前はスキャン開始時にのみ書き込まれ、実行後に待機状態に戻っても保持されます。初回実行前は空欄になることがあり、待機中にワークスペースを切り替えた後は古い名前が残り、新しいアクティブなワークスペースのストレージと一致しないことがあります。Androidでは、待機中以外のスナップショットが3,600秒を超えると古いものとして扱い、1時間前の転送が続いていると表示せず**保護済み**と表示します。

ウィジェットは、使用中のdosyaテーマに用意されたライトとダークの両パレットを使い、端末のモードに従います。カードのどこをタップしてもアプリが開きます。ウィジェットに一時停止や再試行のボタンはありません。

## 結果の確認

配置したウィジェットに、最後に公開されたバックアップのスナップショット、アクティブなワークスペースのストレージ、実行中または前回の情報が表示されます。ワークスペース名が空欄の場合やアクティブなワークスペースと異なる場合は、dosyaで保存するワークスペースを確認してください。アプリの主要なイベント後に更新され、システムに合わせてテーマが切り替わり、タップするとdosyaが開きます。

## 関連ガイド

- [モバイルのバックアップを確認する](/files/mobile-backup-progress)
- [一時停止したバックグラウンドバックアップを修正する](/troubleshooting/mobile-background-backup)
