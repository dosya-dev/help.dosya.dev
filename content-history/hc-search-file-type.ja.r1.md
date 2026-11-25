---
{
  "articleId": "hc-search-file-type",
  "locale": "ja",
  "revision": 1,
  "title": "ファイルの種類で検索結果を絞り込む",
  "summary": "Photos、Videos、Documentsを使ってアクセス可能なdosyaのフォルダーから対応する拡張子のファイルを検索し、Webですべての一致項目を読み込んで確認します。",
  "category": "files",
  "articleSlug": "search-file-type",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/files-sidebar.tsx、apps/web/src/lib/library-request.ts、apps/web/src/components/library/library-view.tsx、apps/api/src/lib/library/kinds.tsを照合してローカルで確認しました。本番環境のライブラリ結果はリクエストしていません。",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "ファイルの種類を検索",
    "検索、並べ替え、表示",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "52f1ce126def21d0e185f6d85a9293b2e5e6427503e472a2a317187259d6f994"
}
---
サイドバーの**画像**、**動画**、**ドキュメント**から、ワークスペース内でアクセス可能なすべてのフォルダーを対象とするWebライブラリを開けます。パンくずリストに表示されているフォルダーだけに絞り込むものではなく、ファイルの内容の検査やMIMEデータによる種類の推定も行いません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/search-file-type-workflow-map-2026-10-14.webp" alt="Images、Videos、Documentsの選択肢、名前検索、日付順の並べ替え、60件ずつの読み込みを示すファイル種類別ライブラリの操作画面。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>拡張子に基づくライブラリを1つ選び、その種類の名前を検索してください。アクセス可能な一致項目がすべて表示されたことを合計件数で確認できるまで読み込みを続けてください。<a class="workflow-map-full" href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-light-href="/screenshots/search-file-type-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/search-file-type-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 対応する拡張子

- **画像**には.png、.jpg、.jpeg、.gif、.svg、.webp、.bmp、.heic、.heif、.avif、.tif、.tiffが含まれます。
- **動画**には.mp4、.mov、.avi、.mkv、.webm、.m4v、.3gp、.mpg、.mpeg、.wmvが含まれます。
- **ドキュメント**には.pdf、.doc、.docx、.xls、.xlsx、.ppt、.pptx、.csv、.txt、.md、.rtf、.odt、.ods、.odp、.epubが含まれます。

これらのリストにない拡張子のファイルは、3つのライブラリのいずれにも表示されません。

## 手順

1. Webの**ファイル**で、サイドバーから**画像**、**動画**、**ドキュメント**のいずれかを選択してください。ロールにファイルページへのアクセス権限が必要です。フォルダーに制限されたメンバーには、割り当てられたサブツリーの結果だけが表示されます。
2. 対応する入力欄**写真を検索…**、**動画を検索…**、**ドキュメントを検索…**を使用してください。検索は300ミリ秒後に、ファイル名の部分一致を大文字と小文字を区別せずに照合します。%と_は文字そのものとして扱われます。
3. 日付順を選択してください。Photosには**Date taken · newest**、**Date taken · oldest**、**アップロード日が新しい順**があります。VideosとDocumentsでは最初の2つのラベルに**作成日**が使われます。
4. 月ごとのグループと合計件数を確認してください。最初のリクエストでは最大60件が読み込まれます。
5. さらに一致項目がある場合は、**Load N more**を選択してください。一度に追加されるのは最大60件です。完了すると**That's all N photos.**、**That's all N videos.**、**That's all N documents.**のいずれかが表示されます。

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="拡張子に基づくPhotos、Videos、Documentsのライブラリを開いた後、ファイル名と件数を確認するためのdosyaの結果一覧。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>選択した種類のライブラリから項目を開く前に、ファイル名と読み込み済み件数を合計件数と照らして確認してください。<a href="/screenshots/search-files-results-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 操作後の状態

表示される各行は選択した種類に該当する拡張子のファイルで、メンバーがアクセスできる範囲内にあります。削除済みファイルは除外されます。ファイルを非表示にする権限がないメンバーには、非表示ファイルや非表示フォルダーの配下の項目は表示されません。非表示項目を管理できるメンバーには表示される場合があります。ファイル自体がロックされている場合は、制限された項目として表示されることがあります。完全にロックされたフォルダーの配下は、そのメンバーが有効期限内のフォルダーロック解除トークンを持つまでライブラリに表示されません。検索対象はファイル名だけです。ドキュメント内のテキストが一致しても、そのドキュメントは表示されません。

**すべて**を選択するとライブラリを離れ、URLに指定されていたフォルダーに戻ります。選択した種類と検索語は読み取り専用で、ファイルの変換、移動、タグの変更は行いません。

## トラブルシューティング

- **ライブラリに一致項目がないと表示される。** ファイル名のより短い部分を試すか、入力欄を消去してください。
- **よく使う形式が表示されない。** ファイル名末尾の拡張子を上のリストと照合してください。未対応の拡張子は意図的にこれらのライブラリの対象外になっています。
- **合計の一部しか表示されない。** 最終件数のメッセージが表示されるまで**Load N more**で読み込みを続けてください。
- **Could not load your photos、Could not load your videos、またはCould not load your documentsと表示される。** 表示されたエラーを読み、**再試行**を押してください。

## 関連ガイド

- [ファイルを検索する](/files/search-files)
- [ファイルを整理する](/files/organize-files)
