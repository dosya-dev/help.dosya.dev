---
{
  "articleId": "hc-trash-folder",
  "locale": "ja",
  "revision": 1,
  "title": "フォルダーを削除済みに移動する",
  "summary": "フォルダー階層を削除済みに移動し、権限とロックの確認、無効化されるリンク、保持されるストレージ、完全削除の範囲を把握します。",
  "category": "files",
  "articleSlug": "trash-folder",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/files.tsx、apps/desktop/src/renderer/pages/FileBrowserPage.tsx、apps/api/src/pages/api/folders/[id]/index.ts、apps/api/src/pages/api/files/batch-delete.ts、apps/api/src/lib/folder-trash.tsとフォルダーのゴミ箱移動テストをローカルで確認しました。このドキュメントの更新時に本番環境の動作はテストしていません。2026-10-23にapps/api/src/pages/api/internal/files/purge-trash.tsとその単体テストで、プランに基づくファイルのクリーンアップと末端からのフォルダー削除を確認し、自動期限切れがないという古い記述を修正しました。記事全体の元の確認日は維持し、本番環境での操作は行っていません。",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "フォルダーをゴミ箱に移動",
    "ゴミ箱と復元",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 7,
  "sourceHash": "e6c324e9f5148344a870af213f64c5dec2af2b352ae74fddce967043dc348bb1"
}
---
通常、フォルダーを削除すると、権限のある階層が**削除済み**に移動します。手動または自動の完全消去まで復元できます。毎日のゴミ箱のクリーンアップはオーナーの実効プランを使い、無料プランでは7日、有料プランでは30日後にコンテンツが対象になります。フォルダーのクリーンアップは中身の後に対象の空の末端を削除するため、階層が複数回の実行にわたって消える場合があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/trash-folder-workflow-map-2026-10-14.webp" alt="フォルダー階層の確認から復元可能な削除済みルートへの移動、後の完全削除までを示すdosyaのフォルダー削除手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>最初の削除では権限のある階層全体に対して1つのゴミ箱のルート項目が記録され、バイトデータは復元可能なままです。<a class="workflow-map-full" href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/trash-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/trash-folder-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- 自分が作成したフォルダーには`delete_own_files`、他のメンバーが作成したフォルダーには`delete_any_file`を使用します。削除前の子孫項目すべても、該当する所有権とロックのルールを満たす必要があります。
- 直接の`view_only`または`full_lock`、解除されていない祖先のロック、ロックされた子孫ファイル、保護されたWordPressバックアップによって削除が妨げられる場合があります。
- フォルダーにアクセス範囲を限定されたメンバーは、割り当てられた階層内だけを削除できます。
- 削除するとルート、子フォルダー、子孫ファイルの有効な共有リンクが無効化されます。階層を復元してもリンクは再び有効になりません。

## 手順

1. フォルダーのメニューを開き、**削除**を選択してください。
2. **フォルダーを削除しますか？**を読み、表示されたルート名を確認してください。一括選択の場合は**選択した項目を削除しますか？**と、選択したフォルダーの中身がすべて含まれるという警告を確認してください。
3. **削除**を1回押してください。UI以外でAPI操作を繰り返さないでください。すでにゴミ箱にあるルートに2回目の通常のDELETEを送ると、完全消去が始まります。
4. **削除しました。**を待ってから、ファイル画面のナビゲーションで**削除済み**を開いてください。
5. 元の表示名でフォルダーのルートを探してください。子孫はこのルートに紐付き、階層のない削除済み一覧に個別の項目として表示されない場合があります。
6. 階層が必要な場合は、該当する保持期間が終わる前に**復元**を選択してください。不要な場合はプランに基づく自動クリーンアップを待つか、不要と確認してから別途表示される**完全に削除**を使用してください。

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="ゴミ箱に移動したフォルダーのルートとRestore、Delete permanentlyの操作を示すdosyaの削除済み画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>削除済みの項目は移動された階層全体を表します。完全削除はその子孫ファイルとフォルダー行を対象にします。<a href="/screenshots/deleted-items-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

ルートと権限のある子孫は通常の閲覧画面と同期スナップショットから消えます。親子関係、バイトデータ、ストレージ使用量は復元のために記録されたままです。既存の共有リンクは削除されたコンテンツを公開し続けるのではなく、無効化済みとして応答します。

## トラブルシューティング

- **「This folder is locked and cannot be deleted.」** 再試行する前にフォルダー自体のロックを解除または変更してください。
- **「This folder is inside a locked folder. Unlock the folder to delete it.」** 同じアカウントで祖先のロックを解除してください。
- **「This folder contains a locked file and cannot be deleted.」** 子孫のファイルを探してロックを解決してください。dosyaはそのファイルを通知なく残すことはありません。
- **「This folder contains items you don’t have permission to delete.」** 子孫が別のメンバーに属し、ロールに`delete_any_file`がありません。権限のあるメンバーに階層の削除を依頼してください。
- **削除済みにルートがありません。** 現在のワークスペースを更新し、最初のリクエストが成功したことを確認してください。非表示または権限のないルートは一括操作中にスキップされる場合があります。
- **ストレージが減りません。** 復元可能なゴミ箱では想定どおりです。完全消去が完了して初めて保存された容量が解放されます。

## 関連ガイド

- [削除済み項目を復元する](/files/restore-deleted)
- [ファイルを完全に削除する](/files/permanently-delete-files)
