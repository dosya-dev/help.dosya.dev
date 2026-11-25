---
{
  "articleId": "hc-preview-pdf-load-failure",
  "locale": "ja",
  "revision": 1,
  "title": "PDFプレビューの問題を解決する",
  "summary": "PDFプレビューのエラーを調べ、ビューアーに表示されたエラーとDownload操作を手がかりに、アクセスやネットワークの問題とPDF構造の破損を切り分けます。",
  "category": "files",
  "articleSlug": "preview-pdf-load-failure",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/pdf-viewer/pdf-viewer.tsx、apps/web/src/components/file-viewer.tsx、apps/web/src/lib/file-url.ts、apps/api/src/pages/api/files/[id]/raw.tsのローカルコードを確認しました。本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-preview-files",
    "hc-preview-unsupported-download"
  ],
  "keywords": [
    "PDFプレビューの読み込みエラー",
    "ファイルプレビューのトラブルシューティング",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "b86367bbc7ca3ef505247aebd3b4db866e7d63fd90579dec0b3bfbaedf870ceb"
}
---
Web版PDFビューアーは範囲リクエストでファイルを1 MiBずつ読み取り、現在のページとその周辺のページだけを描画します。これにより、大きなPDFでも文書全体のダウンロードを待たずに1ページ目を開けます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" alt="PDFプレビューの復旧手順。選択したバージョンを確認し、安定したセッションでビューアーを再読み込みして、エラーカードのDownloadから取得したファイルを信頼できるPDFリーダーで確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>PDFプレビューの復旧手順。選択したバージョンを確認し、安定したセッションでビューアーを再読み込みして、エラーカードのDownloadから取得したファイルを信頼できるPDFリーダーで確認します。<a class="workflow-map-full" href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-pdf-load-failure-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

pdf.jsが文書を読み込めない場合、ビューアーには**このPDFを表示できませんでした。**と**ファイルが破損しているか、未対応の機能を使用している可能性があります。**が表示されます。同じカードには**ダウンロード**もあります。このメッセージだけでは、バイト列、ネットワーク、アクセス、PDF構造のどれが原因かは特定できません。

## 手順

1. 古い改訂版を最新のPDFと取り違えないよう、問題を調べる前にファイル名と使用中のバージョンを確認してください。
2. PDFを読み込めない場合は、セッションが有効で接続が安定していることを確認し、ビューアーを1回再読み込みしてください。
3. PDFプレビューで1ページ目が描画されたら、問題が報告されたページへ移動し、その周辺のページが描画されるまで待ってください。
4. **このPDFを表示できませんでした。**が表示されたら、そのカードの**ダウンロード**を選択してください。
5. **ダウンロード**で取得したPDFを信頼できるデスクトップリーダーで開いて、同じページを確認してください。
6. ファイルIDまたは名前、バージョン、サイズ、問題のページ、ダウンロードしたファイルを開けるかどうかを報告し、元のファイルは変更しないでください。

ダウンロードしたファイルが正常に開く場合、ブラウザの描画、範囲配信、またはpdf.jsが対応していないPDF機能に原因を絞り込めます。別のリーダーでもダウンロードしたファイルを開けない場合は、新しい元ファイルを入手するかdosyaの外で修復し、元のファイルを保持してから新しいバージョンとしてアップロードしてください。

## 完了後の状態

PDFが描画され、確認対象のページへ移動できるようになります。または、エラーカードから変更されていないファイルを比較用にダウンロードできます。プレビューの動作と保存された元ファイルの損傷を切り分けられます。

## 関連ガイド

- [ファイルをプレビューする](/files/preview-files)
- [非対応のプレビューに対処する](/files/preview-unsupported-download)
