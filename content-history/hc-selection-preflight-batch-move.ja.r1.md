---
{
  "articleId": "hc-selection-preflight-batch-move",
  "locale": "ja",
  "revision": 1,
  "title": "一括移動の前に確認する",
  "summary": "ファイルやフォルダーを移動する前に、ページ内の選択項目、保存先、権限、ロック、名前の重複を確認し、移動後にすべての結果を確認します。",
  "category": "files",
  "articleSlug": "selection-preflight-batch-move",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/web/src/components/folder-picker-dialog.tsx、apps/api/src/pages/api/files/[id]/move.ts、apps/api/src/pages/api/folders/[id]/move.tsと照合して確認しました。本番環境の動作は調査していません。この改訂版は公開待ちです。",
  "related": [
    "hc-select-multiple-files",
    "hc-clear-file-selection"
  ],
  "keywords": [
    "一括移動の事前確認",
    "複数ファイルの選択操作",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "dadfc34b13cc9fadd0c87ca65b4201929c14f9494c35e5aa26f6629b279f161a"
}
---
一括移動は現在のファイル画面で選択された行に対して実行されます。ページ、フォルダー、フィルター、検索、ライブラリの種類、ワークスペースを変更すると選択が解除されるため、対象のページと保存先をよく確認してください。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" alt="テーマに対応した4段階の図。選択された行を確認し、Moveを開き、保存先を選び、移動またはスキップされた項目を確認します。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>この図は、ページ内の選択確認と、保存先および結果の確認を分けて示しています。<a class="workflow-map-full" href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-light-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/selection-preflight-batch-move-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**権限と操作を妨げる要因。** ファイルの移動には`upload_files`、フォルダーの移動には`rename_folders`が必要です。範囲が制限されたメンバーは、割り当てられた階層の外にコンテンツを移動できません。ファイルの完全ロック、上位フォルダーのロック、非表示の保存先、ロックされた移動先、ロックされたWordPressバックアップにより操作が拒否される場合があります。

## 手順

1. **ファイル**で対象項目がある移動元のフォルダーとページを開きます。移動したい行を隠す検索やフィルターを解除してください。
2. チェックボックスを選択するか、CtrlキーまたはCommandキーを押しながらクリックして、各ファイルまたはフォルダーを選択します。**N selected**バッジを確認してください。**すべて選択**の対象はこのページに読み込まれた行だけです。完全にロックされたファイルは、ロックを解除しない限りスキップされます。
3. 開始前に保存先を確認します。同じ名前のファイルまたはフォルダーがある場合は`409`で拒否されます。現在のフォルダーへの移動も、既に存在するため拒否されます。
4. **移動**を選び、**Search folders…**、フォルダーツリー、または**ルート（最上位）**を使います。フォルダー検索は250 ms待ってから一致項目をリクエストします。選択画面ではワークスペースは変更されません。
5. 目的の保存先を選んで**移動**を選択します。dosyaは選択項目を同時に移動します。Live Photoの静止画を移動すると、ペアの動画の行が選択されていなくても動画も一緒に移動します。
6. 最後の通知を確認します。**移動済み**には正常に移動した選択項目の数が表示されます。**移動が完了しました。**には移動した数とスキップされた数が表示されます。スキップされた行を再試行する前に、移動元と保存先の両方を開き直してください。

<figure class="help-screenshot"><a href="/screenshots/download-multi-select-2026-10-12.webp"><img src="/screenshots/download-multi-select-2026-10-12.webp" alt="2行が選択され、2 selectedバッジとDownload ZIP、Share、Move、Delete、Select all、Clearの操作が表示された英語版ファイル一覧。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>ファイル画面のツールバーには、現在の選択に適用される件数と正確な一括操作が表示されます。<a href="/screenshots/download-multi-select-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**再試行前に拒否の原因を解決する。** APIは`This file is locked and cannot be moved`、`Target folder is locked`、`A file with this name already exists in the target folder`、`Folder is already here`、`Cannot move a folder into its own subfolder`を返すことがあります。重複する項目の名前を変更または移動するか、該当する移動元や保存先のロックを解除するか、許可された階層内の場所を選んでください。

## 完了後の状態

正常に移動した各項目は選択したフォルダーに重複せず表示され、移動元からなくなります。スキップされた項目は元の場所に残るため、移動済みの項目を再び移動せずに、ロック、権限、フォルダー階層の循環、名前の重複に関する問題を修正できます。

## 関連ガイド

- [複数ファイルを選択して操作する](/files/select-multiple-files)
- [ファイルを変更せずに選択を解除する](/files/clear-file-selection)
