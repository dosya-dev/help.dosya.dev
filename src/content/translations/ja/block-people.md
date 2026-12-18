---
{
  "articleId": "hc-block-people",
  "locale": "ja",
  "revision": 1,
  "title": "ユーザーをブロックする、ブロックを解除する",
  "summary": "dosyaで特定の人のコメント、共有リンク、ワークスペースへの招待が表示されないようにし、あとからブロック中のユーザーの一覧で元に戻します。",
  "category": "account",
  "articleSlug": "block-people",
  "status": "published",
  "lastReviewed": "2026-12-18",
  "verification": "2026-12-18にapps/api/migrations/0542_user_blocks.sql、apps/api/src/lib/blocks.ts、apps/api/src/pages/api/me/blocks.ts、apps/api/src/pages/api/me/blocks/[id].ts、apps/api/src/lib/notifications/notify-event.ts、apps/api/src/pages/api/team/invite.ts、apps/api/src/pages/api/shares/with-me.ts、apps/api/src/pages/api/comments/index.ts、apps/mobile/src/moderation/useBlockPerson.tsx、apps/mobile/app/{blocked-people,comments,notifications}.tsx、apps/mobile/app/shares/index.tsx、apps/mobile/app/(tabs)/settings.tsx、apps/desktop/src/renderer/components/safety/BlockConfirmDialog.tsx、apps/desktop/src/renderer/components/settings/BlockedPeopleSection.tsx、apps/desktop/src/renderer/pages/{ProfilePage,SharedLinksPage,NotificationsPage}.tsx、モバイルとデスクトップのen.jsonカタログと照合してローカルで確認しました。ウェブアプリにはブロックの操作もブロック中のユーザーのページもありません。本番環境ではテストしていません。",
  "related": [
    "hc-report-content",
    "hc-invite-team",
    "hc-notification-troubleshoot",
    "hc-comments-open-file-thread"
  ],
  "keywords": [
    "ユーザーをブロック",
    "特定の人をブロック",
    "ブロック解除",
    "ブロック中のユーザー",
    "送信者をブロック",
    "招待を受け取らない",
    "コメントを非表示にする",
    "ワークスペースの招待をブロック"
  ],
  "sourceRevision": 1,
  "sourceHash": "6b5a3bddce45a52ee5a9c8a9b5a381ab249d4da97f93eeed20d973fba5c2dc92"
}
---
ブロックすると、特定の人がdosyaで自分に連絡できなくなります。その人のコメント、その人から共有されたリンク、その人からのワークスペースへの招待が表示されなくなり、その人の操作をきっかけとする通知やメールも届かなくなります。相手には知らされません。ブロックとブロックの解除は、dosyaのスマートフォンのアプリとデスクトップアプリで行えます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-light-href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/block-people-help-workflow-2026-12-18-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/block-people-help-workflow-2026-12-18-dark.webp" type="image/webp" /><img src="/screenshots/block-people-help-workflow-2026-12-18.webp" alt="4つのパネルで、コメントのブロックの選択肢、確認のダイアログ、ブロック中のユーザーの一覧、ブロック解除のボタンを示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ブロックは一方向で、相手には通知されません。元に戻すときはブロック中のユーザーの一覧を使います。<a class="workflow-map-full" href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-light-href="/screenshots/block-people-help-workflow-2026-12-18.webp" data-dark-href="/screenshots/block-people-help-workflow-2026-12-18-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## ブロックの場所

- **コメント：** スマートフォンのアプリでは、ほかの人のコメントの横にある**その他の操作**をタップし、**{name}をブロック**（{name}はその人の名前）を選んでください。デスクトップアプリでは、ファイルの詳細パネルにあるコメントの横のブロックのアイコンを使ってください。
- **共有リンク：** スマートフォンでは**自分に共有**にあるリンクのメニューから**送信者をブロック**を選んでください。デスクトップアプリでは、**共有**ページの**共有されたリンク**タブにあるアイコンを使ってください。
- **ワークスペースへの招待：** 通知に表示される招待で**このユーザーをブロック**（デスクトップアプリでは**この人をブロック**）を選んでください。

## ブロックで変わること

- その人のコメントは、返信も含めてファイルのスレッドに表示されなくなります。
- その人から共有されたリンクは、自分に共有されたリンクの一覧から消えます。
- その人からのワークスペースへの招待は届かなくなります。相手の画面では、招待は送信済みのまま表示されます。
- アップロードや共有など、その人の操作をきっかけとする通知やメールは送られなくなります。

ブロックしても、両方が参加しているワークスペースから相手が外れることはありません。また、相手のファイルは「ファイル」に引き続き表示されます。相手をワークスペースから外してほしい場合は、ワークスペースのオーナーか管理者に依頼してください。有害なものを知らせたい場合は、あわせて[報告](/account/report-content)してください。

## 手順

1. ブロックしたい人のコメント、共有リンク、招待のいずれかを開きます。
2. **{name}をブロック**、**送信者をブロック**、**このユーザーをブロック**のいずれかを選びます。
3. **よろしいですか？**のダイアログで、その人のコメント、共有、招待が表示されなくなるという説明を読み、**ブロック**を選択します。
4. スマートフォンで元に戻すには、**設定**を開き、**環境設定**の下の**ブロック中のユーザー**を選択します。デスクトップアプリでは、サイドバーの下部にある自分の名前を選び、**ブロック中のユーザー**タブを開きます。
5. その人の横にある**ブロック解除**（デスクトップアプリでは**ブロックを解除**）を選択し、ダイアログでもう一度同じボタンを選んで確定します。
6. **ブロックを解除しました**というメッセージが表示され、その人が一覧から消えたことを確認します。

## 期待される結果

ブロックすると、アプリに**ブロックしました**と表示され、開いていた画面からその人のコメントやリンクが消えます。ブロックを解除すると、その人のコメント、共有、招待が再び表示されます。ブロックしている人がいない場合、一覧にはスマートフォンでは**ブロック中のユーザーはいません**、デスクトップアプリでは**ブロックしている人はいません。**と表示されます。

## 関連ガイド

- [ファイル、コメント、共有リンクを報告する](/account/report-content)
- [ワークスペースにメンバーを招待する](/workspaces/invite-team)
- [ファイルのコメントを開く](/files/comments-open-file-thread)
