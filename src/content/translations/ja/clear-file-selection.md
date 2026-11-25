---
{
  "articleId": "hc-clear-file-selection",
  "locale": "ja",
  "revision": 1,
  "title": "複数ファイルの選択を解除する",
  "summary": "ファイル画面の一括操作バーからファイルとフォルダーの選択をすべて解除する方法と、選択が自動的に解除される条件を説明します。前の選択を次の操作に持ち越さずに済みます。",
  "category": "files",
  "articleSlug": "clear-file-selection",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/web/src/hooks/use-files-listing.ts、apps/web/src/lib/files-request.ts、apps/web/src/lib/library-request.tsのローカルコードを確認しました。本番環境のファイル画面では選択操作を検証していません。",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "ファイルの選択を解除",
    "ファイルの一括操作",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "2096885fd11a1cba87f47c0703f116210778ac6ad14a475b1497f28ac8c4f9cc"
}
---
ブラウザのファイル画面は、選択したファイルIDとフォルダーIDをクライアントのメモリに保持します。**選択を解除**はAPIを呼び出さずに両方の選択を解除するため、保存済みのオブジェクトやサーバーのジョブは変わりません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" alt="選択件数のバッジと、ファイルとフォルダーの強調表示をすべて解除するClearボタンがある英語版ファイル画面の一括操作バー。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>一括操作バーのClearを使い、バッジとすべての選択の強調表示が消えたことを確認します。<a class="workflow-map-full" href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-light-href="/screenshots/clear-file-selection-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/clear-file-selection-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## はじめる前に

- ブラウザのファイル画面を使ってください。ここで説明する一括操作バーはWeb版の操作です。
- 完全にリセットされたことを確認できるよう、解除前に**3 selected**などのバッジを確認してください。
- 削除などの操作の確認ダイアログが既に開いている場合は、先にキャンセルしてください。選択を解除しても、既に開始したリクエストは元に戻りません。

## 手順

1. 強調表示された行またはカードを探します。フォルダーとファイルは同じ選択件数に含まれます。
2. 一括操作バーで**すべて選択**の横にある**選択を解除**を選択します。
3. バーが140 msのアニメーションで閉じるのを待ちます。動きを減らす設定では、すぐに閉じることを確認します。
4. 選択件数のバッジが消え、すべてのチェックボックス、枠、強調表示された行が通常の状態に戻ったことを確認します。
5. 次の項目を改めて選択します。

ワークスペース、フォルダー、フィルター、グループ、検索テキスト、並び順、通常一覧のページ、ライブラリの種類、ライブラリの並び順を変更した場合も、選択は自動的に解除されます。バックグラウンドでのデータ更新では、行が変わったという理由だけで選択状態が解除されることはありません。

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="選択解除後、カード、フォルダーの行、ファイルの行に選択表示が残っていないことを確認するための英語版ファイル画面。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>選択がない場合、ファイル画面は変わらず、一括操作バーは操作できなくなります。<a href="/screenshots/organize-files-overview-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 完了後の状態

現在の選択件数がゼロになり、一括操作バーは操作できなくなって閉じます。一括操作のエンドポイントにはリクエストが送られません。ファイル、フォルダー、お気に入り、グループ、バージョン、ストレージの合計は変更されません。

選択解除はローカルのUIをリセットするだけなので、元に戻すための記録はありません。誤って解除した場合は、必要な項目を選び直してください。

## トラブルシューティング

**Clearが表示されない。** 一括操作バーは、チェックボックスまたは修飾キーを押しながらのクリックで項目を少なくとも1件選択すると表示されます。強調表示された項目がなければ、解除する選択は残っていません。

**バーが閉じる間、古い件数が表示される。** ラベルに一瞬ゼロが表示されるのを防ぐため、140 msでバーが閉じる間は最後の件数が表示されたままになります。選択がなくなるとバーはクリックできません。

**一括操作が続行された。** Clearは、既に送信された移動、削除、復元、アーカイブのジョブをキャンセルしません。その操作の結果を知らせる通知を確認し、対象のフォルダーを更新してください。

## 関連ガイド

- [ファイルを整理する](/files/organize-files)
- [ファイルを移動して名前を変更する](/files/move-and-rename)
