---
{
  "articleId": "hc-mobile-backup-setup",
  "locale": "ja",
  "revision": 1,
  "title": "モバイル写真の自動バックアップを設定する",
  "summary": "写真へのアクセスを許可し、最初にバックアップするライブラリの範囲を選んで自動バックアップを開始します。元の解像度のコピーが正しいワークスペースに安全に保存されたことを確認します。",
  "category": "files",
  "articleSlug": "mobile-photo-backup",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/mobile/src/onboarding/OnboardingFlow.tsx、steps/PhotoAccessStep.tsx、ChooseStep.tsx、FirstBackupStep.tsx、backup/orchestrator.ts、folders.tsでローカルに確認しました。本番環境は検証に使用していません。デプロイは保留中です。2026-10-23にラベルを限定確認：apps/mobile/src/backup/ui/CoverageRing.tsxの手動開始操作にはcommon.action.startBackup（Start backup）を使用しています。動作に変更はありません。",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-settings",
    "hc-storage-usage",
    "hc-mobile-backup-albums",
    "hc-mobile-backup-attention"
  ],
  "keywords": [
    "写真の自動バックアップ",
    "端末のバックアップ",
    "カメラロールのバックアップ",
    "クラウドストレージ",
    "ファイルのバックアップ"
  ],
  "sourceRevision": 7,
  "sourceHash": "f75c4750042baa00b46ef7abc035aed6b9c3cc9b05529777463d325d5e379556"
}
---
初回設定では自動バックアップが有効になり、元の解像度での転送がすぐに試行されます。写真ライブラリへのアクセス、ワークスペースのストレージ、ファイルのアップロードとフォルダーの作成ができるロールが必要です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" alt="ワークスペースの選択と写真へのアクセス許可から、最初のクラウドアップロードまでのモバイルバックアップの流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ワークスペースを作成または選択し、ライブラリへのアクセスを許可して対象範囲を選びます。最初の実行を確認してください。<a class="workflow-map-full" href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-photo-backup-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. モバイルアプリにサインインします。ワークスペースがない場合は、**最初のワークスペースの名前**を入力し、ストレージの**保存場所**を選び、**続行**を押します。ワークスペースの保存場所は一度だけ選択します。
2. **写真のバックアップをオンにする**で**続行**を押します。次に表示されるシステムダイアログが、iOSまたはAndroidの実際の権限リクエストです。dosyaは元のファイルを元の解像度でコピーし、バックアップ時に解像度を変更しません。
3. すべてを対象にするには**フルアクセス**を許可します。iOSの制限付きアクセスとAndroidの選択した写真へのアクセスにも対応していますが、スキャンできるのはOSが公開する項目だけです。
4. **バックアップする対象を選択**で**写真**、**動画**の一方または両方を有効にします。**全期間**、**過去12か月**、**今日から**から選択します。画面には選択項目の件数とバイト数の推定値が表示され、推定値がワークスペースの総容量を超えると**プランの容量を超えています。**という警告が表示されます。
5. **バックアップを開始**を押します。設定時にWi-Fiのみがオン、充電中のみがオフになり、プラットフォームの標準フォルダーが選択されます。自動バックアップが有効になり、最初の実行が始まります。
6. **バックアップ中**に進捗が表示されるか、実行が完了するまでこの画面を開いたままにします。アプリの他の機能を使う準備ができたら**完了**を押します。進捗確認や再試行にはバックアップタブを引き続き使用できます。
7. 同じワークスペースで**ファイル**を開き、`Mobile Backup/<device name>/Camera Roll/YYYY/MM`をたどります。年と月は端末の現地タイムゾーンでの撮影日時に基づきます。

Androidの新規設定では、dosyaは認識できるCameraまたはDCIMフォルダーを選択しようとします。安全に識別できない場合はすべてのフォルダーを対象とし、後で選択内容の確認を求めます。iPhoneではアルバムが重複し、どのアルバムにも属さない項目もあるため、アクセス可能なライブラリ全体が最初の対象になります。

権限が拒否された場合、アプリに**写真へのアクセスはオフです。**が表示されます。**設定を開く**を使用するか、iPhoneでは`Settings → dosya.dev → Photos → Full Access`、Androidでは`Settings → Apps → dosya.dev → Permissions → Photos and videos`に従ってください。**バックアップせずに続行**を選んでもアップロード、閲覧、共有、Vaultは利用できますが、写真の自動バックアップは実行できません。

自動実行の時刻はOSのスケジューラーに左右されます。dosyaは最低15分間隔での実行を要求しますが、実際の開始時刻はAndroid WorkManagerとiOS BGTaskSchedulerが決定します。アプリの使用中、新しいメディアのイベントは約2秒間まとめられます。iOSのバックグラウンドタスクでは準備に約120秒が割り当てられるため、大きなライブラリは後の実行機会に続行されます。

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="写真の自動バックアップに必要なdosyaアプリのiPhoneとAndroid向けインストールカード。" width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>権限とバックグラウンドの動作はiOSとAndroidで異なるため、各プラットフォーム向けのモバイル版を使用してください。<a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できる結果

設定の保存後に**自動バックアップはオンです。**が表示され、対象の元ファイルの選択したワークスペースへのコピーが始まります。後で**バックアップ後に元のファイルを削除**を有効にし、OSの削除確認を承認しない限り、端末内の既存ファイルは変更されません。

最初の実行で**バックアップを開始できませんでした。**と表示された場合は、**完了**で初期設定を完了し、アクセス、ストレージ、メンバー資格、ロールの権限を修正してから、バックアップタブで**バックアップを開始**を使用してください。エンジンはワークスペースごとのフィンガープリントを記憶するため、後の実行ではアップロード済みの項目をデータの再送信なしで紐付けることがあります。

## 関連ガイド

- [端末のライブラリへのアクセスを許可する](/account/mobile-permissions)
- [今後のバックアップ動作を調整する](/files/mobile-backup-settings)
- [ワークスペースのストレージ使用量を確認する](/uploading/storage-usage)
- [対象の端末アルバムを選択する](/files/mobile-backup-albums)
- [ダッシュボードの要確認状態を解決する](/files/mobile-backup-attention)
