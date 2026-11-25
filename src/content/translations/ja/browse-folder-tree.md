---
{
  "articleId": "hc-browse-folder-tree",
  "locale": "ja",
  "revision": 1,
  "title": "深い階層のフォルダーを探す",
  "summary": "ファイル一覧のパンくずリストと保存先のフォルダーツリーを操作し、必要時の読み込み、250 msの検索、検索結果の上限50件、ロールの範囲、確定方法を確認します。",
  "category": "files",
  "articleSlug": "browse-folder-tree",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/web/src/pages/files.tsx、apps/web/src/components/folder-picker-dialog.tsx、apps/web/src/components/folder-tree.tsx、apps/web/src/lib/folders.tsを使いローカルで確認しました。本番環境での操作は再テストしていません。空の状態については2026-10-22にapps/web/src/components/folder-tree.tsxを確認しました。最上位の一覧が空の場合、rootsLoadingがtrueの間は読み込み表示が出て、その後にNo folders yetの空状態が表示されます。記事全体の確認日と画面キャプチャの範囲は元のままです。本番環境では操作していません。",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "フォルダー 階層 探す",
    "フォルダー管理",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 7,
  "sourceHash": "a5f49b5fc682cc963a8326f317280332b9b1e8c5b68fdeec22108df23e4af87a"
}
---
dosyaにはフォルダーを操作する2つの関連画面があります。メインの**ファイル**画面ではパンくずリストを使って一度に1か所を開き、移動や保存のダイアログでは必要に応じて読み込まれる保存先ツリーを表示します。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" alt="ファイル一覧のパンくずをたどり、選択画面で必要に応じてフォルダーを展開し、250 msの遅延後に検索して正確な保存先を選び、一度だけ確定する流れ。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>ファイル一覧のパンくずをたどり、選択画面で必要に応じてフォルダーを展開します。250 msの遅延後に検索し、正確な保存先を選んで一度だけ確定してください。<a class="workflow-map-full" href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-light-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/browse-folder-tree-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

### はじめる前に

- 使用中のワークスペースを確認してください。**ルート**は現在のロールでアクセスできる最上位の場所を示します。フォルダーの範囲が制限されたメンバーは、割り当てられた起点の外には出られません。
- ロック中、非表示、その他の理由でアクセスできない階層は表示されないか、操作を拒否される場合があります。
- フォルダーを開いて選択するだけでは変更は加わりません。**ここに移動**や**ここに保存**などの操作を確定するまで読み取り専用です。

## 手順

1. **ファイル**でフォルダーの行を開いてください。内容欄がそのフォルダーに変わり、パンくずリストに名前が追加されます。
2. 階層を順に開いてください。パンくずリストで分かっている上位フォルダーに戻り、表示中の内容が目的のパスに属するか確認してください。
3. 移動または保存の操作で選択画面が開いたら、**ルート**または表示中のフォルダーを展開してください。ワークスペース全体のツリーをダウンロードせず、必要な子項目を1階層ずつ読み込みます。
4. 階層が深い場合は**フォルダーを検索…**に入力してください。入力後250 ms待って検索が実行され、上位の階層情報とともに最大50件がサーバーから返されます。
5. 正確な保存先の行を選択してください。作成が許可されている場合は、**新規フォルダー 「名前」内**または**新規フォルダー ルート**を使ってください。成功すると**フォルダーを作成しました**と**「名前」を使用できます。**が表示されます。名前は選択したフォルダーに応じて変わります。
6. 選択状態のフォルダーとパンくずリストを確認してから、その操作の確定ボタンを押してください。確定前にダイアログを閉じてもファイルは変わりません。

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="フォルダーへの移動画面。Search folders、Root、選択中のProjects、2件の同階層フォルダー、Projects内のNew folder、Cancel、Moveが表示されています。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>画像の選択画面では**Root**の下の**Projects**が選択されています。表示されている**Move**ボタンを押すまでは何も移動しません。<a href="/screenshots/move-file-picker-2026-10-12.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

### 空の場合とエラー

読み込み後に最上位の一覧が空の場合は**フォルダーはまだありません。**と表示されます。検索時には**「検索語」に一致するフォルダーはありません。**と表示されることがあります。「検索語」は入力した検索語に置き換わります。作成に失敗すると**フォルダーを作成できませんでした。**が表示されます。選択画面を開いている間にロールやロックが変わった場合は、古い行に書き込めると決めつけず、ワークスペースを更新してパスを選び直してください。

選択画面で選んでも、メインのファイル画面の場所は変わりません。同様に、メイン画面を閲覧しても保留中の移動やアーカイブの保存は確定されません。

## 操作後の状態

ファイル一覧のパンくずリストには開いている場所が表示され、選択画面にはアクセス可能な目的の保存先が選択状態で表示されます。別途確定操作が成功するまで、項目は移動しません。

## 関連ガイド

- [ファイルを整理する](/files/organize-files)
- [ファイルやフォルダーを移動・名前変更する](/files/move-and-rename)
