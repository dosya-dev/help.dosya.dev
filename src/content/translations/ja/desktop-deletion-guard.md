---
{
  "articleId": "hc-desktop-deletion-guard",
  "locale": "ja",
  "revision": 1,
  "title": "予期しない一括削除を防ぐ",
  "summary": "一時停止された一括削除を確認し、クラウドのコピーを残すかゴミ箱に移動するかを選びます。デスクトップ同期での権限やネットワークの問題から安全に復旧します。",
  "category": "desktop",
  "articleSlug": "desktop-deletion-guard",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/desktop/src/main/sync/deletion-guard.ts、apps/desktop/src/main/sync/index.ts、apps/desktop/src/renderer/pages/SyncPage.tsx、apps/desktop/src/main/sync/sync-engine-refusals.test.tsに照らしてローカルで検証しました。本番環境の動作はテストしておらず、本番操作も行っていません。",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-modes"
  ],
  "keywords": [
    "デスクトップ削除ガード",
    "デスクトップの高度な同期",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "5fe7a7f47de6cf6a317c7a7d011705131ce5896bd56e44abc101e49ce06f211b"
}
---
dosyaは、ローカルでファイルが見つからなくなった原因が意図的な削除よりも、読み取れないフォルダーや接続が切れたフォルダーにあると思われる場合、同期ペアを一時停止します。ガードが作動するのは、ペアが10件を超えるファイルを追跡し、1回の監視バッチで5件を超え、かつ追跡対象全体の半数を超えるファイルが削除される場合だけです。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" alt="ローカルで見つからないツリーと、クラウドのコピーを残すかクラウドからも削除するかの選択肢を比較するデスクトップ同期の削除ガード。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>クラウドのコピーをどうするか決める前に、表示された同期ペアとサンプルパスを確認してください。<a class="workflow-map-full" href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-light-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/desktop-deletion-guard-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- 判断する前に、外付けドライブを再接続するか、ネットワークボリュームを再マウントするか、移動したローカルフォルダーを元に戻してください。
- **同期**を開き、クラウドフォルダー名とローカルパスの両方でペアを特定してください。警告には見つからないパスのサンプルが最大5件と、残りの件数が表示されます。
- ペアが正常になるまで、他のツールが同じローカルツリーを変更しないようにしてください。
- 自分がアップロードした項目の削除には**delete_own_files**、他のメンバーの項目の削除には**delete_any_file**が必要です。両方を含むバッチは一部しか完了しない場合があります。このガードは対応するWindows、macOS、Linuxビルドのデスクトップ同期に含まれ、個別のプラン利用権はありません。

## 手順

1. **「dosya」がこのフォルダーの同期を一時停止しました。_N_件のファイルがローカルから消えています。**で始まる警告を探してください。
2. 表示されたクラウドフォルダー、ローカルパス、サンプル名、合計件数をデバイスと照合してください。ドライブが外れた場合やフォルダーを誤って移動した場合は、先にそのパスを復元してください。
3. ローカルで見つからなくなった原因が意図しない操作によるもの、または不明な場合は、**クラウドのコピーを保持**を選択してください。dosyaはサーバーを変更せずに保留バッチを解除し、監視を再開して全体を再スキャンします。
4. 表示されたすべてのファイルを意図的に削除した場合に限り、**クラウドからも削除**を選択してください。dosyaが保留中のIDを1つのクラウドバッチとして送信する間、ボタンは**削除中…**に変わります。
5. 結果の通知と同期アクティビティを確認してください。削除が完了すると**クラウドから_N_件のファイルを削除しました。**、保持すると**クラウドのコピーを保持しました。**と表示されます。
6. サーバーの処理が一部のみ完了し、要求より削除された項目が少ない場合は、アクティビティ記録で不足分を確認してください。dosyaは成功と誤表示せず、残った行の追跡を続けます。

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="削除の選択後に保護対象のペアが再開したことを確認する、検証済みのデスクトップ同期アクティビティ画面。" width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>選択後、対象のペアが再開し、実際のサーバーの処理結果が記録されたことを確認してください。<a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 各選択肢の影響

**クラウドのコピーを保持**ではサーバーのデータは削除されません。その後の再スキャンでは、残っているクラウドのコピーがペアの同期モードに従って照合されるため、ダウンロードが有効な場合はローカルに戻ることがあります。

**クラウドからも削除**は削除が受け付けられたクラウドファイルをクラウドのゴミ箱に移動します。この操作は共有ストレージを変更し、フォルダーを同期するすべてのデバイスに影響する場合があります。復元できるのはゴミ箱の保持ポリシーによってファイルが残っている間だけです。完全に削除された項目や保持期限が切れた項目はデスクトップのガードから元に戻せません。

確認画面が開いている間、監視は停止し、ペアの状態は**needs-confirmation**になります。ペアごとに保留できる削除バッチは1つだけで、無関係の変更は判断後の全体再スキャンまで待機します。

## トラブルシューティング

- **No delete permission**またはその他の403では、同じ保留状態に戻ります。ワークスペースのオーナーまたは管理者に適切な削除権限を依頼してから、再試行してください。
- **セッションの有効期限が切れました。もう一度サインインしてください。**は、確認前に再度サインインする必要があることを示します。対象ファイルは保留されたままです。
- 回数制限による拒否では、1分後に再試行するよう案内されます。アプリは確認を破棄したり、削除されたと表示したりしません。
- **適用できませんでした。もう一度お試しください。**の場合、ペアは一時停止されたままです。接続を修復し、同期ペアを作り直さずに既存の確認画面を使用してください。
- フォルダーを読み取れないスキャンでは、**今回は_N_件のファイルを削除しませんでした。**と表示され、次の正常なスキャン後にdosyaが再試行すると案内される場合があります。先にパスへのアクセスを修復してください。

## 結果の確認

選択したペアは、保留バッチの保持を選ぶか、バッチが正常に処理されて初めて再開します。保持を選ぶとサーバー上のファイルは残ります。削除を確認すると、サーバーが受け付けたIDだけがゴミ箱に移動します。拒否された場合は保留と追跡記録が残るため、気づかないうちにデータを失うことなく復旧できます。

## 関連ガイド

- [同期を診断する](/desktop/sync-issues)
- [同期モードを選ぶ](/desktop/sync-modes)
