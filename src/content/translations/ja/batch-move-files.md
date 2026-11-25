---
{
  "articleId": "hc-batch-move-files",
  "locale": "ja",
  "revision": 1,
  "title": "複数のファイルをまとめて移動する",
  "summary": "dosyaでファイルとフォルダーをまとめて移動し、一部のみ完了した結果やLive Photoのペアを確認して、権限や移動先の競合に対処します。",
  "category": "files",
  "articleSlug": "batch-move-files",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/files.tsx、apps/web/src/lib/bulk-run.ts、apps/desktop/src/renderer/pages/FileBrowserPage.tsx、apps/api/src/pages/api/files/[id]/move.ts、apps/api/src/pages/api/folders/[id]/move.tsをローカルで確認しました。このドキュメントの更新時に本番環境の動作はテストしていません。",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "ファイルの一括移動",
    "ファイルの一括操作",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "de32d9ef2c222d99500b7b60d9c1a54c05261c46a87afa24413b19adbbede757"
}
---
選択した項目の移動では、同じワークスペース内で各項目の親フォルダーが変わります。dosyaは移動時にファイルのバイトデータをコピーしません。ただし、混在する選択は項目ごとに処理されるため、1件が拒否されても移動済みの項目は元に戻りません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" alt="ファイルとフォルダーの選択から移動先の選択、移動件数とスキップ件数までを示すdosyaの一括移動画面。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>混在した一括操作では選択した行ごとに移動が実行され、すべてのリクエストの完了後に移動件数とスキップ件数が報告されます。<a class="workflow-map-full" href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/batch-move-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/batch-move-files-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- 目的のワークスペースで**ファイル**を開いてください。移動先の選択画面はそのワークスペース内に限られます。この手順ではワークスペース間で項目を移動できません。
- ファイルの移動にはロールの`upload_files`権限、フォルダーの移動には`rename_folders`権限が必要です。いずれかの権限があると**移動**ボタンが表示されるため、混在した選択にはロールで移動できない行が含まれることがあります。
- 必要に応じて選択したファイル、その祖先フォルダー、移動先のロックを解除してください。ロックされたWordPressバックアップへの移動、その外への移動、内部での移動はできません。
- 移動先に同名のファイルやフォルダーがないか確認してください。dosyaは移動時に結合や上書きをしません。

## 手順

1. ファイルとフォルダーの横のチェックボックスを選択してください。**すべて選択**は現在のフォルダー、フィルター、ページを確認してから使用してください。
2. 一括操作バーの選択件数を確認し、**移動**を選択してください。
3. **フォルダーに移動**で目的の移動先を開くか、ワークスペースのルートを選んだままにしてください。1件のフォルダーを移動する場合、そのフォルダーは選択画面に表示されませんが、その子孫は閲覧できます。循環する移動はサーバーが拒否します。
4. **移動**を選択してください。Webクライアントは最大6件の項目リクエストを同時に処理します。選択したLive Photoの静止画にペアの動画がある場合はそれも移動されますが、表示される選択件数には加算されません。
5. 完了通知を確認してください。選択したすべての行が成功するとWebは**移動済み**を表示し、一部のみ完了すると**移動が完了しました。**と「N件移動、M件スキップ」を表示します。これらの件数に追加のLive Photo動画リクエストは含まれないため、その動画の移動に失敗しても**移動済み**が表示される場合があります。
6. 移動元と移動先の両方を開いてください。目的の各項目が1件ずつ表示されること、選択した各Live Photoの静止画とペアの動画が一緒に届いたこと、スキップされた行が移動元に残っていることを確認してください。

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="一括移動の移動元と選択した移動先を比較するためのdosyaのファイル画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>別の項目がスキップされても成功した項目は元に戻らないため、更新したファイル一覧で最終的な場所を確認してください。<a href="/screenshots/organize-files-overview-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

移動に成功した各ファイルはID、バイトデータ、バージョン、ストレージ使用量を維持し、フォルダーの参照先が変わります。移動に成功したフォルダーは階層全体を新しい親の下に移します。既存のリンクは同じIDを参照し、同期やWebDAVの一覧では移動元と移動先が更新されます。

## トラブルシューティング

- **「File is already in this folder」または「Folder is already here」。** 別の移動先を選択してください。項目は元の場所に残ります。
- **同名の項目が移動を妨げています。** ファイルでは**A file with this name already exists in the target folder**、フォルダーでは**A folder with this name already exists in the target folder**が返されます。いずれかの名前を変更してから再試行してください。
- **フォルダーがスキップされます。** そのフォルダー自体やその下のフォルダーを選択しないでください。循環に関するエラーは**Cannot move a folder into itself**と**Cannot move a folder into its own subfolder**です。
- **選択の一部しか移動しませんでした。** 権限、アクセス範囲の制限、非表示状態、ロック、移動先の競合は項目ごとに評価されます。スキップされた行の問題を修正し、移動元に残った項目を選んで再度移動してください。
- **「Moved」と表示されたのにLive Photoが2つのフォルダーに分かれました。** Webの結果には追加のペア動画リクエストが反映されません。静止画と動画を探し、残った方を目的の移動先に移動してペアを確認してください。
- **デスクトップで項目ごとのエラー通知の後に移動完了と表示されます。** 現在デスクトップでは項目ごとの失敗を処理しながら一括操作を続けます。更新した移動元と移動先の状態を確認してください。

## 関連ガイド

- [ファイルを整理する](/files/organize-files)
- [ファイルの移動と名前の変更](/files/move-and-rename)
