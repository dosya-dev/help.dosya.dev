---
{
  "articleId": "hc-mobile-background",
  "locale": "ja",
  "revision": 1,
  "title": "一時停止したモバイルのバックグラウンドバックアップの問題を解決する",
  "summary": "権限、ネットワーク、電源、ワークスペース、ストレージ、手動停止、OSのスケジュールによって中断されたdosyaの写真バックアップを再開します。",
  "category": "troubleshooting",
  "articleSlug": "mobile-background-backup",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/backup/background.ts、apps/mobile/src/backup/policy.ts、apps/mobile/src/backup/settings.ts、apps/mobile/src/backup/runState.ts、apps/mobile/src/backup/ui/engineStatus.ts、apps/mobile/src/backup/ui/CoverageRing.tsx、apps/mobile/src/backup/orchestrator.ts、apps/mobile/src/backup/ledger.ts、apps/mobile/src/onboarding/permissions.ts、apps/mobile/src/upload/uploadBlock.tsのコードを確認しました。実機でのバックグラウンド実行は行っていません。ローカルリポジトリのみを根拠とし、本番環境へのリクエストは行っていません。",
  "related": [
    "hc-mobile-permissions",
    "hc-mobile-backup-progress",
    "hc-storage-usage"
  ],
  "keywords": [
    "モバイルバックアップの一時停止",
    "写真のバックグラウンドバックアップ",
    "Wi-Fi待機中",
    "dosyaのバックアップが動かない"
  ],
  "sourceRevision": 6,
  "sourceHash": "b9f19b917a473df4c9550fb7df09671ff45a29d3b96d69246b9b0d71ba3d9e77"
}
---
まずdosyaを開いた状態で写真を1件アップロードできることを確認します。フォアグラウンドで失敗する場合は、権限、アカウント、ワークスペース、ストレージ、ファイルのポリシーが原因の可能性があります。フォアグラウンドでは成功し、アプリを閉じると進まない場合は、OSのスケジュールやバックグラウンドの制限が原因の可能性があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" alt="Backupの状態を読み、写真へのアクセスと条件による停止を修正し、フォアグラウンドで1件アップロードしてから、その後のバックグラウンド起動を試す復旧手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>アプリを閉じた状態で試す前に、最近のクラウドコピーを1件開き、転送の拒否とOSのスケジュールの遅延を切り分けてください。<a class="workflow-map-full" href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-background-backup-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

**バックアップ**を開き、上部に表示されるワークスペースを確認してください。中央の表示で次に確認する内容がわかります。

- **Wi-Fiを待機中のため一時停止**：Wi-Fiに接続するか、Wi-Fiのみの設定をオフにします。
- **充電器を待機中のため一時停止**：電源を接続するか、充電中のみのバックアップを無効にします。
- **オフラインのため一時停止**：ネットワーク接続を復旧してから再試行します。
- **冷却中…**：端末の負荷の高い作業を停止して冷まします。処理は自動的に続行されることがあります。
- **一時停止中**と**タップして再試行**：アップロードを妨げる重大な状態が記録されています。表示された原因を修正し、1回タップして停止を解除して再試行します。
- **準備完了**：自動バックアップはオフです。有効にするか、手動でバックアップを開始します。
- **保護済み**：エンジンは有効で待機中です。常にアップロード表示が出るとは限らないため、対象範囲と最新のActivityを確認します。

以前**バックアップを停止**を選択した場合、バックアップを再開するまで自動実行は停止したままです。アプリを再起動するだけでは停止は解除されません。

## 写真へのアクセスと選択を修正する

写真や動画をアップロードするには、dosyaに読み取りを許可する必要があります。OSのアプリ設定で写真やメディアへのアクセスを許可してください。iPhoneの**Limited Access**では、dosyaに対して選択された項目だけがバックアップされます。不足している項目を許可対象に追加するか、必要に応じてより広いアクセスを許可してください。

**バックアップ → バックアップ対象**に戻り、アルバム、メディアの種類、日付、サイズのフィルターを確認してください。除外された項目は対象の総数に含まれず、保留中にもなりません。利用できないiCloudのオリジナルや新たにアクセスが制限された写真など、実体を取得できないライブラリ項目は後の実行で再試行され、要確認として表示されます。

## 電源とネットワークの条件を確認する

初期設定ではWi-Fiのみを使用し、充電器は必要ありません。電源に接続していない場合はバッテリー残量が20%以上のときだけ開始します。この下限は開始時の条件です。通信接続、Wi-Fi、充電中のみの条件が変わると進行中のアップロードは保留されますが、実行中にバッテリーが下限を下回っただけでは、その転送は一時停止しません。

バックグラウンド処理の実際の実行時刻はOSが決定します。dosyaは最低15分間隔での定期実行を要求しますが、AndroidやiOSはバッテリー、温度、ネットワーク、スケジュールの理由で遅らせることがあります。15分は要求する最短間隔であり、その間隔での実行を保証するものではありません。

端末の設定でdosyaのバックグラウンド動作とデータ通信を許可してください。継続的なバックアップが重要な場合は、定期実行を妨げるアプリ単位のバッテリー最適化を無効にしてください。iPhoneでは対応するアップロードが画面ロック後もOSのバックグラウンド転送で続行できます。Androidでは転送中にフォアグラウンドのバックアップサービスを使用します。強制停止やOSの制限により、その後の起動が妨げられることがあります。

## フォアグラウンドでアップロードを確認する

1. 許可されたネットワークと十分な電源がある状態で、dosyaの**バックアップ**を開いたままにします。
2. 現在のフィルターに含まれる、機密性のない最近の写真を1件選びます。
3. バックアップを1回開始または再試行します。**スキャン中…**、転送待ちの処理、ファイルごとのアップロード状態を確認します。
4. ストレージ、メンバー資格、アップロード権限、禁止された拡張子、ファイルサイズによる拒否が表示された場合は、表示されたワークスペースで原因を修正します。バックグラウンドのスケジュールではサーバーのポリシーを回避できません。
5. 項目が保留中や転送待ちの状態から外れるまで待ちます。同じワークスペースで**ファイル**を開き、クラウドコピーを開きます。

繰り返し読み取れない、または失敗した各項目の自動試行は最大5回です。その後は失敗項目の画面を開いて明示的に再試行するまで、失敗件数に残ります。サイズ超過と判定された項目はサイズフィルターまたは元のファイルを変更するまで再試行されません。上限を変えずに再試行をタップしても、同じデータを受け入れることはできません。

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="プラットフォーム固有のバックグラウンド設定を確認する前に、インストール済みのiPhoneまたはAndroidクライアントを特定するdosyaのモバイル版案内画面。" width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>インストールしたモバイルプラットフォームのOS向け手順を使用してください。ブラウザの権限設定はネイティブの写真バックアップを制御しません。<a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できる結果

フォアグラウンドでの試行が成功したら、自動バックアップを有効にしたまま、フィルターに一致する差し支えのない写真を新たに1件撮影します。通常どおり端末をロックするかアプリを離れ、強制停止はしないでください。後でdosyaを開き直します。フォアグラウンドに戻ると、完了したバックグラウンド処理が反映され、未処理分が確認されます。**アクティビティ**を確認し、**ファイル**で新しいクラウドコピーを開いてください。

サインアウト中、自動バックアップが無効、保存先のワークスペースが未選択、エンジンを手動停止、ポリシーによる実行の阻止、重大なアップロード停止の手動再試行待ちのいずれかの場合、バックグラウンド実行はスキップされます。フォアグラウンドでコピーできても、複数回のバックグラウンド実行機会で進まない場合は、非公開のサポートチケットに端末の機種、OSとdosyaのバージョン、表示されたバックアップ状態、選択したワークスペース、電源とネットワークの設定、おおよそのテスト時刻、アプリを強制停止したかどうかを記載してください。サポートが承認済みの転送方法を案内しない限り、プライベートな写真の内容は添付しないでください。

## 関連ガイド

- [モバイルの権限を管理する](/account/mobile-permissions)
- [バックアップの進捗を確認する](/files/mobile-backup-progress)
- [ストレージ使用量を理解する](/uploading/storage-usage)
