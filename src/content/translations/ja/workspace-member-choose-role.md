---
{
  "articleId": "hc-workspace-member-choose-role",
  "locale": "ja",
  "revision": 1,
  "title": "招待前にワークスペースのロールを選ぶ",
  "summary": "招待前に組み込みロールまたはカスタムロールを選び、招待者の権限の上限を適用して、作業に必要な最小限のアクセスを確認します。",
  "category": "workspaces",
  "articleSlug": "workspace-member-choose-role",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/teams.tsx、apps/web/src/pages/role-create.tsx、apps/api/src/pages/api/team/invite.ts、apps/api/src/pages/api/invite/[token].ts、apps/api/src/lib/role-rank.tsをローカルで確認しました。本番環境で招待は作成していません。",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "ワークスペース メンバー ロール 選択",
    "ワークスペース メンバー管理",
    "dosyaヘルプ",
    "チーム クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "15673f53a307bd8f9011b34cd12dbc8cb5a7e34bb2b01d1ffe4bb5ca907faf26"
}
---
招待に保存されたロールは、承認時に新しいメンバーの権限の組み合わせになります。カスタムロールの名前だけではセキュリティ上の意味は決まらないため、具体的に必要な操作に基づいて選択してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" alt="必要な作業、権限と制限の確認、正確なメール招待、保留中の招待とチームでの確実な確認を示す4段階の流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>公開の承認ページでは保存されたカスタムロールが適用される場合でもMemberと表示されることがあるため、保留中の招待とチームでロールを確認してください。<a class="workflow-map-full" href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-choose-role-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- アカウントに**メンバーを招待**が必要です。選べるのは自分の有効な権限に含まれるロールだけの場合があります。
- **オーナー**は招待で割り当てられません。所有権は移譲の手順で変更します。
- 直接のメール招待は7日間有効で、受信者のアドレスに紐付きます。

## 手順

1. その人が実際に必要とするページ、ファイル操作、チーム業務、プロトコルアクセスを列挙します。
2. 候補ごとに**ロールの権限を表示**を開き、36個すべてのスイッチとIP、利用時間、使用量の制限を確認します。
3. 必要な作業を可能にする最も限定的なロールを選びます。ページへのアクセスと操作権限は別であることに注意してください。
4. **チーム → ワークスペースに招待 → メールで招待**を開き、正確な受信者アドレスを追加します。
5. **ロール**で確認済みの値を選び、**招待を送信**を選択します。
6. **招待を送信しました。**を確認し、新しい**保留中の招待**の行で正確なロールを調べて、承認後のメンバーのロールを**チーム**で確認します。

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="メンバー、ロール、招待の状態を一覧表示するdosyaのワークスペースのチーム画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>招待前のワークスペースロール選択に関する参考画面。メンバー、ロール、招待の状態を表示するチーム画面。<a href="/screenshots/workspace-team-overview-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## ロールの範囲

組み込みの**閲覧者**は閲覧が中心、**メンバー**は通常のファイル作業、**管理者**はメンバーとワークスペースのコンテンツの管理を担います。この要約だけに頼らず実際の権限を確認してください。カスタムロールでは、作成者が付与できる権限の範囲内で登録項目を組み合わせられます。

受信者は承認時に提示されたロールを変更できません。招待の表示用GETはすべてのカスタムロールを**メンバー**と表示しますが、承認のPOSTは保存されたカスタムロールIDを適用します。承認前は**保留中の招待**、承認後は**チーム**のメンバー行を信頼できるロールの確認先としてください。保留中の行が誤っている場合は無効化して新しく招待してください。再送では元のロールが維持されます。

## 期待される結果

チームの保留中と承認済みの行に意図したロールが表示され、その権限は招待者が付与できる範囲内で、メンバーは不要な管理アクセスなしに作業できます。

## トラブルシューティング

**このロールで招待する権限がありません。** 自分の権限にすべて含まれるロールを選ぶか、より広い権限を持つ管理者に依頼してください。

**無効なロールです。** チームを再読み込みしてください。カスタムロールが削除されたか、別のワークスペースに属している可能性があります。

**このメールアドレスの招待はすでに保留中です。** 重複を作成せず、その行を確認して再送または無効化してください。

**カスタムロールなのに承認ページにMemberと表示されます。** 公開の招待GETにおける表示上の制限です。**保留中の招待**を確認してから承認を完了し、その後**チーム**で保存されたロールを確認してください。

## 関連ガイド

- [チームメンバーを招待する](/workspaces/invite-team)
- [メンバーを削除する](/workspaces/member-removal)
