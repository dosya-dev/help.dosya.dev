---
{
  "articleId": "hc-upload-preserve-folder-structure",
  "locale": "ja",
  "revision": 1,
  "title": "アップロード時にフォルダー構造を維持する",
  "summary": "Select folderまたはフォルダーのドロップを使用します。dosyaが親フォルダーから順に再作成した後、階層が失われたアップロードをそのまま受け入れず、スキップされたサブツリーを確認します。",
  "category": "uploading",
  "articleSlug": "upload-preserve-folder-structure",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-15にローカルでソースコードを確認しました。この改訂では本番環境の動作を試していません。確認対象: apps/web/src/pages/uploads.tsx; apps/web/src/lib/upload-drop.ts; apps/web/src/lib/dropped-entries.ts; apps/web/src/lib/folder-upload.ts; apps/api/src/pages/api/folders/index.ts。",
  "related": [
    "hc-upload-files",
    "hc-upload-states"
  ],
  "keywords": [
    "アップロード フォルダー構造を維持",
    "アップロードの準備と事前確認",
    "dosya ヘルプ",
    "ファイルのアップロード"
  ],
  "sourceRevision": 5,
  "sourceHash": "e4bb39c624cea4ceb963010f513774cff38bdfb13a9821f8025a274614e9c674"
}
---
**フォルダーを選択**を使用するか、フォルダーを**アップロードするファイルまたはフォルダーをここにドロップ**にドラッグしてください。ブラウザが各ファイルの相対パスを提供し、dosyaは親から子の順にフォルダーを作成して、各ファイルを解決されたフォルダーに送ります。個々のファイルを選択してもツリーは引き継がれません。

1回のフォルダー操作では最初の2,000件のファイルが受け付けられます。フォルダーのドラッグ＆ドロップでは、FileSystem Entry APIを通じて空のフォルダーを維持できます。**フォルダーを選択**はファイルの相対パスだけからフォルダーを再構築するため、完全に空のフォルダーは含まれません。`.DS_Store`、`Thumbs.db`、`desktop.ini`、`._`のAppleDouble項目はスキップされます。`access_upload`、`upload_files`、`create_folders`が必要です。フォルダーの作成権限がない場合、dosyaは対象のサブツリー内のファイルを保存先に平坦化せず、除外します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" alt="保存先の選択、Select folderと空のフォルダーを維持するドラッグ＆ドロップの比較、入れ子の行の確認、最終パスの比較を示す4段階のフォルダーアップロード図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ファイルを含むパスには<strong>Select folder</strong>を使い、完全に空のフォルダーも必要な場合はドラッグ＆ドロップしてください。その後、入れ子の行と作成されたパスを確認してください。<a class="workflow-map-full" href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-light-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/upload-preserve-folder-structure-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 手順

1. **アップロード**を開き、**アップロードのオプション**の**フォルダー**を使って、アップロードする最上位フォルダーの親となるフォルダーを選択してください。
2. ファイルパスに表されるフォルダーを再構築するには**フォルダーを選択**を選択し、完全に空のフォルダーも維持する必要がある場合はフォルダーをドラッグ＆ドロップしてください。相対パスが必要な場合は**ファイルを選択**を使わないでください。
3. ブラウザのフォルダーアクセスの確認を許可し、dosyaが**Recreating N folders, then uploading**と表示している間はタブを開いたままにしてください。
4. **アップロードキュー**を展開し、入れ子のフォルダー行、ファイル数、合計バイト数、失敗数を確認してください。表示行が50行を超えるツリーは最初は最上位だけが開きます。
5. dosyaに**一部のフォルダーを作成できませんでした。**と表示された場合は、失敗したフォルダー数と除外されたファイル数を記録し、表示された権限、ロック、または名前の問題を修正して、そのサブツリーを再試行してください。
6. 対象のすべてのファイルが**完了**と表示されたら、代表的な行で**保存場所を開く**を選択し、作成された親子のパスを元のツリーと比較してください。

<figure class="help-screenshot"><a href="/screenshots/files-upload-2026-10-10.webp"><img src="/screenshots/files-upload-2026-10-10.webp" alt="Client deliveryフォルダーと、フォルダーツリーを選ぶ前のUpload操作が強調表示されたdosyaのFiles画面。" width="1440" height="520" loading="lazy" decoding="async" /></a><figcaption>再作成されるツリーの親が正しくなるよう、フォルダーアップロードを始める前に目的のFilesの場所を開いてください。<a href="/screenshots/files-upload-2026-10-10.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

## 期待される結果

選択した保存先には、選択した入力で表される対応済みの階層が含まれます。受け付けられたファイルは相対パスに従って保存されます。空のフォルダーは、ブラウザがフォルダーのドラッグ＆ドロップを通じて提供した場合にのみ維持されます。デバイス上の元のファイルは移動も削除もされません。

**一度に処理できるファイル数を超えています。**は最初の2,000件だけがキューに追加されたことを意味します。トーストには除外された件数が表示され、それらのファイルは別途追加する必要があります。**You don't have permission to create folders**の場合はオーナーまたは管理者によるロールの変更が必要です。親の処理が失敗すると子孫も失敗し、そのファイルはキューに追加されません。これにより、ツリーが通知なく平坦化されるのを防ぎます。

## 関連ガイド

- [dosyaにファイルとフォルダーをアップロードする](/uploading/files-and-folders)
- [アップロードキューの入れ子のフォルダー行を追跡する](/uploading/progress-and-states)
