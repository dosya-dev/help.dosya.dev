---
{
  "articleId": "hc-mobile-navigate-nested-folder",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルで深い階層のフォルダーに移動",
  "summary": "ワークスペースのヘッダー、現在のフォルダー名、戻る操作を使って深い階層のフォルダーに移動します。検索対象はワークスペース全体です。",
  "category": "files",
  "articleSlug": "mobile-navigate-nested-folder",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/(tabs)/(files)/index.tsx、apps/mobile/app/(tabs)/(files)/folder/[id].tsx、apps/mobile/src/files/FileBrowser.tsx、apps/mobile/src/files/FolderRow.tsx、apps/mobile/app/search.tsxのコードをローカルで確認しました。本番環境での動作は検証していません。この改訂は公開待ちです。",
  "related": [
    "hc-mobile-browse",
    "hc-mobile-switch-account"
  ],
  "keywords": [
    "モバイル フォルダー 階層 移動",
    "モバイルのナビゲーションと検索の詳細",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "ccb30b4b7a0faad110bb2f3a3b833585e125e695eee962521cc89de2537e30a4"
}
---
モバイルでフォルダーを開くと、画面が重なっていきます。フォルダーを開くたびに新しい画面に移動し、ネイティブヘッダーのタイトルにそのフォルダー名が表示されます。リリース済みのファイルブラウザーには、階層全体のパンくずリストは表示されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" alt="ワークスペースの確認、順に並ぶフォルダー行、現在のネイティブヘッダーのタイトル、戻る操作、最後のファイル一覧の確認を示すフォルダー階層の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>フォルダー階層をたどる手順：ワークスペースを確認し、各フォルダーを順に開きます。現在のヘッダーのタイトルと項目数を確認し、間違えた場合は戻り、最後の一覧を確認します。<a class="workflow-map-full" href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-navigate-nested-folder-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

フォルダーの行には名前、項目数、ロック状態、該当する場合は非表示状態、山形の矢印が表示されます。フォルダー画面の検索ボタンは現在のフォルダーだけでなく、アクティブなワークスペース全体を検索します。

## 手順

1. 階層をたどる前に、ファイル画面のヘッダーでアクティブなワークスペースを確認してください。
2. 最初のフォルダーを開き、その名前が画面のタイトルになっていることを確認してください。
3. 各行の名前と項目数を目的の階層と照らし合わせながら、フォルダーを1つずつ開いてください。
4. 間違えたらすぐにネイティブの戻る矢印を使ってください。パンくずの階層を選ぶ機能はありません。
5. 最後の階層で、タイトル、目的のファイル、フィルターチップ、並び順、リストまたはグリッド表示を確認してください。
6. 対象のファイルを開き、保存、共有、移動、削除の前にファイル名とプレビューを確認してください。

### フォルダー内での検索

フォルダーのヘッダーにある虫眼鏡から**検索**を開けますが、APIの検索対象はアクティブなワークスペース全体です。他のフォルダーの結果も表示されます。検索結果の行にはフォルダーのパスが表示されないため、容量、追加日、プレビュー、詳細を使って同名のファイルを見分けてください。

### 読み込みとアクセスの状態

**ファイルを読み込めませんでした。**の場合は**再試行**が表示され、フォルダーが空という意味ではありません。**このフォルダーは空です。**は一覧の取得に成功し、表示できる項目がないことを意味します。ロックアイコンはアクセス制限があることを示します。フォルダーに限定されたロールでは、割り当てルートフォルダーより上や外に移動できない場合があります。

下に引っ張って更新すると、現在のフォルダーが再読み込みされます。末尾に近づくと次のページが取得されます。項目の多いフォルダーでは、フッターの読み込みが終わるまで一覧がすべて表示されたと判断しないでください。

## 期待される結果

各階層のネイティブヘッダーに現在のフォルダー名が表示され、戻る操作で1階層前の画面に戻れます。最後のファイル一覧は、選択したワークスペースとフォルダーの経路に対応しています。検索対象は引き続きワークスペース全体です。

## 関連ガイド

- [モバイルでファイルを閲覧](/files/mobile-browse-files)
- [モバイルアカウントを切り替え](/account/mobile-switch-account)
