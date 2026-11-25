---
{
  "articleId": "hc-restore-folder-tree",
  "locale": "ja",
  "revision": 1,
  "title": "削除したフォルダー階層を元に戻す",
  "summary": "削除したフォルダー階層を元の親フォルダーまたはワークスペースのルートに戻し、名前の競合時の自動変更と、戻した各項目の確認方法を説明します。",
  "category": "files",
  "articleSlug": "restore-folder-tree",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/files.tsx、apps/desktop/src/renderer/pages/FileBrowserPage.tsx、apps/api/src/pages/api/folders/[id]/index.ts、apps/api/src/lib/folder-trash.ts、apps/api/src/lib/folder-trash.unit.test.tsおよびフォルダーの復元テストを基にローカルで確認しました。このドキュメントの更新時に本番環境の動作はテストしていません。",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "フォルダー階層を元に戻す",
    "ゴミ箱と復元",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "24f0bcdb938c26e57c9a319f8756ca3a1b0089756635d12839200b08e2b1b5f8"
}
---
ゴミ箱のルートフォルダーを元に戻すと、その削除操作に含まれたフォルダーの行とファイルが戻ります。dosyaは入れ子の関係を保持し、ルートの現在の親フォルダーと名前を決定します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" alt="ゴミ箱のルートを選択し、親フォルダーと名前を決定して、入れ子の階層を元に戻すdosyaのフロー。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>元の階層全体を一緒に戻します。必要に応じてワークスペースのルートに戻すか、ルートの名前に番号を付けます。<a class="workflow-map-full" href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/restore-folder-tree-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- フォルダーを削除したワークスペースで**削除済み**を開いてください。ゴミ箱はワークスペースごとに分かれています。
- 元に戻す操作には削除権限が使われます。作成者には`delete_own_files`、他のメンバーのフォルダーを元に戻すには`delete_any_file`が必要です。
- 一緒に削除された子孫フォルダーではなく、ゴミ箱のルートを選択してください。子孫フォルダーを指定すると、**This folder was deleted as part of another folder - restore that one instead**と表示されます。
- 完全に削除したものを復元する方法はありません。完全削除が完了してルートが削除済みに表示されなくなった場合、この手順では元に戻せません。

## 手順

1. **削除済み**でフォルダーのルートを探し、メニューまたは選択バーから**復元**を選択してください。
2. **元に戻しました。**を待ちます。Webでは決定されたフォルダー名が表示され、ワークスペースのルートに戻された場合はその旨が通知されます。
3. 元の親フォルダーを開きます。親フォルダーが存在する場合は、そこに戻されたルートを探します。
4. 元の親フォルダーが削除済みか存在しない場合は、ワークスペースのルートに戻ってフォルダーを探します。
5. 同じ階層の別の既存フォルダーが元の名前を使用していた場合は、`name (2)`、`name (3)`以降の使用可能な番号が付いた名前を探します。
6. 戻したルートを開き、代表的な入れ子のフォルダーをたどって、いくつかのファイルを開きます。件数を削除した階層の想定件数と比較します。
7. 引き続き必要な共有を作り直します。削除時に無効化されたリンクは、元に戻しても無効のままです。

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="フォルダー階層のルートでRestore操作を使うdosyaの削除済み画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>削除操作の対象となったルートを選択してください。この階層の子行は個別に元に戻せません。<a href="/screenshots/deleted-items-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 操作後の状態

1回の操作でフォルダーと、そのゴミ箱のルートに紐付くすべての行が通常の一覧に戻ります。ゴミ箱内でも容量は計上され続けていたため、ストレージ使用量は増えません。非表示設定と入れ子の親子関係は保持されます。ルートのみ、戻し先の親フォルダーや競合を避けるための名前が変更される場合があります。

## 困ったときは

- **「You don’t have permission to restore this folder.」と表示される。** 対象に応じた自分または他のメンバーの項目を削除する権限があるロールのアカウントを使用してください。
- **フォルダーがルートに戻された。** 元の親フォルダーが有効な状態ではありません。Webの通知にはワークスペースのルートに戻されたことが表示されます。親フォルダーを元に戻すか作り直してから移動してください。
- **元に戻した名前が変わった。** 同じ階層に元の名前を使うフォルダーがあります。dosyaは`(99)`までの番号から最初に使えるものを付け、必要ならタイムスタンプを付けます。
- **WordPressバックアップのロックにより戻し先が拒否される。** 元の親フォルダーが保護されています。バックアップの状態を解決してから再試行してください。
- **想定した内容の一部しか戻らない。** このルートと一緒に削除されたファイルとフォルダーだけが戻ります。それ以前に別の操作で削除した項目は削除済みに別々に表示され、個別に元に戻す必要があります。
- **2回目の操作でフォルダーがゴミ箱にないと表示される。** 最初のリクエストが先に完了し、ルートは通常の状態に戻っています。再送せず、ファイル一覧を更新してください。

## 関連ガイド

- [削除した項目を元に戻す](/files/restore-deleted)
- [ファイルを完全に削除する](/files/permanently-delete-files)
