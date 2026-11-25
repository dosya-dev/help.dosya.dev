---
{
  "articleId": "hc-workspace-invite-revoke-stale",
  "locale": "ja",
  "revision": 1,
  "title": "不要になったワークスペース招待を無効化する",
  "summary": "保留中のメール招待を無効化し、そのURLが無効化されたことを示す応答を確認して、通知と既存のメンバー資格への影響を理解します。",
  "category": "workspaces",
  "articleSlug": "workspace-invite-revoke-stale",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/teams.tsx、apps/api/src/pages/api/team/invites/[id]/revoke.ts、apps/api/src/pages/api/invite/[token].ts、packages/test-harness/tests/team.int.test.tsをローカルで確認しました。本番環境の招待は無効化していません。",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "ワークスペース招待 無効化",
    "ワークスペース招待 セキュリティ",
    "dosyaヘルプ",
    "チーム クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "9c5796e2778a68c75863088887866adb1f3122cfde490f71d4eb8354bdeb8bc3"
}
---
保留中のメール招待は無効化すると直ちに使用できなくなります。承認済みのメンバーは削除されません。すでに参加している場合はメンバー削除の手順を使用してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" alt="行の対象確認、確認ダイアログ、招待の無効化完了、古いURLに対する無効化の応答を示す4段階の流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>対象の保留中の招待を無効化し、以前のURLがThis invite has been revokedを返すことを確認します。<a class="workflow-map-full" href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-revoke-stale-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- 操作するロールには、招待先のワークスペースで**メンバーを招待**が必要です。
- 無効化後に管理されたテストが必要な場合にのみ、古いURLを保存してください。操作が成功するまでは認証情報として扱います。
- 対象者がまだ承認していないことを確認してください。

## 手順

1. 招待に記載されたワークスペースで**チーム**を開きます。
2. **保留中の招待**で受信者のメールアドレス、ロール、招待者、残りの有効期間を照合します。
3. その行の**招待を取り消す**を選択し、**招待を無効化**ダイアログでアドレスを再確認します。
4. **招待を取り消す**を確定し、**招待を無効化しました — この招待は無効になりました。**を待ちます。
5. チームデータの再読み込み後に行が**保留中の招待**から消えたことを確認します。
6. 保存したURLをプライベートセッションで開き、参加画面ではなく**This invite has been revoked**が返ることを確認します。

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="不要なワークスペース招待の無効化に関する参考画面。受信者、ロール、招待操作を表示するdosyaの保留中の招待一覧。" width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>不要なワークスペース招待の無効化に関する参考画面。受信者、ロール、招待操作を表示するdosyaの保留中の招待一覧。<a href="/screenshots/workspace-pending-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 影響と取り消し

APIは無効化の時刻を保存し、その後の招待の照会にはHTTP 410を返します。招待先メールアドレスに既存のdosyaアカウントがある場合はアプリ内で無効化が通知されます。アカウントがないアドレスには追加のメールは送信されません。

無効化した招待を元に戻すことはできません。後から同じアドレスに招待を送ると、新しい識別子、トークン、ロール、7日間の有効期限が設定されます。承認済みのメンバー資格には影響しません。

## 期待される結果

不要な行が消え、以前のURLは無効化済みとして拒否されます。すでに承認したメンバーがこの操作によってワークスペースへのアクセスを失うことはありません。

## トラブルシューティング

**すでに無効化されています。** チームを再読み込みしてください。別の管理者が操作を完了しています。

**招待が見つかりません。** レコードが置き換えられたか、削除されたか、別のワークスペースに属しています。

**その人がメンバーに残っています。** 招待は以前に承認されています。有効な共有とファイルリクエストを確認してからメンバー削除の操作を使用してください。

## 関連ガイド

- [保留中の招待を確認する](/workspaces/workspace-pending-invites)
- [招待リンクを使う](/workspaces/invite-links)
