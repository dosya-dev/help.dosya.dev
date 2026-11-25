---
{
  "articleId": "hc-workspace-resend-invite",
  "locale": "ja",
  "revision": 1,
  "title": "ワークスペース招待を再送する",
  "summary": "有効なワークスペース招待を再送し、5分間の待機時間と、期限を延長せずに受信者に届く内容を確認します。",
  "category": "workspaces",
  "articleSlug": "workspace-resend-invite",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/teams.tsx、チーム・再送・招待承認API、apps/api/src/lib/workspace.ts、再送の待機時間に関するテストを照合しました。本番リクエストや実際の受信者メールを使用せずローカルで確認しました。",
  "related": [
    "hc-workspace-roles",
    "hc-invite-team"
  ],
  "keywords": [
    "ワークスペース 招待 再送",
    "チーム招待 再送",
    "招待 有効期限",
    "クラウドストレージ チーム"
  ],
  "sourceRevision": 6,
  "sourceHash": "372a7c941bb7a210d489dfe30e86a6aa392283ae869be78ad5ae2ad5baaf0a0c"
}
---
アドレスとロールは正しいものの、受信者が最初のメールを見つけられない場合は招待を再送します。dosyaはメールアドレスに紐付く同じ招待を再利用し、元の有効期限を維持します。無効化して再作成する操作とは異なります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" alt="チームページから、受信者、ロール、リンク、有効期限を変えずにワークスペース招待を再送する流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>再送すると、受信者、ロール、承認リンク、期限を変えずに既存の招待がもう一度メールで送られます。<a class="workflow-map-full" href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-light-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/workspace-resend-invite-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 再送前に

目的のワークスペースを開き、**チーム**を選択します。このページの読み込みには**チームへのアクセス**と**チームメンバーを表示**の両方が必要です。再送には**メンバーを招待**が必要で、この権限が有効なカスタムロールでも操作できます。

**保留中の招待**の行には受信者のメール、招待者、期限までの残り時間、割り当てられたロールが表示されます。最終送信時刻は表示されません。有効な招待だけが表示され、承認済み、無効化済み、期限切れのレコードは一覧から消えます。

送信前にメールアドレスとロールを確認してください。受信者は同じメールアドレスでサインインして承認する必要があります。アドレスやロールが誤っている場合は**招待を取り消す**を選んで新しい招待を発行してください。**再送信**ではどちらも編集できません。

## 手順

1. **チーム**の**保留中の招待**でアドレスを探します。
2. その行のロールバッジと**有効期限**の残り時間を確認します。
3. **再送信**を1回選択します。リクエスト中はボタンが無効になり、処理中の表示が出ます。
4. 招待メールがそのアドレスに再送されたことを示す**招待を再送しました**の通知を確認します。
5. 表示された期限までに、最新のdosya招待メールを開いて**招待を承認**を選択するよう受信者に依頼します。

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="受信者アドレス、招待者、期限の残り時間、ロール、リンクのコピー・再送・無効化の操作を表示する保留中の招待行。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>再送前に保留中の行を確認します。同じ承認URLを手動で送る場合はリンクのコピーを使えます。<a href="/screenshots/workspace-team-overview-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 受信者に届くもの

dosyaはワークスペース名、割り当てられたロール、承認・辞退リンク、既存の有効期限を含む招待メールを再送します。アドレスがすでにdosyaアカウントに属する場合、元の招待は**招待を承認**操作のあるアプリ内通知と、有効な場合はプッシュ通知でも届いています。

再送しても最初の招待で設定された7日間の有効期間はリセットされません。トークンとロールも変わりません。同じ招待を続けて送る場合、最初の送信または最後に成功した再送から5分間の待機が必要です。

再送してもメンバーの席は予約されません。無料プランのワークスペースに参加できるのはオーナー以外のメンバー最大5人で、dosyaは承認時に再度上限を確認します。先に満員になると、承認時に**Free plan workspaces can have at most 5 members. Upgrade to add more.**が返されます。

## 再送に失敗した場合

- **This invite was just re-sent. Try again in N minutes.** 5分間が過ぎるまで待ってください。繰り返しクリックしても短縮されません。
- **This invite has expired. Send a new one.** **ワークスペースに招待**を開いて**メールで招待**を使い、代わりの招待を作成してください。期限切れのリンクは再有効化できません。
- **This invite was already accepted**または**This invite was revoked**は保存された招待が再送できないことを示します。**チーム**を更新して現在のメンバーと保留行を読み込みます。
- **You don't have permission to resend invites**はロールに**メンバーを招待**がないことを示します。ロール管理者に権限を追加するか再送を依頼してください。
- **Email is not configured on this server**または**The email could not be sent. Try again later.** 再送の成功は記録されていません。後で再試行するか、**リンクをコピー**を使って別の手段で有効なURLを送信してください。

無効化は直ちに実行され、元に戻せません。無効化したリンクでの参加はできなくなり、既存のdosyaアカウントを持つ招待された人にはアプリ内で取り消しが通知されます。その後は新しい招待が必要です。

## 期待される結果

送信者に**招待を再送しました**が表示され、受信者には同じ保留中の招待について新しいメールが届きます。行には元のロールと期限までの残り時間が維持され、再送は招待のアクティビティとしても記録されます。

## 関連ガイド

- [ワークスペースのロール](/workspaces/roles)
- [チームメンバーを招待する](/workspaces/invite-team)
