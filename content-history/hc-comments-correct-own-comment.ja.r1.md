---
{
  "articleId": "hc-comments-correct-own-comment",
  "locale": "ja",
  "revision": 1,
  "title": "自分のファイルコメントを修正する",
  "summary": "自分のコメントを編集し、元のファイル上の位置を維持してメンションを安全に更新します。コメントのやり取りを重複させずに修正内容を確認します。",
  "category": "files",
  "articleSlug": "comments-correct-own-comment",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/comments/comments-panel.tsx、apps/api/src/pages/api/comments/[id].ts、apps/api/src/lib/notifications/comments.tsを照合しました。本番環境での動作は確認していません。",
  "related": [
    "hc-file-comments",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "自分のコメントを修正",
    "ファイルコメントの共同作業",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "cda1066da731cf6d4039d3a640236ab2e57c060c79e0d94668e9dd98b853c2fc"
}
---
メッセージの意味を少し修正する場合は、既存のメッセージを編集してください。コメントの位置は変わらず、初回投稿時に記録されたページ、再生位置、ファイルのバージョンも維持されます。

<figure class="help-screenshot"><a href="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp" alt="ファイルのコメントのやり取りを開き、小さな誤りを編集して保存し、更新後に読み直す4段階の修正手順。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>この図は、別のメッセージを作らずにコメントを修正するための操作と確認事項を示しています。<a href="/screenshots/comments-correct-own-comment-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**編集できる人。** 現在のウェブ画面では、自分が投稿したコメントにのみ**編集**が表示されます。対象ファイルにアクセスできるメンバーである必要があります。他の投稿者のメッセージはAPIが`You can only edit your own comments`で拒否します。

## 手順

1. 対象ファイルを開いて**コメント**を選択し、本文、投稿者、時刻から自分のメッセージを探します。独立したコメントページでは編集済みの項目に**（編集済み）**と表示されます。英語画面では`edited`と表示されます。
2. コメントのメニューを開いて**編集**を選択します。編集用の入力欄と**保存**、**キャンセル**が表示されます。
3. 必要最小限の部分を修正します。保存する本文は前後の空白を除いて1文字以上必要で、5,000文字以内にしてください。
4. `@mentions`があれば確認します。条件を満たすメンバーを最大20人まで残せます。メンションとして受け付けられるには、その人がファイルを表示できる必要があります。
5. **保存**を選択します。メッセージ自体が変わり、2件目の親コメントが作成されていないことを確認します。
6. ページまたはメディアの位置を開き直します。編集では元の位置を別のPDFページ、再生時刻、バージョンに移せません。レビューする箇所が変わった場合は新しいコメントを投稿してください。

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Launch review.pdfの時系列のやり取りとファイル詳細パネル。編集するコメントの特定に使用します。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>画像は、編集操作を使う前に投稿者が正しいメッセージを確認できるファイルのコメントのやり取りを示しています。<a href="/screenshots/file-comment-thread-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**通知の動作。** 本文だけの修正では、通常のオーナーやコメントのやり取り参加者への通知は再送されません。新たにメンションされた条件を満たすメンバーには通知が届くため、修正で新しいレビュー担当者を指定できます。

**保存できない場合。** `Comment body is required`は編集内容が空であることを示します。`Comment too long (max 5000 characters)`が表示されたら短くしてください。`Too many mentions (max 20)`は宛先を減らす必要があることを示します。アクセス権やメンバー資格が変わった場合は、正しいワークスペースを開き直し、ファイルが表示されることを確認してから再試行してください。意図した変更を確認できない場合は**キャンセル**を選択します。保存済みのコメントはそのまま残ります。

## 結果

既存のメッセージに修正後の本文が表示され、コメントのやり取り内の位置と元の参照位置は維持されます。新しいメンション通知が作成されるのは、新たに追加された有効なメンションのみです。

## 関連ガイド

- [ファイルコメントの投稿者と返信について確認する](/files/comments-and-replies)
- [編集前に対象のコメントのやり取りを探す](/files/comments-open-file-thread)
