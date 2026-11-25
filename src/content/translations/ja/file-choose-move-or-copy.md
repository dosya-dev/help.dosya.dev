---
{
  "articleId": "hc-file-choose-move-or-copy",
  "locale": "ja",
  "revision": 1,
  "title": "ファイルの移動とコピーを選ぶ",
  "summary": "ファイルのフォルダーを変える場合は移動、別の保存項目が必要な場合はコピーを選びます。権限、容量、ファイルIDも確認します。",
  "category": "files",
  "articleSlug": "file-choose-move-or-copy",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/api/src/pages/api/files/[id]/move.ts、apps/api/src/pages/api/files/[id]/copy.ts、apps/api/src/lib/repo/file-copy.tsを照合しました。本番環境での変更操作は行っていません。",
  "related": [
    "hc-move-rename",
    "hc-copy-file"
  ],
  "keywords": [
    "ファイルの移動とコピーの選択",
    "ファイルの移動とコピーの注意点",
    "dosyaヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 5,
  "sourceHash": "64857593ac1bc76630062cb380f9a95619549760ee1efbe361103c906c636b16"
}
---
同じファイルを別のフォルダーに置くには**移動先…**を選んでください。独立した別の項目が必要で、ファイル全体をもう一度保存する容量がある場合は**コピー**を選んでください。

<figure class="help-screenshot"><a href="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp"><img src="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp" alt="フォルダーを変える移動と別の項目を作るコピーを比較し、結果の件数を確認する4段階の判断図。" width="1200" height="675" loading="lazy" decoding="async" /></a><figcaption>手順図は移動とコピーのIDと項目数の違いを示しています。<a href="/screenshots/file-choose-move-or-copy-help-workflow-2026-10-14.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**移動の動作。** 移動ではファイルID、データ、バージョン、ストレージ使用量を維持し、フォルダーの参照先を変更します。元のパスの一覧には表示されなくなります。ウェブ版では**フォルダーに移動**が開き、フォルダーの検索、ツリーの展開、**ルート**の選択、フォルダーの作成、**キャンセル**または**移動**ができます。

**コピーの動作。** ウェブ版の**コピー**は現在のフォルダーで直ちに実行され、結果に`Copy of {filename}`という名前を付けます。新しいファイルIDとストレージオブジェクトを作成し、現在のユーザーとクライアントをコピーのアップロード者と作成元として記録し、ファイル全体の容量を確保します。元のファイルは変わりません。

## 手順

1. リンク、コメント、バージョン、IDを引き続き1件のファイルに対応させるか決めてください。その場合は**移動先…**を使います。2件のファイルの名前変更、移動、削除を個別に行う必要がある場合は**コピー**を使います。
2. `upload_files`があることを確認してください。移動先が同じワークスペース内にあり、表示可能でロックされておらず、フォルダー制限の範囲内にあることを確認してください。
3. 移動するにはコンテキストメニューを開き、**移動先…**を選び、**フォルダーに移動**でフォルダーを選んで**移動**を選択してください。成功すると「移動済み」「ファイルを移動しました。」と表示されます。
4. コピーするにはコピー元のフォルダーにとどまり、**コピー**を選択してください。成功するとコピー済みの通知と「このフォルダーにコピーを追加しました。」が表示されます。
5. 移動の場合は新しいパスに同じIDの項目が1件あることを確認してください。コピーの場合は異なるIDの項目が2件あり、ストレージ使用量が増えたことを確認してください。

<figure class="help-screenshot"><a href="/screenshots/move-file-picker-2026-10-12.webp"><img src="/screenshots/move-file-picker-2026-10-12.webp" alt="ファイル画面上の移動先フォルダーのダイアログ。フォルダー検索、ルート、Projects、Brand assets、Client contracts、キャンセル、移動を表示。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>スクリーンショットは移動で使う移動先の選択画面です。ウェブ版のコピーではこの画面は開きません。<a href="/screenshots/move-file-picker-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**制限。** ファイルまたは上位フォルダーがロックされていると、どちらの操作もできません。ロックされた移動先への移動では`Target folder is locked`が表示されます。保護されたWordPressバックアップからコピーを作成できますが、その中にコピーを作成することはできません。保護されたライブバックアップへの移動も、そこからの移動も拒否されます。どちらの操作も移動先の同名項目を上書きしません。

**Live Photos。** ウェブ版のコピーは静止画とペアの動画を別々に処理します。静止画のコピーに成功して動画のコピーに失敗すると、「写真はコピーしましたが、ペアの動画はコピーできませんでした。」と表示されます。ペアが揃ったと判断する前に両方を確認してください。

## 結果の確認

移動後は既存のIDを持つファイルが別のフォルダーに1件あり、ストレージ使用量は増えません。コピー後は元のファイルと新しい独立した項目が残り、もう1件分のファイル容量を消費します。

## 関連ガイド

- [既存の項目を移動または名前変更する](/files/move-and-rename)
- [独立したファイルのコピーを作成する](/files/copy-file)
