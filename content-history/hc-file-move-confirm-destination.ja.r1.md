---
{
  "articleId": "hc-file-move-confirm-destination",
  "locale": "ja",
  "revision": 1,
  "title": "ファイルを移動する前に移動先を確認する",
  "summary": "ワークスペース、フォルダーツリー、検索結果、移動先の一覧を確認してからファイルを移動します。移動は自動では元に戻せません。",
  "category": "files",
  "articleSlug": "file-move-confirm-destination",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/folder-picker-dialog.tsx、apps/web/src/pages/files.tsx、apps/api/src/pages/api/files/[id]/move.tsと照合しました。本番環境のフォルダーは変更していません。",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "ファイル移動 移動先確認",
    "ファイルの移動とコピーの保護",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "7465816dfcd36aeb50f4c839f894de1adaa7314185836f19c73ab0634c094032"
}
---
移動先の選択画面には、現在のワークスペースのフォルダーが表示されます。同じ名前のフォルダーが異なる親フォルダーの下に存在する場合があり、Webアプリには自動で元に戻す機能がないため、移動する前に階層全体を確認してください。

<figure class="help-screenshot"><a href="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp" alt="移動先フォルダーを開き、パスを展開して最終フォルダーを選択し、サンプルを移動して移動先を確認する4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>この手順図は、移動前にワークスペースと親フォルダーのパスを確認することを重視しています。<a href="/screenshots/file-move-confirm-destination-help-workflow-2026-10-14.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**選択画面の操作。** ダイアログのタイトルは**フォルダーに移動**です。**フォルダーを検索…**、**ルート**、必要に応じて展開されるツリー、**新規フォルダー 「…」内**または**新規フォルダー ルート**、**キャンセル**、**移動**があります。検索は入力が250 ms止まると始まります。

## 手順

1. コンテキストメニューを開く前に、現在のワークスペースと移動元ファイルの名前、フォルダー、IDを確認してください。
2. **移動先…**を選択してください。末尾の名前が一致する最初の検索結果を選ぶのではなく、分かっている上位フォルダーからツリーを展開してください。
3. 正確な移動先を選び、親フォルダーの階層を再確認してください。このダイアログでフォルダーを作成する場合は、名前を付ける前に**新規フォルダー 「…」内**と**新規フォルダー ルート**のどちらが表示されているか確認してください。
4. **移動**を1回選択してください。成功すると**移動済み — ファイルを移動しました。**と表示されます。
5. 移動先フォルダーを開き、IDとメタデータが想定どおりのファイルが表示されることを確認してください。元のフォルダーにも項目が残っていないか確認してください。

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="RootとProjects、Brand assets、Client contractsを含む階層が表示された英語の移動先フォルダーダイアログ。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>画像には、名前が似た移動先を区別するためのフォルダーツリーと選択中の親フォルダーが表示されています。<a href="/screenshots/move-file-picker-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

**サーバー側の検証。** 移動先は同じワークスペース内に存在し、削除されておらず、表示可能なフォルダーである必要があります。移動先がロック中の場合は`Target folder is locked`、存在しないか非表示の場合は`Target folder not found`、現在のフォルダーを選んだ場合は`File is already in this folder`が返されます。フォルダーへのアクセスが制限されているメンバーは、移動元と移動先の両方が許可されたフォルダー階層内にある必要があります。

**名前の競合。** dosyaは別のファイルを上書きしません。移動先に同名のファイルがある場合、APIは`A file with this name already exists in the target folder`を返します。一方の名前を変更するか別のフォルダーを選び、選択画面を開き直してください。Webの汎用的な失敗通知は**移動できませんでした。 — ファイルを移動できませんでした。**です。

**元に戻す場合。** 元のフォルダーが存在し、アクセスでき、名前が競合しない場合に限り、ファイルを移動し直せます。後で戻す可能性がある場合は、移動元を記録してください。

## 期待される結果

同じファイルレコードが確認済みの移動先に表示され、元のフォルダーには表示されなくなります。ファイルのデータ、バージョン、ストレージ割り当ては変わりません。

## 関連ガイド

- [ファイルの移動と名前変更のルールを確認する](/files/move-and-rename)
- [移動元を残す必要がある場合はコピーを選ぶ](/files/copy-file)
