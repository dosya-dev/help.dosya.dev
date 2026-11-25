---
{
  "articleId": "hc-mobile-pdf-viewer",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルでPDFを読む",
  "summary": "モバイルでPDFをプレビューして読み、保存したページから再開し、目次としおりを使い、ローカルコピーを共有し、ドキュメントを開けない場合に対処します。",
  "category": "files",
  "articleSlug": "mobile-pdf-viewer",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/mobile/src/viewer/stages/PdfStage.tsx、apps/mobile/src/reader/PdfReader.tsx、apps/mobile/src/viewer/useFilePreview.ts、apps/mobile/src/reader/PdfReader.test.tsxと照合してローカルで確認しました。本番環境でのモバイル配信はテストしておらず、本番環境での操作は行っていません。",
  "related": [
    "hc-media-preview",
    "hc-mobile-download-file"
  ],
  "keywords": [
    "モバイル PDF ビューアー",
    "モバイルでメディアを表示",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "59f980449c370b35bbaace152eff5d425563c8d2bce254381d57de447b94c9bf"
}
---
モバイルのファイルビューアーは、最初に**全_total_ページ中、_n_ページ**バッジ付きのネイティブPDF画面を表示します。**読む**を選択すると専用リーダーが開き、そのファイルIDに対応するページの進捗としおりが端末に保存されます。

<figure class="help-screenshot"><a href="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp"><img src="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp" alt="Page countのプレビューからRead、保存された位置、目次、しおりの操作までを示すモバイルPDFの手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>まずページカウンターを確認し、読むモードに入ると、続きからの再開、目次、しおりの機能を使えます。<a href="/screenshots/mobile-pdf-viewer-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- PDFを所有するアカウントとワークスペースにサインインしてください。完全にロックされたファイルのプレビュー用データをモバイルで取得するには、パスワードが必要です。
- 通常のPDFは、ネットワーク経由で初めて開いた後に端末にキャッシュされます。閲覧のみのファイルは認証済みのrawルートを使用し、ダウンロードキャッシュには保存されません。
- 初回に開く際は、ネイティブPDFライブラリが必要とするバイト数に相当するモバイルデータを使用することがあります。大きなドキュメントにはWi-Fiを使い、キャッシュ用の空き容量を確保してください。

## 手順

1. モバイルのファイルビューアーでPDFを開いてください。読み込み表示が終わるのを待ち、**全_total_ページ中、1ページ**またはプレビューで最終的に表示されたページを確認してください。
2. ピンチで拡大し、スワイプまたはスクロールして、内容が分かっている後のページに移動してください。1回タップするとビューアーの操作部の表示が切り替わります。
3. **読む**を選択してリーダーを開いてください。保存状態の読み込み後、今回開いてからすでにページを変更していなければ、dosyaは最後に保存されたページ位置に戻ります。
4. ページをめくり、操作部が非表示になるまで待ってください。dosyaは最後のページ変更から2秒待って位置を保存します。1回タップして操作部を再表示し、リーダーメニューを開いてください。
5. ファイルにPDFのアウトラインがある場合は**目次**を使ってください。現在の**ページ_n_**のしおりを切り替え、別の**しおり**タブを開いて保存したページに戻るか、しおりを削除してください。**目次**タブにはアウトラインの項目のみが表示されます。
6. ローカルコピーをdosyaの外に出してよい場合のみ、リーダーの共有操作を使ってください。このモバイルリーダーでは、PDFの検索とテーマの操作は意図的に利用できません。
7. リーダーを通常どおり閉じてください。アンマウント時に、待機中の位置保存処理が現在のページを書き込みます。

<figure class="help-screenshot"><a href="/screenshots/mobile-app-overview-2026-10-13.webp"><img src="/screenshots/mobile-app-overview-2026-10-13.webp" alt="ネイティブPDFリーダーを搭載するiPhoneとAndroidのクライアントを表すdosyaモバイルアプリの概要。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>ネイティブリーダーは対応するiPhoneとAndroidのクライアントで同じ保存済みファイルの識別情報を使います。<a href="/screenshots/mobile-app-overview-2026-10-13.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## エラー、ストレージ、復旧

プレビューURLまたは本文を取得できない場合は、ファイルビューアーの**再試行**を使ってください。リーダーには**このブックを開けませんでした。**が表示され、**閉じる**と、対応するコールバックが利用可能な場合は**ファイルの詳細を開く**が提示されます。別のコピーをダウンロードする前に、ファイルのバージョンを確認し、安定した接続でもう一度お試しください。

PDFのキャッシュは次回の表示を速くし、クラウド上のオブジェクトを変更しません。共有や保存では端末にコピーが作成され、そのコピーはスマートフォンと受信先アプリの管理下に置かれます。後でdosyaのファイルを削除してもコピーは回収されません。しおりと読書位置はローカルの読書状態であり、PDFに埋め込まれる注釈ではありません。

## 期待される結果

ページバッジがドキュメントと一致し、読むモードでは保存された位置から再開され、しおりから保存済みのページに戻れます。プレビューや閲覧によってクラウド上のPDFは変更されません。

## 関連ガイド

- [メディアプレビューを使う](/files/media-preview-controls)
- [モバイルでダウンロード](/files/mobile-download-file)
