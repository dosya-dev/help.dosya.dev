---
{
  "articleId": "hc-preview-ebook",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaでEPUBや電子書籍をプレビューする",
  "summary": "Webビューアーで対応する電子書籍を読み、目次や検索、しおり、テーマ、ローカルに保存された読書の進捗を使う方法と、本を開けない場合の対処方法を説明します。",
  "category": "files",
  "articleSlug": "preview-ebook",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/book-viewer.tsx、apps/web/src/lib/reader/readingState.ts、apps/web/src/lib/helpers.tsのローカルコードを確認しました。本番環境での動作は検証していません。この改訂版は公開待ちです。",
  "related": [
    "hc-preview-files",
    "hc-archive-preview"
  ],
  "keywords": [
    "電子書籍のプレビュー",
    "ドキュメントとデータのプレビュー",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "b302d1a0618681152a1c8a6835a034f7c4b3f7ad2685ec66d36d9d71d6ef492f"
}
---
Webリーダーは、同梱されたブックエンジンでEPUB、MOBI、AZW3、FB2、CBZファイルを開きます。ページ移動、目次、検索、しおり、読書テーマ、文字サイズの設定を利用できます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" alt="電子書籍のプレビュー手順。対応する本を開き、現在のセクションと読書位置の割合を確認します。ローカルにしおりを追加し、同じブラウザで保存した位置の近くから再開できることを確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>電子書籍のプレビュー手順。対応する本を開き、現在のセクションと読書位置の割合を確認します。ローカルにしおりを追加し、同じブラウザで保存した位置の近くから再開できることを確認します。<a class="workflow-map-full" href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-light-href="/screenshots/preview-ebook-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/preview-ebook-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

位置の表示行には、現在のセクションと読書位置の割合が表示されます。ページ移動時の位置は短時間の操作をまとめて保存します。しおりと読書の進捗はファイルごとにこのブラウザに保存され、別のブラウザやモバイルアプリには同期されません。

## 手順

1. Webのファイルビューアーから対応する電子書籍を開き、最初に読める位置が表示されるまで待ちます。
2. **目次**、**前のページ**、**次のページ**を使って、目的のセクションに移動します。
3. 電子書籍のプレビューで、位置の表示行に表示されたセクション名と読書位置の割合を確認します。
4. 必要に応じて**ブック内を検索**を使ったり、読書テーマや文字サイズを変更したりします。
5. **このページにしおりを追加**を選択し、**しおり**に保存されたローカルのしおりを確認します。
6. 電子書籍を閉じて同じブラウザで再び開き、保存した位置の近くから再開されることを確認します。

リーダーが検索セッションごとに保持する検索結果は最大200件です。元のファイルを取得できなかった場合は、メッセージに**Could not download the book (_status_)**が含まれます。リーダーのエラーでは代わりに**このブックを開けませんでした。**と表示される場合があります。別のリーダーで確認するには、元のファイルをダウンロードしてください。ブラウザのストレージを削除すると、このデバイスに保存された進捗としおりも削除されます。

## 完了後の状態

本が表示され、ナビゲーションを使って移動でき、読書位置の割合を確認できます。同じブラウザでは保存された位置から再開します。ダウンロードや解析ができなかった場合は、空のリーダーではなくエラーが表示されます。

## 関連ガイド

- [ファイルをプレビューする](/files/preview-files)
- [アーカイブを確認する](/files/archive-preview)
