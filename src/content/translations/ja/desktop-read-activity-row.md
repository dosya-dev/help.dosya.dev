---
{
  "articleId": "hc-desktop-read-activity-row",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップ同期のアクティビティ行を読み取る",
  "summary": "デスクトップの同期アクティビティのタイムスタンプ、ペア名、元のメッセージ、経過時間と、別画面の転送進捗を確認します。",
  "category": "desktop",
  "articleSlug": "desktop-read-activity-row",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/desktop/src/renderer/pages/SyncPage.tsx、apps/desktop/src/main/sync/index.ts、apps/desktop/src/main/sync/types.tsと照合してローカルで確認しました。本番環境の同期ログや顧客のワークスペースデータは閲覧していません。",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "デスクトップ同期アクティビティ行の確認",
    "デスクトップの診断と復旧の詳細",
    "dosyaヘルプ",
    "デスクトップのクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "4a0dd593a887fb07377f05d01e21ca11e99237924715bd18b0980ca7fccb5587"
}
---
**同期 → アクティビティ**の各行はタイムスタンプ付きのエンジンメッセージであり、構造化された転送の受領記録ではありません。転送中はファイルの方向、バイト単位の進捗、割合、完了予定時間が別途**概要**に表示されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" alt="4つのパネルに、Activityの空の状態、ローカルログのタイムスタンプ、リモートフォルダーまたはペアIDの列、Overviewの詳細な転送情報が示されています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ログの時刻とペアの識別には**アクティビティ**を確認してください。方向、バイト数、速度、完了予定時間を確認するには**概要**を使います。<a class="workflow-map-full" href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-read-activity-row-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**始める前に**

- **同期**を開き、対象のペアまたはリモートフォルダーを確認してください。
- **アクティビティ**には全体の最近のログ一覧が表示されます。ワークスペースを切り替えても、表示中のすべての行が選択したワークスペースに属するとは限りません。

## 手順

1. **アクティビティ**を選択してください。項目がない場合、ページに**同期アクティビティはまだありません**と**同期を開始すると、ここにアクティビティが表示されます。**が表示されます。
2. 最初の列は時、分、秒を含むローカル時刻です。エンジンがメッセージを追加した時刻を示し、サーバー側の完了記録ではありません。
3. 2列目はリモートフォルダー名です。現在のペア一覧でログのペアIDを解決できない場合、dosyaは代わりにIDの先頭8文字を表示します。
4. 残りのテキストはエンジンからの元のメッセージです。記載どおりに読み取ってください。行に方向、進捗、最終状態の独立したフィールドはありません。
5. 同期中のペアはログ上部のライブヘッダーで確認してください。リモートフォルダー、`statusText`または**同期中…**、1秒ごとに更新される経過時間が表示されます。
6. **概要**に切り替えると、転送中のアップロード／ダウンロードアイコン、ファイル名、転送バイト数、ファイル数、割合、速度情報、完了予定時間を確認できます。転送中の行は最大5件表示され、その後に**+N件を転送中…**の行が表示されます。

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="タイムスタンプ、フォルダー識別子、メッセージの列があるデスクトップ同期のActivity画面。" width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>各ログ行は時刻、ペアのラベル、エンジンメッセージで構成され、転送の指標は別の場所に表示されます。<a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

存在しないフィールドを推測せず、時刻と元のメッセージをペアに結び付けて読み取れます。エンジンは最大200件のログを保持し、各状態応答では最新の50件が表示されます。

進捗が止まっているように見える場合は、報告する前にライブヘッダーと**概要**の状態を比較してください。長い処理中は**アクティビティ**に新しい表示がなくても、1秒ごとに更新される経過時間でペアが動作中と確認できます。

## 関連ガイド

- [デスクトップ同期の問題を解決する](/desktop/sync-issues)
- [デスクトップの問題を報告する](/desktop/desktop-problem-report)
