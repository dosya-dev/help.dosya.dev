---
{
  "articleId": "hc-comments-delete-own-comment",
  "locale": "ja",
  "revision": 2,
  "title": "自分のファイルコメントを削除する",
  "summary": "自分のコメントを削除し、投稿者向けの操作と返信への影響を確認します。ファイル自体と、削除したコメントとは別のやり取りが残ることも確認します。",
  "category": "files",
  "articleSlug": "comments-delete-own-comment",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/comments/comments-panel.tsx、apps/web/src/pages/comments.tsx、apps/api/src/pages/api/comments/[id].tsを照合しました。本番環境で削除は実行していません。",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "自分のコメントを削除",
    "ファイルコメントと返信",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "576d30a4423d122d36d6d78d96b4d71376e8f237379c1ab183c023655b1a6edd"
}
---
自分が投稿したコメントは、ワークスペースでアクセスできる間は削除できます。この操作はやり取りの記録に影響しますが、元のファイルには影響しません。

<figure class="help-screenshot"><a href="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp" alt="コメント、投稿者の操作、削除、削除後にファイルが残ることの確認を示す4段階の図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>この図は投稿者の確認と、コメントとファイルそれぞれへの影響を示しています。<a href="/screenshots/comments-delete-own-comment-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**削除する前に。** 投稿したアカウントでサインインしていることを確認してください。画面では他の投稿者のコメントに**削除**は表示されません。コメントのやり取りへのアクセスには、現在のメンバー資格、`access_files`、フォルダーのアクセス範囲、および完全ロックが設定された親フォルダーのロック解除が必要です。

## 手順

1. ファイルをプレビューして**コメント**を選択するか、ファイルのコンテキストメニューから**コメント**を選んで独立したコメントページを開きます。
2. 投稿者と投稿時刻から自分のメッセージを探します。返信がある場合は先に読んでください。親コメントを削除すると返信も連鎖して削除されます。
3. メッセージのメニューを開き、**削除**を選択します。リリース済みのウェブアプリでは確認画面は表示されません。
4. 項目が消えたことを確認します。ファイルのプレビューを開き直し、ファイルが読み込まれ、無関係なメッセージが残っていることを確認します。
5. 一度更新します。削除した本文が戻る場合はリクエストが完了していません。隣の項目を繰り返し削除しないでください。

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Launch review.pdfのコメントページ。日付ごとのやり取り、ファイルのプロパティ、ファイル表示とダウンロードの操作が表示されています。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>画像は、サインイン中の投稿者が自分のコメントを隣のメッセージと区別できるファイルのコメントのやり取りを示しています。<a href="/screenshots/file-comment-thread-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**失敗と復旧。** リクエストが失敗すると、ビューアーには**削除できませんでした。**、独立したページには**削除できませんでした。**と**コメントを削除できませんでした。**が表示されます。自分が投稿した文章でも、メンバー資格やファイルの表示権限を失うと操作できないことがあります。削除後は元に戻せません。同じ文章を再投稿すると新しい時刻の別のコメントになり、削除された返信は復元されません。

**管理者の権限。** 削除APIではオーナーと管理者による他の人のコメントの削除も受け付けますが、現在のウェブ画面ではそれらのコメントに操作は表示されません。このガイドでは画面上の投稿者向け操作を説明します。

## 結果

更新後、選択したコメントは表示されません。親コメントの場合はその下の返信も消えますが、ファイル、バージョン、共有、別のやり取りは引き続き利用できます。

## 関連ガイド

- [削除できるファイルコメントを確認する](/files/comments-and-replies)
- [プレビューでファイル自体を確認する](/files/preview-files)
