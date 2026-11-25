---
{
  "articleId": "hc-comments-reply-correct-thread",
  "locale": "ja",
  "revision": 1,
  "title": "正しいファイルコメントに返信する",
  "summary": "正しい親コメントの下に返信し、ファイルとやり取りの経緯を確認します。返信のアンカー、権限、通知についても説明します。",
  "category": "files",
  "articleSlug": "comments-reply-correct-thread",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/comments/comments-panel.tsx、apps/web/src/pages/comments.tsx、apps/api/src/pages/api/comments/index.ts、apps/api/src/lib/notifications/comments.tsと照合しました。本番環境での通知は送信していません。",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "コメント 正しい返信先",
    "ファイルのコメントと共同作業",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "ae171c57e64b72bfec08c052ea5320c83791b79d16e79d0761fda6eb4aca28a9"
}
---
返信は回答先のメッセージの下に残してください。特に複数のファイルで似たレビューが行われている場合は、入力前に親コメントとファイルを確認してください。

<figure class="help-screenshot"><a href="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp" alt="対象のファイルのコメントを開き、Replyを選んで回答を書き、正しい親コメントの下に表示されたことを確認する4段階の図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>この図は、ファイルコメントへの返信先の選択と表示位置の確認を示しています。<a href="/screenshots/comments-reply-correct-thread-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**返信する前に。** 現在のワークスペースメンバーであり、`access_files`を持ち、対象を表示でき、フォルダーのアクセス制限を満たす必要があります。親コメントは同じファイルに属している必要があります。一致しないか存在しない場合、APIは`Parent comment not found`を返して拒否します。

## 手順

1. ファイルを開き、**コメント**を選択します。投稿者、日時、本文、`vN`、PDFのページ、メディアの時刻を手がかりに親コメントを確認します。
2. 該当するメッセージの**返信**を選択します。プレビューでは、画面下部の入力欄の上に**{name}への返信**が表示されることを確認します。独立したコメントページでは、下部にある1つの入力欄の上の**名前への返信です：…**というバーに、目的の親コメントの投稿者と引用が表示されていることを確認します。
3. 要点を絞って回答します。前後の空白を除いた本文は空にできず、5,000文字以内にする必要があります。対象者には20人までメンションできます。
4. **送信**を選択するかEnterを押します。改行にはShift+Enterを使います。
5. プレビューでは目的の親コメントの下に返信が表示されることを確認します。独立したページでは、新しいメッセージに正しい親コメントが引用されていることを確認します。更新して関係をもう一度確認してください。

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Launch review.pdfの時系列のやり取りとファイル詳細。返信先の親コメントを選ぶための情報が表示されています。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>このやり取りは、投稿者、時刻、周囲のメッセージ、ファイルパネルから正しい返信先を確認する方法を示しています。<a href="/screenshots/file-comment-thread-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**返信のアンカー。** 返信は親コメントからやり取りの文脈を引き継ぎ、別のページ、再生位置、バージョンのアンカーを持つことはできません。クライアントが付けようとするとAPIは`Replies cannot carry an anchor`を返します。別のページ、時刻、バージョンについて話すには、その場所から新しい最上位コメントを作成してください。

**通知される人。** 対象としてメンションされた人にはそれぞれ1件の通知が届きます。別の人が返信するとファイルのオーナーにも通知が届くことがあります。既存の参加者にも通知されることがありますが、オーナーまたはメンション先として既に含まれている場合は重複しません。ファイルを表示できなくなった参加者はメンション候補に表示されません。

**返信先を間違えた場合。** 自分の返信を削除し、正しい親コメントの下に投稿してください。削除は即時に行われ、元に戻せません。その返信にさらに返信が付いていた場合、その返信もまとめて削除されます。`Comment body is required`、`Comment too long (max 5000 characters)`、`Too many mentions (max 20)`に修正方法が直接記載されています。

## 想定される結果

新しいメッセージが選択した親コメントとの関係を保って1回表示されます。プレビューでは親の下に表示され、独立したページでは親の引用が付きます。独自のコンテンツのアンカーは持たず、コメント通知は対象となる受信者にのみ届きます。

## 関連ガイド

- [最上位コメントと返信を比較する](/files/comments-and-replies)
- [回答前にファイルのコメントを確認する](/files/comments-open-file-thread)
