---
{
  "articleId": "hc-comments-open-file-thread",
  "locale": "ja",
  "revision": 1,
  "title": "ファイルのコメントを開く",
  "summary": "プレビューまたはファイル一覧から目的のファイルのやり取りを開き、ワークスペースとファイル名を確認します。読み込みやアクセスの問題にも対処します。",
  "category": "files",
  "articleSlug": "comments-open-file-thread",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/file-viewer.tsx、apps/web/src/pages/files.tsx、apps/web/src/pages/comments.tsx、apps/api/src/pages/api/comments/index.tsを照合しました。本番環境でのルーティングは実行していません。",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "ファイルのコメントを開く",
    "ファイルコメントと返信",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "90e6956a0506d1d6b56760b2b35f8695fd8d2706811595b410949d7f7479d153"
}
---
dosyaでは同じファイルのやり取りをプレビューのインスペクターと独立したコメントページに表示します。似た名前の別項目に返信しないよう、ファイル名とワークスペースを確認してください。

<figure class="help-screenshot"><a href="/screenshots/comments-open-file-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-open-file-thread-help-workflow-2026-10-14.webp" alt="ファイルのプレビューを開き、コメントを選択して対象ファイルを確認し、更新後にやり取りを再確認する4段階の図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>この図は、やり取りを開いて目的のファイルに属することを確認する方法を示しています。<a href="/screenshots/comments-open-file-thread-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**アクセスのルール。** `access_files`を持つワークスペースのメンバーである必要があります。フォルダーのアクセス範囲と非表示項目の表示設定が適用され、完全ロックが設定された親フォルダーがロック中の場合はアクセスできません。ファイル自体に設定したロックだけではコメントは非表示になりません。

## 手順

1. **ファイル**で名前と親フォルダーから項目を特定します。プレビューを開き、インスペクターの**コメント**タブを選択します。タブには現在のメッセージ数も表示されます。
2. またはファイルのコンテキストメニューを開き、**コメント**を選択します。dosyaはクエリにファイルID、ワークスペースID、表示名を含めて`/comments`に移動します。
3. 独立したページで、読む前や返信する前にタイトルと右側の**ファイルの詳細**の値を確認します。メッセージは時系列に表示され、**今日**、**昨日**、または日付ごとにまとめられます。
4. コメントへの直接URLを受け取った場合は、やり取りが空だと判断する前にリンクで指定されたワークスペースに切り替えます。
5. 更新し、同じファイルIDに同じやり取りが戻ることを確認します。異なるフォルダーに同名のファイルが存在するため、ファイル名だけでは一意に識別できません。

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Launch review.pdfの独立したコメントページ。日付ごとのメッセージと右側のファイル詳細パネルが表示されています。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>画像にはファイル名、時系列のやり取り、ファイル表示、ダウンロード、および対象ファイルを特定するプロパティが表示されています。<a href="/screenshots/file-comment-thread-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**やり取りを読み込めない場合。** ファイル一覧に戻り、項目が表示されることを確認します。メンバー資格、`access_files`、アクセス範囲、非表示ファイル、親フォルダーの完全ロックに関する制限により対象を利用できない場合があります。権限がある場合は、通常の手順で親の保護されたフォルダーを解除してください。ファイルが移動していても、コメントはファイルIDに紐づくため、新しいフォルダーから開くと同じやり取りが表示されます。

**入力欄の違い。** ビューアーには**コメントを入力…@でメンションできます。**、独立したページには**メッセージを入力…**と表示されます。どちらも入力した本文を選択中のファイルに紐づけます。やり取りが空であることを、似た名前のファイルが目的のものだという根拠にせず、先に詳細を確認してください。

## 結果

ページまたはインスペクターに目的のファイルに紐づくメッセージが古い順に表示され、正しいワークスペースとファイルの情報が表示されます。更新してもこの紐づけは維持されます。

## 関連ガイド

- [ファイルのやり取り内の操作を使う](/files/comments-and-replies)
- [コメント前に選択したファイルを確認する](/files/preview-files)
