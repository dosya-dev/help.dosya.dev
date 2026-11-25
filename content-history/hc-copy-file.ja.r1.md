---
{
  "articleId": "hc-copy-file",
  "locale": "ja",
  "revision": 1,
  "title": "ファイルを別のフォルダーにコピーする",
  "summary": "dosyaのファイルを別のフォルダーにコピーし、複製全体のストレージ使用量を確認します。名前、権限、ロック、容量、Live Photoの問題にも対処します。",
  "category": "files",
  "articleSlug": "copy-file",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/files.tsx、apps/mobile/app/pick-destination.tsx、apps/mobile/src/files/mutations.ts、apps/desktop/src/renderer/pages/FileBrowserPage.tsx、apps/api/src/pages/api/files/[id]/copy.tsおよび競合、容量、コピー先、メタデータのテストをローカルで確認しました。この文書の更新時に本番環境の動作はテストしていません。",
  "related": [
    "hc-preview-files",
    "hc-organize-files"
  ],
  "keywords": [
    "ファイル コピー",
    "ファイル詳細 コピー",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "4572b08a139be1e58006cfb0d21c60a44ae55868f4b24647ac6afc4510af8e13"
}
---
コピーすると同じワークスペース内に新しいファイルIDと2件目の保存データが作られます。コピー元は変わりませんが、ワークスペースの使用量は元ファイルのバイト数分だけ増えます。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/copy-file-workflow-map-2026-10-14.webp" alt="コピー元のファイル、コピー先の選択、ストレージの確保、独立した2件のファイル行を示すdosyaのコピー手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>コピーが成功すると、独立したコピー先の行が追加される前に、別のファイルに必要なストレージが確保されます。<a class="workflow-map-full" href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-light-href="/screenshots/copy-file-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/copy-file-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 始める前に

- コピーには`upload_files`、コピー元のワークスペースへの所属、フォルダーの範囲制限内でコピー元とコピー先の両方にアクセスできることが必要です。
- ファイル自体がロックされている場合はコピーできず、上位フォルダーの完全ロックによってコピー元が拒否される場合もあります。ロックされたWordPressバックアップからのコピーは可能ですが、保護されたバックアップへのコピーはできません。
- 容量と、認証情報に設定されたファイルサイズの上限を確認してください。コピーは新規ファイルの作成として扱われ、データの転送前に拒否されることがあります。
- コピー時に付けられる名前がまだ存在しないコピー先を選んでください。dosyaは既存のファイルを上書きしません。

## 手順

1. 使用する環境の操作を選んでください。
   - モバイル版ではファイル操作を開き、**コピーを作成**を選択し、**コピー先…**でフォルダーを探して**ここにコピー**をタップしてください。
   - デスクトップ版では**コピー先…**を選択し、**「ファイル名」をコピー**の画面でフォルダーを選んでから**ここにコピー**を押してください。
   - Web版では**コピー**を選ぶと、現在開いているフォルダーにすぐコピーが追加されます。別の場所に置くには、先にコピーして新しい行で**移動先…**を使ってください。
2. 別のコピー先を選ぶ場合は、そのフォルダーが削除されておらず、同じワークスペースに属していることを確認してください。
3. コピーを一度実行し、**コピーしました。**、**コピーしました**、または**このフォルダーにコピーを追加しました。**が表示されるのを待ってください。
4. コピー先を開き、ファイル名、サイズ、内容を元のファイルと比較してください。
5. 元のファイルが残っていることを確認してください。2つの行はそれぞれ独立して名前変更、移動、共有、バージョン管理、削除ができます。

<figure class="help-screenshot"><a href="/screenshots/preview-supported-image-2026-10-12.webp"><img src="/screenshots/preview-supported-image-2026-10-12.webp" alt="元のファイルの詳細と新しいコピー先の項目を比較するためのdosyaファイルプレビュー。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>内容とバイト数を照合し、別々のIDと場所を使ってコピー元とコピーを区別してください。<a href="/screenshots/preview-supported-image-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 操作後の状態

コピー先に別のファイル行と保存データが存在します。別のフォルダーへのコピーは元の名前を維持し、同じ場所へのコピーで名前を指定しない場合は**Copy of filename**になります。コンテンツのハッシュと元のタイムスタンプは保持されますが、共有やその後の変更が2つのファイル間で連動することはありません。

## トラブルシューティング

- **You don’t have permission to copy files.** ロールに`upload_files`がありません。
- **A file with this name already exists in the target folder.** 既存の項目を名前変更または移動するか、別のコピー先を選んでください。同じ場所でコピーを繰り返すと、既存の**Copy of …**という行と競合することがあります。
- **Target folder not found.** 選択画面を更新してください。フォルダーがゴミ箱にある、非表示、表示が古い、またはこのワークスペースの外にある可能性があります。
- **ストレージまたは最大ファイルサイズによる拒否。** ストレージを空けるか、許可されていればワークスペースの割り当てを増やすか、元ファイルのサイズを許容する単一ファイル上限を持つ認証情報を使ってください。
- **Live Photoの写真だけがコピーされたと警告されます。** Web版とデスクトップ版は対応する動画に対して2回目のリクエストを送ります。そのリクエストが失敗した時点で静止画像はすでにコピーされています。再試行前に不完全なコピーを削除するか、動画を別にコピーしてください。
- **Source file not found in storage.** メタデータはありますが、保存データを読み取れませんでした。再試行しても失われた元データは修復されません。正常なバージョンを復元するか、サポートに連絡してください。

## 関連ガイド

- [ファイルをプレビューする](/files/preview-files)
- [ファイルを整理する](/files/organize-files)
