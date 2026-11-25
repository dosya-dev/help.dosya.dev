---
{
  "articleId": "hc-desktop-system-tray",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaのシステムトレイを使う",
  "summary": "dosyaのトレイですべての同期ペアを確認し、一時停止、再開、同期、フォルダー、アップロード、ウィンドウの操作を行い、アプリで結果を確認します。",
  "category": "desktop",
  "articleSlug": "desktop-system-tray",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/desktop/src/main/tray.ts、apps/desktop/src/main/sync-status-summary.tsとそのテストをローカルでコードを確認しました。本番ビルドでトレイ操作の再確認は行っていません。",
  "related": [
    "hc-desktop-install",
    "hc-desktop-sync-issues"
  ],
  "keywords": [
    "デスクトップ システムトレイ",
    "デスクトップアプリ ライフサイクル",
    "dosya ヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "87524cc9f0a510a2cd0330c764ae97f591cb83a1a290fe5bad7e01393fea5921"
}
---
dosyaのトレイまたはメニューバーのアイコンには、設定済みのすべての同期ペアの概要が表示されます。エンジン全体と個々のフォルダーをすばやく操作できますが、使用中のワークスペースやデスクトップセッションを選択するものではありません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" alt="dosyaのトレイの4段階の手順図。全体の概要を読み、ペアのラベルと状態を照合し、同期操作を実行して、アプリで状態を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>トレイの概要とペアのラベルを使って目的の同期操作を実行し、同期ページで同じ状態を確認します。<a class="workflow-map-full" href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-system-tray-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

Windowsの通知領域、macOSのメニューバー、またはLinuxデスクトップ環境のトレイでdosyaアイコンを探してください。クリックするとメインウィンドウが開きます。Windowsではダブルクリックにも対応しています。

## 手順

1. トレイメニューを開き、操作する前に無効表示の**同期：{summary}**行を確認します。
2. 各**workspaceName/remoteFolderName - {status}**項目を確認し、対応が必要なペアを特定します。
3. エンジンに対して**同期を一時停止**または**同期を再開**を選択するか、**今すぐすべて同期**を選択して即時の同期処理を要求します。
4. 対応付けられたローカルパスを開くには**同期フォルダーを開く**を使用します。または**ファイルをアップロード…**を選択してアプリの**アップロード**画面を開き、ファイルを選択します。
5. **「dosya」を開く**を選択するかトレイアイコンをクリックして、メインウィンドウを前面に表示します。
6. アプリで**同期**を開き、同じペアの状態、処理できなかったファイルの件数、または再開された動作を確認します。

<figure class="help-screenshot"><a href="/screenshots/desktop-workspace-2026-10-10.webp"><img src="/screenshots/desktop-workspace-2026-10-10.webp" alt="「dosyaのシステムトレイを使う」の参考画面。使用中のワークスペースとデスクトップナビゲーションを表示したdosyaデスクトップアプリ。" width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>「dosyaのシステムトレイを使う」の参考画面。使用中のワークスペースとデスクトップナビゲーションを表示したdosyaデスクトップアプリ。<a href="/screenshots/desktop-workspace-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

ペアのラベルには**同期済み**、**同期中…**、**一時停止中**、**エラー**、**待機中**、**オフライン**、**要確認**、**権限が必要**があります。全体の概要には、メンテナンスによる一時停止、エラー、オフラインのペア、対応が必要なフォルダー、同期中のファイル、未同期のファイル、一時停止中のペア、または**すべて同期済み**が表示されます。ツールチップは`dosya - {summary}`の形式です。

メニューの再構築は1秒に最大1回に制限されるため、急速に変化する件数は同期ページより一時的に遅れることがあります。**「dosya」を終了**はクライアントを停止します。ウィンドウを閉じる、または非表示にする操作とは異なります。

## 期待される結果

要求したトレイ操作が目的のペアまたはエンジン全体に反映され、更新後のメインの同期ページでも同じ状態を確認できます。

トレイの件数が同期画面と一時的に異なる場合は、1秒以上待ってからメニューを開き直してください。状態変更に伴う再構築は1秒に1回に制限され、予定された再構築では最新の状態が使用されます。

## 関連ガイド

- [デスクトップアプリをインストールする](/desktop/install-and-sign-in)
- [デスクトップの同期を診断する](/desktop/sync-issues)
