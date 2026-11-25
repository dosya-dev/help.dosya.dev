---
{
  "articleId": "hc-desktop-restart-safely",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップアプリを安全に再起動する",
  "summary": "dosyaを通常の終了手順で終了し、再び開きます。同期状態が保持され、中断した操作が再びキューに入り、受信途中のファイルが削除されます。",
  "category": "desktop",
  "articleSlug": "desktop-restart-safely",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/desktop/src/main/index.ts、apps/desktop/src/main/quit-state.ts、apps/desktop/src/main/sync/index.ts、apps/desktop/src/main/lan-receive.ts、apps/desktop/src/main/vault-save.tsをもとにローカルで確認しました。本番クライアントのプロセスは再起動していません。",
  "related": [
    "hc-desktop-install",
    "hc-desktop-check-updates"
  ],
  "keywords": [
    "デスクトップを安全に再起動",
    "デスクトップアプリのライフサイクル詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "52fc8499bd8b636c3bac2970c1ad74fe391addeaad5d712835b020fd8904ec80"
}
---
ウィンドウを閉じると通常はdosyaがトレイに隠れるため、実際に再起動するには**「dosya」を終了**またはアプリの終了コマンドを使います。この終了方法では、同期エンジンと受信先に限られた終了処理時間が与えられます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" alt="現在の同期状態の記録、Quit dosyaの選択、5秒間の終了処理、再起動後の操作のキューへの再投入を示す4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>明示的な終了操作を行い、終了処理を待ってから、中断された作業が保留に戻ったことを確認してください。<a class="workflow-map-full" href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-restart-safely-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**始める前に**

- 他のエディターでの作業を保存してください。dosyaは他のアプリに属する未保存の変更を保持できません。
- 再起動後の状態と比較できるよう、対象のペアの状態と**N件のファイルが未同期**の件数を記録してください。

## 手順

1. **同期 → 概要**を開き、実行中の転送、ペアの状態、ファイルエラーの件数を記録します。必要に応じて一時停止できますが、エンジンは変更を随時保存するため、一時停止は必須ではありません。
2. トレイまたはメニューバーのメニューを開いて**「dosya」を終了**を選ぶか、OSのアプリ終了コマンドを使います。ウィンドウを閉じただけではプロセスの終了を確認できません。
3. 終了まで最大5秒待ちます。dosyaは監視とポーリングを停止し、フォルダーへのアクセスを解放して、LAN受信とVaultの平文の書き込み先を中断してから、制限時間内の終了処理を完了します。
4. dosyaを再び起動し、セッションが無効になっている場合はサインインします。セッションがないと同期エンジンは起動しません。アカウントを変更すると、別のアカウントにデータが見えるのを防ぐため、古いペアが外されます。
5. **同期 → 概要**に戻ります。停止したプロセスで`running`のまま残ったデータベース操作は起動時に保留に戻り、同期が全体で一時停止されていなければ、有効なペアが再開します。
6. 記録したペアの状態とエラー一覧を確認します。中断したLANまたはVaultの転送先に、完了したように見える不完全なファイルは残らないはずです。まだ転送が必要な元の操作は再試行してください。

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="完全に終了して再起動した後のdosyaデスクトップの概要。セッションと再開した同期の状態を確認します。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>再起動後、アカウント、ワークスペース、ペアの状態、保留中の作業を終了前に記録した内容と比較してください。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 完了後の状態

エンジンは変更をその都度書き込むため、完了した同期の変更は記録されたままです。中断したキュー内の操作は、プロセス終了時の保存に依存せず、保留状態から再開します。

dosyaがトレイに隠れただけの場合は、**「dosya」を終了**をもう一度選択してください。OSで強制終了すると通常の5秒間の終了処理が行われないことがありますが、次回起動時には実行中のまま残ったデータベース操作が再びキューに入ります。

## 関連ガイド

- [デスクトップアプリをインストールしてサインインする](/desktop/install-and-sign-in)
- [デスクトップの更新を確認する](/desktop/desktop-check-updates)
