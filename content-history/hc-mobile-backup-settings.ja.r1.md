---
{
  "articleId": "hc-mobile-backup-settings",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルバックアップの設定を変更する",
  "summary": "端末のバックアップ対象、転送するタイミング、新しいコピーの保存先のワークスペースを選択します。以前のアップロードは移動も置換もされません。",
  "category": "files",
  "articleSlug": "mobile-backup-settings",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/mobile/app/backup-settings.tsx、apps/mobile/src/backup/settings.ts、filters.ts、policy.ts、folders.ts、cleanup.tsとそのテストのローカルコードで確認しました。本番環境の動作は照会していません。この改訂版は公開待ちです。2026-10-23にラベルを限定確認：apps/mobile/src/backup/ui/CoverageRing.tsxの手動開始操作にはcommon.action.startBackup（Start backup）を使用しています。動作に変更はありません。",
  "related": [
    "hc-mobile-backup-setup",
    "hc-upload-states",
    "hc-mobile-backup-network"
  ],
  "keywords": [
    "モバイルバックアップの設定",
    "Wi-Fiバックアップ",
    "動画のバックアップ",
    "クラウドストレージ",
    "ファイルのバックアップ"
  ],
  "sourceRevision": 7,
  "sourceHash": "833378a181d1c13eae346ecc53aa7f1f0f77156400b31f2bbcfaef49c82c70e7"
}
---
モバイルの**バックアップ設定**は、今後のスキャンと転送に適用されます。クラウドストレージ内のファイルは移動されず、端末から削除した元のファイルも復元されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" alt="メディア、日付、サイズ、ネットワーク、電源、削除、保存先のワークスペースの選択肢を示すバックアップ設定の流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>まず対象の条件を設定し、次のコピーが所定のMobile Backupフォルダーにあることを確認してください。<a class="workflow-map-full" href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-backup-settings-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. モバイルアプリで**設定**を開き、**バックアップ**を選択して**バックアップ設定**を開きます。
2. **バックアップ対象**で**写真**、**動画**の一方または両方を有効にします。最後に残ったメディアの種類は無効にできません。
3. **デバイスのフォルダー**を開き、**すべてのフォルダー**または選択したフォルダーを使用します。対象リストでフォルダーを選択しない場合は何もバックアップされません。
4. **開始日**で**ライブラリ内のすべて**、**今日以降のみ**、**過去30日間**、**前年**から選択します。
5. **大きいファイルをスキップ**を**制限なし**、**200 MBを超えるファイルをスキップ**、**1 GBを超えるファイルをスキップ**、**5 GBを超えるファイルをスキップ**のいずれかに設定します。この条件は元のファイルが端末で利用可能になり、バイト数が判明した後に適用されます。
6. **バックアップのタイミング**で**自動バックアップ**、**Wi-Fiのみ**、**充電中のみ**を設定します。iPhoneでは**ロック中もアップロード**により、アプリがサスペンドされた後もOSのバックグラウンド転送を続行できます。
7. 複数のワークスペースがある場合は、**バックアップ先**で1つ以上選択します。明示的に選択しない場合は、現在のワークスペースが使われます。1回の実行では選択した保存場所を順番に処理します。
8. **バックアップ後に元のファイルを削除**をよく確認してください。アップロードが確認されると、OSはその回の元のファイルを削除するか1回だけ確認します。拒否された削除や実行できなかった削除は自動で再実行されません。dosyaのアプリ内では端末上のコピーを復元できません。

保存ボタンはありません。スイッチや選択肢の変更はすぐに保存されます。メディア、日付、フォルダー、サイズのフィルターを変更すると、未開始のスキャン行とスキャン位置の記録だけが消去されます。転送待ち、完了、失敗、サイズ超過でスキップした項目の記録は残ります。

クラウドコピーは常に`Mobile Backup/<device name>/Camera Roll/YYYY/MM`に保存されます。撮影月は端末の現地時刻に基づきます。バックアップ設定ではワークスペースを選択でき、任意の保存先フォルダーは選択できません。ファイルのアップロードと、この階層にないフォルダーの作成ができるロールが必要です。

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="バックアップ設定を含むiPhoneまたはAndroidクライアントのインストールに使うdosyaモバイル版のダウンロード画面。" width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>バックグラウンド設定を変更するプラットフォームの最新モバイルクライアントをインストールしてください。<a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 確認できる結果

次に対象となる項目は、保存されたメディア、日付、サイズ、ネットワーク、電源、ワークスペースの設定に従います。保存先を変更すると、以後のコピーは新しいワークスペースに作成されます。以前のクラウドファイルはアップロード先に残ります。

新しい設定が反映されない場合は、転送待ちの処理が完了するまで待ち、新たに対象となるテスト用の写真で**バックアップを開始**を選択してください。ストレージ上限、メンバー資格、アップロード権限のエラーがあると自動実行は一時停止します。原因を解消し、手動で再試行すると停止が解除されます。

現在のモバイル版では、すでに**サイズ上限によりスキップ**と表示された項目は、上限を引き上げても過去の`skipped_large`行として残ります。変更後の上限は新たに判定される項目に適用されます。スキップ済みの元ファイルをすぐにコピーする必要がある場合は、通常のファイルのアップロードを使用してください。

## 関連ガイド

- [端末の自動バックアップを準備する](/files/mobile-photo-backup)
- [端末の転送状況を確認する](/files/mobile-backup-progress)
- [モバイルデータ通信またはWi-Fiを選択する](/files/mobile-backup-network)
