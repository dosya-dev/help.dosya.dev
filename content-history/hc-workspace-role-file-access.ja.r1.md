---
{
  "articleId": "hc-workspace-role-file-access",
  "locale": "ja",
  "revision": 1,
  "title": "カスタムロールにファイルアクセスを付与する",
  "summary": "カスタムロールでファイル、フォルダー、ページの権限を設定し、過剰なアクセスを与えずに閲覧、アップロード、ダウンロード、名前の変更、削除をテストします。",
  "category": "workspaces",
  "articleSlug": "workspace-role-file-access",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/role-create.tsx、apps/api/src/lib/permissions.ts、apps/web/src/hooks/use-files-listing.ts、packages/test-harness/tests/files.int.test.ts、packages/test-harness/tests/folders-crud.int.test.tsをローカルで確認しました。本番環境のロールは変更していません。",
  "related": [
    "hc-workspace-roles",
    "hc-workspace-change-role"
  ],
  "keywords": [
    "ワークスペース ロール ファイルアクセス",
    "ワークスペース カスタムロール",
    "dosyaヘルプ",
    "チーム クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "7fd63c9b6e5d00a380a55d8add2f2a1e8c9677271d6acc0f377c8616763a727b"
}
---
ファイルアクセスはページへのアクセスと操作権限の組み合わせです。**ファイルへのアクセス**ではファイル画面を開けますが、アップロード、ダウンロード、名前の変更、フォルダーの作成、削除は自動的には許可されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" alt="ページへのアクセス、個別のファイルとフォルダーの操作、自分のファイルと任意のファイルの削除、付与しない操作のテストを示す4段階の図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>閲覧ページと必要な各操作を明示的に許可し、使い捨ての内容で破壊的な操作の境界をテストします。<a class="workflow-map-full" href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-light-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/workspace-role-file-access-help-workflow-2026-10-14-dark.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 始める前に

- 編集者には**ロールを管理**が必要で、自分がすでに持つ権限だけを有効にできます。
- テスト用メンバーと使い捨てのファイル階層を使用してください。フォルダーアンカー、非表示項目、ロック、ロールの条件は引き続き適用されます。
- **自分のファイルを削除**と**任意のファイルを削除**を意識して区別してください。

## 手順

1. **カスタムロールを編集**でカスタムロールを開き、**ファイル**、**フォルダー**、**ページへのアクセス**までスクロールします。
2. メンバーがファイルページを閲覧する必要がある場合は**ファイルへのアクセス**を有効にします。
3. 作業に応じて**ファイルをアップロード**、**ファイルをダウンロード**、**ファイル名を変更**、**フォルダーを作成**、**フォルダー名を変更**を選択します。
4. 自分が作成した内容だけを削除する場合は**自分のファイルを削除**を、より広い削除を任せられる場合にのみ**任意のファイルを削除**を有効にします。
5. **変更を保存**を選択して**ロールを更新しました。**を待ち、キャッシュが反映された後にテストメンバーのセッションを再読み込みします。
6. 閲覧と意図した各操作をテストし、使い捨ての内容で付与していない操作も1つ試して拒否されることを確認します。

<figure class="help-screenshot"><a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp"><img src="/screenshots/workspace-custom-role-editor-2026-10-12.webp" alt="カスタムロールへのファイルアクセス付与に関する参考画面。割り当て前のワークスペース権限を表示するdosyaのカスタムロール編集画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>カスタムロールへのファイルアクセス付与に関する参考画面。割り当て前のワークスペース権限を表示するdosyaのカスタムロール編集画面。<a href="/screenshots/workspace-custom-role-editor-2026-10-12.webp">スクリーンショットを拡大</a>。</figcaption></figure>

## 独立した制御

**アップロードへのアクセス**はアップロードページを別途制御します。**ファイルとフォルダーをロック**と**ファイルとフォルダーを非表示**は管理操作であり、ファイル閲覧から自動的に付与されません。プロトコルアクセスには**WebDAVを使用**、**S3ゲートウェイを使用**、**アクセス（SFTP）**も必要です。

共有されたロールを編集すると、現在そのロールを持つすべての人に影響します。権限を削除しても、すでにアップロード、名前変更、共有、ゴミ箱への移動が行われたファイルは元に戻りません。

## 期待される結果

メンバーは意図したページだけを開き、選択されたファイルとフォルダーの操作だけを実行できます。破壊的な操作や管理操作は表示されないか、拒否されます。

## トラブルシューティング

**ファイルを利用できません。** 必要な操作権限に加えて**ファイルへのアクセス**を有効にしてください。

**ファイルをアップロードする権限があるのに拒否されます。** Webページの**アップロードへのアクセス**、ワークスペースの利用枠、ファイルポリシー、ロールの制限、フォルダーの範囲を確認してください。

**一部の項目しか削除できません。** **自分のファイルを削除**はアップロードした人に限定されます。より広い削除が必要な場合にのみ**任意のファイルを削除**を使用してください。

## 関連ガイド

- [ロールを理解する](/workspaces/roles)
- [メンバーのロールを変更する](/workspaces/workspace-change-role)
