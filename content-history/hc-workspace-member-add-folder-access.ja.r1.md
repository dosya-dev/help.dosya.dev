---
{
  "articleId": "hc-workspace-member-add-folder-access",
  "locale": "ja",
  "revision": 1,
  "title": "ワークスペースメンバーのフォルダーアクセスを設定する",
  "summary": "別のワークスペースメンバーを有効な1つのフォルダーに制限し、各利用経路での適用範囲を理解して、分散キャッシュの更新後に境界を確認します。",
  "category": "workspaces",
  "articleSlug": "workspace-member-add-folder-access",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/teams.tsx、apps/api/src/pages/api/team/members/[id].ts、packages/test-harness/tests/member-anchor.int.test.ts、packages/test-harness/tests/roles-enforcement.int.test.tsをローカルで確認しました。本番環境のメンバー設定は変更していません。",
  "related": [
    "hc-invite-team",
    "hc-workspace-member-removal"
  ],
  "keywords": [
    "ワークスペース メンバー フォルダーアクセス",
    "ワークスペース メンバー管理",
    "dosyaヘルプ",
    "チーム クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "38c32e354d7487aa3e77735a0b5b8e891043ba8e48b188a8fc50f172130754bf"
}
---
**フォルダーに制限**は、Webアプリ、デスクトップ同期、WebDAV、S3において、メンバーの範囲をそのフォルダーと配下に制限します。サブツリー内でできる操作は引き続きロールの権限によって決まります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" alt="対象メンバー、有効なフォルダーアンカー、フォルダーアクセス更新の完了、サブツリーの内外のテストを示す4段階の流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>オーナー以外のメンバーに有効なフォルダーをアンカーとして設定し、キャッシュの反映を待って、使用する各経路で内外の両方をテストします。<a class="workflow-map-full" href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-member-add-folder-access-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- 管理者には**チームへのアクセス**、**チームメンバーを表示**、**ロールを管理**が必要です。
- 対象にはワークスペースのオーナーや操作中のアカウント自身を選べません。
- 同じワークスペース内の、ゴミ箱に入っていない既存フォルダーを選んでください。後から移動または削除すると、メンバーがアクセスできる範囲が変わる場合があります。

## 手順

1. **チーム**を開き、メールアドレスでメンバーを探して現在のロールと**ワークスペース全体**の状態を確認します。
2. そのメンバーの行で、ツールチップに**フォルダーへのアクセスを設定**と表示されるフォルダーボタンを選択します。
3. **フォルダーへのアクセス**で**フォルダーを選択…**を選択し、現在のワークスペースをたどって目的の有効なフォルダーを選びます。
4. **このメンバーへの影響**を読んで**保存**を選択し、**フォルダーへのアクセスを更新しました。**を待ちます。
5. メンバーに再読み込みを依頼します。分散されたメンバー情報のキャッシュが古いアンカーを返さなくなるまで、およそ60秒かかる場合があります。
6. メンバーのセッションからサブツリー内の項目を1つ開き、使用する各経路で範囲外の既知の項目にもアクセスを試みます。

<figure class="help-screenshot"><a href="/screenshots/workspace-team-overview-2026-10-12.webp"><img src="/screenshots/workspace-team-overview-2026-10-12.webp" alt="メンバー、ロール、招待の状態を一覧表示するdosyaのワークスペースのチーム画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>ワークスペースメンバーのフォルダーアクセス設定に関する参考画面。メンバー、ロール、招待の状態を表示するチーム画面。<a href="/screenshots/workspace-team-overview-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 適用範囲と解除

サーバーは存在しないフォルダーや別のワークスペースのフォルダーに対して**Folder not found in this workspace**を返します。また、**The workspace owner cannot be confined to a folder**および**You cannot limit your own folder access**として操作を拒否します。

制限されたメンバーには、ダッシュボード、検索、共有、ファイル、WebDAV、S3、デスクトップ同期の結果が範囲を限定して表示されます。ワークスペース設定、チーム、アクティビティログ全体は使用できません。**選択を解除**を選択して保存するとワークスペース全体の範囲に戻ります。メンバー自身は制限内から自分の制限を解除できません。

## 期待される結果

チームの行に選択したフォルダーが表示され、その中のコンテンツにはメンバーのロール権限が適用されます。使用する各経路で、サブツリー外の既知の対象は表示されないか、アクセスが拒否されます。

## トラブルシューティング

**更新に失敗しました。** チームを再読み込みし、フォルダーがまだ存在し、ゴミ箱に入っていないことを確認してください。

**メンバーに範囲外の項目がまだ見えます。** 約1分待ち、そのクライアントを再読み込みまたは再接続して、同じ確認を繰り返してください。

**想定より多くのアクセスを失いました。** フォルダーアンカーとロールの両方を確認してください。制限によって、持っていないファイル、ページ、プロトコルの権限が付与されることはありません。

## 関連ガイド

- [チームメンバーを招待する](/workspaces/invite-team)
- [メンバーを削除する](/workspaces/member-removal)
