---
{
  "articleId": "hc-file-move-back",
  "locale": "ja",
  "revision": 1,
  "title": "誤ったフォルダーに移動したファイルを戻す",
  "summary": "元のフォルダーが存在し、アクセス条件を満たし、同名ファイルと競合しない場合にファイルを戻して、1件だけあることを確認します。",
  "category": "files",
  "articleSlug": "file-move-back",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/web/src/components/folder-picker-dialog.tsx、apps/api/src/pages/api/files/[id]/move.tsと照合しました。本番環境での移動は行っていません。",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "ファイルを元に戻す",
    "ファイルの移動とコピーの保護",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "c70099ddaf7687a826631d6e416f8fa4be03e6d8829a9430f3449e801693ddf9"
}
---
dosyaには移動を自動的に元に戻す操作や移動履歴を確認する操作はありません。元のフォルダーが分かり、移動先として有効な場合に限り、ファイルを戻せます。

<figure class="help-screenshot"><a href="/screenshots/file-move-back-help-workflow-2026-10-14.webp"><img src="/screenshots/file-move-back-help-workflow-2026-10-14.webp" alt="現在のファイルの場所を確認し、Moveを選び、元のフォルダーを選択して、重複なく戻ったことを確かめる4段階の図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>ファイルの移動を手動で戻す手順を示しています。<a href="/screenshots/file-move-back-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**移動を戻しても保持されるもの。** ファイルのID、バイト、バージョン、ストレージ使用量は保持されます。フォルダーの参照先は再び変わります。ファイルIDを使うコメントとリンクは引き続き同じ項目を参照します。

## 手順

1. 信頼できる記録や同僚から元のフォルダーを確認します。**情報を表示**、パンくずリスト、現在の詳細には現在の場所が表示され、過去のパスは表示されません。
2. **ファイル**で移動した項目のコンテキストメニューを開き、**移動先…**を選択します。
3. **フォルダーに移動**で**フォルダーを検索…**、展開可能なツリー、または**ルート**を使って元のフォルダーを選択します。フォルダー検索は入力後約250 ms待機します。
4. フォルダー名と親パスを確認し、**移動**を選択します。成功すると**移動済み — ファイルを移動しました。**という通知が表示されます。
5. 元のフォルダーを開き、目的の名前とIDのファイルが1件だけあることを確認します。移動前にファイルがあったフォルダーに戻り、そこにはないことを確認してください。

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="Root、フォルダーツリー、Search folders、New folder in Projects、Cancel、Moveがある移動先フォルダーの選択画面。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>手動で移動を戻す際に元のフォルダーを選ぶ操作を示しています。<a href="/screenshots/move-file-picker-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**移動を戻せない場合。** 移動先は同じワークスペース内に存在し、表示可能で、ロックされていない必要があります。`upload_files`が必要です。範囲が制限されたメンバーの場合、移動元と移動先の両方が制限の起点内にある必要があります。同名ファイルがあると`A file with this name already exists in the target folder`、現在のフォルダーを選ぶと`File is already in this folder`が返されます。ウェブ版ではこれらを**移動できませんでした。 — ファイルを移動できませんでした。**と表示します。

**保護されたコンテンツ。** 移動元や上位フォルダーがロックされていると操作はできません。保護が有効な稼働中のWordPressバックアップは、バックアップ保護が適用されなくなるまで移動元にも移動先にもできません。コピーすると別のファイルが作られ、追加のストレージを使用します。それでも問題ない場合を除き、代わりにコピーしないでください。

## 完了後の状態

既存のファイルIDを持つファイルが元のフォルダーに1件表示され、途中のフォルダーからは消えます。バイト、バージョン、コメント、ストレージ使用量は保持されます。

## 関連ガイド

- [通常の移動と名前変更の操作を使う](/files/move-and-rename)
- [独立した2件が必要な場合はコピーする](/files/copy-file)
