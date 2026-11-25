---
{
  "articleId": "hc-pdf-preview",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaでPDFをプレビューする",
  "summary": "範囲読み込みでPDFを開き、ページ移動、拡大、検索、印刷を行い、ファイルを編集せずに破損や未対応の文書に対処します。",
  "category": "files",
  "articleSlug": "pdf-preview",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "apps/web/src/components/pdf-viewer/pdf-viewer.tsx、apps/web/src/components/pdf-viewer/pdf-toolbar.tsx、apps/web/src/lib/use-pdf-find.ts、apps/web/src/components/pdf-viewer/pdf-viewer.test.tsxをローカルで確認しました。本番環境のPDF配信はテストせず、本番操作も行っていません。",
  "related": [
    "hc-media-preview",
    "hc-preview-files"
  ],
  "keywords": [
    "PDF プレビュー",
    "メディアとドキュメントのプレビュー",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "2816d9a27e8ce4e171b909a34d17706a9a1fb764a533a54c4e2e9fd1ec74248d"
}
---
dosyaのWeb PDFビューアーは認証済みの範囲リクエストで保存されたPDFを読み取ります。1 MiB単位で要求し、ファイル全体の先読みを無効にするため、大きな文書でも全バイトを先にダウンロードせずに最初のページを表示できます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" alt="サムネイルのサイドバー、ページ欄、ズームメニュー、検索、印刷、ダウンロードによる対処を示すWebのPDFプレビューの手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ページ総数と後のページを使い、表紙だけでなく文書が読み込まれたことを確認してください。<a class="workflow-map-full" href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-light-href="/screenshots/pdf-preview-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/pdf-preview-workflow-map-2026-10-14-dark.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 始める前に

- **ファイル**からPDFを開き、名前、容量、選択されたバージョンを確認してください。PDFコンポーネントはファイルまたはバージョンが変わるとページとズームの状態をリセットします。
- 完全ロックされたファイルはデータを要求する前に解除してください。ワークスペースのメンバーシップ、フォルダーの範囲、非表示ファイルのルール、読み取り権限も引き続き適用されます。
- インタラクティブなフォーム、スクリプト、署名、印刷の正確な色は専用PDFアプリと異なる動作をする場合があります。これらが重要な場合は元のファイルをダウンロードしてください。

## 手順

1. 読み込み中の表示が消えるまで待ち、ツールバーにページ数**1 / _total_**が表示されることを確認します。
2. **ページ番号**に数字を入力してEnterを押すか、入力欄から移動します。dosyaは先頭の整数を読み取るため、`2.9`は2ページに移動し、結果は1ページから文書の最終ページまでの範囲に収められます。先頭に整数がない入力では現在のページに戻ります。
3. **サイドバーの切り替え**を選択するとページのサムネイルが表示されます。この設定は以後のPDFプレビュー用にブラウザの**dosya:pdf-sidebar**に保存されます。
4. **縮小**、**ズームのオプション**、**拡大**を使用します。メニューには**幅に合わせる**、**ページに合わせる**、50%、75%、100%、125%、150%、200%があり、段階的な調整では300%まで進めます。
5. **検索**を選んでテキストを探し、一致箇所を移動します。スクロールすると現在のページ欄が更新され、メモリ使用量を抑えるため現在のページとその前後2ページだけが描画用のキャンバスを保持します。
6. 他の作業を保存してから**印刷**を選択してください。dosyaはブラウザの印刷ダイアログを開く前に全ページを倍率2の一時画像に描画するため、長い文書では時間とメモリを要します。
7. プレビューの表示精度が足りない場合は、ビューアーのヘッダーの**ダウンロード**で元のPDFを保存します。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="文書の確認中もPDFのファイル情報とインスペクターが表示される位置を示すdosyaビューアー。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>共通ビューアーにはPDF専用の操作の周囲にファイル名、バージョン情報、ダウンロード操作が表示されます。<a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## トラブルシューティング

**このPDFを表示できませんでした。**に続いて**ファイルが破損しているか、未対応の機能を使用している可能性があります。**と表示される場合、PDF.jsが文書を開けませんでした。**ダウンロード**を選び、変更されていない元のファイルを別のリーダーで試してください。後続のチャンクは必要に応じて取得されるため、最初のページが遅い原因は破損ではなくネットワークの遅延の場合もあります。

印刷はクライアント側で描画する操作であり、クラウドのファイルは更新されません。検索、ページ移動、サイドバーの状態、ズームも保存済みPDFとバージョン履歴を変更しません。

## 期待される結果

ツールバーに正しいページ数が表示され、指定したページに移動でき、ズームや検索はビューアーだけを更新します。失敗時にはクラウドデータの作成や置き換えをせず、元のファイルをダウンロードできます。

## 関連ガイド

- [メディアプレビューの操作](/files/media-preview-controls)
- [ファイルをプレビューする](/files/preview-files)
