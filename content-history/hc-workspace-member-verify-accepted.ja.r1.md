---
{
  "articleId": "hc-workspace-member-verify-accepted",
  "locale": "ja",
  "revision": 1,
  "title": "招待を承認したメンバーを確認する",
  "summary": "招待が有効なワークスペースのメンバーシップになったことを確認し、割り当てられたロールとフォルダーの範囲を確認して、受信者自身のセッションでアクセスをテストします。",
  "category": "workspaces",
  "articleSlug": "workspace-member-verify-accepted",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/teams.tsx、apps/api/src/pages/api/invite/[token].ts、apps/api/src/pages/api/team.ts、apps/api/src/lib/notifications/catalog.ts、packages/test-harness/tests/team.int.test.tsでローカルの実装を確認しました。本番環境のアカウントはワークスペースに参加していません。",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "ワークスペース メンバー 承認 確認",
    "ワークスペース メンバー管理",
    "dosyaヘルプ",
    "チーム クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "bb6b2c246fd0b3f4aa13369abdedbf0d8e2e959f5c064c5df324a5f799545747"
}
---
承認できるのは招待のメールアドレスと一致するアカウントでサインインした場合だけです。サーバーはメンバーシップの作成と招待の承認済みへの変更を同時に行い、ダッシュボードに移動します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" alt="承認前の件数、保留行の削除、完全なメンバー行、許可と拒否のアクセステストを示す4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>チーム画面と受信者のセッションの両方で承認を確認してください。保留行が消えただけでは実効権限は確認できません。<a class="workflow-map-full" href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-accepted-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- 認証情報を求めず、受信者に使用したアカウントのメールアドレスを確認してください。
- 想定するワークスペース、ロール、必要なフォルダーの範囲を控えてください。
- チーム画面の閲覧者には**チームへのアクセス**と**チームメンバーを表示**が必要です。

## 手順

1. 招待先ワークスペースで**チーム**を開き、現在の**メンバー**と**保留中の招待**の件数を控えてください。
2. 招待された正確なメールアドレスでサインインした状態で招待を開き、承認操作を選択するよう受信者に依頼してください。
3. チーム画面を再読み込みし、**保留中の招待**からメールアドレスが消えたことを確認してください。
4. **メンバー**でその人を探し、名前、メールアドレス、ロール、**ワークスペース全体**またはフォルダー名を確認してください。
5. メンバーのプロフィールを開き、**参加日**と**最終アクティビティ**を確認してください。最初の操作が記録される前は**アクティビティはまだありません**でも正常です。
6. 受信者のセッションでクライアントを再読み込みし、許可された操作と除外された操作を1つずつテストしてください。

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="招待を承認したメンバーの確認に関する参考画面。メンバー、ロール、招待状態の一覧があるdosyaのチーム画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>招待を承認したメンバーの確認に関する参考画面。メンバー、ロール、招待状態の一覧があるdosyaのチーム画面。<a href="/screenshots/workspace-team-overview-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 承認による変更

有効な承認ではメンバーシップが1件追加され、招待が承認済みとなり、`member_joined`が記録されて`/dashboard`に移動します。オーナーと管理者には、参加者、ワークスペース、ロール、権限の概要を示す通知が届きます。

ドメインポリシーやワークスペースのメンバー数上限によって参加が拒否された場合、招待は消費されません。すでにメンバーであった場合、dosyaは重複するメンバーシップを作らず、招待を承認済みにして移動します。

## 期待される結果

チーム画面に想定するロールと範囲の有効なメンバーが1人表示され、保留行が消え、受信者の許可と拒否のテストが実効設定と一致します。

## トラブルシューティング

**This invite was sent to … You’re logged in as ….** サインアウトし、招待先のアカウントを使用してください。招待の宛先は変更できません。

**This invite has expired, been revoked, or already been accepted.** 新しい招待を発行する前に、招待者にチーム画面の確認を依頼してください。

**行は表示されますがアクセスが更新されません。** ロールを変更する前に約60秒待って再読み込みし、再テストしてください。

## 関連ガイド

- [チームメンバーを招待する](/workspaces/invite-team)
- [メンバーを外す](/workspaces/member-removal)
