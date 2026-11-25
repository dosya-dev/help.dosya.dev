---
{
  "articleId": "hc-desktop-collect-system-context",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップのバージョンとシステム情報を集める",
  "summary": "不要な個人情報を添付せずに、dosyaのバージョン、チャンネル、システム、ワークスペース、同期の概要、エラー参照、発生時刻を集めます。",
  "category": "desktop",
  "articleSlug": "desktop-collect-system-context",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/desktop/src/renderer/pages/AboutPage.tsx、apps/desktop/src/renderer/lib/about-info.ts、apps/desktop/src/main/ipc.ts、apps/desktop/src/main/bug-report.ts、apps/desktop/src/renderer/lib/bug-report.tsを使ってローカルで確認しました。本番のサポートサービスにレポートは送信していません。",
  "related": [
    "hc-desktop-sync-issues",
    "hc-desktop-problem-report"
  ],
  "keywords": [
    "デスクトップ システム情報 収集",
    "デスクトップ 診断と復旧の詳細",
    "dosyaヘルプ",
    "デスクトップのクラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "c34f7859a03a546570f173516996a8b320d2abefa9528d447c8a70e042ec7381"
}
---
デスクトップの問題を記録する際は、ファイルの内容をコピーせずにビルドと端末を特定します。**「dosya」について**には再利用できるクライアントの概要があります。問題報告の診断にはOS名とカーネルリリース、ワークスペースID、ページ、取得されたエラーが追加されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" alt="dosyaについての情報の記録、Copy Detailsの使用、インシデントのDiagnosticsの確認、共有前の不要な情報の削除を示す4つのパネル。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>変わりにくいアプリ情報と問題発生時の診断情報を組み合わせ、自動パス置換では削除を保証できないアカウント情報や秘密情報を取り除いてください。<a class="workflow-map-full" href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-light-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/desktop-collect-system-context-help-workflow-2026-10-14-dark.webp">画像を原寸大で開く</a>。</figcaption></figure>

**始める前に**

- 該当するアカウントにサインインしたまま、対象のワークスペースを選択しておいてください。
- データが上書きされるおそれがなければ問題を一度再現し、すぐにローカルの時刻を記録してください。

## 手順

1. **「dosya」について**を開き、`Version`、**チャンネル**、**システム**、**エンジン**を記録してください。**システム**には取得できるOS名、カーネルリリース、アーキテクチャが含まれます。
2. **詳細をコピー**を選択し、ボタンが**コピーしました**に変わるまで待ってください。確認表示は1.5秒間続きます。コピーした情報には、利用可能な場合、アカウントと同期の情報も含まれます。
3. **ヘルプ → 問題を報告…**を開くか、`Cmd/Ctrl+Shift+B`を押してください。まだ送信せず、先に**診断情報**カードを確認してください。
4. 表示される**アプリ**、**システム**、**ワークスペース**、**ページ**、**エラーの参照情報**、**エラー**、**同期**の行を記録してください。診断の**システム**の値には取得できるOS名とカーネルリリースが含まれます。
5. 発生時刻と、問題の直前に行った正確な操作を追加してください。診断には`captured_at`がUnix秒で保存されますが、カードは問題発生時の経緯の記録に代わるものではありません。
6. 必要な情報だけをサポートとの会話にコピーしてください。一般的なホームフォルダーのパスは`<path>`に置き換えられ、各診断文字列は300文字に制限されますが、すべての秘密情報が削除される保証はありません。

<figure class="help-screenshot"><a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp"><img src="/screenshots/desktop-sync-activity-verified-2026-10-11.webp" alt="報告する問題の発生時刻と現在の同期状況を記録するためのデスクトップの同期アクティビティ画面。" width="1100" height="800" loading="lazy" decoding="async" /></a><figcaption>表示された同期状態とローカルの発生時刻を、コピーしたアプリ情報と診断情報の手がかりにしてください。<a href="/screenshots/desktop-sync-activity-verified-2026-10-11.webp">画像を原寸大で開く</a>。</figcaption></figure>

## 結果

記録ではビルドの情報と問題発生時の情報が分かれます。アプリ情報にはインストール済みのクライアントとチャンネル、診断にはOSの詳細、現在のワークスペースID、ルート、同期の概要、取得されたエラーが含まれます。

行が表示されない場合は、内容を推測して記入しないでください。**ワークスペース**には現在のワークスペースが必要です。エラー欄は、対応するエラー情報とともにダイアログが開かれた場合のみ表示されます。

## 関連ガイド

- [デスクトップの同期の問題を解決する](/desktop/sync-issues)
- [デスクトップの問題レポートを作成する](/desktop/desktop-problem-report)
