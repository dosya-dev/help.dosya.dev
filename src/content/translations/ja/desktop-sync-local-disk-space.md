---
{
  "articleId": "hc-desktop-sync-local-disk-space",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップ同期のディスク空き容量不足から復旧する",
  "summary": "空き容量不足で止まったダウンロードについて、必要な容量とdosyaの256 MiBの余裕を確保し、再試行してローカルのファイルを確認します。",
  "category": "desktop",
  "articleSlug": "desktop-sync-local-disk-space",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/desktop/src/main/sync/index.ts、apps/desktop/src/main/sync/remote-client.ts、apps/desktop/src/renderer/pages/SyncPage.tsxのソースをローカルで確認しました。本番環境での空き容量不足からの復旧は再検証していません。",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "デスクトップ同期 ディスク空き容量",
    "デスクトップ同期 失敗の詳細",
    "dosyaヘルプ",
    "デスクトップ クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "9bc1c8383f32bd0a156f5e470c9a16706a07f423cfe93f73e3704df6b0caab28"
}
---
dosyaはダウンロード前に空き容量を確認します。保存先のボリュームにはダウンロードするデータに加えて256 MiBの余裕が必要です。一括処理では、開始前にすべてのダウンロードに必要な合計容量を確保する必要があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" alt="空き容量不足からの復旧を示す4段階の手順図。必要容量を記録し、ペアを一時停止して、データを削除するか別のボリュームに移動し、ダウンロードしたファイルを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>表示される必要容量にはdosyaの256 MiBの余裕が含まれます。保存先ボリュームからデータを削除するか別のボリュームに移動してから、ダウンロードを確認してください。<a class="workflow-map-full" href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-disk-space-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

**同期**で対象のペアまたはファイルを探してください。事前チェックのメッセージは**ディスクのスペースが不足しています。空き容量は{freeMB} MB、必要な容量は約{needMB} MBです。同期を続けるには空き容量を増やしてください。**です。このチェックはダウンロードに適用されます。アップロードのみの操作ではローカルの保存先コピーは不要です。

ダウンロードでは、名前が`.dosya-sync-tmp`で終わる保存先に隣接する一時ファイルに再開可能なデータを書き込み、`.meta`のサイドカーファイルを作成します。完了後、ファイル名を変更して所定の場所に配置します。dosyaはペアの開始時に放置された一時項目を削除しますが、最終ファイルと一時処理のための容量は同じ保存先ボリュームに必要です。

## 手順

1. デスクトップのエラーに表示された同期パス、ダウンロードサイズ、空き容量とおおよその必要容量をメガバイト単位で記録してください。
2. 容量を空ける間にクラウド側の変更によるダウンロードが増えないよう、対象のペアを一時停止してください。
3. 保存先ボリュームから不要なデータを削除するか別のボリュームに移動し、表示された必要容量以上を確保してください。この容量にはdosyaの256 MiBの余裕が含まれます。
4. ボリュームを拡張できない場合は、ペアの**外す**を選び、より小さいクラウドフォルダーを選ぶか除外条件を増やして、新しいペアを追加してください。ペアを外してもローカルとクラウドのファイルは消えません。
5. ペアを再開し、1回の**再試行**操作で記録されたすべてのエラーを再試行してください。失敗したファイルのリストが残っていない場合は**今すぐ同期**を使ってください。
6. 最終的なローカルパスのファイルが開けること、クラウドのファイルとサイズが一致すること、一時データだけの状態でなくなったことを確認してください。

一部のネットワークファイルシステムでは、OSが空き容量をバイト単位で報告できません。その場合、dosyaは事前の空き容量チェックを省略しますが、後で書き込みに失敗し、ファイルシステムのメッセージが表示されることがあります。

## 期待される結果

保存先に十分な作業容量が確保されると、ダウンロードが完了します。一時的なダウンロード状態が解消され、表示されたファイルが通常どおり開き、空き容量不足の問題が消えます。

一括処理中に再び容量が不足した場合は、ペアを一時停止し、最低必要量より多くの空き容量を確保してください。容量を確保せずにエラーを繰り返し消去すると、残りのダウンロードが止まったままになることがあります。

## 関連ガイド

- [同期の問題を診断する](/desktop/sync-issues)
- [競合を解決する](/desktop/sync-conflicts)
