---
{
  "articleId": "hc-preview-office-document",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaでOfficeドキュメントをプレビューする",
  "summary": "対応するOfficeドキュメントをPDFに変換してWebビューアーで開き、許可されている場合はエディターを使用します。変換元と変換後の容量上限も説明します。",
  "category": "files",
  "articleSlug": "preview-office-document",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/office-preview.tsx、apps/web/src/components/file-viewer.tsx、apps/api/src/pages/api/files/[id]/preview-pdf.ts、apps/api/src/lib/onlyoffice/formats.tsを基にローカルでプログラムコードを確認しました。本番環境での動作は確認していません。この改訂は公開待ちです。",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "Officeドキュメントのプレビュー",
    "ドキュメントとデータのプレビュー",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "4ac983cd0765d0bcd0c8604b813ab5dc0fc5471bfb144bb0c9d378b81e426c0e"
}
---
Webのファイルビューアーは、対応するOfficeドキュメントを必要に応じてPDFに変換します。DOCX、XLSX、PPTXはONLYOFFICEで編集できます。DOC、XLS、PPT、ODT、ODS、ODP、RTFも読み取り専用の変換プレビューを使用します。CSVファイルは最初にdosyaの表プレビューで開きます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" alt="WebのOfficeプレビューの流れ：対応ファイルを開き、LoadingまたはPreparing previewの表示中に待ってから、変換されたPDFを確認し、必要に応じてOpen in editorまたはDownloadを選択します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>WebのOfficeプレビューの流れ：対応ファイルを開き、LoadingまたはPreparing previewの表示中に待ってから、変換されたPDFを確認し、必要に応じてOpen in editorまたはDownloadを選択します。<a class="workflow-map-full" href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-office-document-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-office-document-help-workflow-2026-10-14-dark.webp">スクリーンショットを元の大きさで開く</a>。</figcaption></figure>

変換元の上限は50 MBです。変換後のPDFが20 MBを超える場合、Webコンポーネントには埋め込まれません。プレビューは選択したファイルのバージョンに紐づきます。現行バージョンの変換結果はキャッシュされ、古いバージョンは一時的に変換されます。

## 手順

1. **ファイル**からOfficeファイルを開き、ビューアーでファイル名とバージョンを確認してください。
2. **プレビューを読み込んでいます。**の表示中は待ち、変換がすでに進行中の場合は**Preparing preview...**の表示中も待ってください。
3. Officeプレビューの見出し、表計算の値、またはスライドのタイトルを読み、目的のバージョンであることを確認してください。
4. PDFツールバーでページを移動してください。プレビューでは元のドキュメントを編集できません。
5. ファイル形式と権限が編集を許可している場合は**エディターで開く**を選択してください。保存すると新しいバージョンが作成されます。
6. ビューアーがファイルカードに切り替わった場合は**ダウンロード**を選択し、対応するOfficeアプリで元のファイルを開いてください。

Webプレビューは503応答を2回再試行します。サーバーの**Retry-After**値を使用し、値がない場合は3秒待ちます。取得の失敗、成功以外の応答、50 MBを超える変換元、20 MBを超える変換後のPDFのいずれの場合も、ファイルカードに切り替わります。閲覧専用またはロックされた変換元からは、保存される派生ファイルは作成されません。

## 期待される結果

対応していてアクセス可能なドキュメントが、選択したバージョンのPDFとして閲覧できる状態で表示されます。編集は別途明示的に行う操作です。容量、アクセス、変換に問題がある場合も、元のファイルをダウンロードできます。

## 関連ガイド

- [ファイルをプレビューする](/files/preview-files)
- [アーカイブを確認する](/files/archive-preview)
