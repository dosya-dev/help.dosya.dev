---
{
  "articleId": "hc-desktop-sync-local-permission",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップ同期のローカル権限エラーを解決する",
  "summary": "macOSのフォルダーへのアクセス許可の喪失と読み取れないファイルを区別し、必要なアクセスを復元して、デスクトップのパスが再び同期できることを確認します。",
  "category": "desktop",
  "articleSlug": "desktop-sync-local-permission",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にapps/desktop/src/main/sync/bookmarks.ts、apps/desktop/src/main/sync/index.ts、apps/desktop/src/renderer/pages/SyncPage.tsxのソースをローカルで確認しました。macOSの権限の復旧は本番環境で再検証していません。",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-sync-conflicts"
  ],
  "keywords": [
    "デスクトップ同期 ローカル権限",
    "デスクトップ同期 失敗の詳細",
    "dosyaヘルプ",
    "デスクトップ クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "e2f5c538ac8bd670a9bf1017e560d3b55c4ec4304c25602e116cc3260c6e2bc8"
}
---
macOSのフォルダー認可の問題と、ロック中または読み取れないファイルでは復旧手順が異なります。OSの権限を変更する前に、ペアの状態と失敗した項目のメッセージを確認してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" alt="ローカルアクセスの復旧を示す4段階の手順図。ペアの権限と失敗したファイルを区別し、フォルダーを再選択してアクセスを許可し、修正後にペア単位で再試行し、結果を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>表示された状態に従ってすべての原因を修正し、ペア単位で再試行してから保存先のファイルを確認してください。<a class="workflow-map-full" href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-sync-local-permission-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

サンドボックス化されたmacOS版では、**権限が必要**と**このフォルダーへの権限がmacOSで再び必要です。**が表示される場合があります。**フォルダーを再選択**でアクセスを許可できます。通常のアクセス失敗は**N files not synced**に表示され、各行にローカルパス、エラー、再試行の状態が記載されます。

対象を使用中の可能性があるエディター、メディアアプリ、バックアップツール、セキュリティスキャナーを閉じてください。具体的なパスとOSによる拒否を特定するまでは、ディスク全体へのアクセスを許可しないでください。

## 手順

1. **同期**を開き、ペアに**権限が必要**と表示されているか、個別のファイルが失敗したファイルのリストに表示されているかを確認してください。
2. **権限が必要**の場合は**フォルダーを再選択**を選び、元のフォルダーを許可してください。移動または名前を変更した場合は新しい場所を許可してください。
3. 読み取れない同期項目については、それを使用中のプロセスを閉じ、OSにサインインしているユーザーのデスクトップでの読み取りまたは書き込み権限を復元してください。
4. ペアを開き直し、転送を続ける前に表示されたローカルルートが意図したパスであることを確認してください。
5. 各行の**再試行します**または**再試行しません**の状態を確認し、記載された原因をすべて修正してから、ペアの**再試行**を1回選択し、記載されたすべてのエラーをリセットして再試行してください。
6. ペアが**権限が必要**の状態を抜けるか、失敗した行が消えることを確認し、保存先のファイルを確認してください。

macOSのブックマークを使う手順以外では、アクセスできないルートが**Sync folder not found: <path>**と表示される場合があります。ペアを作り直す前にドライブがマウントされ、フォルダーが存在することを確認してください。

## 期待される結果

デスクトッププロセスが選択したパスを再び読み書きできるようになります。ペアは元の対応関係で再開し、止まっていた項目が目的の保存先に届きます。

転送経路によってアクセス失敗の分類は異なります。大きなファイルとライブ監視の処理では`permission`または`EPERM`を含むメッセージが永続的なエラーと判定されることがありますが、ほかの経路ではより限定的なアップロードエラーの分類が使われます。行の**再試行します**または**再試行しません**の表示が基準です。修正後、ペア単位の**再試行**は記載された永続的なエラーの行もリセットします。

## 関連ガイド

- [同期の問題を診断する](/desktop/sync-issues)
- [競合を解決する](/desktop/sync-conflicts)
