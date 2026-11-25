---
{
  "articleId": "hc-desktop-sync-check-storage",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップ同期を始める前にストレージを確認する",
  "summary": "容量を多く使う同期ペアを始める前に、クラウドの容量、大きなフォルダーの件数に関する警告、デスクトップのダウンロード保護を確認します。",
  "category": "desktop",
  "articleSlug": "desktop-sync-check-storage",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/desktop/src/renderer/pages/DashboardPage.tsx、apps/desktop/src/renderer/components/layout/Sidebar.tsx、apps/desktop/src/main/sync/folder-estimate.ts、apps/desktop/src/renderer/pages/SyncPage.tsx、apps/desktop/src/main/sync/index.tsを照合してローカルで確認しました。本番環境の容量割り当てとディスクの上限はテストしていません。",
  "related": [
    "hc-desktop-sync-modes",
    "hc-desktop-sync-folder"
  ],
  "keywords": [
    "デスクトップ同期 ストレージ確認",
    "デスクトップ同期の計画",
    "dosyaヘルプ",
    "デスクトップ クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "6302dacabf2f6e8889eee72f7bb4e0b464bbcd1b3e33327c11c8b67f3bc10671"
}
---
dosyaではクラウドの使用量と大きなフォルダー内の項目数を確認できますが、ローカルの容量、ディスクの空き容量、ワークスペースの残り容量をまとめて予測することはできません。大きなペアを始める前に、それぞれ確認してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" alt="4つのパネルに、ダッシュボードのクラウド使用量、同期フォルダー追加時の件数の推定、50,000件のファイルに関する警告、ダウンロード全体と256 MiBを対象とするディスク保護が表示されています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>クラウド容量と推定の範囲を確認し、書き込みが始まる前に予定するダウンロードの合計に256 MiBを加えた空き容量を確保してください。<a class="workflow-map-full" href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-check-storage-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**始める前に**

- 同期先のワークスペースを選び、ペアをアップロード、ダウンロード、双方向のどれにするか決めてください。
- ボリュームの現在の空き容量をバイト単位で確認するには、OSのストレージ画面を使用してください。同期追加の手順では表示されません。

## 手順

1. **ダッシュボード**を開き、**使用中のストレージ**とその割合、`_used_ of _total_`を確認します。ゴミ箱内のワークスペース項目もクラウド容量を消費するため、表示されるゴミ箱の容量も含めてください。
2. もう1つの容量確認として、ワークスペース切り替えを開きます。ストレージデータがあるワークスペースの行には`_free_ free of _total_`が表示されます。この補足行がない場合でも、容量が無制限とは限りません。
3. **同期**で**同期フォルダーを追加**を選び、クラウドとローカルのフォルダーを選択して**詳細設定**に進みます。dosyaはファイルとフォルダーの件数を推定しますが、バイト数は計算しません。
4. 推定の範囲を確認します。幅優先の読み取りは5秒または200,000件で停止し、読み取れないフォルダーとシンボリックリンクをスキップします。制限に達すると推定が途中で打ち切られたことが表示されます。
5. フォルダーに50,000件以上のファイルがある場合や推定が打ち切られた場合は、数時間かかる可能性とメモリ、帯域幅に関する警告を読み、同期元を別途確認してから**そのまま同期**を有効にしてください。
6. 予定されたダウンロードでは、dosyaは書き込み前に新規または更新されたリモートファイルの容量をすべて合計します。プルの事前確認でも、リモートスナップショットの新規または変更済みファイルの容量をすべて合計します。その合計に256 MiBを加えた空き容量を確保してください。足りない場合、ペアに`Low disk space: _free_ MB free, need ~_required_ MB. Free up space to continue syncing.`が記録されます。

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-modes-2026-10-10.webp"><img src="/screenshots/desktop-sync-modes-2026-10-10.webp" alt="予定するペアがクラウドストレージ、ローカルディスク、または両方を使用するかを決めるデスクトップ同期モードの選択画面。" width="512" height="676" loading="lazy" decoding="async" /></a><figcaption>選択した同期方向によって、必要な容量と、dosyaのローカルダウンロード保護が適用されるかどうかが決まります。<a href="/screenshots/desktop-sync-modes-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

大きなフォルダーに関する確認が必要な場合は、その確認後にペアが始まります。同期先ワークスペースには、予定されたアップロードに十分なクラウドの空き容量が表示されています。アップロード専用では、ローカルの空き容量保護は意図的に行われません。

保護は、予定されたダウンロード全体またはプルのスナップショットに対し、書き込み前に1回実行されます。一部のネットワークドライブなどで`statfs`を使えない場合、dosyaは試行を許可するため、別途ディスクを監視する必要があります。

## 関連ガイド

- [同期モードを選ぶ](/desktop/sync-modes)
- [同期フォルダーを設定する](/desktop/sync-folder)
