---
{
  "articleId": "hc-desktop-sync-offline",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップ同期のオフライン状態を理解する",
  "summary": "オフライン状態、30秒ごとの復旧確認、再接続後に既存の同期ペアが再開したことを示すアクティビティの記録について説明します。",
  "category": "desktop",
  "articleSlug": "desktop-sync-offline",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/desktop/src/main/sync/network-errors.ts、apps/desktop/src/main/sync/index.ts、apps/desktop/src/main/tray.ts、apps/desktop/src/main/sync-status-summary.tsのソースをローカルで確認しました。本番環境で障害は発生させていません。",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "デスクトップ同期 オフライン",
    "デスクトップ同期 詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "a5fdeed2190ea38e44997286902711a47e64fb85632089d84a9689a82ea04949"
}
---
**オフライン**は、デスクトップの同期エンジンが現在dosyaに接続できないことを示します。ペアは保持され、ローカルファイルもそのまま残ります。新たに設定し直す必要はなく、クライアントが使用可能なセッションを再確認します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" alt="デスクトップ同期のオフライン状態に対処する4段階の手順図。状態とアクティビティのメッセージを確認し、接続を復旧して、復旧確認を待ち、作業の再開を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>既存の同期ペアの接続を復旧し、作り直さずに自動復旧したことをアクティビティとファイルの結果で確認してください。<a class="workflow-map-full" href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-offline-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

**同期**を開き、ワークスペース、クラウドフォルダー、ローカルルートから対象のペアを特定してください。メッセージとして**現在「dosya.dev」に接続できません。接続が戻ると同期が自動的に再開されます。**と表示される場合があります。トレイの概要には、すべてのペアが切断されている場合は**オフライン**、一部だけの場合は**N offline**と表示されます。

## 手順

1. ペア名、現在の**オフライン**の状態、**アクティビティ**の最新の項目を記録してください。
2. デバイスがインターネットに接続でき、ファイアウォール、VPN、キャプティブポータル、プロキシがdosyaを遮断していないことを確認してください。
3. 同期ペアの削除、フォルダーの変更、同じローカル作業の複製をせずに、デスクトップの接続を復旧してください。
4. dosyaをオンラインにするかデバイスをスリープから復帰させると、すぐに同期の確認が要求されます。それ以外の場合は定期的な復旧確認まで最大30秒待ってください。
5. ワークスペースのリージョンへの確認が成功し、デスクトップ同期が通常のスキャンとポーリングのサイクルに戻るまで待ってください。
6. 同期待ちと分かっている変更が反対側に届き、ペアの現在の状態が復旧したことを確認してください。以前の接続喪失の項目は履歴として**アクティビティ**に残ります。

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="「デスクトップ同期のオフライン状態を理解する」の参考画像。転送と接続の状態を示す、確認済みのdosyaデスクトップ同期のActivity画面。" width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>「デスクトップ同期のオフライン状態を理解する」の参考画像。転送と接続の状態を示す、確認済みのdosyaデスクトップ同期のActivity画面。<a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

この状態への移行を示すアクティビティの記録は**Lost the connection to dosya.dev - sync will resume by itself when it is back**です。復旧時は**同期済み**の前に待機中や同期中の状態を経る場合があるため、表示がOfflineからSyncedへ直接変わるとは限りません。

## 期待される結果

既存のペアが再接続され、待機中または新たに検出された処理が再開します。フォルダーの対応関係は作り直されず、同期待ちだった変更が反対側に届いたことを確認できます。

ユーザーによる一時停止、回数制限、権限によるブロック、確認待ちのペアは、Offlineに置き換わらずその状態を維持します。接続に問題がない場合は、表示された状態に対処してください。

## 関連ガイド

- [同期を診断する](/desktop/sync-issues)
- [同期モードを選ぶ](/desktop/sync-modes)
