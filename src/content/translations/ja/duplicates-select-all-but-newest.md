---
{
  "articleId": "hc-duplicates-select-all-but-newest",
  "locale": "ja",
  "revision": 1,
  "title": "最新のコピー以外をすべて選択する",
  "summary": "「最新以外をすべて選択」を使い、各グループで作成順による選択を確認し、必要なコピーをゴミ箱に移動しないようにします。",
  "category": "files",
  "articleSlug": "duplicates-select-all-but-newest",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/duplicates.tsx、apps/api/src/lib/duplicates/group.tsおよびapps/api/src/pages/api/files/batch-delete.tsと照合しました。本番環境での削除は行っていません。",
  "related": [
    "hc-review-duplicates",
    "hc-restore-deleted"
  ],
  "keywords": [
    "重複 最新以外を選択",
    "重複ファイルの整理",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "d90c573aa30db5502301d602ab4593c8e3edd6bcc76c78f6836f798389789c24"
}
---
**最新以外をすべて選択**は重複グループ内の古い項目を選択し、作成順で先頭の項目を未選択のままにします。選択を簡単にする機能であり、未選択のファイルが残すべきファイルであることを保証するものではありません。

<figure class="help-screenshot"><a href="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp"><img src="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp" alt="最新以外をすべて選択し、チェックボックスを確認して、残したい最新コピーが未選択であることを確かめる4段階の手順図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>この手順図は、ゴミ箱への移動を確定する前に確認すべき一括選択の結果を示しています。<a href="/screenshots/duplicates-select-all-but-newest-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**「最新」の決め方** グループ内のファイルは`created_at`の降順に並び、時刻が同じ場合はファイルIDで順序を決めます。dosyaはバッジを付ける際、フォルダーの重要性、コメント、共有、ファイル名の分かりやすさ、利用者の好みを比較しません。

## 手順

1. **重複**を開き、ワークスペースの合計と表示されたグループを確認してください。一度に表示されるのは、解放可能な容量が大きい順に最大100グループです。
2. 画面全体の**最新以外をすべて選択**を選択してください。対象を絞るには、1つのグループにある同じ操作を使ってください。
3. チェックされた各行を確認してください。**最新**の項目は未選択のまま、古いコピーは選択された状態になります。古くても正規の作業用コピーとして使われているファイルは選択を外してください。
4. 名前や日付だけで業務用途が分からない場合は、保管場所フォルダーを開いてください。選択するだけではファイルは変更されません。
5. 一括操作のボタン**Nをゴミ箱に移動**と解放可能な容量を確認してください。**Nグループでコピーをすべて選択しました。これらのファイルはゴミ箱の外に残りません。**と警告された場合は操作を止め、残したいファイルを少なくとも1件は未選択に戻してください。
6. ゴミ箱への移動を確認する画面に進む場合だけ続行してください。**選択を解除**を選ぶと現在のチェックボックスの選択が解除されます。

<figure class="help-screenshot"><a href="/screenshots/duplicate-groups-2026-10-12.webp"><img src="/screenshots/duplicate-groups-2026-10-12.webp" alt="2つのグループの上に画面全体の「最新以外をすべて選択」操作があり、完全一致するコピーの行にチェックボックスがある重複画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>この画像は、一括選択の開始場所と、手動確認に使える各ファイルの情報を示しています。<a href="/screenshots/duplicate-groups-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**整理を確定する場合** ダイアログには**N件のファイルをゴミ箱に移動しますか？**と**Xを解放できます。ファイルはゴミ箱に移動し、そこから復元できます。**と表示されます。リクエストは500件ずつ送信されます。後のリクエストが失敗しても先のファイルはゴミ箱に移動済みの場合があるため、全体が一括で処理されたと考えず結果を確認してください。

**復元** 選択したファイルは論理削除され、ゴミ箱の保持期間内は復元できます。復元したファイルを再び作業に使うか判断する際は、元のフォルダーも考慮してください。

## 期待される結果

対象の各グループで、作成順が最新のコピーが未選択のままになり、古いコピーが選択されます。ファイルがゴミ箱に入る前に、すべてのチェックボックスを確認して変更できます。

## 関連ガイド

- [選択前に完全一致する各グループを確認する](/files/review-duplicates)
- [誤って整理したコピーを復元する](/files/restore-deleted)
