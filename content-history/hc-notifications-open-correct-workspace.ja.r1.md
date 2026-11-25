---
{
  "articleId": "hc-notifications-open-correct-workspace",
  "locale": "ja",
  "revision": 1,
  "title": "通知を正しいワークスペースで開く",
  "summary": "複数のワークスペースがある場合に通知を安全に開き、現在のコンテキストを確認して、メンバーシップや対象の表示状態が変わった場合に対処します。",
  "category": "account",
  "articleSlug": "notifications-open-correct-workspace",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/src/files/WorkspaceSwitcher.tsx、apps/mobile/src/files/workspaceStore.ts、apps/mobile/app/notifications.tsx、apps/mobile/src/notifications/actionPath.ts、apps/api/src/lib/notifications/query.tsとワークスペース切り替えテストを照合してローカルで確認しました。本番環境の対象は開いていません。",
  "related": [
    "hc-notification-preferences",
    "hc-notification-troubleshoot"
  ],
  "keywords": [
    "通知 正しいワークスペースで開く",
    "通知の配信診断",
    "dosyaヘルプ",
    "安全なクラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "16aec278f836ce00da611c570bb7df492def43999a4629fad2bf58f85f2a8891"
}
---
通知履歴はアカウントに属しますが、ファイル、チーム、共有、権限はそれぞれのワークスペースに属します。複数のワークスペースに同じ名前がある場合は、操作する前にコンテキストを確認してください。

<figure class="help-screenshot"><a href="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp"><img src="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp" alt="アカウントの本人確認、現在のワークスペース、メンバーシップ、対応するモバイルのルートを確認する通知対象の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>アカウント全体の通知でも、対象を開くには正しいワークスペースのコンテキストが必要です。<a href="/screenshots/notifications-open-correct-workspace-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. 通知を開く前に、設定またはプロフィールでサインイン中のメールアドレスを確認してください。
2. 通知のタイトルや本文でワークスペース名または対象名を確認してください。受信トレイ自体は、ヘッダーに表示中のワークスペースで絞り込まれません。
3. ワークスペース名をタップし、**自分のワークスペース**の下から目的の項目を選択してください。クエリの更新中は、スマートフォンに**ワークスペースを切り替え中…**が2秒間表示されます。
4. 通知に戻り、対応するアクションまたは行のリンク先を開いてください。
5. 対象固有の警告を閉じたり、編集やダウンロードを行ったりする前に、ファイル、チーム、共有の名前が選択したワークスペースと一致するか確認してください。

<figure class="help-screenshot"><a href="/screenshots/account-profile-identity-2026-10-12.webp"><img src="/screenshots/account-profile-identity-2026-10-12.webp" alt="アカウント全体の通知とワークスペースのメンバーシップを照合するためのdosyaプロフィールの本人確認情報。" width="1200" height="630" loading="lazy" decoding="async" /></a><figcaption>リンク先の対象を操作する前に、アカウントとワークスペースのコンテキストが両方とも一致している必要があります。<a href="/screenshots/account-profile-identity-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

モバイルのルートマッピングは`/files/:id`を対応するファイル画面に変換し、ファイル、共有、チーム、ワークスペース、プロフィール、通知、Vaultのルートに対応しています。ルート自体がアクセス権を付与することはありません。現在のメンバーシップ、フォルダーのアクセス制限、ロック、非表示項目のルール、ロール権限は移動先のAPIで確認されます。

同じワークスペースを選んでも何も起こらず、切り替え画面も表示されません。現在のワークスペースが保存されていない場合、アプリは最初に返されたメンバーシップを表示して保存します。別のワークスペースからの通知にはこの選択が合わない場合があるため、名前を確認してください。

## 想定される結果

目的のアカウントとワークスペースで対象が開くか、アクセスできないワークスペースの内容を公開せずにアクセスが拒否されます。

## トラブルシューティング

**通知を開くと違うファイル一覧が表示される。** ワークスペースのヘッダーを確認してください。アカウント全体の受信トレイの行は、現在選択中とは別のメンバーシップを参照している場合があります。

**ワークスペースが見つからない。** メンバーシップが終了したか、現在のアカウントが違う可能性があります。新しい招待を依頼する前に**自分のワークスペース**を確認してください。

**リンク先は開くが、項目を利用できない。** 通知の作成後に項目が移動されたか、ゴミ箱に移動、非表示、ロック、完全削除された可能性があります。現在のワークスペースのオーナーに状態の確認を依頼してください。

## 関連ガイド

- [複数のワークスペースにまたがる通知の設定を確認する](/account/notification-preferences)
- [通知のワークスペースの不一致を解決する](/troubleshooting/notifications)
