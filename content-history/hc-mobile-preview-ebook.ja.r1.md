---
{
  "articleId": "hc-mobile-preview-ebook",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaモバイルアプリで電子書籍を読む",
  "summary": "対応する電子書籍をモバイルで読み、保存した位置から再開し、目次、検索、テーマ、しおりを使い、ダウンロードやレンダラーの不具合に対処します。",
  "category": "files",
  "articleSlug": "mobile-preview-ebook",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/files/format.ts、apps/mobile/app/file/[id]/read.tsx、apps/mobile/src/reader/BookReader.tsx、apps/mobile/src/reader/ReaderMenu.tsx、apps/mobile/src/reader/TocSheet.tsx、apps/mobile/src/reader/SearchSheet.tsx、apps/mobile/src/reader/ThemesSheet.tsx、apps/mobile/src/reader/readerPrefs.ts、apps/mobile/src/reader/reader-page/main.js、apps/mobile/src/reader/bookCache.tsと照合してローカルでソースコードを確認しました。本番環境での動作は確認しておらず、この改訂は公開待ちです。",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "モバイル 電子書籍 プレビュー",
    "モバイルのドキュメントプレビュー",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "9be71b3dcb8bb08fecffce07c696ee94195055af4f4939725a21e998730841ab"
}
---
dosyaのモバイルリーダーはEPUB、MOBI、AZW、AZW3、CBZ、FB2に対応しています。CBRは、同梱のリーダーでRARコンテナーを開けないため対応していません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" alt="表紙とReadまたはContinue reading、ダウンロードの準備、ページ移動、リーダーメニューの機能、保存された進捗の確認を示すモバイル電子書籍の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>モバイルで電子書籍を読む手順：対応するブックを開き、**Read**または**Continue reading**を選択し、準備が終わるまで待ってから、ページを移動し、リーダーの機能を使い、進捗を確認します。<a class="workflow-map-full" href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-preview-ebook-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

ファイルビューアーには生成された表紙と**読む**が表示されます。進捗が保存されると、割合が丸めて表示され、ボタンが**続きを読む**に変わります。

## 手順

1. 対応する電子書籍を開き、ファイル名、形式、容量、ロックバッジを確認してください。
2. **読む**または**続きを読む**をタップし、ファイルのダウンロードとリーダーの準備が終わるまで待ってください。
3. 操作部が非表示の状態で、ページ中央領域の左右それぞれ外側4分の1をタップしてページをめくってください。中央をタップすると操作部が表示されます。
4. リーダーメニューを開き、**目次**、**検索**、**テーマと設定**、**共有**、**しおり**を使ってください。
5. **目次**または検索結果から移動し、新しい位置と割合が保存されるまで読み進めてください。
6. ブックを閉じて開き直し、保存された位置から再開され、しおりや進捗が正しく表示されることを確認してください。

### リーダーの機能

検索はブック形式で利用でき、2文字以上入力すると始まります。PDFとプレーンテキストのリーダーモードでは使えません。**目次**にはブックの目次と保存されたしおりが含まれます。テーマと文字の大きさはブックをまたいで保持されます。大小の**A**操作で70%から200%まで10ポイント刻みで変更でき、上限または下限に達するとボタンは使えなくなります。ブック全体の1回の検索で表示される一致箇所は最大100件です。探している箇所が上限内の結果にない場合は検索語を絞り込んでください。

外部リンクはURLが安全と判断された場合のみシステムのブラウザに渡されます。共有操作ではキャッシュされたローカルファイルをシステムの共有シートで送ります。

### ダウンロード、キャッシュ、エラー

制限のないブックは容量が制限された共有バイトキャッシュを使い、同じバージョンを再ダウンロードせずに開き直せます。閲覧のみのブックも読めますが、リーダーを閉じると一時的なローカルパスが解放されます。完全にロックされたブックにロック解除トークンがない場合は、ファイルの詳細画面に戻ります。

ネットワークのダウンロードエラーが発生すると、メッセージと**再試行**が表示されます。WebViewのレンダラーが停止するか、ブックのパーサーがファイルを受け付けない場合、オーバーレイに**このブックを開けませんでした。**と表示され、**再試行**、**ブックを閉じる**、**ファイルの詳細**が提示されます。

## 期待される結果

対応するブックが保存された位置で開き、ページ移動とリーダーの機能が動作します。閉じても、しおりと進捗は保持され、制限されたファイルにはロックと一時キャッシュのルールが適用されます。

## 関連ガイド

- [モバイルでファイルを閲覧](/files/mobile-browse-files)
- [モバイルでダウンロード](/files/mobile-download-file)
