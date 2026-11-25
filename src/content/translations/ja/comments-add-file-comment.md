---
{
  "articleId": "hc-comments-add-file-comment",
  "locale": "ja",
  "revision": 1,
  "title": "dosyaのファイルにコメントを追加する",
  "summary": "ページや再生位置のアンカー、メンション、分かりやすいレビュー内容を含むコメントを追加し、投稿者、時刻、宛先への通知状態を確認します。",
  "category": "files",
  "articleSlug": "comments-add-file-comment",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/comments/comments-panel.tsx、apps/web/src/components/comments/mention-composer.tsx、apps/api/src/pages/api/comments/index.tsを照合しました。このコードに基づく手順は本番環境のスモークテストではありません。",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "ファイルにコメントを追加",
    "ファイルコメントと返信",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "520ac4ee0721d3e944da22e97d4c74c1c2be0e61ec02b4098be1c5c2682864d0"
}
---
コメントを使うと、レビューの決定事項を対象ファイルのそばに残せます。ウェブビューアーでは、入力欄にフォーカスした時点のPDFページやメディアの再生位置もコメントに記録できます。

<figure class="help-screenshot"><a href="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp" alt="コメントを開き、短いテストを書き、投稿者と時刻を確認してからやり取りを更新する4段階の図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>この図はファイルコメントを1件投稿し、やり取りに残っていることを確認する流れを示しています。<a href="/screenshots/comments-add-file-comment-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**始める前に。** ファイルが属するワークスペースにサインインしてください。ワークスペースのメンバー資格、ファイルへのアクセス、`access_files`権限が必要です。完全ロックが設定されたフォルダーは先にロックを解除してください。ファイル自体のダウンロードロックはやり取りを妨げません。

## 手順

1. **ファイル**を開いて項目を選び、プレビューを開きます。インスペクターで**コメント**を選択します。タブ横の数は、このファイルにすでに付いたメッセージの数です。
2. PDFの場合は入力欄にフォーカスする前に対象ページを表示します。音声や動画の場合は先に該当位置へ移動します。dosyaはPDFのページを1以上、メディアの位置を0以上の整数ミリ秒で記録します。
3. **コメントを入力…@でメンションできます。**に決定事項、変更の依頼、後で場所を特定できるだけの情報を入力します。本文の前後の空白は除去され、本文には文字を入力する必要があります。上限は5,000文字で、4,500文字を超えるとカウンターが表示されます。
4. `@`を入力し、ファイルを表示できる同僚を選びます。入力後150 ms待ってから最大50人の対象メンバーを検索し、最大10件の候補を表示します。1件のコメントでメンションできるのは最大20人です。
5. **送信**を選択するかEnterキーを押します。改行にはShift+Enterを使います。入力メソッドの変換中にEnterキーを押しても送信されません。
6. 新しい項目に自分の名前と時刻が表示されていることを確認します。ページや再生位置を付けた場合は、アンカーを使って同じ位置に戻れます。

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="Launch review.pdfのdosyaコメントページ。日付ごとのメッセージ、ファイル詳細のサイドバー、入力欄が表示されています。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>参考画像にはLaunch review.pdfのやり取りと、ファイルのプロパティ、ファイル表示、ダウンロード、入力欄が表示されています。<a href="/screenshots/file-comment-thread-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**他の人への通知。** 条件を満たすメンション先の各メンバーにコメント通知が1件届きます。投稿者がファイルのオーナーでない場合はオーナーにも通知されます。他の参加者にも通知される場合がありますが、オーナーまたはメンション先としてすでに通知された人には重複しません。フォルダーコメントの通知は別のもので、このファイルの手順では使われません。

**投稿できない場合。** `Comment body is required`は前後の空白を除くと本文が空になることを示します。`Comment too long (max 5000 characters)`が表示されたら本文を短くしてください。`Too many mentions (max 20)`が表示されたら宛先を減らしてください。それ以外の場合、ビューアーには**コメントを投稿できませんでした。**、独立したページでは見出しと本文にそれぞれ**コメントを投稿できませんでした。**と表示されます。遅れて成功した投稿を重複させないよう、再試行前に更新してください。

## 結果

コメントが投稿者の情報と時刻とともに古い順に1回表示されます。指定したページ、再生位置、バージョンとの紐づけはそのメッセージに維持されます。アクセスできないメンション候補は表示されず、除外されます。

## 関連ガイド

- [ファイルコメントの一連の手順を確認する](/files/comments-and-replies)
- [プレビューでファイルを開く](/files/preview-files)
