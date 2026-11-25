---
{
  "articleId": "hc-workspace-invite-link-policy-test",
  "locale": "ja",
  "revision": 1,
  "title": "ワークスペース招待リンクのポリシーをテストする",
  "summary": "プライベートセッションで招待リンクをテストし、割り当てたロール、有効期限、使用回数の上限を確認してから、使い捨てリンクを無効化します。",
  "category": "workspaces",
  "articleSlug": "workspace-invite-link-policy-test",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/teams.tsx、apps/api/src/pages/api/team/invite-link.ts、apps/api/src/pages/api/join/[token].ts、packages/test-harness/tests/team.int.test.tsを参照してローカルで確認しました。本番環境の招待リンクは使用していません。",
  "related": [
    "hc-workspace-pending-invites",
    "hc-workspace-invite-links"
  ],
  "keywords": [
    "ワークスペース 招待リンク ポリシー テスト",
    "ワークスペース招待のセキュリティ",
    "dosyaヘルプ",
    "チーム クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "44da1cd6bd6d1c3aa3835fa8dd5bbb836decad6fc67c14fcfc12a91275c29cc3"
}
---
招待リンクは保持者が使用できる認証情報です。作成者以外の条件を満たす非メンバーは、有効期限、使用回数、無効化、ワークスペースのメンバー上限によって承認が止まるまで、保存されたロールで参加できます。現在のメンバーには`already_member`が返され、以前の作成者も自分のURLを使用できません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" alt="保存されたロールと制限、有効なリンクの確認、条件を満たす非メンバーでのテスト、最後のメンバー削除とリンク無効化を示す4段階の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>リンクを作成していない非メンバーでテストしてください。現在のメンバーと作成者では承認の動作を確認できません。<a class="workflow-map-full" href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-invite-link-policy-test-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- リンクを作成する人には**メンバーを招待**が必要です。自分の権限の範囲内のロールに対してのみリンクを作成できます。
- まだワークスペースのメンバーではなく、リンクを作成していない使い捨てアカウントを選んでください。
- Webで選択できる使用回数は**無制限**、1、5、10、25、100回、有効期限は**該当なし**、1、7、30、90日です。

## 手順

1. 正しいワークスペースで**チーム → ワークスペースに招待 → 招待リンク**を開いてください。
2. **新しいメンバーのロール**、**最大使用回数**、**有効期限**を選び、**リンクを作成**に相当する**招待リンクを作成**を選択します。
3. **招待リンク**で表示されたロール、使用回数、有効期限を確認してからURLをコピーしてください。
4. プライベートブラウザセッションでURLを開き、使い捨てアカウントでサインインして、参加前に表示されるワークスペースとロールを確認します。
5. 1回承認し、**チーム**に戻って新しいメンバー行と増加した使用回数を確認してください。
6. 必要に応じて使い捨てメンバーを外し、テストした招待リンクで**招待を取り消す**を選択します。同じURLは再利用できません。

<figure class="help-screenshot"><a href="/screenshots/workspace-pending-2026-10-10.webp"><img src="/screenshots/workspace-pending-2026-10-10.webp" alt="ワークスペース招待リンクのポリシーテストの参考画面。受信者、ロール、招待操作を表示するdosyaの保留中の招待一覧。" width="1440" height="820" loading="lazy" decoding="async" /></a><figcaption>ワークスペース招待リンクのポリシーテストの参考画面。受信者、ロール、招待操作を表示するdosyaの保留中の招待一覧。<a href="/screenshots/workspace-pending-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 制限とセキュリティの動作

APIは`max_uses`として1〜10,000の整数または無制限を示すnull、`expires_in_days`として1〜3,650の整数または期限なしを示すnullを受け付けます。画面には意図的に少ない選択肢が用意されています。割り当てるロールにオーナーは指定できず、作成者が持たない権限を付与することもできません。

参加したテスト用メンバーを外してもリンクは自動で無効になりません。無効化はそのURLについて元に戻せず、アクティビティイベントを作成します。すでに参加した人は外されません。

## 期待される結果

プライベートセッションに目的のワークスペースとロールが表示され、承認が1回成功すると使用回数が増え、無効化した使い捨てURLでは別のアカウントが参加できなくなります。

## トラブルシューティング

**招待権限がありません。** 現在のロールに**メンバーを招待**がありません。

**このロールを招待する権限がありません。** 自分の権限に含まれる権限セットを持つロールを選択してください。

**リンクの承認が拒否されます。** 期限切れ、無効化、使用回数の上限、ワークスペースのメンバー上限が考えられます。別のリンクを作成する前に有効なリンクの行を確認してください。

**サインインしたアカウントをテストに使えません。** 現在のメンバーには`already_member`、以前の作成者には**You created this invite link. Ask another member to invite you.**が返されます。別の非メンバーアカウントを使用してください。

## 関連ガイド

- [保留中の招待を確認する](/workspaces/workspace-pending-invites)
- [招待リンクを使用する](/workspaces/invite-links)
