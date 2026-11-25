---
{
  "articleId": "hc-remove-from-group",
  "locale": "ja",
  "revision": 1,
  "title": "グループからファイルを外す",
  "summary": "dosya Desktopで個人用グループからファイルのピン留めを1件外し、ショートカットだけが消え、元のファイルはフォルダーに残っていることを確認します。",
  "category": "files",
  "articleSlug": "remove-from-group",
  "status": "published",
  "lastReviewed": "2026-11-09",
  "verification": "2026-10-14にapps/desktop/src/renderer/pages/GroupsPage.tsx、apps/desktop/src/renderer/lib/groups-api.ts、apps/mobile/app/groups.tsx、apps/web/src/components/files-sidebar.tsx、apps/api/src/pages/api/groups/[id]/files/[fileId].tsとその単体テストの実装を確認しました。本番環境のグループデータは変更していません。",
  "related": [
    "hc-organize-files",
    "hc-search-files"
  ],
  "keywords": [
    "グループから外す",
    "お気に入り グループ",
    "dosya ヘルプ",
    "クラウドストレージ"
  ],
  "sourceRevision": 6,
  "sourceHash": "91e2d2e8e87780892f506a709917f4fe3c600ef1bc5b90b2e0c9bda4f980fb8a"
}
---
グループには、既存の項目への個人用ピンが保存されます。ファイルのピン留めを1件外しても、そのファイル、フォルダー、バージョン、コメント、共有、使用中のストレージ容量は変わりません。

確認した**グループから外す**操作はdosya Desktopの**グループ**画面で利用できます。ブラウザとモバイルのグループ画面には、現在、項目を外すボタンは表示されません。

<figure class="help-screenshot"><a class="workflow-map-link" href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp"><picture class="workflow-map"><source data-theme-source="dark" media="not all" srcset="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp" type="image/webp" /><img src="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" alt="dosya Desktopのグループカードにピン留めしたファイルの行とグループから外すX、元の場所に残るファイルを示した図。" width="1200" height="675" loading="lazy" decoding="async" /></picture></a><figcaption>グループカードからピン留めを外し、ファイル画面で元の項目が残っていることを確認します。<a class="workflow-map-full" href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-light-href="/screenshots/remove-from-group-workflow-map-2026-10-14.webp" data-dark-href="/screenshots/remove-from-group-workflow-map-2026-10-14-dark.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 始める前に

- dosya Desktopを開き、個人用グループがあるワークスペースを選びます。
- **グループ**を選び、グループカードを探して項目数を控えます。
- ピン留めしたファイルの通常のフォルダーと容量を控えます。グループには異なるフォルダーにある同名の項目も含められます。
- ピン留めを変更できるのはグループの作成者だけです。他のユーザーのグループは、ワークスペースの管理者に対しても「Group not found」と表示されます。

## 手順

1. 必要に応じて目的のグループカードを展開し、ファイル名と表示された容量で対象のファイル行を見つけます。
2. その行のXボタンを選択します。ツールチップは**グループから外す**です。
3. デスクトップアプリはピン留めを外す操作をすぐに送信します。確認ダイアログは表示されません。
4. グループ一覧が更新されるのを待ち、行が消え、カードの項目数が1件減ったことを確認します。
5. **ファイル**を開き、控えたフォルダーに移動して元のファイルを開きます。

対象のファイルのピン留めがすでになくてもサーバーは成功を返すため、安全に再試行できます。削除のアクティビティが記録されるのは、保存済みのピンが実際に見つかった場合だけです。不明なグループや他のユーザーが所有するグループには「Group not found」が返されます。ネットワークやAPIによる拒否はデスクトップアプリのエラー通知に表示されます。

<figure class="help-screenshot"><a href="/screenshots/organize-create-group-2026-10-12.webp"><img src="/screenshots/organize-create-group-2026-10-12.webp" alt="個別のファイルのピン留め解除と、グループや元のファイルの削除を区別するための個人用グループの内容。" width="1160" height="900" loading="lazy" decoding="async" /></a><figcaption>グループ項目の横のXは、そのグループへの登録だけに影響します。別のグループ削除操作ではすべてのピン留めが外れますが、元のデータは残ります。<a href="/screenshots/organize-create-group-2026-10-12.webp">スクリーンショットを原寸で開く</a>。</figcaption></figure>

## 操作後の確認

その個人用グループからファイルが消え、元のフォルダーでは引き続き開けます。他のグループからは引き続き参照でき、他のユーザーの整理画面も変わりません。

外した操作を自動で取り消す機能はありませんが、元に戻せます。ファイルの操作メニューを開き、**グループに追加**を選んで元のグループをもう一度選択してください。

## うまくいかないとき

**項目の横にXがない場合：** dosya Desktopのグループ画面を使っているか確認してください。ブラウザのサイドバーでもグループを展開できますが、項目の行からは対象を開くことしかできません。

**誤ったファイルを外した場合：** ファイルは削除されていません。ファイル画面で元の項目を探し、もう一度グループに追加してください。

**エラー後も行が残る場合：** 更新処理が成功を受け取らなかったため、一覧は更新されていません。サインイン中のアカウントがそのグループのオーナーであることを確認し、接続を回復して再試行してください。

## 関連ガイド

- [ファイルを整理する](/files/organize-files)
- [ファイルを検索する](/files/search-files)
