---
{
  "articleId": "hc-move-folder",
  "locale": "ja",
  "revision": 1,
  "title": "フォルダーとその内容を移動する",
  "summary": "データをコピーせずにdosyaのフォルダー階層全体を移動し、ロール、バックアップのロック、名前の重複、同じ場所、循環による拒否に対処します。",
  "category": "files",
  "articleSlug": "move-folder",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/files.tsx、apps/mobile/app/pick-destination.tsx、apps/desktop/src/renderer/pages/FileBrowserPage.tsx、apps/api/src/pages/api/folders/[id]/move.ts、apps/api/src/pages/api/folders/[id]/move.conflict.unit.test.tsと照らしてローカルで確認しました。このドキュメントの更新時に本番環境の動作はテストしていません。",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "フォルダーの移動",
    "フォルダー管理",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "00e804a57807032ce94577f46b3a268331ef2aadc14399b318fe23130d811bfc"
}
---
フォルダーを移動すると、同じワークスペース内でフォルダーとその有効な階層全体の親が変わります。配下のファイルのアップロード、複製、再暗号化は行われません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/move-folder-workflow-map-2026-10-14.webp" alt="dosyaのフォルダー移動の流れ。移動元のパンくずリスト、移動先の選択、循環チェック、更新後のパスを示しています。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>移動先がルートフォルダーの新しい親になり、内部のファイルとフォルダーはすべてその下に残ります。<a class="workflow-map-full" href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-light-href="/screenshots/move-folder-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/move-folder-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- `rename_folders`を持つロールを使ってください。dosyaはフォルダーの構造上の移動にこの権限を使います。
- フォルダーにアクセス範囲を制限されたメンバーの場合、APIは移動元フォルダーが割り当てられた階層内にあることを要求します。移動先については、同じワークスペース内の有効で表示可能なフォルダーかどうかのみを確認します。dosyaの選択画面は表示する選択肢を絞る場合がありますが、移動エンドポイントは移動先に移動元のアクセス範囲チェックを適用しません。
- ロックされたWordPressバックアップは移動も名前変更もできず、他のフォルダーをその保護された階層に移動することもできません。
- 移動先の同階層に同じ名前のフォルダーがないか確認してください。移動によって2つのフォルダー階層が統合されることはありません。

## 手順

1. **ファイル**で移動元フォルダーのメニューを開き、Webまたはデスクトップでは**移動先…**を選択します。モバイルでは**移動先…**と表示されます。
2. **フォルダーに移動**または**移動先…**で新しい親フォルダーを探します。ワークスペースのルートに移動する場合は、選択画面を最上位のままにします。
3. 移動先のパンくずリストが移動元フォルダー内を指していないことを確認します。
4. **移動**または**ここに移動**を選び、**移動済み**または**移動しました。**が表示されるまで待ちます。
5. 移動元の親フォルダーを更新し、その階層からフォルダーが消えたことを確認します。
6. 移動先を開き、新しいパンくずリストを確認して、内部の代表的なファイルとサブフォルダーを確認します。

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="フォルダー階層全体の有効な親を選ぶdosyaの移動先フォルダー選択画面。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>移動するルートフォルダーを格納する親を選択します。子項目を個別に選ぶ必要はありません。<a href="/screenshots/move-file-picker-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 操作後の状態

フォルダーのIDと保存名は変わらず、すべての子孫の関係も維持されます。ワークスペースのストレージ使用量は変わりません。パスを使うクライアントでは、次の一覧更新または同期スナップショット後に古いパスが消え、新しいパスが表示されます。

## トラブルシューティング

- **「You don’t have permission to move folders.」** 管理者に`rename_folders`を依頼するか、権限のあるメンバーに移動を依頼してください。
- **「Destination folder not found.」** 移動先が削除された、ロールから非表示になっている、別のワークスペースにある、または選択画面の情報が古い可能性があります。更新して表示可能な移動先を選んでください。
- **「Folder is already here.」** 選択した親はすでに現在の親です。再試行せずキャンセルしてください。
- **「Cannot move a folder into itself」または「Cannot move a folder into its own subfolder.」** 上位または別の階層を選んで移動してください。階層のどの部分も変更されていません。
- **「A folder with this name already exists in the target folder.」** 先に同階層のいずれかの名前を変更してください。dosyaは両方の階層を分けたままにし、内容を上書きしません。
- **マウント済みクライアントに古いパスが残る場合** そのクライアントのフォルダー一覧を更新してください。APIはWeb、同期、WebDAV、S3のパスキャッシュを無効化しますが、クライアント自身のキャッシュ表示が短時間残ることがあります。

## 関連ガイド

- [ファイルを整理する](/files/organize-files)
- [ファイルの移動と名前の変更](/files/move-and-rename)
