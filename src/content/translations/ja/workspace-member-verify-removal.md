---
{
  "articleId": "hc-workspace-member-verify-removal",
  "locale": "ja",
  "revision": 1,
  "title": "元メンバーのアクセス削除を確認する",
  "summary": "元メンバーがワークスペースへのアクセスを失ったことを確認し、残った有効なリンクと、元に戻せないメンバーシップ・リクエストの後処理を理解します。",
  "category": "workspaces",
  "articleSlug": "workspace-member-verify-removal",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/teams.tsx、apps/api/src/pages/api/team/members/[id].ts、apps/api/src/lib/upload-request/departure.ts、packages/test-harness/tests/team.int.test.tsでローカルの実装を確認しました。本番環境のメンバーは外していません。",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "ワークスペース メンバー 削除 確認",
    "ワークスペース メンバー管理",
    "dosyaヘルプ",
    "チーム クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "64fef70408fb546522ac776dbe382fc7ee55df60a40fc2c8007432bc29658920"
}
---
メンバーを外すとメンバーシップが削除され、キャッシュが無効化されますが、その人が作成した共有リンクは有効なままです。お気に入り、グループ、未終了のファイルリクエストは別途、可能な範囲で後処理されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" alt="オーナー以外の対象、残るリンクとリクエストの確認、Member removedの通知、セッションの拒否と後処理の確認を示す4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>削除するとメンバーシップは直ちに終了します。ファイルリクエストの後処理を確認し、残った共有URLやリクエストURLを別途失効させてください。<a class="workflow-map-full" href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-verify-removal-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- 他の人を外す操作には**ロールを管理**が必要です。メンバーは自分自身を外せます。
- 現在のオーナーは所有権を移譲するまで外せません。
- 重要な共有リンクとファイルリクエストを先に記録してください。メンバーシップの削除は元に戻せる切り替え操作ではありません。

## 手順

1. **チーム**を開き、名前とメールアドレスで対象を特定し、その行がワークスペースのオーナーでないことを確認してください。
2. 削除操作を選ぶ前に、そのメンバーの有効な共有リンクと未終了のファイルリクエストを確認してください。
3. 削除ボタンを選び、**メンバーを外す**ダイアログで名前を再確認してください。
4. **外す**を確定し、**メンバーを外しました — このワークスペースにアクセスできなくなりました。**を待ってください。
5. チーム画面を再読み込みし、**メンバー**からその人が消えたことを確認してください。該当する管理者には削除のアクティビティまたは通知が届きます。
6. 元メンバーのセッションでワークスペースが利用できないことを確認し、作成者のファイルリクエストが失効したことを確認してください。残っているリクエストや共有URLは手動で終了してください。

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="元メンバーのアクセス削除の確認に関する参考画面。メンバー、ロール、招待状態の一覧があるdosyaのチーム画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>元メンバーのアクセス削除の確認に関する参考画面。メンバー、ロール、招待状態の一覧があるdosyaのチーム画面。<a href="/screenshots/workspace-team-overview-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 永続的な影響と残るもの

メンバーシップの行は直ちに削除され、復元できません。再参加には新しい招待またはリンクの承認が必要です。お気に入り、フォルダーグループ、作成者が所有するファイルリクエストは削除後に後処理されます。アクセス削除はすでに確定しているため、後処理のエラーは無視されます。管理者は未終了のリクエストがないか確認してください。

既存のファイルはワークスペースに残ります。その人が作成した共有リンクは有効なままで、管理者への通知にはその件数が含まれます。メンバーを外すだけではリンクの失効にはなりません。

## 期待される結果

元メンバーはチーム画面から消え、ワークスペースを再び開けません。残るファイルリクエストをすべて確認して失効させ、意図して保持した共有リンクを記録します。

## トラブルシューティング

**Cannot remove the workspace owner. Transfer ownership first.** 所有権の移譲を完了してから再試行してください。

**You don’t have permission to remove members.** **ロールを管理**を持つ人に依頼してください。

**公開URLがまだ開きます。** メンバーの削除では共有リンクが意図的に保持されます。継続アクセスが不要なら共有画面からそのリンクを失効させてください。

**元メンバーのファイルリクエストがまだアップロードを受け付けます。** 削除後のリクエストの後処理は可能な範囲で行われます。**ファイルリクエスト**を開き、そのアカウントが作成したレコードを特定して残るURLをそれぞれ失効させてください。

## 関連ガイド

- [チームメンバーを招待する](/workspaces/invite-team)
- [メンバーを外す](/workspaces/member-removal)
