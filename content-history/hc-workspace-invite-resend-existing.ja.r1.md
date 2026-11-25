---
{
  "articleId": "hc-workspace-invite-resend-existing",
  "locale": "ja",
  "revision": 1,
  "title": "保留中のワークスペース招待を再送する",
  "summary": "有効な7日間の招待をトークン、ロール、有効期限を変えずに再送し、5分間の待機期間に従って保留中の行を確認します。",
  "category": "workspaces",
  "articleSlug": "workspace-invite-resend-existing",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/teams.tsx、apps/api/src/pages/api/team/invites/[id]/resend.ts、apps/api/src/pages/api/team.ts、packages/test-harness/tests/team.int.test.tsを参照してローカルで確認しました。本番環境のメールは送信していません。",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-correct-email",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "ワークスペース 招待 再送",
    "保留中 チーム 招待メール",
    "dosya 招待 届かない",
    "招待 重複 防止",
    "ワークスペース メンバー 招待",
    "チーム クラウドストレージ",
    "dosyaヘルプ"
  ],
  "sourceRevision": 6,
  "sourceHash": "a9fa268d7503a47a25d27171a96c7dd4d78edd7c9c591b8a8e4ae7f1bed6876c"
}
---
再送は同じメールアドレスに紐付いた招待と残りの有効期限を使用します。別のメッセージは送られますが、2件目の保留行の作成、7日間の有効期限の延長、割り当てたロールの変更は行われません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" alt="正確な保留中のメールアドレス、有効な招待の状態、Invite resentの確認、最新のメールからの承認を示す4段階の再送手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>既存の有効な行を1回再送し、ロールと有効期限を維持して、受信者が一致するアカウントで最新のメールを使うようにします。<a class="workflow-map-full" href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-resend-existing-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- ロールには**メンバーを招待**が必要で、送信メールが設定されている必要があります。
- **保留中の招待**で正確な受信者、招待者、ロール、残りの有効期限を確認してください。
- 再送前に、受信者に迷惑メール、隔離、フィルターの確認を依頼してください。

## 手順

1. **チーム**を開き、**保留中の招待**で正確なメールアドレスを探してください。
2. ロールと**有効期限**の値を確認します。承認済み、無効化済み、期限切れの招待は再送できません。
3. 別の招待を作成せず、その行の**再送信**を1回選択してください。
4. **招待を再送しました。 — 招待メールを_address_に再送しました。**を待ってください。
5. ページに元のロールと有効期限を持つ保留行が1件だけ残っていることを確認します。
6. 受信者に最新のメールを使用し、承認前に同じメールアドレスでサインインするよう依頼してください。

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="受信者、ロール、Copy link、Resend、Revokeの操作を表示するdosyaチームページの保留中の招待一覧。" width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>確認済みの既存行の<strong>再送信</strong>を使用してください。別の招待の作成は不要で、アクセスの確認を難しくする場合があります。<a href="/screenshots/workspace-pending-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 送信とタイミング

最初の送信と成功した各再送の時点から5分間の待機期間が始まります。早すぎる再試行には**This invite was just re-sent. Try again in … minute(s).**が返されます。サーバーが`last_sent_at`を更新するのはメール送信が成功した後だけです。

再送後もURLと有効期限は変わりません。**リンクをコピー**は保持者が使用できるURLを表示するため、信頼できる直接の経路でのみ使用してください。

## 期待される結果

dosyaに**招待を再送しました**が表示され、保留中のレコードが1件残り、受信者は元の有効期限までに変更されていないメールアドレスに紐付く招待を開けます。

## トラブルシューティング

**This invite has expired. Send a new one.** アドレスとロールを再確認してから新しい招待を作成してください。

**The email could not be sent. Try again later.** 送信が失敗し、待機期間のタイムスタンプは更新されていません。待ってから1回だけ再試行してください。

**受信者にメールアドレスの不一致が表示されます。** 正確な招待先アドレスでサインインする必要があります。再送しても招待の宛先は変わりません。

## 関連ガイド

- [保留中の招待を確認する](/workspaces/workspace-pending-invites)
- [誤ったメールアドレスへの招待を修正する](/workspaces/workspace-invite-correct-email)
- [招待リンクを作成・管理する](/workspaces/invite-links)
