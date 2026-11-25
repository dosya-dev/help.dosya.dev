---
{
  "articleId": "hc-workspace-role-activity-access",
  "locale": "ja",
  "revision": 1,
  "title": "カスタムロールにアクティビティログへのアクセスを付与する",
  "summary": "カスタムロールにワークスペース全体のアクティビティへのアクセスを付与し、アクティビティページと調査用の項目を確認して、非表示の対象のプライバシーを守ります。",
  "category": "workspaces",
  "articleSlug": "workspace-role-activity-access",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/role-create.tsx、apps/web/src/pages/activity.tsx、apps/api/src/pages/api/activity.ts、apps/api/src/pages/api/team.ts、packages/test-harness/tests/activity.int.test.tsをローカルで確認しました。本番環境のロールは編集していません。",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "ワークスペース ロール アクティビティ アクセス",
    "ワークスペース カスタムロール",
    "dosyaヘルプ",
    "チーム クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "9489c6e903aac10a16cd6f3824be44763a6b1d76e335a4dd5fb14b2a505e09e9"
}
---
**アクティビティログを表示**はワークスペース全体の監査情報へのアクセスを付与します。これがない場合、全件のアクティビティエンドポイントは403を返し、チームのサイドバーには現在のメンバー自身のイベントだけが表示されます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" alt="ページの権限、Role updatedの通知、ActionとMemberフィルターのアクセス、非表示名の保護を示す4段階のアクティビティロール設定図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>View activity logはページ自体へのアクセスを制御します。Actionはメンバー一覧へのアクセスなしでも使えますが、Memberの選択肢にはView team membersも必要です。<a class="workflow-map-full" href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-activity-access-help-workflow-2026-10-14-dark.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 始める前に

- 編集者には**ロールを管理**が必要で、**アクティビティログを表示**を付与する前に自分もその権限を持っている必要があります。
- アクティビティページ自体は**アクティビティログを表示**で制御されます。フォルダーに制限されたメンバーはワークスペース全体のページを開けません。
- アクティビティにはIP、端末、セッション、操作のメタデータが含まれる場合があり、非公開にしておく必要があります。

## 手順

1. **ワークスペースの設定 → ロールと権限**を開き、目的のカスタムロールの**編集**を選択します。
2. **ワークスペース全般**で**アクティビティログを表示**を有効にし、無関係な機密性の高い権限が付いていないか確認します。
3. **変更を保存**を選択し、**ロールを更新しました。**と**ロールとその権限を保存しました。**の通知を待ちます。
4. 必要に応じて管理下のメンバーにロールを割り当て、約60秒待ってセッションを再読み込みします。
5. **アクティビティログ**を開いて**アクション**フィルターを適用します。**メンバー**はロールに**チームメンバーを表示**もある場合に使用します。
6. 既知のイベントを展開し、許可された情報が表示される一方、非表示またはロックされた対象の名前は表示されないことを確認します。

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="カスタムロールへのアクティビティログアクセス付与に関する参考画面。割り当て前のワークスペース権限を表示するdosyaのカスタムロール編集画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>カスタムロールへのアクティビティログアクセス付与に関する参考画面。割り当て前のワークスペース権限を表示するdosyaのカスタムロール編集画面。<a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## アクセスへの影響

ロール定義の変更はそのカスタムロールを持つすべてのメンバーに影響します。権限の変更時には追加・削除された操作を示す通知が届きます。アクティビティページは一度に30件を要求し、カテゴリー、メンバー、アクションのフィルターを提供します。

アクティビティの権限はファイルの表示設定、ロック、フォルダーの範囲を回避しません。監査情報を提供しますが、対象を開いたり復元したりする権限は与えません。**チームメンバーを表示**はメンバーフィルターの選択肢を表示するためのもので、アクションフィルターはこの権限がなくても使用できます。

## 期待される結果

テストメンバーはアクティビティページ全体を読み込んで絞り込み、許可された詳細を確認できます。他のアクセス制御で除外された名前や内容は取得できません。

## トラブルシューティング

**ワークスペースのアクティビティを表示する権限がありません。** 新しいロールが反映されていない、スイッチが保存されていない、または別のワークスペースが選択されている可能性があります。

**アクティビティページを利用できません。** **アクティビティログを表示**が保存されていることを確認してください。メンバーが本当にワークスペース全体の監査範囲を必要とする場合にのみフォルダーの制限を解除してください。

**メンバーフィルターに選択肢がありません。** 調査者がワークスペースのメンバー一覧を必要とする場合にのみ**チームメンバーを表示**を追加してください。この権限がなくてもカテゴリーとアクションを使用できます。

**項目がありません。** すべてのイベントにすべての調査用の値が記録されるわけではなく、サーバーがプライバシー保護のため意図的に除外する場合もあります。

## 関連ガイド

- [ロールを理解する](/workspaces/roles)
- [メンバーのロールを変更する](/workspaces/workspace-change-role)
