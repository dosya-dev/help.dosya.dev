---
{
  "articleId": "hc-desktop-prepare-safe-problem-report",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップの問題報告を安全に準備する",
  "summary": "スクリーンショットや診断情報、最近のログに含まれるファイル名、本文の長さ、機密データの公開に注意して、dosyaデスクトップの問題報告を準備します。",
  "category": "desktop",
  "articleSlug": "desktop-prepare-safe-problem-report",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/desktop/src/renderer/components/ReportProblemDialog.tsx、apps/desktop/src/renderer/components/ReportProblemDialog.test.tsx、apps/desktop/src/renderer/lib/bug-report.ts、apps/desktop/src/main/bug-report.ts、apps/desktop/src/main/bug-report.test.tsを使ってローカルで確認しました。本番のサポートエンドポイントにチケットは送信していません。",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "デスクトップの問題報告を安全に準備",
    "デスクトップの診断と復旧の詳細",
    "dosyaヘルプ",
    "デスクトップのクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "f647628b48405173cbc82b3da66fa733510615be015beb6359a4174fda150ef8"
}
---
デスクトップの問題報告フォームは認証済みのサポートチケットを送信します。スクリーンショットと診断情報は初期状態で有効です。最近のログには同期フォルダーのファイル名が含まれる可能性があるため、明示的に選択した場合のみ添付されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" alt="4つのパネルに、Report a bugを開く操作、再現できる説明の記入、有効なDiagnosticsの確認、ファイル名を含む最近のログを添付するかの判断が示されています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>再現可能な問題を説明し、アカウントに紐付くサポートチケットを送信する前に各情報を確認してください。<a class="workflow-map-full" href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-prepare-safe-problem-report-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**始める前に**

- 先にサインインしてください。サインインしていない場合は、サインインして**ヘルプ → 問題を報告…**を開き直すようダイアログに表示されます。
- スクリーンショットは送信時に撮影され、プレビューはありません。送信前に、画面に表示されている内容が共有しても安全な状態にしてください。

## 手順

1. **ヘルプ → 問題を報告…**を開くか、`Cmd/Ctrl+Shift+B`を押してください。ダイアログのタイトルは**バグを報告**で、アカウントに紐付くサポートチケットが作成されます。
2. **何が起きましたか？どのような結果を期待していましたか？**に、再現に必要な最小限の手順、期待した動作、実際の動作、おおよその時刻を入力してください。空欄の場合、**報告を送信**は無効のままです。
3. 初期状態で有効な**このウィンドウのスクリーンショットを添付**を確認してください。送信前に無関係な名前や内容を隠してください。画像は**報告を送信**を押した後に撮影されます。
4. 有効な**診断情報**の各行を確認してください。値がある場合は**アプリ**、**システム**、**ワークスペース**、**ページ**、**エラーの参照情報**、**エラー**、**同期**が表示されます。この情報が不要な場合は**含める**のチェックを外してください。
5. サポートに必要な場合を除き、**最近のログを含める（ログの行数：200）**はオフのままにしてください。ログの末尾から最大64 KiBが読み取られ、その中に同期したファイル名が含まれることがあります。
6. **報告を送信**を選択してください。入力したテキストと任意のログを合わせて9,500文字までです。スクリーンショットが4,500,000バイトを超える場合や撮影できなかった場合は画像が省かれ、チケットは送信されます。

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="安全な問題報告に必要な時刻とエラーの情報だけを集めるためのデスクトップ同期アクティビティ画面。" width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>報告フォームを開く前に最小限の再現手順と関連する時刻を集め、無関係なファイルの詳細は含めないでください。<a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

送信に成功すると**報告を送信しました**が表示され、返信先がアカウントのメールアドレスであることが示されます。チケットIDがある場合は先頭8文字も表示されます。**スクリーンショットを省略しました**には撮影できなかったか、画像が大きすぎたかが示されます。

**報告を送信できませんでした。**の場合はダイアログを開いたまま、返された説明を確認し、後でもう一度お試しください。診断情報では一般的なホームパスが伏せられますが、このフィルターですべての秘密情報がテキスト、スクリーンショット、ログから除去される保証はありません。

## 関連ガイド

- [デスクトップ同期の問題を解決する](/desktop/sync-issues)
- [デスクトップの問題を報告する](/desktop/desktop-problem-report)
