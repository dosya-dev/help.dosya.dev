---
{
  "articleId": "hc-mobile-browse",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルでバックアップ済みファイルを閲覧",
  "summary": "正しいワークスペースに切り替え、クラウドのフォルダーを閲覧または検索し、続きを読み込んで、スマートフォンのオリジナルと区別しながらバックアップ済みの項目を開きます。",
  "category": "files",
  "articleSlug": "mobile-browse-files",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "apps/mobile/src/files/FileBrowser.tsx、WorkspaceHeader.tsx、api.ts、hooks.ts、apps/mobile/app/search.tsxのローカル実装とそれぞれのテストから確認しました。この改訂版は公開待ちのため、本番コンテンツは確認していません。",
  "related": [
    "hc-search-files",
    "hc-preview-files",
    "hc-switch-workspaces",
    "hc-mobile-rename-file",
    "hc-mobile-move-file"
  ],
  "keywords": [
    "モバイルファイルの閲覧",
    "モバイルファイルプレビュー",
    "バックアップ済み写真",
    "クラウドストレージ",
    "ファイルバックアップ"
  ],
  "sourceRevision": 6,
  "sourceHash": "1be2e36dc837713f527bb2341c81f6e3aad1a17fead4be642198b8fc2d73ba42"
}
---
モバイルのFilesには現在のワークスペースが表示され、メンバーシップ、フォルダーの制限、表示ルール、現在のフォルダー、選択したフィルターが適用されます。クラウドのファイルは、スマートフォンの写真ライブラリに残っているオリジナルとは別です。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" alt="ワークスペースの選択からフォルダーのフィルター、検索、ページ送り、プレビューまでのモバイルでのクラウド閲覧手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>クラウド一覧でフィルターや検索を使ったりファイルを開いたりする前に、対象のワークスペースを確認してください。<a class="workflow-map-full" href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/mobile-browse-files-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. **ファイル**タブを開きます。目的のバックアップが別のワークスペースにある場合は、上部のワークスペース名から切り替えます。
2. ワークスペースのルートから**Mobile Backup**、デバイス名、**Camera Roll**、撮影年、2桁の月の順に開きます。バックアップエンジンはスマートフォンの現地時間の撮影月ごとにメディアを保存します。
3. **すべて**、**Docs**、**画像**、**動画**、**非表示**のいずれかを選択します。非表示の結果は引き続き閲覧ルールに従います。アカウントに見えない項目はフィルターでは表示されません。
4. **すべて**で**新しい順**、**古い順**、**名前（A-Z）**、**名前（Z-A）**、**サイズが大きい順**、**サイズが小さい順**のいずれかを選択します。必要に応じてリストとグリッドを切り替えます。メディアとドキュメントのライブラリフィルターにはそれぞれ独自の表示があり、ルート一覧のすべての並べ替え操作は表示されません。
5. **ファイル**でアップロード完了後に下へ引いて更新します。末尾付近までスクロールすると次のAPIページが自動的に読み込まれます。最初に表示されたページがフォルダーの全内容とは限りません。
6. ファイルをタップすると対応するビューアーが開きます。ビューアーの前後の項目には、この一覧から現在読み込まれているファイルが含まれます。後の項目を順に表示したい場合は、開く前に続きを読み込んでください。
7. 場所が不明な場合はワークスペースヘッダーの**検索**を押します。**ファイルとフォルダーを検索**に名前を入力し、**すべて**、**ファイル**、**フォルダー**から選び、**Name (A–Z)**、**Name (Z–A)**、**新しい順**、**古い順**で並べ替えます。

検索とフォルダーの閲覧は現在のワークスペース内に限られます。フォルダーが制限されたメンバーは許可されたアンカーから始まり、モバイルの操作でその範囲外には移動できません。**新規フォルダー**、名前の変更、移動、アップロードなどの操作もロールの権限に従います。ファイルを開けても変更できるとは限りません。

Live Photosでは、グリッド表示で静止画と動画の部分が1つの項目にまとめられることがあります。リスト表示ではペアのファイルがその下に表示されることがあります。この表示の違いによって保存済みのオブジェクトが作成または削除されることはありません。

一覧の取得に失敗すると、Filesに**ファイルを読み込めませんでした。**と**再試行**が表示されます。**This folder is empty.**は、現在のフォルダーとフィルターで表示可能な子項目が見つからなかったことを意味します。空でない検索語に一致する表示可能なファイルやフォルダーがない場合は、**検索結果はありません。**が表示されます。バックアップで項目が失われたと判断する前に、ワークスペース、フォルダー、スペル、フィルター、ロールの範囲を確認してください。

<figure class="help-screenshot"><a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp"><img src="/screenshots/app-choice-mobile-availability-2026-10-12.webp" alt="Filesタブ、ワークスペースヘッダー、検索、ファイルビューアーを備えたモバイルクライアントのダウンロードカード。" width="900" height="766" loading="lazy" decoding="async" /></a><figcaption>対応するネイティブクライアントをインストールすると、クラウドオブジェクトを閲覧し、各プラットフォームのビューアーを使えます。<a href="/screenshots/app-choice-mobile-availability-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

正しいワークスペースとフォルダーを更新すると、バックアップ済みのクラウドオブジェクトが撮影月のパスに表示されます。開くとモバイルビューアーが使われ、スマートフォンのライブラリ内のオリジナルとクラウドに保存されたデータは変わりません。

最近のバックアップを確認するには、ファイル名と保存場所をBackupタブの状態と照合します。スマートフォンからオリジナルを削除してもクラウドコピーは削除されません。クラウドファイルの削除や変更は別の操作で、ワークスペースの権限に従います。

## 関連ガイド

- [ファイルを検索する](/files/search-files)
- [ファイルをプレビューする](/files/preview-files)
- [ワークスペースを切り替える](/account/switch-workspaces)
- [モバイルでクラウドファイル名を変更する](/files/mobile-rename-file)
- [モバイルで保存済みファイルを移動する](/files/mobile-move-file)
