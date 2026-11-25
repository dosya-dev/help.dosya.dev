---
{
  "articleId": "hc-select-multiple-files",
  "locale": "ja",
  "revision": 1,
  "title": "複数のファイルを安全に選択する",
  "summary": "ファイルとフォルダーを一括操作用に選択し、ページとロックの範囲を把握してから、移動、共有、ダウンロード、削除の前に件数を確認します。",
  "category": "files",
  "articleSlug": "select-multiple-files",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/pages/files.tsx、apps/web/src/hooks/use-files-listing.ts、apps/web/src/lib/files-request.ts、apps/web/src/lib/library-request.ts、apps/web/src/lib/bulk-run.ts、apps/api/src/pages/api/files/index.ts、apps/api/src/pages/api/files/batch-delete.tsのローカル実装で確認しました。本番環境での一括操作は行っていません。",
  "related": [
    "hc-organize-files",
    "hc-move-rename"
  ],
  "keywords": [
    "複数ファイルの選択",
    "ファイルの一括操作",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "4022a95e95ff7c79dfda6c46bbf874e0003f6e863c3f23d9bb404e9f603ea44c"
}
---
ブラウザのファイル画面では、複数選択にファイルとフォルダーの両方を含められます。バッジは両方を数えますが、一括操作ごとに権限と組み合わせのルールが異なります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" alt="ブラウザのファイル画面で行のチェックボックス、選択されたカード、選択件数、権限によって利用できる一括操作を示す画面。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>表示された項目から選択し、強調表示とバッジをすべて照合してから一括操作を選択してください。<a class="workflow-map-full" href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-light-href="/screenshots/select-multiple-files-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/select-multiple-files-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- Webのファイル画面で、正しいワークスペース、フォルダー、フィルター、または個人グループを開いてください。
- 削除の練習には不要な項目を使用してください。フォルダーを削除すると、その下のすべてが削除されます。選択したLive Photoの静止画には、ペアの動画が含まれる場合もあります。
- 完全にロックされたファイルは、ロックを解除するまで選択できません。**すべて選択**はロック解除トークンのないロック中のファイルを除外しますが、表示中のフォルダーは含めます。

## 手順

1. リストの行またはグリッドのカードにポインターを合わせ、チェックボックスを選択してください。Windows/LinuxではCtrlキー、macOSではCommandキーを押しながらクリックしても、項目を開かずに選択状態を切り替えられます。
2. **N件を選択中**のバッジの件数が、強調表示されたファイルとフォルダーの数と一致するまで続けてください。
3. 現在の結果のすべての項目に選択を置き換えるには、**すべて選択**を選択してください。
   - 通常のフォルダーやグループの一覧では、表示中のすべてのフォルダーと現在のファイルページを選択します。ファイルページには標準で最大100件が含まれます。
   - 写真、動画、ドキュメントでは、60件ずつ取得されて現在読み込まれているライブラリ項目を選択します。今後の未表示の結果は含まれません。
4. 意図しない項目はチェックボックスをもう一度選択して外してください。ファイルとフォルダーの選択をすべて破棄するには**選択を解除**を使用してください。
5. 利用できる操作を確認してください。
   - **ZIPをダウンロード**にはダウンロード権限が必要です。
   - **共有**には共有リンク権限が必要で、1件のフォルダーまたは1件以上のファイルを選べます。混在した選択や複数のフォルダーでは無効になります。
   - **移動**はロールにファイルのアップロード権限またはフォルダー名の変更権限がある場合に表示されます。
   - **削除**はロールの自分のファイルまたはすべてのファイルの削除権限に従い、確認画面を開きます。
6. バッジ、項目の種類、移動先または削除などの確認内容が正しいことを確認してから実行してください。

<figure class="help-screenshot"><a href="/screenshots/organize-files-overview-2026-10-12.webp"><img src="/screenshots/organize-files-overview-2026-10-12.webp" alt="通常のフォルダーとグループの一覧で、すべて選択の対象となる表示ページの範囲を示すファイル画面。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>ページ分割とライブラリの追加読み込みによって、現在のすべて選択で対象にできる行が決まります。<a href="/screenshots/organize-files-overview-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 期待される結果

目的の各項目が1回ずつ強調表示され、バッジは選択したファイルとフォルダーのIDの合計数と一致します。一括操作を実行するまではクラウド上のデータは変更されません。

選択は表示ごとに保持されます。別のページ、フォルダー、ワークスペース、フィルター、グループ、検索、ライブラリの並び順に移ると選択が解除され、非表示のIDが新しい結果に引き継がれることはありません。

## トラブルシューティング

**ロック中のファイルを選択できませんでした。** 先に開いてロックを解除し、選択画面に戻ってください。開いていない完全にロックされたファイルは選択切り替えの対象外です。

**すべて選択してもワークスペース内のすべてが含まれませんでした。** 対象は現在の一覧ページまたは読み込み済みのライブラリの行です。次のページに移動するか、結果を追加で読み込み、別の一括操作として確認して処理してください。

**削除の通知に、削除済みに表示される数より多い件数が表示されます。** Webでは20件のIDの一括リクエストがHTTP成功となると、送信したすべてのIDが削除されたものとして扱い、エンドポイントの実際の`deleted`と`folders_deleted`の件数を使用しません。APIは非表示、欠落、削除済み、または自分のファイルのみ削除可能な場合の対象外のファイル行を通知なく省略することがあります。フォルダーも所有権、直接または祖先のロック、フォルダー階層の権限、非表示状態、内部のゴミ箱移動エラーによってスキップされることがあります。移動元と**削除済み**の両方を更新し、残ったIDを照合してから再試行してください。

**異なるオーナーの項目を選択したところ、一部だけ完了しました。** `delete_own_files`では他の人がアップロードしたファイルは除外され、必要な子孫のいずれかに`delete_any_file`が必要な場合はフォルダーがスキップされます。一方、選択した表示中のファイル自体または祖先がロックされていると、そのHTTPチャンク全体が拒否されます。残った行をオーナーまたはロック状態で分け、修正した選択だけを実行してください。

**別の一括操作で失敗が報告されます。** 移動と復元は項目ごとの成功数と失敗数を数えます。フォルダーを更新して通知と実際の行を比較し、移動元に残っている項目だけを再試行してください。

## 関連ガイド

- [ファイルを整理する](/files/organize-files)
- [ファイルの移動と名前の変更](/files/move-and-rename)
