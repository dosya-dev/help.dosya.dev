---
{
  "articleId": "hc-mobile-preview-office",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルでOfficeドキュメントをプレビュー",
  "summary": "OfficeファイルをサーバーでPDFに変換し、モバイルでプレビューします。変換元の50 MiBの上限と、準備やアクセスに問題が生じた場合の対処方法を説明します。",
  "category": "files",
  "articleSlug": "mobile-preview-office",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/viewer/stages/OfficeStage.tsx、apps/mobile/src/viewer/officePreview.ts、apps/mobile/src/viewer/useFilePreview.ts、apps/api/src/pages/api/files/[id]/preview-pdf.tsの実装をローカルで確認しました。本番環境での動作は検証しておらず、この改訂は公開待ちです。2026-10-23の限定的な実装確認：apps/mobile/src/files/fileUrl.tsとapps/mobile/src/viewer/useFilePreview.tsが過去のバージョンを指定せずにpreview-pdfをリクエストすることを確認しました。モバイルのバージョン画面では復元はできますが、プレビュー用の選択はできません。apps/api/src/pages/api/files/[id]/preview-pdf.tsとapps/api/src/lib/onlyoffice/convert.tsで変換元とPDFの上限がそれぞれ50 * 1024 * 1024バイトであることを確認しました。古い単位の50 MBを繰り返していた汎用の手順図を確認のうえ削除しました。手順は維持しています。記事全体の元の確認日は維持しています。本番環境での変換は行っていません。",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "モバイル Office プレビュー",
    "モバイルのドキュメントプレビュー",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 7,
  "sourceHash": "c4433b46cb759bd6e9a96b6c617534e33f7bbe2246273024a8ec649a2f6c5994"
}
---
dosyaモバイルでは、対応するOfficeファイルの現在のバージョンをサーバーでPDFに変換してプレビューします。ビューアーは読み取り専用です。編集は引き続きWebエディターで行います。完全にロックされたファイル、閲覧のみのファイル、非表示のファイル、その他アクセスできないファイルは変換されません。

対応するOffice形式には、DOCX、XLSX、PPTXと、変換サービスが受け付ける旧形式のDOC、XLS、PPTがあります。変換元は50 MiB（52,428,800バイト）以下である必要があり、変換後のPDFにも同じ50 MiBの上限があります。現在のバージョンの変換結果はキャッシュされる場合があります。モバイルのOfficeプレビューは現在のバージョンをリクエストします。モバイルでバージョン履歴を開いても、古いバージョンをプレビュー用に選択することはできません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" alt="Officeドキュメントを開いて変換を待ち、容量や準備に問題が生じた場合に対処する4つの手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>現在のOfficeファイルを開いてPDFへの変換を待ちます。準備が止まった場合は、表示されるダウンロードまたは再試行の案内に従ってください。<a class="workflow-map-full" href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-office-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 目的のワークスペースで**ファイル**を開き、Officeドキュメントの名前を最後まで確認して選択してください。
2. dosyaにロックのバッジが表示される場合は、許可された方法でダウンロードしてください。モバイルのパスワード認証を通過した後も、PDF変換では完全にロックされたファイルや閲覧のみのファイルのデータを受け付けません。
3. 画面に**プレビューを準備中…**と表示されている間はお待ちください。モバイルアプリは3秒ごとに確認し、準備を20回まで試みます。
4. PDFが表示されたらページを移動し、元のドキュメントにある見出しや値を確認してください。
5. **このファイルは大きすぎるためプレビューできません。代わりにダウンロードしてください。**と表示されたら、ダウンロード操作を使ってください。変換元または変換後のPDFが50 MiBを超えています。
6. **This file type cannot be previewed**または**このファイルのプレビューを準備できませんでした。**と表示された場合は、アクセス権と形式を確認し、元のファイルをダウンロードするか、サービスの復旧後に再試行してください。

503応答は変換がまだ進行中であることを意味し、ドキュメントが壊れていることを示すものではありません。20回の確認後（約1分にリクエストにかかる時間を加えた後）、モバイルアプリは確認を停止し、プレビューに時間がかかりすぎていることを表示します。非対応形式には専用のダウンロード案内が表示されます。ファイルが存在しない、非表示、ロック中などの場合は、共通の準備に関するメッセージが表示されます。

## 期待される結果

対応するドキュメントの現在のバージョンが、閲覧できるPDFとして開きます。PDFを作成できない場合、ビューアーには容量、形式、タイムアウト、または準備に関する状態が表示され、元のファイルはダウンロードできます。

## 関連ガイド

- [モバイルでファイルを閲覧](/files/mobile-browse-files)
- [モバイルでダウンロード](/files/mobile-download-file)
