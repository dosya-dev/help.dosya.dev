---
{
  "articleId": "hc-mobile-file-details",
  "locale": "ja",
  "revision": 1,
  "title": "モバイルでファイルの詳細と操作を確認する",
  "summary": "モバイルでファイルの情報を開き、プレビューのメタデータと展開した詳細を区別し、データがある場合だけ表示される項目を確認します。",
  "category": "files",
  "articleSlug": "mobile-file-details",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/mobile/app/(tabs)/(files)/file/[id].tsx、apps/mobile/src/viewer/ViewerSheet.tsx、apps/mobile/src/viewer/ViewerDetails.tsx、apps/mobile/src/viewer/ViewerMoreSheet.tsx、apps/mobile/src/viewer/viewerModel.tsのコードをローカルで確認しました。本番環境での動作は検証しておらず、この改訂版は公開待ちです。2026-10-23にフッターのラベルを限定的に確認：apps/mobile/src/viewer/ViewerActions.tsx:61はapps/mobile/src/files/downloadModel.ts:171のringLabelを使用し、待機中の操作はDownloadです。これは動画表示領域の代替操作Saveとは異なります。動作に変更はありません。",
  "related": [
    "hc-mobile-browse",
    "hc-review-duplicates"
  ],
  "keywords": [
    "モバイル ファイル詳細",
    "モバイル ファイルツール",
    "dosya ヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "29d24947a90640bc8117d114d828f327288b0854d6c63f5c0b3718acae4bb40a"
}
---
モバイルビューアーでは、短いメタデータ行と展開された**詳細**の情報が分かれています。不明な項目は**不明**と表示されず省略されるため、ファイルによって表示される行が異なります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" alt="ビューアーのシート、メタデータの行、File details操作、展開された項目、同じフォルダー内に近くのファイルがある場合はそれも示すモバイルのファイル詳細の手順。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>モバイルのファイル詳細を確認する手順：ファイルを開き、概要とロックのバッジを確認し、**File details**を展開して表示された項目を調べ、操作前に選択したファイル名を確認します。<a class="workflow-map-full" href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-light-href="/screenshots/mobile-file-details-help-workflow-2026-10-14.webp" data-dark-href="/screenshots/mobile-file-details-help-workflow-2026-10-14-dark.webp">スクリーンショットを原寸大で開く</a>。</figcaption></figure>

ビューアーの概要には、容量と**JPEG画像**、**PDF**、**Markdown**、**Wordドキュメント**などのファイルの種類が表示されます。計測できた場合は種類に応じた情報も表示され、追加日も確認できます。

## 手順

1. **ファイル**からファイルを開き、ビューアー下部のファイル名を確認してください。
2. 名前の横のバッジを確認してください。**ロック中**にはパスワードが必要です。**閲覧のみ**は閲覧できますが、保存はできません。
3. 概要で容量、種類、追加日を確認してください。画像には寸法、メディアには再生時間、ドキュメントにはページ数または行数、連絡先には件数、ブックには読書の進捗が追加される場合があります。
4. 下部のシートを上にドラッグするか、シートが閉じた状態で**その他** → **ファイルの詳細**を選択してください。
5. 表示されている**種類**、**サイズ**、**追加日**と、必要に応じて表示される**変更日時**、**追加者**、**保存場所**、**バージョン**、**共有リンク**、**拡張子**を確認してください。
6. **ダウンロード**、**共有リンク**、**バージョン**、**その他**、または削除などの操作を選ぶ前に、ファイル名とプレビューを再確認してください。

### 詳細の表示条件

**変更日時**は**追加日**と異なる場合のみ表示されます。**保存場所**はストレージのリージョンの都市を示し、フォルダーのパスではありません。**バージョン**はバージョンが1より大きい場合のみ表示され、**共有リンク**は有効な共有リンクが1件以上ある場合のみ表示されます。

フォルダー一覧からビューアーを開いた場合、詳細を展開すると**このフォルダー内**のサムネイルも表示されることがあります。サムネイルを選ぶと、戻る履歴に別の経路を追加せずに現在のファイルが切り替わります。ディープリンクや検索結果には、この周辺ファイルの情報がない場合があります。

### その他の操作

メニューには**名前を変更**、**フォルダーに移動**、**コピーを作成**、**共有…**、VCF用の**スマートフォンに復元**、**ファイルの詳細**、Office形式用の**ドキュメントを編集**、**コメント**、**ゴミ箱に移動**が含まれる場合があります。利用できる操作はファイルの種類、ロックモード、展開状態、権限によって異なります。Live Photosの静止画をゴミ箱に移動すると、ペアの動画も削除するか確認されます。

## 期待される結果

展開した情報には、選択したファイルについてAPIが返したすべてのメタデータ値が表示され、存在しない値は表示されません。操作はビューアーとその他の操作シートに表示されたファイル名に対応します。

## 関連ガイド

- [モバイルでファイルを閲覧する](/files/mobile-browse-files)
- [重複を確認する](/files/review-duplicates)
