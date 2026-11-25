---
{
  "articleId": "hc-desktop-sync-reconnect",
  "locale": "ja",
  "revision": 1,
  "title": "スリープやネットワークの変更後に同期を再接続する",
  "summary": "Wi-Fi、スリープ、プロキシ、セッションによる中断後にデスクトップ同期を復旧します。自動再試行のタイミングを把握し、両端で再開したファイルを確認します。",
  "category": "desktop",
  "articleSlug": "desktop-sync-reconnect",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14に`apps/desktop/src/main/sync/network-errors.ts`、`remote-client.ts`、`index.ts`、`remote-poller.ts`、Sync Overviewの操作を通じて再接続の状態を確認しました。本番環境での復旧は実行していません。",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "デスクトップ同期の再接続",
    "デスクトップ同期の詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "894c2dfbab5522d377e3c6bf959ad40f3e3c53995f28204ad5620076e070f380"
}
---
dosyaがサービスに接続できない場合、対象のペアを**オフライン**として待機させ、接続が戻ると再開します。実際のメッセージは**現在「dosya.dev」に接続できません。接続が戻ると同期が自動的に再開されます。**です。ネットワークを復旧する間、アプリを起動したままにしてください。

<figure class="help-screenshot">
  <a class="workflow-map-link" href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14-dark.webp">
    <picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" alt="接続を復旧し、自動の復旧確認を待って、再開した同期アクティビティを確認する再接続の手順図です。" width="1200" height="675" loading="lazy" decoding="async" /></picture>
  </a>
  <figcaption>まず接続自体を復旧し、別のサイクルを強制する前に待機中のペアの復旧確認と再開を待ちます。<a class="workflow-map-full" href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-reconnect-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

## はじめる前に

- 対象のローカルフォルダーまたは外部ドライブが引き続きマウントされていることを確認してください。ネットワークの復旧では、見つからないローカルパスは修復できません。
- 再起動する前に、行のステータスとエラーのツールチップ全体を控えてください。**オフライン**、**待機中**、**権限が必要**、**要確認**、**エラー**にはそれぞれ異なる対応が必要です。
- 復旧中は、途中までのローカルファイルとdosyaの一時データをそのまま残してください。削除すると、ダウンロードの再開に必要な状態が失われる場合があります。
- 再接続後もワークスペースとファイルの権限は適用されます。認証済みのメンバーでもアクセス権限が不足している場合は、Wi-Fiの復旧だけでは解決しません。

## 手順

1. **同期 → 概要**を開き、クラウドフォルダーとローカルパスからペアを特定します。ステータス自体を読み込めない場合、ページに**同期のステータスを読み取れませんでした。**と**「dosya」は同期エンジンにアクセスできませんでした。「dosya」を再起動してみてください。**が表示されます。再起動する前に**再試行**を選択します。
2. Wi-Fi、Ethernet、VPNまたはプロキシへの接続を復旧します。通常のdosyaワークスペース画面を開き、サービスに接続できることを確認します。代わりのペアは作成しないでください。
3. デスクトップのプロセスを起動したままにします。ネットワークリクエストで再試行可能な障害が発生すると、約**1秒、3秒、8秒**の間隔で再試行します。待機中のオフラインペアはエンジンの**30秒**ごとの復旧サイクルで確認されます。
4. ブラウザの`online`イベントまたはコンピューターの復帰時には、直ちに復旧処理が要求され、キャッシュされたプロキシの判定が消去されます。それ以外の場合、変更されたプロキシ経路は再計算まで最大**60秒**キャッシュに残ることがあります。
5. アクティビティで**Connection restored - resuming sync**を確認します。モードに応じて復旧時に監視とポーリングが再開し、新しいスキャンが実行される場合があります。進行中のサイクルが停止した場合、30秒を超えて進捗がないと初めて**Still working:**の記録対象になります。確認は次の30秒ごとの復旧タイミングで行われるため、通常は最後の進捗から約30〜60秒後に表示されます。
6. 新しい処理を開始したい場合は、接続が正常になってから行の**今すぐ同期**を選択します。設定済みのペアの実行状態が失われた場合も、この操作で再起動が試みられます。
7. 対象ファイルを1件、保存場所で確認します。再開可能なダウンロードは`.dosya-sync-tmp`ファイルと検証情報を使い、マルチパートアップロードは未完了のパートから続行できます。最終的なファイル名はダウンロード完了後に確定されて初めて表示されます。

<figure class="help-screenshot">
  <a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="接続の中断後に復旧を確認するため、最近のフォルダー操作を表示したdosyaデスクトップのSync Activity画面です。" width="1100" height="800" loading="lazy" decoding="async" /></a>
  <figcaption>接続の復旧とその後の転送の記録を対象フォルダーと照合し、保存場所のコピーを確認します。<a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption>
</figure>

## 期待される結果

サーバーの復旧確認が成功するとオフラインの警告が消え、ペアの処理が再開し、待機中の対象となる変更がモードに従って続行されます。中断前に完了したファイルは完了したままで、再開時にペアを作り直す必要はありません。

スリープ時の一時停止は一過性のため、対応する復帰時に再開し、手動の全体一時停止としては保存されません。意図的な**同期を一時停止**または**すべて一時停止**は異なり、ユーザーによる再開が必要です。時間指定の一時停止はアプリを再起動しても30分、1時間、4時間、8時間の期限を維持します。

## トラブルシューティング

**セッションの有効期限が切れました。もう一度サインインしてください。**と表示される場合は、再度サインインしてください。セッションが更新されると直ちに復旧確認が始まります。バックグラウンドのループもセッション期限切れのペアを30秒ごとに確認します。ネットワークの再接続だけでは認証は更新されません。

**待機中**と表示される場合は、表示された回数制限の待ち時間を守ってください。エンジンはサーバーの再試行間隔に1秒を加えて復旧を予約します。**今すぐ同期**を繰り返し選択しても短縮されません。

**macOSで再び権限が必要と表示される場合。** **フォルダーを再選択**を選択し、同じローカルフォルダーを選んでください。これはサンドボックスのブックマークの問題で、ネットワーク障害ではありません。

**オフラインにならずに接続が変わった場合。** VPNや企業のプロキシを切り替えても、アプリのオンラインイベントが発生しない場合があります。プロキシのキャッシュが切れる60秒を待つか、経路が更新されない場合はdosyaを再起動してください。

**復旧後もエラーが残る場合。** **N件のファイルが未同期**を展開し、各原因を解決してから、その一覧の**再試行**を選択してください。接続が復旧して転送が再開しても、ロック、ストレージ上限、ファイルシステムの権限によってファイルが停止したままになる場合があります。

## 関連ガイド

- [デスクトップ同期を診断する](/desktop/sync-issues)
- [同期モードを選ぶ](/desktop/sync-modes)
