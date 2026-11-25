---
{
  "articleId": "hc-desktop-inspect-issue-details",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップの同期の問題を安全に調べる",
  "summary": "内容や認証情報を公開せずに、デスクトップの同期ペアのエラー、macOSの権限喪失、競合通知、ファイルごとの失敗記録を確認します。",
  "category": "desktop",
  "articleSlug": "desktop-inspect-issue-details",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/desktop/src/renderer/pages/SyncPage.tsx、apps/desktop/src/main/sync/status-assembly.ts、apps/desktop/src/main/sync/status-assembly.test.ts、apps/desktop/src/renderer/lib/report-problem-store.tsと照合してローカルで確認しました。本番環境の同期ペアの再試行やクリアは行っていません。",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "デスクトップの問題の詳細を確認",
    "デスクトップの診断と復旧の詳細",
    "dosyaヘルプ",
    "デスクトップのクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "db8ef50c9ffc811e28669ff85c6dc4fd48c6544229b2d9e5cbfc0c8f54d47f24"
}
---
デスクトップ同期の情報は2か所で確認できます。**問題**にはペア単位のエラー、権限の喪失、通知、未解決の競合が表示されます。**概要**では**N件のファイルが未同期**のバッジからファイルごとのエラー一覧を展開できます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" alt="4つのパネルで、Issuesのペアカードの確認、macOSフォルダーの再選択、未同期ファイルの展開、原因を修正してからの再試行を示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>エラーの表示箇所と再試行ラベルを確認してください。ペアカード、権限の復旧、ファイル一覧では操作が異なります。<a class="workflow-map-full" href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-inspect-issue-details-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**始める前に**

- 同期ペアが属するワークスペースを選び、**同期**を開いてください。
- ファイルの内容や認証情報をコピーしないでください。パスやファイル名自体にも機密情報が含まれる場合があるため、サポートに必要な情報だけを共有してください。

## 手順

1. **問題**を開き、問題のあるリモートフォルダーを探してください。ペアのエラーカードにはフォルダー名、正確なエラーメッセージ、ローカルパス、**再試行**、**レポート**が表示されます。別の詳細パネルはありません。
2. **このフォルダーへの権限がmacOSで再び必要です。**と表示された場合は**フォルダーを再選択**を選択してください。Mac App Store版でこの状態になった場合はサンドボックスの権限を再付与する必要があり、**再試行**は表示されません。
3. 操作する前に重大ではない通知を確認してください。競合コピーの通知には**両方のバージョンを表示**が現れます。監視機能の低下、スキップされたファイル、保留された削除は、通常の再試行では解消できない状態を示します。
4. 行に**N件のファイルが未同期**が表示されたら**概要**に戻り、バッジを展開してください。クライアントに直近200回の試行しか表示されない場合でも、実際の件数が表示されます。
5. 各ファイルのパス、メッセージ、タイムスタンプのツールチップ、**再試行します**または**再試行しません**のラベルを記録してください。これらのラベルは一時的に再試行する項目と、エンジンが自動再試行を停止した項目を区別します。
6. 表示された原因を修正したら、**再試行**でペア内の失敗したすべてのファイルをリセットしてください。永続的な失敗や表示されていない項目も含まれます。**クリア**はエラー一覧をクリアするだけで、後のスキャンでこれらのファイルが再試行されることがあります。

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="Issuesと照らし合わせてエラーと発生時刻を確認する、デスクトップの同期アクティビティと状態の画面。" width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>選択したペアの正確なエラーと前後の同期アクティビティを照合し、ファイルの機密データをレポートに含めないでください。<a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

これらの情報を使って、問題がペア全体、失われたmacOSの権限、競合や通知、個々のファイルのどれに関係するかを判断できます。**レポート**を選ぶと、ペアのエラーメッセージがあらかじめ入力された問題報告フォームが開きます。

再試行が成功しても、ファイルが同期されるまで行は一覧に残ります。ペアが**エラー**のままの場合は、権限やストレージの問題だと決めつけず、正確なメッセージを残して報告を送信してください。

## 関連ガイド

- [デスクトップ同期の問題を解決する](/desktop/sync-issues)
- [デスクトップの問題を報告する](/desktop/desktop-problem-report)
