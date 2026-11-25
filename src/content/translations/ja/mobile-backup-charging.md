---
{
  "articleId": "hc-mobile-backup-charging",
  "locale": "ja",
  "revision": 1,
  "title": "充電中にバックアップを実行する",
  "summary": "自動バックアップに充電中のみの設定を使う方法、手動実行で省略される条件、電源を外した後の5分間の待機について説明します。",
  "category": "files",
  "articleSlug": "mobile-backup-charging",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/backup-settings.tsx、apps/mobile/src/backup/policy.ts、apps/mobile/src/backup/orchestrator.ts、apps/mobile/app/(tabs)/backup.tsxのコードをローカルで確認しました。本番環境での動作は検証しておらず、この改訂は公開待ちです。2026-10-23の限定的なラベル確認：apps/mobile/src/backup/ui/CoverageRing.tsxは手動開始操作にcommon.action.startBackup (Start backup)を使用しています。動作に変更はありません。",
  "related": [
    "hc-mobile-backup-setup",
    "hc-mobile-backup-settings"
  ],
  "keywords": [
    "モバイルバックアップ 充電",
    "モバイルバックアップ 設定",
    "dosya ヘルプ",
    "ファイル転送"
  ],
  "sourceRevision": 7,
  "sourceHash": "104db1ca23abb4f97bb0fc4328d0ac5272933a2fd3f10335132986f0939a86e0"
}
---
**充電中のみ**スイッチは自動開始と実行中の待機を制御します。手動の**バックアップを開始**テストでは、その実行に限り充電の条件を意図的に省略します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" alt="モバイルバックアップ設定、充電ルール、実行状態の確認、再表示を示す明るい画面の4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>手順図ではモバイルバックアップの設定を開き、充電ルールを変更し、実行状態に表示される一時停止の理由を確認してから画面を開き直します。<a class="workflow-map-full" href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-charging-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**自動実行のルールを設定**

自動バックアップでは、接続状態、**Wi-Fiのみ**の設定、電源に接続していない場合のバッテリー残量20%という既定の下限も確認します。残量は開始時の条件です。実行中に20%から19%に下がっただけでは一時停止しません。

## 手順

1. モバイルアプリを開き、目的のワークスペースを選んで**バックアップ設定**に移動します。
2. **バックアップのタイミング**で**充電中のみ**をオンにします。このルールで予定された処理を開始するには、**自動バックアップ**を有効のままにします。
3. 自動実行が始まる前に電源を外し、開始されないことを確認します。ポリシーの理由は**waiting-for-charge**で、実行中のバックアップ画面では**充電器を待機中のため一時停止**と表示されます。
4. 認識される充電器を接続し、ネットワークと写真ライブラリへの権限を利用できる状態にします。次にバックグラウンド処理ができるタイミングはOSが決めるため、充電してもすぐに実行されるとは限りません。
5. 少量の自動バックアップの実行中に電源を外します。アップロードは**充電器を待機中のため一時停止**となり、最大5分間待ちます。電源が戻らなければ実行は正常に終了し、未完了の台帳行は次回以降の実行対象に残ります。


**手動実行の例外**

**バックアップを開始**をタップすると、その実行では充電中のみの条件が省略され、保存済みのスイッチは変更されません。電源を外したまま意図的に続ける場合は手動で実行してください。Wi-Fiのみの設定を一度だけモバイルデータ通信に切り替える選択肢も表示されることがあるため、続ける前に確認してください。

停止やタイムアウトによって未完了の元の写真や動画が消えることはありません。バックアップ後の削除オプションを使う前や元のファイルを自分で削除する前に、**ファイル**でバックアップされたデータを確認してください。

## 期待される結果

自動処理は保存された充電ルールの条件を満たす場合にのみ開始します。中断された実行には充電待ちが表示され、5分後に終了します。手動バックアップは明示的な例外です。

## 関連ガイド

- [モバイルバックアップを設定する](/files/mobile-photo-backup)
- [バックアップ設定を変更する](/files/mobile-backup-settings)
