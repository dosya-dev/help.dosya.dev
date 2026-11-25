---
{
  "articleId": "hc-comments-start-clear-review-thread",
  "locale": "ja",
  "revision": 1,
  "title": "分かりやすいファイルレビューを始める",
  "summary": "具体的な依頼、ページや時刻の情報、対象者へのメンションを添えてレビューを始め、返信が1つのやり取りにまとまることを確認します。",
  "category": "files",
  "articleSlug": "comments-start-clear-review-thread",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/comments/mention-composer.tsx、apps/web/src/components/comments/comments-panel.tsx、apps/api/src/pages/api/comments/mentionable.tsと照合しました。本番環境での配信は実行していません。",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "コメント レビュー 開始",
    "ファイルのコメントと共同作業",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "45f6a301e57680d3feb208ab65b48b74247de0b002000170baca8270b7209366"
}
---
対応内容が分かる最上位コメントを1件投稿してレビューを始めます。依頼を明確にすることで、返信の親コメントが定まり、決定事項が別々のメッセージに散らばらずファイルに残ります。

<figure class="help-screenshot"><a href="/screenshots/comments-start-clear-review-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-start-clear-review-thread-help-workflow-2026-10-14.webp" alt="正しいファイルを選び、セクションや時刻の情報を加え、変更を依頼し、レビュー担当者が返信できることを確認する4段階の図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>この図は、最初のレビューコメントで明確にすべき情報を示しています。<a href="/screenshots/comments-start-clear-review-thread-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**情報を準備する。** 正しいファイルの現在のバージョンを開きます。PDFの場合は対象ページを表示します。音声や動画の場合は該当する時刻に移動します。パスワード、リカバリーコード、支払い情報などの秘密情報をコメントやスクリーンショットに含めないでください。

## 手順

1. プレビューで**コメント**を選び、ファイル名とワークスペースを確認します。新しい最上位のやり取りを始めるには、**返信**ではなく通常の入力欄を使います。
2. 場所、見つけた問題、求める変更、確認方法を書きます。例：「4ページの料金表：年間合計を月額の列に合わせてください。PDFの書き出しを差し替えたら返信してください。」
3. 対応が必要な人にだけ`@mentions`を追加します。検索は入力が150 ms止まると始まり、対象となるワークスペースの候補を最大50人調べ、最大10件を表示します。検索文字列は64文字までです。
4. 本文全体を5,000文字以内、メンションを20人以内にして、**送信**を1回選択します。
5. 自分の名前と日時を確認します。ページまたは再生位置のアンカーを付けた場合は、そのアンカーも確認します。やり取りがまとまるよう、このメッセージの下の**返信**を使うようレビュー担当者に依頼してください。

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Launch review.pdfのCommentsページ。時系列のやり取りとFILE DETAILSサイドバーが表示されています。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>このスクリーンショットは、共有ファイルの情報、日時付きのメッセージ、レビューを始める入力欄を示しています。<a href="/screenshots/file-comment-thread-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**表示と通知。** 対象を表示できるメンバーだけをメンションできます。アクセスできない候補は通知なしで除外されます。メンションされた人、投稿者とは異なるファイルのオーナー、対象となる参加者に通知が届くことがあります。複数の条件に当てはまっても重複して届きません。

**やり取りを始められない場合。** 本文が空の場合は`Comment body is required`、長すぎる場合は`Comment too long (max 5000 characters)`、宛先が多すぎる場合は`Too many mentions (max 20)`が表示されます。対象が非表示または制限されている場合、`access_files`がない場合、親フォルダーがロックされている場合は、入力前にアクセスが妨げられることがあります。無関係なファイルにやり取りを移すのではなく、アクセスの問題を解決してください。

## 想定される結果

1件の最上位コメントにファイル、レビュー箇所、求める結果、担当者が示されます。その下に返信をまとめることができ、後のバージョンでも元のメッセージのバージョン情報は残ります。

## 関連ガイド

- [ファイルレビューのやり取りを構成する](/files/comments-and-replies)
- [レビュー担当者を招く前に対象のコメントを開く](/files/comments-open-file-thread)
