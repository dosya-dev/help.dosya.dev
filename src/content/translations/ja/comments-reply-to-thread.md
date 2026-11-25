---
{
  "articleId": "hc-comments-reply-to-thread",
  "locale": "ja",
  "revision": 1,
  "title": "ファイルコメントに返信する",
  "summary": "ファイルの最上位コメントに返信し、現在の制限内でメンションを使います。アクセスの変更や投稿の失敗への対処方法も説明します。",
  "category": "files",
  "articleSlug": "comments-reply-to-thread",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/comments/comments-panel.tsx、mention-composer.tsx、api.ts、apps/mobile/app/comments.tsx、apps/mobile/src/comments/api.ts、apps/api/src/pages/api/comments/index.ts、apps/api/src/lib/comments/gate.ts、コメントルートのテストを使ってローカルでコードを検証しました。本番環境にはコメントを投稿していません。2026-10-22に削除確認を限定的に再確認：apps/mobile/app/comments.tsxは返信も削除される警告を含むConfirmDialogを表示し、apps/web/src/components/comments/comments-panel.tsxとapps/web/src/pages/comments.tsxは確認なしで直接削除します。記事全体のlastReviewed日は変更していません。",
  "related": [
    "hc-file-comments",
    "hc-preview-files"
  ],
  "keywords": [
    "コメント 返信",
    "ファイルのコメントと返信",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "ab721659967687e79abd9257358f2f94fc0aabca33885553bfd167c006a910a5"
}
---
返信は親コメントと同じファイルのやり取りに属します。ブラウザでは最上位コメントの下に返信が表示されます。モバイルでは階層のないチャット形式で、親コメントの引用が表示されます。

現在のワークスペースメンバーであり、ファイルページにアクセスでき、対象ファイルを表示できる必要があります。フォルダーのアクセス制限、非表示ルール、ロックを解除していない完全ロックの上位フォルダーにより、やり取りへのアクセスが拒否されることがあります。

<figure class="help-screenshot"><a href="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp"><img src="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp" alt="ReplyからReplying toの表示を経て、ブラウザで返信が親の下に表示されるまでの流れ。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>下書きの返信先を指定して1回送信し、親の下への表示または引用を確認します。<a href="/screenshots/comments-reply-to-thread-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- ファイルのプレビューを開いて**コメント**を選択するか、モバイルではファイルの操作メニューから**コメント**を開きます。
- 入力前にファイル名と親コメントの投稿者名を確認します。
- コメント本文は5,000文字以内です。4,500文字を超えるとカウンターが表示され、空欄または上限を超えるテキストでは送信できません。

## 手順

1. ブラウザでは最上位コメントの下の**返信**を選択します。そこでは返信自体に別の返信ボタンは表示されません。
2. モバイルでは対象の吹き出しの返信操作を押します。表示されているコメントはどれでも親に選べます。
3. 入力欄に**NAMEへの返信**と表示されることを確認します。別の人の名前が表示されている場合は、ブラウザでは**キャンセル**、モバイルでは**返信をキャンセル**を使います。
4. 返信を入力します。ブラウザでは@を入力すると150 msの待機後に対象者を検索します。自分以外のユーザーを最大20人までメンションできます。
5. ブラウザでは**送信**を選択するかEnterを押します。Shift+Enterで改行できます。モバイルでは**コメントを送信**をタップします。
6. ファイルを離れる前に送信が完了したことを確認します。ブラウザでは返されたコメントが現在のやり取りに追加されます。モバイルではサーバーが受け付けてから入力欄がクリアされ、再読み込みされます。

返信に時刻やPDFページのアンカーを付けることはできません。サーバーは前後の空白を取り除き、親コメントが同じファイルにまだ存在するか確認します。削除済みか別のファイルに属する場合は「Parent comment not found」と404を返します。制限されたメンバー情報を露出しないよう、ファイルを表示できないメンション先は通知なしで除外されます。

<figure class="help-screenshot"><a href="/screenshots/file-comment-thread-2026-10-12.webp"><img src="/screenshots/file-comment-thread-2026-10-12.webp" alt="選択した最上位の親コメントの下に返信がインデントされたファイルのCommentsパネル。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>ブラウザではインデントで親コメントを示します。モバイルでは代わりに返信の吹き出しに親コメントの抜粋を引用します。<a href="/screenshots/file-comment-thread-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 想定される結果

受け付けられた返信が、サインイン中の投稿者と親コメントとの関係を示して1回表示されます。ブラウザでは返信が最上位コメントの下に表示され、モバイルでは親の投稿者と本文の抜粋が引用されます。

自分の返信を削除すれば投稿を取り消せます。最上位の親コメントを削除する場合は注意してください。モバイルの確認画面では返信も削除されると警告されますが、ウェブの削除操作では確認画面は表示されません。サーバーはその配下を削除します。

## トラブルシューティング

**やり取りを読み込めない場合。** ブラウザでは「コメントを読み込めませんでした。」、モバイルでは「この会話を読み込めませんでした。」と表示されます。ワークスペース、ファイルへのアクセス、対象の表示権限、フォルダーのロック解除状態を確認してから再試行してください。

**送信が無効のままの場合。** 空白だけの内容を取り除くか、前後の空白を除いた返信を5,000文字以内にしてください。

**投稿できなかった場合。** どちらのクライアントでも入力した本文と選択した返信先は保持されます。エラー通知を読み、アクセスや接続の問題を解決してから、下書きを重複して送信しないよう、1回だけ送信してください。

## 関連ガイド

- [ファイルにコメントする](/files/comments-and-replies)
- [ファイルをプレビューする](/files/preview-files)
