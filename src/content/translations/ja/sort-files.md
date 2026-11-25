---
{
  "articleId": "hc-sort-files",
  "locale": "ja",
  "revision": 1,
  "title": "名前・容量・日付でファイルを並べ替える",
  "summary": "ファイル画面でツールバーの6種類の並べ替えや表の列を使い、選択時の最初の順序を確認します。保存済みファイルは変更されません。",
  "category": "files",
  "articleSlug": "sort-files",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/web/src/lib/list-sort.ts、apps/api/src/lib/list-sort.ts、apps/web/src/lib/file-columns.tsxを照合しました。本番環境の動作は確認しておらず、この改訂は公開待ちです。",
  "related": [
    "hc-search-files",
    "hc-organize-files"
  ],
  "keywords": [
    "ファイル 並べ替え",
    "検索 並べ替え 表示",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "6db34108fddde05cc1bcb23a4e7de339623d4055a9e0b2ce734d6c37a9aac95a"
}
---
並べ替えは、現在開いている通常のファイル画面で表示順を変える操作です。保存済みの項目の名前、場所、内容は変わりません。通常のフォルダー、削除済み、グループの画面ではツールバーの6種類から選べます。リスト表示では、表示されている対応列でも並べ替えられます。写真ライブラリには独自の並べ替え設定と選択肢があります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/sort-files-workflow-map-2026-10-14.webp" alt="ファイル画面を開き、並べ替えの項目と方向を選び、先頭と末尾の行で順序を確認する手順を示したライト・ダーク両モードの図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>現在のファイル画面をツールバーまたは表の見出しから並べ替える手順です。<a class="workflow-map-full" href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/sort-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/sort-files-workflow-map-2026-10-14-dark.webp">画像を原寸で開く</a>。</figcaption></figure>

**選べる並べ替え。** 写真ライブラリ以外のツールバーでは、**新しい順**、**古い順**、**名前（A-Z）**、**名前（Z-A）**、**サイズが大きい順**、**サイズが小さい順**を選べます。初期設定は作成日時の新しい順です。

## 手順

1. **ファイル**を開き、並べ替えたい通常のフォルダー、削除済みの画面、またはグループに移動します。検索結果だけを並べ替える場合は、先に検索してください。
2. 検索欄の横にある並べ替えメニューを開き、6種類から選びます。選択は現在のページの状態にのみ保存されます。ページを再読み込みしたりURLを共有したりすると、通常の画面は**新しい順**に戻ります。
3. 別の項目で並べ替えるには、リスト表示に切り替え、**列**を選んで対象の列を表示します。種類、拡張子、バージョン、アップロードした人、リージョン、送信元、共有、コメントなどの列に対応しています。
4. 列の見出しを1回選びます。文字列は昇順、容量、日付、バージョン番号、共有数、コメント数は降順から始まります。
5. 同じ見出しをもう一度選ぶと逆順になります。選択中の見出しの横にある矢印が現在の方向を示し、ツールバーには「アップロードした人 ↑」のような自動生成ラベルが表示されます。
6. 先頭と末尾の行を確認します。フォルダーはファイルより上に固定されるため、フォルダーとファイルはそれぞれの区画内で比較してください。

<figure class="help-screenshot"><a href="/screenshots/search-files-results-2026-10-12.webp"><img src="/screenshots/search-files-results-2026-10-12.webp" alt="ファイル画面でroadmapを検索した結果。PDFが1件表示され、上部にNewestの並べ替えメニューとCreated列が見えています。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>このファイル画面では、現在の検索結果についてツールバーの並べ替えと、並べ替え可能な作成日時列が表示されています。<a href="/screenshots/search-files-results-2026-10-12.webp">画像を原寸で開く</a>。</figcaption></figure>

**日付の表示について。** 削除済みの項目では、通常の更新日時列が**削除済み**として表示され、削除日時が使われます。写真ライブラリの撮影日は、撮影日時、元の作成日時、アップロード日時の順で利用できるものを使います。ライブラリのレイアウトには別の並べ替えと読み込み状態があるため、上記の通常画面の6種類は当てはまりません。

## 操作後の確認

選択中の矢印または並べ替えラベルに項目と方向が表示され、フォルダーとファイルそれぞれの区画内でその順に並びます。並べ替えただけでは、ファイルのメタデータや内容は変わりません。

## 関連ガイド

- [検索でファイル一覧を絞り込む](/files/search-files)
- [ファイルを整理し、使いやすい構造にする](/files/organize-files)
