---
{
  "articleId": "hc-review-deleted-items",
  "locale": "ja",
  "revision": 1,
  "title": "削除済みの項目を整理前に確認する",
  "summary": "削除済みで名前、削除日時、フォルダー、権限、ストレージへの影響を確認してから、元に戻すか完全に削除するかを選びます。",
  "category": "files",
  "articleSlug": "review-deleted-items",
  "status": "published",
  "lastReviewed": "2026-11-08",
  "verification": "2026-10-14にapps/web/src/components/files-sidebar.tsx、apps/web/src/pages/files.tsx、apps/web/src/lib/file-columns.tsx、apps/api/src/pages/api/files/index.ts、apps/api/src/lib/listing/folder-listing-core.ts、apps/api/src/pages/api/files/[id]/index.ts、apps/api/src/pages/api/folders/[id]/index.ts、apps/web/src/lib/folder-purge.tsを基にコードを確認しました。削除済みの表示条件、ファイル行のみの既定100件・最大500件のページ分割、別途取得されるゴミ箱のフォルダー、削除日列、ゴミ箱のルートの閲覧、コンテキスト操作、復元と完全削除の権限と結果、容量の通知、正確な確認内容、フォルダーの分割完全削除を確認しました。ローカルのコードとUIのみを確認し、本番のゴミ箱は変更していません。",
  "related": [
    "hc-restore-deleted",
    "hc-permanent-delete"
  ],
  "keywords": [
    "削除済み項目の確認",
    "ゴミ箱と復元",
    "dosyaヘルプ",
    "クラウドストレージ",
    "ファイル管理"
  ],
  "sourceRevision": 6,
  "sourceHash": "ed5ceff04228481100f1fa2499247073d4d2feb05e24b416563bfe9869bcbe04"
}
---
**削除済み**で確認してから元に戻すか完全に削除するかを決めてください。ゴミ箱内のデータもワークスペースのストレージに計上されますが、ファイルやフォルダーを完全に削除すると元に戻せなくなります。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-light-href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" alt="ワークスペースの選択、削除日時の確認、ゴミ箱のフォルダー閲覧、元に戻すか完全に削除するかの選択を示す確認フロー。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>正しいワークスペースとゴミ箱のルートを確認し、必要に応じて正確な削除日時を表示してください。元に戻せる操作と取り消せない完全削除を区別してください。<a class="workflow-map-full" href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-light-href="/screenshots/review-deleted-items-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/review-deleted-items-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 手順

1. ワークスペースを選択し、**ファイル**を開いて、サイドバーの**削除済み**を選択してください。同じ権限が復元と完全削除を管理するため、この行は**自分のファイルを削除**または**任意のファイルを削除**を持つロールにのみ表示されます。
2. 日時が重要な場合はリスト表示に切り替えます。削除済みでは通常の**変更日時**列が必須の**削除済み**列に変わり、`deleted_at`が表示されます。**列**を開き、**正確な日付**を有効にすると、相対表示の代わりに現地の日付と時刻全体が表示されます。
3. **ファイルを検索…**と**新しい順**または**古い順**の並べ替えで、現在のゴミ箱一覧を絞り込みます。既定100件、最大500件の制限はファイル行にのみ適用されます。ゴミ箱のフォルダーは別途取得され、このファイルのページ制限では分割されません。項目がないと判断する前に、後のページにもファイルがないか確認してください。
4. ゴミ箱内のフォルダーを開き、子孫項目を確認します。すべてのフォルダー行に**開く**と**情報を表示**があります。ロールが操作できる最上位のゴミ箱ルートフォルダーに限り、**復元**と**完全に削除**も表示されます。そのフォルダーと一緒に削除された子孫は、ルートを通じて操作する必要があります。
5. ゴミ箱内のファイルを右クリックし、権限に応じたメニューを確認します。元に戻すか完全に削除できるファイルには**復元**と**完全に削除**のみ、操作できないファイルには**情報を表示**のみが表示されます。ゴミ箱内のファイル行から通常のビューアーや詳細パネルは開かず、名前変更、移動、共有、ダウンロード、ロック、非表示もできません。
6. 元に戻すには**復元**を選択します。ファイルの親フォルダーがまだゴミ箱内にある場合は`This file's folder is in the trash - restore the folder first`が表示されます。フォルダーは元の親が存在すればそこに戻り、親もなくなっている場合はワークスペースのルートに戻されたことがWebのメッセージに表示されます。
7. 整理するには確認済みの行だけを選択し、**完全に削除**を選択します。**この操作は取り消せません。**を確認してください。選択したフォルダー内のすべてのファイルとサブフォルダーが対象になります。

<figure class="help-screenshot"><a href="/screenshots/deleted-items-2026-10-12.webp"><img src="/screenshots/deleted-items-2026-10-12.webp" alt="ゴミ箱内のファイルとフォルダーが表示され、日付の確認、復元、完全削除を行えるdosyaの削除済み画面。" width="1440" height="1000" loading="lazy" decoding="async" /></a><figcaption>削除済みではファイルの操作は権限に応じた確認、復元、完全削除に限られます。フォルダー行は開いて確認できます。<a href="/screenshots/deleted-items-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

**自分のファイルを削除**を持つロールが操作できるのは、自分がアップロードしたファイルと作成したフォルダーのみです。**任意のファイルを削除**は他のメンバーの項目に適用されます。非表示コンテンツには引き続き非表示項目の表示権限が適用されます。アクセスがフォルダーに限定されたメンバーは削除済みを開けず、`Trash is not available to a folder-confined member`が表示されます。`You don't have permission to restore this file`または同等のフォルダーメッセージは、ロールまたは所有権限が一致しないことを示します。

ファイルを完全に削除すると、保存されたオブジェクトとメタデータが削除され、計上されていた容量が解放されます。大きなフォルダーは回数を分けて繰り返しリクエストし、中身を削除します。ダイアログには削除済みファイルの件数が表示され、キャンセルすると、処理中の作業が終わった後、新しいリクエストは開始されません。一部だけ削除されたフォルダーはゴミ箱に残り、追加の処理が必要な場合があります。進行状況の1段階が完了しただけで階層全体が削除されたと判断しないでください。

バナーには**ゴミ箱内の項目もストレージを使用します。空き容量を増やすには、完全に削除してください。**と表示されます。ゴミ箱内でも容量が計上され続けるため、元に戻す際に追加の容量は必要ありません。戻したファイルの非表示とロックの状態は保持されますが、最初の削除時に無効化された共有リンクは再作成されません。

項目がない場合、空の状態には**ゴミ箱は空です。**と表示されます。想定した行が見つからない場合は、ワークスペース、所有権限、フォルダーの範囲、非表示項目の表示権限、検索文字列、ページ番号、保持期間による自動削除が済んでいないかを確認してください。

## 操作後の状態

整理前に、各候補の名前、削除日時、ゴミ箱のフォルダー、許可された操作を確認できます。元に戻した項目は通常の場所に戻り、完全に削除した項目とそのデータは復元できない形で削除されます。

## 関連ガイド

- [削除した項目を元に戻す](/files/restore-deleted)
- [ファイルを完全に削除する](/files/permanently-delete-files)
