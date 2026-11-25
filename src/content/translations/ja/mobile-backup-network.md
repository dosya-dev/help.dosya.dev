---
{
  "articleId": "hc-mobile-backup-network",
  "locale": "ja",
  "revision": 1,
  "title": "Wi-Fiまたはモバイルデータでのバックアップを選ぶ",
  "summary": "モバイルデータ、Wi-Fi、充電、バッテリー残量に関する動作を設定し、今後の自動バックアップ設定を変えずに1回だけ例外を適用します。",
  "category": "files",
  "articleSlug": "mobile-backup-network",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/mobile/app/backup-settings.tsx、app/(tabs)/backup.tsx、src/backup/policy.ts、background.ts、orchestrator.ts、upload/pacing.ts、および関連テストでローカル確認済みです。本番環境は確認しておらず、公開待ちです。2026-10-23の限定的なラベル確認：apps/mobile/src/backup/ui/CoverageRing.tsxは手動開始操作にcommon.action.startBackup（Start backup）を使用します。動作に変更はありません。",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "モバイルバックアップ ネットワーク",
    "Wi-Fi 写真バックアップ",
    "モバイルデータ バックアップ",
    "クラウドストレージ",
    "ファイルバックアップ"
  ],
  "sourceRevision": 7,
  "sourceHash": "d34974b68d3e9fa0237616ab2b9afb76646ac08578b89246374440882eb69194"
}
---
モバイルバックアップの設定によって、自動実行を開始できる条件と、実行中の転送を待機させる条件が決まります。手動実行では、今後の自動実行の設定を変えずに、モバイルデータや充電に関する例外を一時的に適用できます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" alt="自動バックアップのWi-Fi待機と手動実行時のモバイルデータ確認を比較するネットワーク設定の流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>バックアップ設定で通常の動作を選び、手動実行時に1回だけ例外を適用するかどうかは別途決めます。<a class="workflow-map-full" href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-network-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **設定 → バックアップ**を開き、**バックアップのタイミング**を探します。
2. モバイルデータでの自動開始を防ぐには、**Wi-Fiのみ**をオンのままにします。継続的なモバイルデータの使用を許容できる場合だけオフにしてください。変更はすぐに保存されます。
3. 自動実行を外部電源への接続まで待機させる場合は、**充電中のみ**を有効にします。この設定がオフでも、電源未接続でバッテリー残量が組み込みの下限20%を下回る場合は、新しい実行を開始しません。
4. バックアップタブに戻り、注意事項を確認します。**Wi-Fiを待機中**はモバイルデータ接続中に自動バックアップが一時停止していること、**オフラインです**は接続が戻ると再開することを示します。
5. **Wi-Fiのみ**をオンにしたまま1回だけモバイルデータで実行するには、**バックアップを開始**を押し、**今回はモバイルデータでバックアップしますか？**を確認して**モバイルデータ通信を使用**を選択します。ダイアログには今回の実行だけに例外が適用されると表示されます。
6. 手動の**バックアップを開始**では、その実行中は**充電中のみ**も無視されます。停止するかキューの処理が完了すると一時的な例外は解除され、後の自動実行には保存された設定が再び使われます。

該当する実行中に接続が失われた場合、Wi-Fiが切れた場合、または充電器が外れた場合、アップロードは**オフライン**、**Wi-Fiを待機中**、または**充電器を待機中のため一時停止**の状態で一時停止します。スキャナーは最大5分待機します。条件が回復しなければ、その実行は正常に終了し、未完了の台帳行は保留のまま後の実行で再開できます。

バッテリー残量20%のルールは、電源未接続時の開始前にのみ確認されます。残量が19%になっても進行中の転送は中断されません。ただし、OS独自のバッテリーやスケジュールのルールにより、バックグラウンド処理が遅延または停止されることがあります。

アプリが動作中の場合、Androidはバックアップ処理にデータ同期のフォアグラウンドサービスを使います。iPhoneでは**ロック中もアップロード**が有効な場合、対応するアップロードをネイティブのバックグラウンド転送に引き渡せます。Expo GoにはこのiOSネイティブ転送機能はありません。

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="ネットワークに応じたバックアップ操作を備えるネイティブアプリを入手するためのdosyaモバイルプラットフォームカード。" width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>リリース済みのネイティブアプリには、これらの操作で使うネットワーク、バッテリー、バックグラウンドのAPIが備わっています。<a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 実行結果

自動実行は許可された接続と電源の状態でのみ開始されます。確認済みの手動の例外ではモバイルデータ接続中または充電器なしで実行され、**Wi-Fiのみ**と**充電中のみ**の保存値は次回の自動実行に引き継がれます。

**バックアップを開始**に**まず写真へのアクセスを許可してください。この画面の上部にある一覧を確認してください。**と表示された場合は、ネットワーク設定を試す前にライブラリの権限を修正してください。**バックアップできませんでした：<message>**はリクエスト自体の問題を示します。ストレージ、メンバーシップ、アップロード権限の問題でも自動バックアップが一時停止し、問題を修正して再試行するまで一時停止が続くことがあります。

## 関連ガイド

- [Wi-Fi優先でスマートフォンのバックアップを始める](/files/mobile-photo-backup)
- [すべてのバックアップ設定を確認する](/files/mobile-backup-settings)
