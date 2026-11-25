---
{
  "articleId": "hc-desktop-office-preview",
  "locale": "ja",
  "revision": 1,
  "title": "デスクトップアプリでOfficeドキュメントをプレビュー",
  "summary": "デスクトップアプリで、サーバーでPDFに変換されたOfficeファイルをプレビューします。元ファイルの50 MiB上限と、変換やネットワークの問題への対処を説明します。",
  "category": "desktop",
  "articleSlug": "desktop-office-preview",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/desktop/src/renderer/components/files/OfficePreview.tsx、apps/desktop/src/renderer/lib/file-type.ts、apps/api/src/pages/api/files/[id]/preview-pdf.ts、apps/api/src/lib/onlyoffice/convert.ts、apps/desktop/tests/e2e/office-preview.spec.tsのローカルソースを確認。形式、50 MiBの上限、3秒の再試行間隔、20回でのタイムアウト、バージョンの扱い、正確な失敗メッセージを確認。本番環境の動作は再検証していません。",
  "related": [
    "hc-desktop-install",
    "hc-preview-files"
  ],
  "keywords": [
    "デスクトップ Officeプレビュー",
    "デスクトップ ファイルビューアー",
    "dosyaヘルプ",
    "デスクトップ クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "7fdcd5371b128691fc7b5cc81f968b257ba8c24d4bcf615a9bbc45161ec08a58"
}
---
デスクトップアプリはサーバーにPDFへの変換を要求し、返されたPDFを埋め込みの読み取り専用ビューアーに表示します。ドキュメントは端末だけで変換されるわけではなく、プレビューによって元ファイルが編集されることはありません。

<figure class="help-screenshot"><a href="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp"><img src="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp" alt="サーバーでの変換状況からデスクトップウィンドウ内の読み取り専用PDFまでのOfficeプレビューの流れ。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>dosyaは対応するOfficeファイルをサーバーで変換し、一時的なPDFを埋め込んで表示します。<a href="/screenshots/desktop-office-preview-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

**50 MiB**以下のDOCX、XLSX、PPTX、DOC、XLS、PPT、ODT、ODS、ODP、RTFまたはCSVファイルを使用してください。サインインし、選択したファイルの閲覧権限を持っている必要があります。デスクトッププレビュー専用のロール設定はありません。

## 手順

1. **ファイル**からOfficeファイルを開いてください。
2. サーバーで変換中は**プレビューを準備中…**の画面を開いたままにしてください。変換が処理中の場合、**3秒**ごとに最大**20回**再試行します。
3. 埋め込みPDFの操作ボタンを使って結果を閲覧してください。この画面は閲覧用です。内容を変更するにはdosyaの別の編集機能を使用してください。
4. ビューアーを開く前に古いバージョンを選択した場合は、そのバージョンのページを確認してください。現在のバージョンは特定のバージョンへのリクエストとは別にキャッシュされます。

<figure class="help-screenshot"><a href="/screenshots/desktop-app-overview-2026-10-13.webp"><img src="/screenshots/desktop-app-overview-2026-10-13.webp" alt="サーバーでPDFに変換する前のOfficeファイルがあるdosyaデスクトップのファイル画面。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>PDFは閲覧用の表示であり、保存された正式なファイルはOfficeの元ファイルです。<a href="/screenshots/desktop-app-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

コンポーネントを閉じると、一時的なPDFのblob URLは無効になります。このクリーンアップが影響するのはローカルのプレビュー用リソースだけで、保存されたOfficeドキュメントには影響しません。

## 操作結果

変換されたページをデスクトップウィンドウ内で閲覧できます。クラウド上の元ファイルとバージョン履歴は変更されません。

## トラブルシューティング

再試行の時間を過ぎると、**「プレビューに時間がかかっています。代わりにファイルをダウンロードしてください。」**と表示されます。元ファイルが上限を超える場合は、**「このファイルは大きすぎるためプレビューできません。代わりにダウンロードしてください。」**と表示されます。

**「このファイルの種類はプレビューできません。代わりにダウンロードしてください。」**は、変換に対応していないファイル形式を示します。**「サーバーに接続できませんでした。」**は接続の問題を、**「このファイルのプレビューを準備できませんでした。」**はその他の変換の問題を示します。再試行してもプレビューできない場合は元ファイルをダウンロードしてください。

## 関連ガイド

- [デスクトップアプリをインストール](/desktop/install-and-sign-in)
- [ファイルをプレビュー](/files/preview-files)
