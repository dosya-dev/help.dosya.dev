---
{
  "articleId": "hc-desktop-sync-conflict-loop",
  "locale": "ja",
  "revision": 1,
  "title": "繰り返されるデスクトップ同期の競合を止める",
  "summary": "編集を一時停止し、競合コピーを比較して採用する内容を選び、安定して同期されることを確認します。",
  "category": "desktop",
  "articleSlug": "desktop-sync-conflict-loop",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/desktop/src/renderer/pages/SyncPage.tsx、apps/desktop/src/main/sync/index.ts、apps/desktop/src/main/sync/deletion-guard.ts、apps/desktop/src/main/sync/conflict-name.ts、apps/desktop/src/main/sync/conflict-name.test.ts、apps/desktop/src/main/sync/upload-metadata.tsを照合してローカルで確認しました。本番ファイルの競合解決や削除は行っていません。",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "デスクトップ同期 競合 繰り返し",
    "デスクトップ同期 失敗の詳細",
    "dosyaヘルプ",
    "デスクトップ クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "31a2a432e33d43034ce0ea1c0e8939eda8970807ffd39f02287c867e36e68784"
}
---
別のエディターやデバイスが同じパスを変更し続けると、競合が繰り返されることがあります。まず新たな書き込みを止め、元のリモートバージョンと日時付きのローカル競合コピーのどちらを使うか決めてください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" alt="4つのパネルに、競合する書き込み元の停止、両バージョンの比較、リモートを保持する際にまずゴミ箱への移動を試み、拒否された場合に完全削除する動作の確認、再び競合させずに再開する手順が表示されています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>内容を選ぶ前にすべての書き込み元を止めてください。リモートを保持する操作は、OSのゴミ箱への移動が拒否された場合、元に戻せない可能性があります。<a class="workflow-map-full" href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-conflict-loop-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**始める前に**

- そのパスを変更するすべてのデバイスやエディターを特定し、未保存の作業を保存してください。
- 競合の解決によって、リモートバージョンへの上書き、ローカルファイルの削除、別のコピーの作成が行われることがあります。**リモートを保持**は最初にOSのゴミ箱への移動を試み、拒否された場合はローカルファイルを完全に削除します。

## 手順

1. **同期 → 概要**を開き、対象のペアを探して**一時停止**を選択します。解決する前に、他のデバイスで同じパスの編集を止めてください。
2. **問題**を開きます。標準の**両方のコピーを保持**では、dosyaは多くの場合、自動的に解決し、**両方のバージョンを表示**を含む競合コピーの通知を表示します。
3. **両方のバージョンを表示**を選択し、元のパスと`name (conflict copy YYYY-MM-DD HH-MM-SS from Device).ext`を比較します。番号付きの接尾辞により、同じ秒に作られたコピー同士の上書きを防ぎます。
4. 未解決のカードでは、ローカルの内容でリモートバージョンを置き換える場合にのみ**ローカルを保持**を使います。この明示的な選択では、元の競合の原因となった古いバージョンの保護を使わずにアップロードします。
5. クラウドコピーを採用する場合にのみ**リモートを保持**を選択します。dosyaは追跡中のローカルファイルをOSのゴミ箱に移動しようとし、拒否された場合は完全に削除します。その後、ローカルインデックスの行を削除し、直ちにポーリングを開始します。ローカルの別バージョンの名前を変更してアップロードするには**両方を保持**を選択します。
6. 必要な内容が安全に存在することを確認してから不要な重複を削除し、書き込み元を1つにしてペアを再開します。次のサイクルで新しい競合コピーの通知や未解決カードが再び現れないことを確認してください。

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-issues-verified-2026-10-11.webp" alt="競合コピーの通知と未解決の競合カードに使用可能な操作が表示されているデスクトップの同期の問題画面。" width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>問題画面で、自動的に保持された両ファイルと、選択を待っている競合を区別してください。<a href="/screenshots/desktop-sync-issues-verified-2026-10-11.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

そのパスの内容が選択した内容に揃うか、名前の異なる両バージョンが意図的に並んで残ります。**リモートを保持**が成功すると、破棄されたローカルバージョンはOSのゴミ箱に残るか、ゴミ箱を使えない場合は完全に削除されます。解決に失敗すると競合カードが再表示されます。

コピーが増え続ける場合は、もう一度一時停止して残っている書き込み元を探してください。競合コピーが繰り返し作成される場合は、差異が生じ続けていることを示します。最新に見えるファイルを次々に削除しないでください。

## 関連ガイド

- [同期の問題を診断する](/desktop/sync-issues)
- [競合を解決する](/desktop/sync-conflicts)
